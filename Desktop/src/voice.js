// Voiceover helpers shared by the server and the editor: WAV reading, word timing and mixing.
// EasyVoice voices available to free keys (American and British English).
export const VOICES=['af_heart','af_bella','af_aoede','af_nova','af_sky','am_adam','am_eric','am_michael','bf_emma','bm_daniel']
export const TONES=['neutral','warm','bright','bass']
export const LEAD=.2   // seconds of picture before a shot's voice starts

export function parseWav(bytes){
  const data=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes)
  const view=new DataView(data.buffer,data.byteOffset,data.byteLength)
  const tag=at=>String.fromCharCode(...data.subarray(at,at+4))
  if(data.length<44||tag(0)!=='RIFF'||tag(8)!=='WAVE')throw Error('Not a WAV file')
  let format,channels,sampleRate,bits
  for(let at=12;at+8<=data.length;){
    const id=tag(at),declared=view.getUint32(at+4,true),start=at+8
    // Streamed WAVs may declare an unknown length.
    const size=Math.min(declared,data.length-start)
    if(id==='fmt '){
      format=view.getUint16(start,true);channels=view.getUint16(start+2,true)
      sampleRate=view.getUint32(start+4,true);bits=view.getUint16(start+14,true)
    }else if(id==='data'){
      const float=format===3&&bits===32
      if(!channels||!sampleRate||!(float||bits===16))throw Error('Unsupported WAV encoding')
      const step=channels*bits/8,samples=new Float32Array(Math.floor(size/step))
      for(let i=0;i<samples.length;i++){
        let v=0
        for(let c=0;c<channels;c++){
          const p=start+i*step+c*bits/8
          v+=float?view.getFloat32(p,true):view.getInt16(p,true)/32768
        }
        samples[i]=v/channels
      }
      return {samples,sampleRate}
    }
    at=start+size+(size&1)
  }
  throw Error('WAV has no audio data')
}

const plain=w=>w.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')

// Gives every word of the script a [start,end] time. Words the transcript heard differently
// are spread between their matched neighbours in proportion to their length.
export function align(text,heard,duration){
  const words=text.trim().split(/\s+/),a=words.map(plain),b=heard.map(h=>plain(String(h.word??'')))
  const table=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1))
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--){
    table[i][j]=a[i]&&a[i]===b[j]?table[i+1][j+1]+1:Math.max(table[i+1][j],table[i][j+1])
  }
  const times=new Array(words.length).fill(null)
  let matched=0
  for(let i=0,j=0;i<a.length&&j<b.length;){
    const h=heard[j]
    if(a[i]&&a[i]===b[j]&&table[i][j]===table[i+1][j+1]+1){
      if(Number.isFinite(h.start)&&Number.isFinite(h.end)){times[i]=[h.start,h.end];matched++}
      i++;j++
    }else if(table[i+1][j]>=table[i][j+1])i++
    else j++
  }
  for(let i=0;i<words.length;){
    if(times[i]){i++;continue}
    let j=i
    while(j<words.length&&!times[j])j++
    const from=i?times[i-1][1]:0,to=Math.max(from,j<words.length?times[j][0]:duration)
    const weights=words.slice(i,j).map(w=>w.length+1),sum=weights.reduce((x,y)=>x+y,0)
    for(let k=i,t=from;k<j;k++){
      const end=t+(to-from)*weights[k-i]/sum
      times[k]=[t,end];t=end
    }
    i=j
  }
  const clamp=t=>Math.round(Math.min(duration,Math.max(0,t))*1000)/1000
  return {words:times.map(([s,e])=>[clamp(s),clamp(e)]),matched:matched/words.length}
}

// A voice belongs to the exact caption it was generated from; edited lines go silent until regenerated.
export const activeVoice=shot=>shot.voice&&shot.voice.text===shot.line.trim()?shot.voice:null

export function spokenIndex(voice,local){
  let index=0
  for(let i=0;i<voice.words.length;i++)if(voice.words[i][0]<=local-LEAD)index=i
  return index
}

const decoded=new Map()
function clipSamples(id,dataUrl,rate){
  const key=id+'@'+rate
  if(!decoded.has(key)){
    const binary=atob(dataUrl.slice(dataUrl.indexOf(',')+1))
    const {samples,sampleRate}=parseWav(Uint8Array.from(binary,c=>c.charCodeAt(0)))
    const out=new Float32Array(Math.floor(samples.length*rate/sampleRate))
    for(let i=0;i<out.length;i++){
      const p=i*sampleRate/rate,n=Math.floor(p),f=p-n
      out[i]=samples[n]*(1-f)+(samples[n+1]??samples[n])*f
    }
    decoded.set(key,out)
  }
  return decoded.get(key)
}

// Lays each shot's voice over the soundtrack and lowers the ambience underneath it.
export function mixVoices(track,project,rate){
  let start=0
  for(const shot of project.shots){
    const voice=activeVoice(shot),url=voice&&project.clips?.[voice.clip]
    if(url){
      const clip=clipSamples(voice.clip,url,rate)
      const from=Math.round((start+LEAD)*rate),to=Math.min(track.length,Math.round((start+shot.duration)*rate))
      const ramp=rate*.15
      for(let n=Math.max(0,from-ramp|0);n<to;n++){
        const i=n-from
        const near=i<0?1+i/ramp:i>clip.length?Math.max(0,1-(i-clip.length)/ramp):1
        const edge=Math.min(1,(to-n)/(rate*.02))
        track[n]=Math.max(-1,Math.min(1,track[n]*(1-.65*near)+(i>=0&&i<clip.length?clip[i]*.95*edge:0)))
      }
    }
    start+=shot.duration
  }
  return track
}
