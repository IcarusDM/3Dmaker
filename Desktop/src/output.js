// Audio synthesis and video export. The soundtrack is procedural (no recordings or AI):
// the same project always produces the same samples, so preview and export match.
import {credits,duration} from './director.js'
import {mixVoices} from './voice.js'
import {seed} from './scenery.js'

// Scene ambience with any voiceover mixed on top.
export function makeAudio(project,sampleRate){
  return mixVoices(ambience(project,sampleRate),project,sampleRate)
}
function ambience(project,sampleRate){
  if(project.scene==='traffic')return roadAudio(project,sampleRate)
  if(project.scene==='set')return clearingAudio(project,sampleRate)
  const out=new Float32Array(Math.ceil(duration(project)*sampleRate))
  const rand=seed((project.seed+1)>>>0)
  const noise=()=>rand()*2-1
  const TAU=Math.PI*2
  const smooth=hz=>1-Math.exp(-TAU*hz/sampleRate)
  const kWater=smooth(520),kDeep=smooth(170),kWind=smooth(1300),kLow=smooth(240)
  let water=0,deep=0,windHi=0,windLo=0,motor=0,start=0,offset=0
  for(const [index,shot] of project.shots.entries()){
    start+=shot.duration
    const end=index===project.shots.length-1?out.length:Math.min(out.length,Math.round(start*sampleRate))
    const length=end-offset,sub=shot.camera==='Below water'
    const chirps=[]
    if(shot.birds&&!sub)for(let t=.4+rand();t<shot.duration-.3;t+=1.1+rand()*2.2)chirps.push({t,f:2100+rand()*1300,a:.025+rand()*.035})
    const bubbles=[]
    if(sub)for(let t=.15;t<shot.duration-.1;t+=.09+rand()*.35)bubbles.push({t,f:320+rand()*520,a:.02+rand()*.05})
    for(let i=0;i<length;i++){
      const n=offset+i,T=n/sampleRate,local=i/sampleRate
      const x=noise()
      water+=kWater*(x-water);deep+=kDeep*(x-deep)
      windHi+=kWind*(x-windHi);windLo+=kLow*(x-windLo)
      const swell=.62+.38*Math.sin(TAU*.27*T+Math.sin(T*.9))
      let v=sub?deep*.75:water*.2*swell*(.55+shot.wind*.35)
      if(!sub)v+=(windHi-windLo)*.055*shot.wind*(.6+.4*Math.sin(TAU*.11*T+2))
      if(Math.abs(shot.travel)>.05){
        motor+=TAU*(46+Math.min(8,Math.abs(shot.travel))*4)/sampleRate
        const pulse=Math.sin(motor)+.45*Math.sin(motor*2)+.2*Math.sin(motor*3.02)
        v+=pulse*(sub?.022:.034)*(.8+.2*Math.sin(TAU*7*T))
      }
      for(const c of chirps){
        const d=local-c.t
        if(d>0&&d<.16)v+=Math.sin(TAU*(c.f*d+2600*d*d))*c.a*Math.sin(Math.PI*d/.16)
      }
      for(const b of bubbles){
        const d=local-b.t
        if(d>0&&d<.08)v+=Math.sin(TAU*(b.f*d+2200*d*d))*b.a*Math.sin(Math.PI*d/.08)
      }
      // A rising-then-falling whoosh marks a fade transition.
      if(index&&shot.transition==='Fade'&&local<.6)v+=(windHi-deep)*.3*Math.sin(Math.PI*local/.6)
      const edge=Math.min(1,i/(sampleRate*.025),(length-1-i)/(sampleRate*.025))
      const master=Math.min(1,T/.35,(out.length-1-n)/(sampleRate*.5))
      out[n]=Math.tanh(v*1.35*Math.max(0,edge)*Math.max(0,master))
    }
    offset=end
  }
  return out
}

