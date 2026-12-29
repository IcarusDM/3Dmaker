// Voiceover: EasyVoice (easyvoice.ae) speaks each caption, then Groq Whisper listens to the audio for word
// times, because EasyVoice returns none. API keys stay on this machine and are never sent to the browser.
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {align,parseWav,VOICES,TONES} from './src/voice.js'
import {ApiError,request} from './apikeys.mjs'

const BASE=process.env.EASYVOICE_BASE_URL||'https://easyvoice.ae/api/v1'
const STT_MODEL=process.env.GROQ_STT_MODEL||'whisper-large-v3-turbo'

export function createVoice({cacheDir,easyvoice,groq}){
  const speak=(input,voice,tone)=>request(easyvoice,'/audio/speech',()=>({method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({model:'kokoro-82m',voice,input,response_format:'wav',ev_tone:tone})})).then(r=>r.arrayBuffer())
  async function listen(wav){
    const res=await request(groq,'/audio/transcriptions',()=>{
      const form=new FormData()
      form.set('file',new Blob([wav],{type:'audio/wav'}),'voice.wav')
      form.set('model',STT_MODEL)
      form.set('response_format','verbose_json')
      form.append('timestamp_granularities[]','word')
      form.set('language','en')
      return {method:'POST',headers:{},body:form}
    })
    return (await res.json()).words??[]
  }
  return {
    file:id=>path.join(cacheDir,id+'.wav'),
    async generate({text,voice,direction=''}){
      text=String(text??'').trim()
      const tone=TONES.includes(direction)?direction:'neutral'
      if(!text||text.length>220)throw new ApiError(400,'Voice text must be 1 to 220 characters')
      if(!VOICES.includes(voice))throw new ApiError(400,'Unknown voice')
      const id='voice-'+createHash('sha256').update(JSON.stringify(['easyvoice',voice,tone,text])).digest('hex').slice(0,20)
      const wavFile=path.join(cacheDir,id+'.wav'),metaFile=path.join(cacheDir,id+'.json')
      let meta=await readFile(metaFile,'utf8').then(JSON.parse).catch(()=>null)
      let wav=meta&&await readFile(wavFile).catch(()=>null)
      if(!wav){wav=Buffer.from(await speak(text,voice,tone));meta=null}
      // The saved transcript is reused. Groq is asked again only if the earlier request failed.
      if(!meta?.synced&&!meta?.heard){
        let decoded
        try{decoded=parseWav(wav)}catch(e){throw new ApiError(502,'EasyVoice returned unreadable audio: '+e.message)}
        const duration=decoded.samples.length/decoded.sampleRate
        let heard=null,warning=''
        try{heard=await listen(wav)}catch(e){warning=e.message}
        const {words,matched}=align(text,heard??[],duration)
        meta={id,text,voice,direction:tone,duration,words,synced:matched>=.5,heard,warning,ttsProvider:'EasyVoice',sttModel:STT_MODEL,created:new Date().toISOString()}
        await mkdir(cacheDir,{recursive:true})
        await writeFile(wavFile,wav)
        await writeFile(metaFile,JSON.stringify(meta,null,2))
      }
      return {...meta,audio:'data:audio/wav;base64,'+Buffer.from(wav).toString('base64')}
    }
  }
}