// Road soundtrack: tyre rumble, the hero's engine, idling and horns in the jam, gravel crunch and birds.
function roadAudio(project,sampleRate){
  const out=new Float32Array(Math.ceil(duration(project)*sampleRate))
  const rand=seed((project.seed+2)>>>0)
  const noise=()=>rand()*2-1
  const TAU=Math.PI*2
  const smooth=hz=>1-Math.exp(-TAU*hz/sampleRate)
  const kRoad=smooth(260),kAir=smooth(1500),kGrit=smooth(3200)
  let road=0,air=0,grit=0,motor=0,start=0,offset=0
  for(const [index,shot] of project.shots.entries()){
    start+=shot.duration
    const end=index===project.shots.length-1?out.length:Math.min(out.length,Math.round(start*sampleRate))
    const length=end-offset,far=shot.camera==='Route map'||shot.camera==='Overhead'
    const jammed=shot.at<.4,speed=Math.min(1,Math.abs(shot.travel)*5)
    const horns=[],chirps=[]
    if(jammed)for(let t=.3+rand()*1.2;t<shot.duration-.5;t+=1.4+rand()*2.4)horns.push({t,f:310+rand()*150,a:.035+rand()*.035,d:.16+rand()*.22})
    if(shot.birds&&!far)for(let t=.5+rand();t<shot.duration-.3;t+=1.6+rand()*2.6)chirps.push({t,f:2200+rand()*1100,a:.02+rand()*.025})
    for(let i=0;i<length;i++){
      const n=offset+i,T=n/sampleRate,local=i/sampleRate,x=noise()
      road+=kRoad*(x-road);air+=kAir*(x-air);grit+=kGrit*(x-grit)
      let v=road*(.24+.2*speed)+(air-road)*.035*(.6+.4*Math.sin(TAU*.13*T))
      motor+=TAU*(52+speed*44)/sampleRate
      v+=(Math.sin(motor)+.5*Math.sin(motor*2.01)+.25*Math.sin(motor*3))*(far?.022:.042)*(.8+.2*Math.sin(TAU*(9+speed*8)*T))
      if(!jammed&&speed>0&&rand()<.004)v+=(grit-air)*.5*speed
      for(const h of horns){
        const d=local-h.t
        if(d>0&&d<h.d)v+=(Math.sin(TAU*h.f*d)+Math.sin(TAU*h.f*1.26*d))*h.a*Math.min(1,d*60,(h.d-d)*60)
      }
      for(const c of chirps){
        const d=local-c.t
        if(d>0&&d<.14)v+=Math.sin(TAU*(c.f*d+2400*d*d))*c.a*Math.sin(Math.PI*d/.14)
      }
      // Two soft notes announce the route map.
      if(shot.camera==='Route map')for(const [at,f] of [[.1,660],[.32,880]]){
        const d=local-at
        if(d>0&&d<.5)v+=Math.sin(TAU*f*d)*.08*Math.exp(-d*9)*Math.min(1,d*200)
      }
      if(index&&shot.transition==='Fade'&&local<.6)v+=(air-road)*.3*Math.sin(Math.PI*local/.6)
      const edge=Math.min(1,i/(sampleRate*.025),(length-1-i)/(sampleRate*.025))
      const master=Math.min(1,T/.35,(out.length-1-n)/(sampleRate*.5))
      out[n]=Math.tanh(v*1.35*Math.max(0,edge)*Math.max(0,master))
    }
    offset=end
  }
  return out
}

export function wav(samples,sampleRate){
  const bytes=new ArrayBuffer(44+samples.length*2),view=new DataView(bytes)
  const text=(at,s)=>{for(let i=0;i<s.length;i++)view.setUint8(at+i,s.charCodeAt(i))}
  text(0,'RIFF');view.setUint32(4,36+samples.length*2,true);text(8,'WAVE');text(12,'fmt ')
  view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true)
  view.setUint32(24,sampleRate,true);view.setUint32(28,sampleRate*2,true)
  view.setUint16(32,2,true);view.setUint16(34,16,true);text(36,'data');view.setUint32(40,samples.length*2,true)
  for(let i=0;i<samples.length;i++)view.setInt16(44+i*2,Math.max(-1,Math.min(1,samples[i]))*32767,true)
  return new Blob([bytes],{type:'audio/wav'})
}

const recorderTypes=[
  ['video/mp4;codecs=avc1.640028,mp4a.40.2','MP4 (browser recording)','mp4'],
  ['video/webm;codecs=vp9,opus','WebM VP9 (browser recording)','webm'],
  ['video/webm','WebM (browser recording)','webm']
]
export function exportFormats(desktop){
  if(desktop)return [{id:'mp4',label:'MP4 · H.264 + AAC'}]
  if(typeof MediaRecorder==='undefined')return []
  return recorderTypes.filter(([type])=>MediaRecorder.isTypeSupported(type)).map(([id,label,ext])=>({id,label,ext}))
}

function compositor(canvas,captions,width,height){
  const out=document.createElement('canvas')
  out.width=width;out.height=height
  const ctx=out.getContext('2d',{alpha:false})
  return {out,compose(){ctx.drawImage(canvas,0,0,width,height);ctx.drawImage(captions,0,0,width,height)}}
}
const aborted=()=>new DOMException('Export cancelled','AbortError')

export async function exportVideo(options){
  return options.format==='mp4'?encodeOnServer(options):record(options)
}

async function api(path,init){
  const res=await fetch(path,init)
  const data=await res.json().catch(()=>({}))
  if(!res.ok)throw Error(data.error||'Server error '+res.status)
  return data
}

// CPU levels: share of cores for FFmpeg, and the fraction of time the frame loop may be busy.
export const CPU_LEVELS={low:{threads:.3,duty:.5},balanced:{threads:.5,duty:.85},full:{threads:1,duty:1}}
const sleep=ms=>new Promise(ok=>setTimeout(ok,ms))
async function encodeOnServer({project,render,canvas,captions,width,height,fps,name,signal,onProgress,cpu='balanced'}){
  const level=CPU_LEVELS[cpu]??CPU_LEVELS.balanced
  const frames=Math.max(1,Math.round(duration(project)*fps))
  const {id}=await api('api/export',{method:'POST',body:JSON.stringify({width,height,fps,frames,name,sound:!!project.sound,cpu:level.threads,credits:credits(project).join('\n')}),signal})
  try{
    if(project.sound){
      onProgress(0,'Synthesizing audio…')
      await api('api/export/'+id+'/audio',{method:'POST',body:wav(makeAudio(project,48000),48000),signal})
    }
    const {out,compose}=compositor(canvas,captions,width,height)
    for(let i=0;i<frames;i++){
      if(signal.aborted)throw aborted()
      const began=performance.now()
      render(i/fps,width,height)
      compose()
      const jpeg=await new Promise(ok=>out.toBlob(ok,'image/jpeg',.95))
      if(!jpeg)throw Error('Could not read the rendered frame')
      await api('api/export/'+id+'/frame?n='+i,{method:'POST',body:jpeg,signal})
      onProgress((i+1)/frames*.97,'Rendering frame '+(i+1)+' of '+frames)
      // Rest between frames so the export does not take the whole processor.
      if(level.duty<1)await sleep((performance.now()-began)*(1/level.duty-1))
    }
    onProgress(.98,'Encoding MP4…')
    return await api('api/export/'+id+'/finish',{method:'POST',signal})
  }catch(e){
    await fetch('api/export/'+id,{method:'DELETE'}).catch(()=>{})
    throw e
  }
}

// Static web deployment: record the preview in real time.
async function record({project,render,canvas,captions,width,height,fps,format,name,signal,onProgress}){
  const {out,compose}=compositor(canvas,captions,width,height)
  const total=duration(project)
  render(0,width,height);compose()
  const stream=out.captureStream(fps)
  let audio,source
  try{
    if(project.sound){
      audio=new AudioContext()
      await audio.resume()
      const data=makeAudio(project,audio.sampleRate)
      const buffer=audio.createBuffer(1,data.length,audio.sampleRate)
      buffer.copyToChannel(data,0)
      source=audio.createBufferSource()
      source.buffer=buffer
      const sink=audio.createMediaStreamDestination()
      source.connect(sink)
      stream.addTrack(sink.stream.getAudioTracks()[0])
    }
    const recorder=new MediaRecorder(stream,{mimeType:format,videoBitsPerSecond:10_000_000})
    const chunks=[]
    recorder.ondataavailable=e=>e.data.size&&chunks.push(e.data)
    const stopped=new Promise((ok,fail)=>{recorder.onstop=ok;recorder.onerror=e=>fail(e.error||Error('Recording failed'))})
    recorder.start(500)
    source?.start()
    const began=performance.now()
    await new Promise((ok,fail)=>{
      const step=()=>{
        if(signal.aborted){recorder.stop();return fail(aborted())}
        const t=(performance.now()-began)/1000
        if(t>=total)return ok()
        render(t,width,height);compose()
        onProgress(t/total,'Recording '+t.toFixed(1)+' of '+total.toFixed(1)+' s')
        requestAnimationFrame(step)
      }
      step()
    })
    recorder.stop()
    await stopped
    const ext=format.startsWith('video/mp4')?'mp4':'webm'
    return {blob:new Blob(chunks,{type:format.split(';')[0]}),name:name+'.'+ext}
  }finally{
    stream.getTracks().forEach(t=>t.stop())
    await audio?.close()
  }
}

// Clearing soundtrack: a soft breeze, crickets at night or birds by day, and crackle once a fire is on set.
function clearingAudio(project,sampleRate){
  const out=new Float32Array(Math.ceil(duration(project)*sampleRate))
  const rand=seed((project.seed+3)>>>0),TAU=Math.PI*2
  const k=1-Math.exp(-TAU*420/sampleRate)
  let breeze=0,pop=0,n=0
  for(const shot of project.shots){
    const length=Math.round(shot.duration*sampleRate),night=shot.light==='Moonlight'
    const fire=shot.cast.some(id=>/campfire|fire|torch/.test(id))
    const chirps=[]
    if(!night)for(let t=.4+rand();t<shot.duration-.3;t+=1+rand()*2)chirps.push({t,f:2000+rand()*1400,a:.03+rand()*.03})
    for(let i=0;i<length&&n<out.length;i++,n++){
      const T=n/sampleRate,local=i/sampleRate,x=rand()*2-1
      breeze+=k*(x-breeze)
      let v=breeze*.09*(.7+.3*Math.sin(TAU*.13*T))
      if(night&&(T*1.7)%1<.45)v+=Math.sin(TAU*4100*T)*(Math.sin(TAU*31*T)>0?.012:0)
      if(fire){
        if(rand()<9/sampleRate)pop=.16+rand()*.2
        pop*=1-Math.min(1,260/sampleRate)
        v+=x*pop+breeze*.05
      }
      for(const c of chirps){
        const d=local-c.t
        if(d>0&&d<.16)v+=Math.sin(TAU*(c.f*d+2500*d*d))*c.a*Math.sin(Math.PI*d/.16)
      }
      out[n]=Math.tanh(v*1.4*Math.min(1,T/.35,(out.length-1-n)/(sampleRate*.5)))
    }
  }
  return out
}
