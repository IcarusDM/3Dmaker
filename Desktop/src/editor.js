import {createIcons,PanelsTopLeft,LayoutList,Layers,Plus,Library,BookOpen,Box,Mountain,Camera,ChevronDown,ChevronRight,Sparkles,Save,Upload,CloudCheck,Undo2,Redo2,Video,RectangleHorizontal,Orbit,Scan,Maximize,SkipBack,SkipForward,Play,Pause,Repeat2,Volume2,VolumeX,SlidersHorizontal,PanelRightClose,PanelRightOpen,Scissors,Copy,Trash2,Minus,FoldHorizontal,AudioLines,Type,Clapperboard,Eye,EyeOff,Film,Sun,Move3d,Sunset,Wind,Settings2,Waves,Palette,ArrowUp,ArrowDown,RotateCcw,FolderOpen,Download,FilePlus,Image,FileCode2,GripVertical} from 'lucide'
import {newStage} from './stage.js'
import {newOnePrompt} from './oneprompt.js'
import {drawTitleCard,drawCallout} from './overlays.js'
import {duration,timing,compile,validate,sceneOf,anglesFor,vehicles,credits} from './director.js'
import {newTestMode} from './testmode.js'
import {makeAudio,exportVideo,exportFormats} from './output.js'
import {VOICES,TONES,LEAD,activeVoice,spokenIndex} from './voice.js'
const icons={PanelsTopLeft,LayoutList,Layers,Plus,Library,BookOpen,Box,Mountain,Camera,ChevronDown,ChevronRight,Sparkles,Save,Upload,CloudCheck,Undo2,Redo2,Video,RectangleHorizontal,Orbit,Scan,Maximize,SkipBack,SkipForward,Play,Pause,Repeat2,Volume2,VolumeX,SlidersHorizontal,PanelRightClose,PanelRightOpen,Scissors,Copy,Trash2,Minus,FoldHorizontal,AudioLines,Type,Clapperboard,Eye,EyeOff,Film,Sun,Move3d,Sunset,Wind,Settings2,Waves,Palette,ArrowUp,ArrowDown,RotateCcw,FolderOpen,Download,FilePlus,Image,FileCode2,GripVertical}
const $=id=>document.getElementById(id)
const icon=name=>'<i data-lucide="'+name+'"></i>'
const paint=()=>createIcons({icons})
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=n=>String(n).padStart(2,'0')
const tc=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))+'.'+pad(Math.floor(t*100+.001)%100)
const uid=()=>crypto.randomUUID()
const opts=(arr,v)=>arr.map(x=>'<option '+(x===v?'selected':'')+'>'+x+'</option>').join('')
const set=(id,html)=>$(id).innerHTML=html
const click=(id,fn)=>$(id).onclick=fn
let bases,desktop,project,catalog=[],tab='Scene',section='Shots',time=0,selected=0,playing=false,looping=true,rate=1
let stage,toastID,toastNode,raf=0,playingSince,exporting=false,db
const history=[],future=[],images={}
const shot=()=>project.shots[selected]
const startOf=i=>project.shots.slice(0,i).reduce((t,s)=>t+s.duration,0)
const current=()=>timing(project,time)
const starter=()=>bases[sceneOf(project)]
const traffic=()=>sceneOf(project)==='traffic'
const modelSet=()=>sceneOf(project)==='set'
const angles=()=>anglesFor(project)
const total=()=>duration(project)
// Test mode: tester is the command channel, and held keeps "Doing …" in the toast while a command works.
let tester,held=''
const silent=()=>!!desktop?.test
function hold(text){
  held=''
  if(text){say(text,true);clearTimeout(toastID);held=text}
}
// quiet: the bubble itself, which is not an event worth reporting.
function say(msg,quiet){
  clearTimeout(toastID)
  // One element, moved into the open dialog so messages are not hidden behind it.
  toastNode??=$('toast')
  ;($('modal').open?$('modal'):document.body).append(toastNode)
  toastNode.hidden=false;toastNode.textContent=held?held+' — '+msg:msg
  if(!quiet)tester?.said(String(msg))
  // Long messages, errors mostly, stay long enough to read.
  if(!held)toastID=setTimeout(()=>toastNode.hidden=true,Math.max(3000,String(msg).length*70))
}
function dialog(title,body,action,fn){
  const modal=$('modal')
  modal.className=''
  modal.innerHTML='<h2>'+title+'</h2>'+body+'<div class=row><div class=push></div><button class=outline id=cancel>Cancel</button><button class=primary id=accept>'+action+'</button></div>'
  click('cancel',()=>modal.close())
  click('accept',async()=>{
    $('accept').disabled=true
    try{await fn();modal.close()}catch(e){say(e.message);$('accept').disabled=false}
  })
  paint();modal.showModal()
}
function menu(anchor,items){
  const m=$('menu'),rect=anchor.getBoundingClientRect()
  m.replaceChildren()
  for(const [label,fn] of items){
    const b=document.createElement('button')
    b.textContent=label
    b.onclick=()=>{m.hidden=true;fn()}
    m.append(b)
  }
  m.hidden=false
  m.style.left=Math.max(5,Math.min(innerWidth-m.offsetWidth-8,rect.left))+'px'
  m.style.top=Math.min(innerHeight-m.offsetHeight-10,rect.bottom+6)+'px'
}
document.addEventListener('pointerdown',e=>{if(!$('menu').contains(e.target))$('menu').hidden=true})
function download(blob,name){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function safeName(){
  return project.title.replace(/[^\w -]/g,'').trim().slice(0,65)||'3DMaker'
}
const json=()=>JSON.stringify(project,null,2)
function storage(){
  return new Promise((ok,fail)=>{
    const req=indexedDB.open('3DMaker-Studio',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('studio')
    req.onsuccess=()=>{db=req.result;ok()}
    req.onerror=()=>fail(req.error)
  })
}
function record(key,value){
  return new Promise((ok,fail)=>{
    const tx=db.transaction('studio',value?'readwrite':'readonly')
    const store=tx.objectStore('studio')
    const req=value?store.put(value,key):store.get(key)
    tx.oncomplete=()=>ok(req.result)
    tx.onabort=()=>fail(tx.error)
  })
}
function autosave(){
  if(!db)return
  $('saved').lastElementChild.textContent='Saving…'
  record(silent()?'test':'last',project).then(()=>$('saved').lastElementChild.textContent='Saved locally').catch(()=>$('saved').lastElementChild.textContent='Save to file')
}
async function save(){
  project.id??=uid()
  autosave()
  if(desktop){
    const res=await fetch('api/save',{method:'POST',body:json()})
    if(!res.ok)throw Error('Could not save the project')
    say('Saved · '+(await res.json()).path)
  }else download(new Blob([json()],{type:'application/json'}),safeName()+'.maker')
}
function remember(){
  history.push([project,selected,time])
  if(history.length>45)history.shift()
  future.length=0
  project={...project,shots:project.shots.map(s=>({...s}))}
}
function undo(from,to){
  if(!from.length)return
  pause()
  to.push([project,selected,time])
  ;[project,selected,time]=from.pop()
  changed()
}
function changed(){
  autosave()
  renderUI()
  paintFrame()
  tester?.changed()
}
function edit(fn){
  pause()
  remember()
  fn()
  changed()
}
function replaceProject(p){
  validate(p)
  edit(()=>{project=p;selected=0;time=0;tab='Scene';section='Shots'})
}
function setAspect(aspect){edit(()=>project.aspect=aspect)}
function updateShot(values){
  edit(()=>Object.assign(shot(),values))
}
// A faded shot starts black, so selecting it jumps just past the fade.
const preview=i=>{
  const s=project.shots[i]
  return startOf(i)+(s.camera==='Route map'?s.duration*.8:s.title||s.callout?Math.min(1,s.duration/2):s.transition==='Fade'?s.duration*.15:.01)
}
function selectShot(i,at){
  selected=Math.max(0,Math.min(i,project.shots.length-1))
  time=at??startOf(selected)
  renderUI()
  paintFrame()
}
function duplicate(split=false){
  if(project.shots.length>=20)return say('This prototype supports 20 shots per project')
  const local=time-startOf(selected)
  if(split&&activeVoice(shot())&&local<shot().voice.duration+LEAD)return say('Split after the voiceover ends, or edit the caption first.')
  if(split&&(local<.5||shot().duration-local<.5))return say('Leave at least half a second on both sides of the cut.')
  edit(()=>{
    const next={...shot(),id:uid(),name:shot().name+' copy'}
    if(split){
      const path=traffic()?'at':'x'
      const mid=shot()[path]+(local/shot().duration-.5)*shot().travel
      next.duration=shot().duration-local
      next.travel=shot().travel*next.duration/shot().duration
      next[path]=mid+next.travel/2
      shot().duration=local
      shot().travel-=next.travel
      shot()[path]=mid-shot().travel/2
      next.transition='Cut'
      next.title=''
      delete next.voice
    }
    project.shots.splice(++selected,0,next)
    time=startOf(selected)
  })
}
function move(delta){
  const j=selected+delta
  if(!project.shots[j])return
  edit(()=>{
    const [s]=project.shots.splice(selected,1)
    project.shots.splice(j,0,s)
    selected=j;time=startOf(j)
  })
}
const dims=(aspect,long)=>aspect==='16:9'?[long,Math.round(long*9/16)]:aspect==='9:16'?[Math.round(long*9/16),long]:[long,long]
function fit(){
  const stageBox=$('stage').getBoundingClientRect()
  const [x,y]=dims(project.aspect,1920)
  const scale=Math.min(stageBox.width/x,stageBox.height/y)
  $('frame').style.width=x*scale+'px';$('frame').style.height=y*scale+'px'
}
function drawCaption(ctx,shot,progress,w,h){
  ctx.clearRect(0,0,w,h)
  const local=progress*shot.duration
  if(shot.title)drawTitleCard(ctx,shot.title,local,shot.duration,shot.emphasis,w,h)
  if(shot.callout)drawCallout(ctx,shot.callout,shot.calloutX??.5,shot.calloutY??.5,local,shot.emphasis,w,h)
  const words=shot.line.trim().split(/\s+/)
  if(shot.captions&&shot.line.trim()){
    const size=Math.min(w*.061,h*.054)
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round'
    ctx.font='900 '+size+'px DM,Arial'
    const rows=['']
    for(const word of words){
      if(ctx.measureText(rows.at(-1)+word).width>w*.81&&rows.at(-1))rows.push('')
      rows[rows.length-1]+=word+' '
    }
    // With a voiceover the highlight follows the spoken words; otherwise it is spread over the shot.
    const voice=activeVoice(shot)
    const idx=voice?spokenIndex(voice,progress*shot.duration):Math.min(words.length-1,Math.floor(progress*words.length))
    let n=0,y=h*.856-(rows.length-1)*size*.6
    const row=rows.find(r=>{n+=r.trim().split(' ').length;return n>idx})
    const lines=rows.length>2?[row]:rows
    let k=rows.length>2?n-row.trim().split(' ').length:0
    if(lines.length===1)y=h*.856
    for(const r of lines){
      const each=r.trim().split(' '),scale=Math.min(1,.86*w/ctx.measureText(r.trim()).width)
      ctx.save()
      ctx.translate(w*.5,y)
      ctx.scale(scale,1)
      let x=-ctx.measureText(r.trim()).width*.5
      for(const word of each){
        const glyph=ctx.measureText(word).width
        const active=k===idx
        ctx.shadowColor='#000b';ctx.shadowBlur=size*.16;ctx.shadowOffsetY=size*.055
        ctx.lineWidth=size*.117;ctx.strokeStyle='#13151c'
        ctx.strokeText(word,x+glyph/2,0)
        ctx.shadowColor='transparent'
        ctx.fillStyle=active?shot.emphasis:'white'
        ctx.fillText(word,x+glyph/2,0)
        x+=glyph+ctx.measureText(' ').width;k++
      }
      ctx.restore();y+=size*1.18
    }
  }
  if(shot.transition==='Fade'&&progress<.14){
    ctx.fillStyle='rgba(7,9,14,'+(1-progress/.14)+')'
    ctx.fillRect(0,0,w,h)
  }
}
function render(t,w,h){
  const {shot:s,progress}=timing(project,t)
  stage.draw(s,progress,t,w,h)
  const sub=$('subtitles')
  if(sub.width!==w||sub.height!==h){sub.width=w;sub.height=h}
  drawCaption(sub.getContext('2d'),s,progress,w,h)
}
function paintFrame(){
  if(!stage||exporting)return
  const frame=$('frame')
  const scale=Math.min(2,window.devicePixelRatio*1.25,1500/Math.max(frame.clientWidth,frame.clientHeight))
  render(time,Math.max(2,Math.round(frame.clientWidth*scale)),Math.max(2,Math.round(frame.clientHeight*scale)))
  updateClock()
}
function updateClock(){
  $('now').textContent=tc(time)
  const needle=$('needle')
  if(needle)needle.style.left='min(calc(100% - 2px),'+100*time/total()+'%)'
  if(playing&&needle){
    const sc=$('scroller'),pos=time/total()*$('strip').clientWidth
    if(pos>sc.scrollLeft+sc.clientWidth||pos<sc.scrollLeft)sc.scrollLeft=pos-20
  }
}
function thumb(s,i,light){
  const preview={...s,light:light||s.light}
  // Text-only edits keep the cached picture.
  const {id,name,line,title,callout,calloutX,calloutY,captions,emphasis,transition,duration:length,...look}=preview
  const key=JSON.stringify([look,sceneOf(project),project.seed,project.trees,project.model?.name,i])
  if(!images[key]){
    stage.draw(preview,.5,i+1,224,126)
    images[key]=$('view').toDataURL('image/jpeg',.86)
  }
  return images[key]
}
let audio,source
function stopAudio(){
  if(source){source.stop();source=null}
}
function startAudio(){
  stopAudio()
  if(!project.sound||!playing||silent())return
  audio??=new AudioContext()
  audio.resume()
  const data=makeAudio(project,audio.sampleRate)
  const buf=audio.createBuffer(1,data.length,audio.sampleRate)
  buf.copyToChannel(data,0)
  source=audio.createBufferSource()
  source.buffer=buf;source.playbackRate.value=rate
  source.connect(audio.destination)
  source.start(0,time)
}
function pause(){
  playing=false
  cancelAnimationFrame(raf)
  stopAudio()
  set('play',icon('play'));paint()
}
function play(){
  if(playing){pause();return}
  if(time>=total())time=0
  playing=true
  set('play',icon('pause'));paint()
  playingSince=performance.now()-time*1000/rate
  startAudio()
  let shown=-1
  function frame(t){
    time=Math.max(0,(t-playingSince)*rate/1000)
    if(time>=total()){
      if(looping){time=time%total();playingSince=t-time*1000/rate;startAudio()}
      else{time=total();pause()}
    }
    const i=current().index
    if(selected!==i){selected=i;renderUI()}
    // Redraw only when the 24 fps video frame changes; high refresh displays would otherwise render 6x as often.
    const next=Math.floor(time*24)
    if(next!==shown||!playing){shown=next;paintFrame()}
    if(playing)raf=requestAnimationFrame(frame)
  }
  raf=requestAnimationFrame(frame)
}
function seek(t,focus=false){
  pause()
  time=Math.max(0,Math.min(total(),t))
  const i=current().index
  if(i!==selected||focus){selected=i;renderUI()}
  paintFrame()
}
// [label, starter shot shown as the picture, camera applied to the current shot]
const shotPresets={
  harbor:[['Harbor launch',1,'Tracking'],['Island beacon',3,'Beacon'],['Water cutaway',2,'Below water'],['Pine channel',0,'Wide']],
  set:[],
  traffic:[['Stuck in the jam',0,'Tracking'],['The turn-off',2,'Roadside'],['Route map',3,'Route map'],['Arrival',6,'Destination']]
}
function sections(){
  set('sections',['Shots','Script','Assets'].map((s,i)=>'<button data-section="'+s+'" class="'+(section===s?'on':'')+'">'+icon(['clapperboard','book-open','layers'][i])+s+'</button>').join(''))
  $('sections').querySelectorAll('button').forEach(b=>b.onclick=()=>{section=b.dataset.section;sidebar();paintFrame()})
}
function librarySection(type,title){
  const rows=catalog.filter(a=>a.type===type)
  if(!rows.length)return ''
  return '<div class=headerline><strong>'+title+'</strong></div>'+rows.map(a=>'<button class=asset data-library="'+escape(a.id)+'">'+(a.preview?'<img alt="" src="library/'+escape(a.preview)+'">':icon('film'))+escape(a.name)+'</button>').join('')
}
async function useAsset(asset){
  const res=await fetch('library/'+asset.path)
  if(!res.ok)throw Error('Missing library file: '+asset.path)
  if(asset.type==='model')loadModel(new File([await res.blob()],asset.path.split('/').pop()))
  else replaceProject(await res.json())
}
let voiceName=VOICES[0],voiceStyle=TONES[0]
function voiceBlock(){
  const s=shot(),voice=activeVoice(s)
  let status=!s.voice?'No voiceover yet.':!voice?'The caption changed, so the old voice is muted. Generate it again.':
    voice.name+' · '+voice.duration.toFixed(1)+' s · '+(voice.synced?'word timing from the audio':'estimated word timing, generate again to retry')
  if(voice&&voice.duration+LEAD>s.duration+.01)status+=' · The shot is too short and cuts the voice off.'
  const controls=desktop?.voice?'<label class=row>Voice<select id=voiceName>'+opts(VOICES,voiceName)+'</select></label>'+
    '<label class=row>Tone<select id=voiceStyle>'+opts(TONES,voiceStyle)+'</select></label>'+
    '<div class=row><button class=outline id=voiceOne>This shot</button><button class=outline id=voiceAll>All shots</button></div>'+
    '<p class=hint>EasyVoice speaks the caption text; Groq listens to the audio to time each word.</p>':
    '<p class=hint>'+(desktop?'Import your EasyVoice key to generate voice.':'Generating voice needs the desktop app. Saved voiceovers still play here.')+'</p>'
  return '<div class=block><h3>'+icon('audio-lines')+'Voiceover</h3><p class=hint>'+escape(status)+'</p>'+controls+(desktop?'<button class="outline wide" id=voiceKey>Import EasyVoice key</button>':'')+'</div>'
}
const services={
  groq:{name:'Groq',hint:'gsk_…',use:'writes scripts and times the spoken words'},
  easyvoice:{name:'EasyVoice',hint:'ev_…',use:'speaks the captions'},
  sketchfab:{name:'Sketchfab',hint:'API token from sketchfab.com/settings/password',use:'downloads the high-quality models',word:'API token'}
}
// Saves a key through the local server. Returns once the server has checked it.
async function saveKey(which,value){
  const res=await fetch('api/key',{method:'POST',body:JSON.stringify({provider:which,key:value})})
  const data=await res.json()
  if(!res.ok)throw Error(data.error||'Could not save the key')
  Object.assign(desktop,data)
}
function keyDialog(which){
  const service=services[which]
  const note={imported:'A key imported here is in use.',environment:'Using the key from your environment variables. A key imported here replaces it.',none:'No key yet.'}[desktop.keys?.[which]]??''
  dialog(service.name+' '+(service.word??'API key'),'<p>'+service.name+' '+service.use+'. '+note+'</p><label>Paste it here<input id=apiKey type=password autocomplete=off spellcheck=false placeholder="'+service.hint+'"></label><p>Saved on this computer only. It is not stored in projects or shown again. Saving an empty box removes the imported key.</p>','Save key',async()=>{
    await saveKey(which,$('apiKey').value)
    renderUI();paintFrame()
    say(desktop.keys[which]==='imported'?service.name+' key saved':'Imported key removed')
  })
}
function bindVoice(){
  if($('voiceKey'))click('voiceKey',()=>keyDialog('easyvoice'))
  if(!$('voiceName'))return
  $('voiceName').onchange=e=>voiceName=e.target.value
  $('voiceStyle').onchange=e=>voiceStyle=e.target.value
  click('voiceOne',()=>voiceShots([selected]))
  click('voiceAll',()=>voiceShots(project.shots.map((s,i)=>i)))
}
async function voiceShots(list){
  pause()
  if(silent())return say('Test mode: voice is off')
  const jobs=list.filter(i=>project.shots[i].line.trim())
  if(!jobs.length)return say('There is no caption text to voice')
  const abort=new AbortController(),modal=$('modal'),done=[]
  let failure=''
  modal.innerHTML='<h2>Generating voiceover</h2><progress id=voiceBar max="'+jobs.length+'" value=0 style="width:100%"></progress><p id=voiceStatus></p><div class=row><div class=push></div><button class=outline id=cancel>Stop</button></div>'
  click('cancel',()=>abort.abort())
  modal.oncancel=e=>e.preventDefault()
  modal.showModal()
  try{
    for(const i of jobs){
      $('voiceStatus').textContent='Shot '+(done.length+1)+' of '+jobs.length+' · rate limits can add a short wait'
      const res=await fetch('api/voice',{method:'POST',signal:abort.signal,body:JSON.stringify({text:project.shots[i].line.trim(),voice:voiceName,direction:voiceStyle})})
      const data=await res.json()
      if(!res.ok)throw Error(data.error||'Voice generation failed')
      done.push({i,data})
      $('voiceBar').value=done.length
    }
  }catch(e){failure=e.name==='AbortError'?'Stopped':e.message}
  modal.oncancel=null
  modal.close()
  if(done.length)edit(()=>{
    const clips={...project.clips}
    for(const {i,data} of done){
      const s=project.shots[i]
      s.voice={clip:data.id,text:data.text,name:data.voice,direction:data.direction,duration:data.duration,words:data.words,synced:data.synced}
      clips[data.id]=data.audio
      s.duration=Math.max(s.duration,Math.min(30,Math.ceil((data.duration+LEAD+.3)*10)/10))
    }
    // Keep only audio that a shot still uses. Undo restores the earlier project with its own audio.
    project.clips=Object.fromEntries(project.shots.filter(s=>s.voice).map(s=>[s.voice.clip,clips[s.voice.clip]]))
    project.sound=true
    time=startOf(selected)
  })
  const unsynced=done.find(d=>!d.data.synced)
  say(failure?done.length+' of '+jobs.length+' voiced · '+failure:unsynced?'Voiced, but word timing is estimated'+(unsynced.data.warning?' · '+unsynced.data.warning:''):'Voiceover added to '+done.length+' shot'+(done.length>1?'s':''))
}
let grabQuery='',grabResults=null
function grab3dSection(){
  if(!desktop)return ''
  const rows=(grabResults??[]).map(m=>'<div class=grab><img alt="" loading=lazy src="api/grab3d/thumb/'+escape(m.slug)+'"><span><strong>'+escape(m.name)+'</strong><small>'+escape(m.license)+' · '+(m.bytes/1048576).toFixed(1)+' MB'+(m.ai?' · AI-assisted':'')+'</small>'+
    '<span><button class=outline data-grab="'+escape(m.slug)+'" data-use=prop title="Place beside the subject in this shot">Add prop</button><button class=outline data-grab="'+escape(m.slug)+'" data-use=subject title="Replace the subject of this shot">Use</button></span></span></div>').join('')
  return '<div class=headerline><strong>Grab3D library</strong></div><form id=grabForm class=grabsearch><input id=grabQuery aria-label="Search Grab3D" maxlength=60 placeholder="barrel, crate, dog…" value="'+escape(grabQuery)+'"><button class=outline>Search</button></form>'+
    rows+(grabResults&&!grabResults.length?'<p class=hint>No matching models.</p>':'')+'<p class=hint>Free CC0 models from grab3d.com. A library of existing models, not a generator.</p>'
}
async function grab3d(path,init){
  const res=await fetch('api/grab3d/'+path,init)
  const data=await res.json().catch(()=>({}))
  if(!res.ok)throw Error(data.error||'Grab3D request failed')
  return data
}
// Adds the models to the project and returns it; shots point at them by slug.
// Models, textures and voices are stored inside the project, and a saved project may be 90 MB.
const BUDGET=75e6
const weight=p=>[...Object.values(p.props??{}).map(a=>a.data),...Object.values(p.clips??{}),p.texture?.data,p.model?.data].reduce((n,d)=>n+(d?.length??0),0)
const propOf=m=>({name:m.name,data:m.data,license:m.license,source:m.page,...(m.author?{author:m.author,licenseUrl:m.licenseUrl??''}:{})})
// Drops models no shot refers to any more. Undo keeps its own copy.
function prune(target){
  const used=new Set([...target.shots.flatMap(s=>[s.prop,...(s.cast??[])]),...Object.values(target.kit??{}).map(m=>m?.id)])
  target.props=Object.fromEntries(Object.entries(target.props??{}).filter(([id])=>used.has(id)))
}
const fits=(target,model)=>!!target.props?.[model.slug]||weight(target)+model.data.length<=BUDGET
function withProp(target,index,model){
  prune(target)
  if(!fits(target,model))return say('The project is full: '+model.name+' is too large to add')
  target.props={...target.props,[model.slug]:propOf(model)}
  if(target.scene!=='set'){target.shots[index].prop=model.slug;return}
  const already=target.shots[index].cast.includes(model.slug)
  if(!already&&target.shots[index].cast.length>=8)return say('A set holds 8 models')
  for(const [i,s] of target.shots.slice(index).entries()){
    if(!s.cast.includes(model.slug)&&s.cast.length<8)s.cast=[...s.cast,model.slug]
    if(!i){s.focus=model.slug;s.enter=!already}
  }
}
function bindGrab3d(){
  if(!$('grabForm'))return
  $('grabForm').onsubmit=async e=>{
    e.preventDefault()
    grabQuery=$('grabQuery').value.trim()
    if(!grabQuery)return
    say('Searching Grab3D…')
    try{grabResults=await grab3d('search?q='+encodeURIComponent(grabQuery));sidebar();paintFrame()}catch(err){say(err.message)}
  }
  $('side').querySelectorAll('[data-grab]').forEach(el=>el.onclick=async()=>{
    el.disabled=true
    try{
      const at=selected,model=await grab3d('model/'+el.dataset.grab)
      if(el.dataset.use==='subject'&&!modelSet()){
        const bytes=await (await fetch(model.data)).blob()
        loadModel(new File([bytes],model.slug+'.glb'),propOf(model))
      }else edit(()=>withProp(project,at,model))
    }catch(err){say(err.message);el.disabled=false}
  })
}
const sourceNames={'shep-model':'3d.shep.bot models','shep-texture':'3d.shep.bot textures','grab3d-texture':'Grab3D textures'}
let sourceKind='shep-model',sourceQuery='',sourceResults=null
function sourcesSection(){
  if(!desktop)return ''
  const texture=sourceKind!=='shep-model'
  const rows=(sourceResults??[]).map((m,i)=>'<div class=grab>'+(m.thumb?'<img alt="" loading=lazy src="api/sources/thumb/'+m.thumb+'">':'')+'<span><strong>'+escape(m.name)+'</strong><small>'+escape(m.license)+' · '+escape(m.provider)+'</small>'+
    '<span><button class=outline data-source="'+i+'">'+(texture?'Use on ground':'Add to shot')+'</button></span></span></div>').join('')
  return '<div class=headerline><strong>More sources</strong></div><form id=sourceForm class=grabsearch><select id=sourceKind aria-label="Source">'+Object.entries(sourceNames).map(([id,label])=>'<option value='+id+(id===sourceKind?' selected':'')+'>'+label+'</option>').join('')+'</select><input id=sourceQuery aria-label="Search sources" maxlength=60 placeholder="rowboat, grass…" value="'+escape(sourceQuery)+'"><button class=outline>Search</button></form>'+
    rows+(sourceResults&&!sourceResults.length?'<p class=hint>Nothing found.</p>':'')+'<p class=hint>Licences differ per asset; check before publishing. Ground textures show in model sets and library-model harbors.</p>'
}
async function fromSources(path){
  const res=await fetch('api/sources/'+path)
  const data=await res.json().catch(()=>({}))
  if(!res.ok)throw Error(data.error||'Source request failed')
  return data
}
function bindSources(){
  if(!$('sourceForm'))return
  $('sourceKind').onchange=()=>{sourceKind=$('sourceKind').value;sourceResults=null;sidebar();paintFrame()}
  $('sourceForm').onsubmit=async e=>{
    e.preventDefault()
    sourceQuery=$('sourceQuery').value.trim()
    say('Searching…')
    try{sourceResults=await fromSources('search?source='+sourceKind+'&q='+encodeURIComponent(sourceQuery));sidebar();paintFrame()}catch(err){say(err.message)}
  }
  $('side').querySelectorAll('[data-source]').forEach(el=>el.onclick=async()=>{
    el.disabled=true
    try{
      const at=selected,pick=sourceResults[el.dataset.source]
      const asset=await fromSources('asset?source='+sourceKind+'&id='+encodeURIComponent(pick.id))
      if(sourceKind!=='shep-model'){
        if(!modelSet()&&!project.kit)say('Saved. This scene has no textured ground to show it.')
        edit(()=>project.texture={name:asset.name,data:asset.data,license:asset.license,source:asset.page})
      }else if(project.kit)say('This scene is already built from a model kit')
      else edit(()=>withProp(project,at,asset))
    }catch(err){say(err.message);el.disabled=false}
  })
}
// High quality mode: free Sketchfab models and Poly Haven textures at 4K.
let highQuality=false,hqKind='model',hqQuery='',hqResults=null
async function sketchfab(path,init){
  const res=await fetch('api/sketchfab/'+path,init)
  const data=await res.json().catch(()=>({}))
  if(!res.ok)throw Error(data.error||'Sketchfab request failed')
  return data
}
const hqToggle=()=>desktop?'<label class=row>High quality assets<input type=checkbox id=hqMode'+(highQuality?' checked':'')+'></label>':''
function hqSection(){
  const texture=hqKind==='texture'
  const rows=(hqResults??[]).map((m,i)=>'<div class=grab><img alt="" loading=lazy src="'+(texture?'api/sources/thumb/'+m.thumb:'api/sketchfab/thumb/'+m.uid)+'"><span><strong>'+escape(m.name)+'</strong><small>'+escape((m.author?m.author+' · ':'')+m.license)+(texture?'':' · '+(m.bytes/1048576).toFixed(1)+' MB'+(m.resolution?' · '+m.resolution+' px':''))+'</small><span>'+
    (texture?'<button class=outline data-hq="'+i+'">Use on ground</button>':'<button class=outline data-hq="'+i+'" data-use=prop title="Place beside the subject in this shot">Add prop</button><button class=outline data-hq="'+i+'" data-use=subject title="Replace the subject of this shot">Use</button>')+'</span></span></div>').join('')
  return '<div class=headerline><strong>High quality</strong></div>'+(desktop.sketchfab?'':'<button class="outline wide" id=hqToken>Add Sketchfab API token</button>')+
    '<form id=hqForm class=grabsearch><select id=hqKind aria-label="Asset type"><option value=model'+(texture?'':' selected')+'>Sketchfab models</option><option value=texture'+(texture?' selected':'')+'>Poly Haven 4K textures</option></select><input id=hqQuery aria-label="Search high quality assets" maxlength=60 placeholder="'+(texture?'grass, sand, snow…':'barrel, tent, dog…')+'" value="'+escape(hqQuery)+'"><button class=outline>Search</button></form>'+
    rows+(hqResults&&!hqResults.length?'<p class=hint>Nothing found.</p>':'')+'<p class=hint>Downloadable models are provided by Sketchfab (CC0 and CC Attribution only). Textures are CC0, powered by Poly Haven. Authors are listed under Asset credits in the project menu.</p>'
}
function bindHq(){
  if($('hqMode'))$('hqMode').onchange=e=>{highQuality=e.target.checked;sidebar();paintFrame()}
  if($('hqToken'))click('hqToken',()=>keyDialog('sketchfab'))
  if(!$('hqForm'))return
  $('hqKind').onchange=()=>{hqKind=$('hqKind').value;hqResults=null;sidebar();paintFrame()}
  $('hqForm').onsubmit=async e=>{
    e.preventDefault()
    hqQuery=$('hqQuery').value.trim()
    say('Searching…')
    try{
      hqResults=hqKind==='texture'?await fromSources('search?source=polyhaven-texture&q='+encodeURIComponent(hqQuery)):await sketchfab('search?q='+encodeURIComponent(hqQuery))
      sidebar();paintFrame()
    }catch(err){say(err.message)}
  }
  $('side').querySelectorAll('[data-hq]').forEach(el=>el.onclick=async()=>{
    el.disabled=true
    try{
      const at=selected,pick=hqResults[el.dataset.hq]
      say('Downloading '+pick.name+'…')
      if(hqKind==='texture'){
        const asset=await fromSources('asset?source=polyhaven-texture&id='+encodeURIComponent(pick.id))
        if(!modelSet()&&!project.kit)say('Saved. This scene has no textured ground to show it.')
        edit(()=>project.texture=propOf(asset))
      }else{
        const model=await sketchfab('model/'+pick.uid)
        if(el.dataset.use==='subject'&&!modelSet()){
          const bytes=await (await fetch(model.data)).blob()
          loadModel(new File([bytes],model.slug+'.glb'),propOf(model))
        }else if(project.kit)say('This scene is already built from a model kit')
        else edit(()=>withProp(project,at,model))
      }
    }catch(err){say(err.message);el.disabled=false}
  })
}
function creditsDialog(){
  const text=credits(project).join('\n')
  dialog('Asset credits','<p>CC Attribution assets must be credited wherever the video is shown. MP4 export writes this list beside the video.</p><textarea rows=10 readonly id=creditText aria-label="Asset credits">'+escape(text||'No downloaded assets are used in this project.')+'</textarea>','Copy',async()=>navigator.clipboard.writeText(text))
}
function sidebar(){
  sections()
  const shots=project.shots
  if(section==='Shots'){
    set('side','<div class=headerline><strong>Storyboard</strong><span class=count>'+shots.length+'</span><div class=push></div><button id=add class=add aria-label="Add shot" title="Add shot">'+icon('plus')+'</button></div>'+
    shots.map((s,i)=>'<button class="shot '+(i===selected?'active':'')+'" data-index="'+i+'" draggable=true><span class=pic><img alt="" src="'+thumb(s,i)+'"><b>'+pad(i+1)+'</b></span><span class=summary><strong>'+escape(s.name)+'</strong><span>'+s.duration.toFixed(1)+'s &nbsp;·&nbsp; '+escape(s.camera)+'</span></span></button>').join('')+
    '<div class="row" style="justify-content:center"><button id=up title="Move shot up" aria-label="Move shot up">'+icon('arrow-up')+'</button><button id=down title="Move shot down" aria-label="Move shot down">'+icon('arrow-down')+'</button></div>')
    click('add',addShot)
    click('up',()=>move(-1));click('down',()=>move(1))
    $('side').querySelectorAll('.shot').forEach(el=>{
      const i=Number(el.dataset.index)
      el.onclick=()=>{pause();selectShot(i,preview(i))}
      el.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i))
      el.ondragover=e=>e.preventDefault()
      el.ondrop=e=>{
        e.preventDefault()
        const from=Number(e.dataTransfer.getData('text/plain'))
        if(Number.isInteger(from)&&shots[from]){selected=from;move(i-from)}
      }
    })
    if(playing)$('side').querySelector('.active')?.scrollIntoView({block:'nearest'})
  }else if(section==='Script'){
    set('side','<div class=headerline><strong>Screenplay</strong></div>'+shots.map((s,i)=>'<label class=slider>'+pad(i+1)+' &nbsp; '+escape(s.name)+'<textarea rows=3 data-i="'+i+'">'+escape(s.line)+'</textarea></label>').join('')+'<p class=hint>Each line is linked to a caption clip.</p>'+(desktop?.voice?'<button class="outline wide" id=voiceScript>'+icon('audio-lines')+'Voice all shots</button>':''))
    if($('voiceScript'))click('voiceScript',()=>voiceShots(project.shots.map((s,i)=>i)))
    $('side').querySelectorAll('textarea').forEach(el=>el.onchange=()=>edit(()=>project.shots[Number(el.dataset.i)].line=el.value.slice(0,220)))
  }else{
    const presets=shotPresets[sceneOf(project)]
    set('side','<div class=headerline><strong>Project library</strong></div><button class="outline wide" id=loadAsset>'+icon('upload')+'Import GLB</button>'+
      presets.map(([label,index],i)=>'<button class=asset data-asset="'+i+'"><img alt="" src="'+thumb({...starter().shots[index],light:shot().light},i)+'">'+label+'</button>').join('')+
      (project.model?'<button class=asset id=custom>'+icon('box')+escape(project.model.name)+'</button>':'')+
      librarySection('template','Templates')+librarySection('model','Saved models')+hqToggle()+(highQuality?hqSection():grab3dSection()+sourcesSection())+
      '<p class=hint>Shot presets restage the current shot. A template replaces the sequence (undo restores it). '+(modelSet()?'Grab3D models join the set from this shot on.':'Models travel along the '+(traffic()?'road route':'boat path')+'.')+'</p>')
    click('loadAsset',()=>$('glb').click())
    bindGrab3d()
    bindSources()
    bindHq()
    $('side').querySelectorAll('[data-library]').forEach(el=>el.onclick=()=>useAsset(catalog.find(a=>a.id===el.dataset.library)).catch(e=>say(e.message)))
    if($('custom'))click('custom',()=>updateShot({subject:'Imported',camera:traffic()?'Tracking':'Wide'}))
    $('side').querySelectorAll('[data-asset]').forEach(el=>el.onclick=()=>{
      const [,index,camera]=presets[el.dataset.asset]
      const from=starter().shots[index]
      updateShot(traffic()?{camera,at:from.at,travel:from.travel,follow:from.follow,followers:from.followers,route:from.route}:{camera,subject:'Launch'})
    })
  }
  paint()
}
function inspector(){
  const s=shot()
  const bind=(key)=>' data-key="'+key+'"'
  const field=(title,body)=>'<label class=row>'+title+body+'</label>'
  const toggle=(key,label)=>field(label,'<input type=checkbox '+bind(key)+(s[key]?' checked':'')+'>')
  const color=(key,label)=>field(label,'<input type=color value="'+s[key]+'"'+bind(key)+'>')
  const drop=(key,label,choices)=>field(label,'<select'+bind(key)+'>'+opts(choices,s[key])+'</select>')
  const slider=(key,label,min,max,step,suffix='')=>'<label class=slider><span>'+label+'<output>'+(s[key]??.5)+suffix+'</output></span><input type=range '+bind(key)+' data-suffix="'+suffix+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+(s[key]??.5)+'"></label>'
  const block=(title,body)=>'<div class=block><h3>'+title+'</h3>'+body+'</div>'
  set('tabs',['Scene','Camera','Captions'].map(t=>'<button class="'+(t===tab?'on':'')+'">'+t+'</button>').join(''))
  for(const b of $('tabs').children)b.onclick=()=>{tab=b.textContent;inspector();paintFrame()}
  const basic=block('Shot '+pad(selected+1)+'<div class=push></div>', '<input aria-label="Shot name" maxlength=44 value="'+escape(s.name)+'" data-key=name>'+
  field('Duration (s)','<input type=number data-key=duration min=.5 max=30 step=.5 value="'+s.duration+'">')+drop('transition','Transition',['Cut','Fade']))
  let content=basic
  const pines=field('Pines','<select id=trees>'+opts(['Bare','Sparse','Natural','Dense'],['Bare','Sparse','Natural','Dense'][project.trees])+'</select>')
  if(tab==='Scene'){
    content+=block(icon('sun')+'Sky & lighting','<div class=lights>'+['Daylight','Sunset','Moonlight'].map(light=>'<button class="swatch '+(light===s.light?'on':'')+'" data-light="'+light+'"><img alt="" src="'+thumb({...starter().shots[0],color:s.color},0,light)+'">'+light+'</button>').join('')+'</div>'+slider('brightness','Exposure',.15,2,.05,'×'))
    if(modelSet()){
      content+=block(icon('box')+'On set',s.cast.map(id=>'<button class="outline wide" data-off="'+escape(id)+'" title="Remove from this and later shots">'+escape(project.props[id].name)+' ✕</button>').join('')||'<p class=hint>No models yet. Add them under Assets.</p>')
      content+=block(icon('mountain')+'Environment',toggle('birds','Fireflies at night')+pines+'<button class="outline wide" id=regen>'+icon('rotate-ccw')+'Regrow forest</button>')
    }else if(traffic()){
      content+=block(icon('box')+'Hero vehicle',drop('subject','Model',project.model?[...vehicles,'Imported']:vehicles)+
        (s.subject!=='Imported'?color('color','Paint'):'')+
        slider('at','Position on route',0,1,.01)+slider('travel','Distance this shot',-.5,.5,.01))
      content+=block(icon('move-3d')+'Traffic & route',slider('followers','Cars queued behind',0,14,1)+toggle('follow','They follow the turn-off')+
        toggle('oncoming','Oncoming traffic')+toggle('route','Highlight route')+color('routeColor','Route color'))
      content+=block(icon('mountain')+'Environment',toggle('birds','Birds')+pines+
        '<button class="outline wide" id=regen>'+icon('rotate-ccw')+'Generate new map</button>')
    }else{
      content+=block(icon('box')+'Subject',drop('subject','Model',project.model?['Launch','Imported']:['Launch'])+
        (s.subject==='Launch'?color('color','Hull paint')+toggle('actor','Pilot'):'')+
        slider('travel','Travel distance',-6,6,.1,' m')+slider('yaw','Rotation',-180,180,1,'°')+
        slider('x','Position X',-4,4,.05)+slider('z','Position Z',-3,4,.05))
      content+=block(icon('mountain')+'Environment',toggle('birds','Birds')+toggle('wake',s.camera==='Below water'?'Flow arrows':'Wake')+slider('wind','Wind',0,3,.1)+
        pines+
        '<button class="outline wide" id=regen>'+icon('rotate-ccw')+'Rebuild shoreline</button>')
    }
  }else if(tab==='Camera'){
    content+=block(icon('video')+'Framing',drop('camera','Angle',angles())+slider('zoom','Zoom',.5,2,.01,'×')+slider('pan','Orbit',-180,180,1,'°')+slider('tilt','Camera height',-2,4,.05,' m'))+
      block('Movement',slider('motion','Dolly in / out',-2,2,.05)+'<p class=hint>Positive values push in. Negative values pull back.</p><button id=neutral class="outline wide">Reset camera</button>')
  }else{
    content+=block(icon('type')+'Animated text',toggle('captions','Show captions')+'<textarea rows=4 aria-label="Caption" maxlength=220 data-key=line>'+escape(s.line)+'</textarea>'+color('emphasis','Active word')+'<p class=hint>Word timing follows the length of the shot.</p><button id=all class="outline wide">Apply style to all shots</button>')+
      voiceBlock()+
      block(icon('clapperboard')+'Overlays','<label>Title card<input data-key=title maxlength=60 placeholder="Intro title" value="'+escape(s.title||'')+'"></label>'+
      '<label class=slider>Callout label<input data-key=callout maxlength=40 placeholder="Explain something" value="'+escape(s.callout||'')+'"></label>'+
      (s.callout?slider('calloutX','Arrow tip across',0,1,.01)+slider('calloutY','Arrow tip down',0,1,.01):''))
  }
  if(tab==='Scene'&&s.prop)content=basic+'<div class=block><h3>'+icon('box')+'Prop</h3><p class=hint>'+escape(project.props[s.prop].name)+'</p><button class="outline wide" id=dropProp>Remove from shot</button></div>'+content.slice(basic.length)
  $('properties').innerHTML=content
  if($('dropProp'))click('dropProp',()=>edit(()=>delete shot().prop))
  $('properties').querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>edit(()=>{
    for(const o of project.shots.slice(selected)){o.cast=o.cast.filter(id=>id!==b.dataset.off);if(o.focus===b.dataset.off)o.focus=''}
  }))
  $('properties').querySelectorAll('[data-key]').forEach(el=>{
    const k=el.dataset.key
    const read=()=>el.type==='checkbox'?el.checked:['number','range'].includes(el.type)?Number(el.value):el.value
    if(['range','color'].includes(el.type))el.oninput=()=>{
      pause()
      if(el.type==='range')el.parentElement.querySelector('output').textContent=el.value+el.dataset.suffix
      const temp={...s,[k]:read()}
      stage.draw(temp,current().progress,time,$('view').width,$('view').height)
      drawCaption($('subtitles').getContext('2d'),temp,current().progress,$('view').width,$('view').height)
    }
    el.onchange=()=>{
      if(!el.checkValidity()||(!el.value.trim()&&k==='name')){
        el.value=s[k];return say('Enter a valid value')
      }
      const v=read()
      if(k==='duration'){
        const u=current().progress
        edit(()=>{shot().duration=v;time=startOf(selected)+u*v})
      }else updateShot({[k]:v})
    }
  })
  $('properties').querySelectorAll('[data-light]').forEach(b=>b.onclick=()=>updateShot({light:b.dataset.light}))
  bindVoice()
  if($('all'))click('all',()=>edit(()=>project.shots.forEach(o=>{o.emphasis=s.emphasis;o.captions=s.captions})))
  if($('neutral'))click('neutral',()=>updateShot({pan:0,tilt:0,motion:.65,zoom:1}))
  if($('trees'))$('trees').onchange=e=>edit(()=>project.trees=e.target.selectedIndex)
  if($('regen'))click('regen',()=>edit(()=>project.seed=Math.floor(Math.random()*999999)))
  paint()
}
const heights=[62,39,41]
let waveKey,waveData
// Timeline bars show the real peaks of the soundtrack that will be exported.
function waveform(){
  const key=JSON.stringify([project.shots.map(s=>[s.voice?.clip,s.line]),sceneOf(project),project.seed,project.shots.map(s=>[s.camera,s.duration,s.travel,s.wind,s.birds,s.transition,s.at])])
  if(key!==waveKey){waveKey=key;waveData=makeAudio(project,8000)}
  return waveData
}
function timeline(){
  const strip=$('strip')
  strip.style.width=$('scale').value+'%'
  const rows=[['film','Video','#a38bff','videoTrack'],['type','Captions','#cba5ff','textTrack'],['audio-lines','Audio','#55c4b1','audioTrack']]
  const allCaptions=project.shots.some(s=>s.captions)
  set('labels','<div class=ruler></div>'+rows.map(([ic,label,c,id],i)=>'<div class=row style="height:'+heights[i]+'px;--hue:'+c+'">'+icon(ic)+label+(i?'<button id="'+id+'" title="Toggle '+label+'">'+icon(i===1?(allCaptions?'eye':'eye-off'):(project.sound?'volume-2':'volume-x'))+'</button>':'')+'</div>').join(''))
  click('textTrack',()=>edit(()=>project.shots.forEach(s=>s.captions=!allCaptions)))
  click('audioTrack',()=>edit(()=>project.sound=!project.sound))
  const totalTime=total(),unit=totalTime/Number($('scale').value)*100
  const step=[.25,.5,1,2,4,5,10,15,30,60,120].find(d=>unit/d<Math.max(3,$('scroller').clientWidth/76))||120
  let ticks=''
  for(let i=0;i<totalTime;i+=step/4){
    const x=i/totalTime*100+'%'
    ticks+='<i class=tick style="left:'+x+'"></i>'
    if(i%step===0)ticks+='<span style="left:calc('+x+' + 5px)">'+tc(i).slice(0,step<1?8:5)+'</span>'
  }
  const segments=(cls,fn,height)=>'<div class="lane '+cls+'" style="height:'+height+'px">'+project.shots.map((s,i)=>{
    const width='width:calc('+s.duration/totalTime*100+'% - 2px);'
    return fn(s,i,width)
  }).join('')+'</div>'
  const film=segments('',(s,i,w)=>'<button aria-label="Jump to '+escape(s.name)+'" class="film '+(i===selected?'current':'')+'" data-idx="'+i+'" style="'+w+'background-image:url('+thumb(s,i)+')"><b>'+pad(i+1)+' &nbsp; '+escape(s.name)+'</b></button>',heights[0])
  const words=segments(allCaptions?'':'dim',(s,i,w)=>'<button class=word data-idx="'+i+'" style="'+w+'">'+(s.captions?escape(s.line):'Hidden')+'</button>',heights[1])
  const wave=waveform()
  const audio=segments(project.sound?'':'dim',(s,i,w)=>{
    const n=Math.ceil(s.duration*22),first=Math.round(startOf(i)*8000),bin=Math.round(s.duration*8000)/n
    let bars=''
    for(let j=0;j<n;j++){
      let peak=0
      for(let k=Math.floor(first+j*bin);k<first+(j+1)*bin&&k<wave.length;k++)peak=Math.max(peak,Math.abs(wave[k]))
      const h=Math.min(14,.5+peak*70)
      bars+='M'+(j*2+1)+' '+(16-h)+'v'+h*2
    }
    return '<div class=sound style="'+w+'height:calc(100% - 6px)"><svg viewBox="0 0 '+n*2+' 32" preserveAspectRatio="none"><path d="'+bars+'"/></svg></div>'
  },heights[2])
  strip.innerHTML='<div class=ruler>'+ticks+'</div>'+film+words+audio+'<div id=needle></div>'
  paint()
}
function syncModel(){
  if(!project.model||project.model===stage.activeModel)return
  const target=stage
  target.activeModel=project.model
  target.ready=fetch(project.model.data).then(res=>res.arrayBuffer()).then(bytes=>target.load(bytes)).then(()=>{
    if(stage!==target)return
    for(const k of Object.keys(images))delete images[k]
    sidebar();timeline();paintFrame()
  }).catch(()=>say('The imported model could not be loaded'))
}
function syncProps(){
  const target=stage
  if(project.texture&&target.setTexture){
    target.loadingProps??=new Map()
    if(!target.loadingProps.has('texture'))target.loadingProps.set('texture',target.setTexture(project.texture.data).then(()=>{
      if(stage!==target)return
      for(const k of Object.keys(images))delete images[k]
      sidebar();timeline();paintFrame()
    }).catch(()=>say('Could not load the texture '+project.texture.name)))
  }
  for(const [id,prop] of Object.entries(project.props??{})){
    target.loadingProps??=new Map()
    if(target.loadingProps.has(id))continue
    target.loadingProps.set(id,fetch(prop.data).then(r=>r.arrayBuffer()).then(bytes=>target.props.load(id,bytes,prop)).then(()=>{
      if(stage!==target)return
      for(const k of Object.keys(images))delete images[k]
      sidebar();timeline();paintFrame()
    }).catch(()=>say('Could not load the model '+prop.name)))
  }
}
function renderUI(){
  const tag=sceneOf(project)+'/'+project.seed+'/'+project.trees+'/'+Object.values(project.kit??{}).map(m=>m.id).join()+'/'+(project.texture?.name??'')
  if(!stage||stage.key!==tag){
    stage?.dispose()
    stage=newStage($('view'),project)
    stage.key=tag
  }
  syncModel()
  syncProps()
  $('name').textContent=project.title
  $('undo').disabled=!history.length;$('redo').disabled=!future.length
  $('remove').disabled=project.shots.length===1
  $('camera').querySelector('span').textContent=shot().camera+' camera'
  $('aspect').querySelector('span').textContent=project.aspect
  $('end').textContent=tc(total())
  set('mute',icon(project.sound?'volume-2':'volume-x'))
  sidebar();inspector();timeline()
  fit();paint()
}
function addShot(){
  dialog('Add shot','<label>Shot name<input id=newName maxlength=44 value="New shot"></label><label>Camera<select id=newCamera>'+opts(angles(),angles()[0])+'</select></label>','Add shot',()=>insertShot($('newName').value,$('newCamera').value))
}
function insertShot(name,camera){
  if(project.shots.length>=20)throw Error('20 shot limit reached')
  edit(()=>{
    const next={...shot(),id:uid(),name:name.trim()||'New shot',camera,duration:3,title:'',callout:'',voice:undefined}
    project.shots.splice(++selected,0,next)
    time=startOf(selected)
  })
}
function removeShot(){
  if(project.shots.length>1)edit(()=>{project.shots.splice(selected,1);selected=Math.max(0,selected-1);time=startOf(selected)})
}
const sceneNames={harbor:'Harbor crossing',traffic:'Traffic story',set:'Model set (from Grab3D)'}
const screenplay=p=>p.shots.map(s=>'['+s.camera+'] '+s.line).join('\n')
function director(){
  const scenes=Object.entries(sceneNames).map(([id,label])=>'<option value='+id+(id===sceneOf(project)?' selected':'')+'>'+label+'</option>').join('')
  dialog('Script to scene','<p>Shots are staged by a local rule-based planner (not AI).</p><label>Scene type<select id=sceneType>'+scenes+'</select></label>'+(desktop?'<label>Ask AI to write or change the script (Groq)<input id=aiPrompt maxlength=1000 placeholder="a spooky night hunt for treasure"></label><div class=row><button type=button class=outline id=aiWrite>Write new</button><button type=button class=outline id=aiRevise>Change current</button></div>'+(desktop.writer?'':'<label>Groq API key (saved on this computer only)<input id=aiKey type=password autocomplete=off placeholder="gsk_…"></label>'):'')+'<label>One line per shot<textarea id=script rows=6 maxlength=3000 placeholder="Write your script…">'+escape(screenplay(project))+'</textarea></label><label>Lighting<select id=lighting>'+opts(['Sunset','Daylight','Moonlight'],shot().light)+'</select></label><label>Format<select id=format>'+opts(['16:9','9:16','1:1'],project.aspect)+'</select></label>'+(desktop?'<label class=row>Add matching Grab3D models<input type=checkbox id=useGrab></label><label class=row>High quality (Sketchfab models, 4K ground texture)<input type=checkbox id=useHq'+(highQuality?' checked':'')+'></label>'+(desktop.sketchfab?'':'<label id=sfRow'+(highQuality?'':' hidden')+'>Sketchfab API token (saved on this computer only)<input id=sfKey type=password autocomplete=off spellcheck=false></label>'):'')+'<p id=cues></p><p>The new sequence replaces the current edit. You can undo it.</p>','Generate shots',()=>generate({type:$('sceneType').value,script:$('script').value,format:$('format').value,lighting:$('lighting').value,
    hq:!!$('useHq')?.checked,grab:!!$('useGrab')?.checked,token:$('sfKey')?.value}))
  if($('useHq'))$('useHq').onchange=e=>{if($('sfRow'))$('sfRow').hidden=!e.target.checked}
  const cues=()=>$('cues').textContent='Camera cues override automatic framing: '+anglesFor(bases[$('sceneType').value]).map(c=>'['+c+']').join(' ')
  const askAI=async revise=>{
    const prompt=$('aiPrompt').value.trim()
    if(!prompt)return say('Describe what you want first')
    if(!desktop.writer){
      if(!$('aiKey').value)return say('Paste your Groq API key first')
      try{await saveKey('groq',$('aiKey').value)}catch(e){return say(e.message)}
    }
    $('aiWrite').disabled=$('aiRevise').disabled=true
    say('Groq is writing…')
    try{
      const res=await fetch('api/script',{method:'POST',body:JSON.stringify({prompt,scene:$('sceneType').value,current:revise?$('script').value:''})})
      const data=await res.json()
      if(!res.ok)throw Error(data.error||'Script writing failed')
      $('script').value=data.script
      say('Script ready. Edit it, then Generate shots.')
    }catch(e){say(e.message)}
    if($('aiWrite'))$('aiWrite').disabled=$('aiRevise').disabled=false
  }
  if($('aiWrite')){click('aiWrite',()=>askAI(false));click('aiRevise',()=>askAI(true))}
  // Switching scene type swaps in that scene's sample script unless the text was edited.
  let filled=$('script').value
  $('sceneType').onchange=()=>{
    const type=$('sceneType').value
    if($('script').value===filled)filled=$('script').value=screenplay(type===sceneOf(project)?project:bases[type])
    $('lighting').value=type===sceneOf(project)?shot().light:bases[type].shots[0].light
    cues()
  }
  cues()
}
async function generate({type,script,format,lighting,hq,grab,token}){
  const preset=type===sceneOf(project)?{...bases[type],seed:project.seed,trees:project.trees,sound:project.sound}:bases[type]
  const result=compile(script,preset,format,lighting)
  delete result.props;delete result.clips;delete result.texture
  highQuality=hq
  if(highQuality&&!desktop.sketchfab){
    if(!token)throw Error('Paste your Sketchfab API token for high quality mode')
    await saveKey('sketchfab',token)
  }
  for(const s of result.shots){delete s.prop;delete s.voice}
  if(desktop){
    const response=await fetch('api/presets',{method:'POST',body:JSON.stringify(result)})
    if(!response.ok)throw Error('Could not store generated preset')
  }
  let added=0,note=''
  if(type==='set'){
    if(!desktop)throw Error('Model sets need the desktop app')
    added=await castSet(result,highQuality?hqModels:grabModels)
    if(!added)throw Error('No model matches this script. Name objects such as barrel, campfire or tent.')
  }else if(highQuality||grab){
    // A lookup failure still produces the storyboard.
    try{
      const from=highQuality?hqModels:grabModels,found=await from.match(result.shots.map(s=>s.line)),models={}
      for(const [i,m] of found.entries())if(m){
        models[from.id(m)]??=await from.load(m)
        const model=models[from.id(m)]
        if(!fits(result,model)){note=' · some models were too large to include';continue}
        withProp(result,i,model);added++
      }
    }catch(e){note=' · '+e.message}
  }
  if(highQuality&&type==='set'){
    try{result.texture=await groundTexture(script)}catch(e){note+=' · '+e.message}
  }
  replaceProject(result)
  say('Storyboard generated · '+result.shots.length+' shots'+(highQuality||grab?' · '+added+' with '+(highQuality?'Sketchfab':'Grab3D')+' models':'')+note)
}
// Where generated scenes take their models from.
const grabModels={id:m=>m.slug,load:m=>grab3d('model/'+m.slug),
  match:lines=>grab3d('match',{method:'POST',body:JSON.stringify({lines})})}
const hqModels={id:m=>m.uid,load:m=>{say('Downloading '+m.name+'…');return sketchfab('model/'+m.uid)},
  match:lines=>sketchfab('match',{method:'POST',body:JSON.stringify({lines})})}
// A 4K CC0 ground that suits the words of the script.
async function groundTexture(script){
  const query=[[/snow|ice|winter|frozen/i,'snow'],[/sand|beach|desert|dune/i,'sand'],[/street|city|road|pavement/i,'asphalt'],[/cave|mountain|rock|cliff/i,'rock'],[/mud|swamp|marsh/i,'mud']].find(([re])=>re.test(script))?.[1]??'forest ground'
  const [first]=await fromSources('search?source=polyhaven-texture&q='+encodeURIComponent(query))
  if(!first)throw Error('No ground texture found')
  return propOf(await fromSources('asset?source=polyhaven-texture&id='+encodeURIComponent(first.id)))
}
// Finds a model for each thing a line names and builds the set up shot by shot.
async function castSet(result,from){
  const parts=result.shots.map(s=>s.line.split(/,|\band\b|\bbeside\b|\bnear\b|\bby\b/i).filter(x=>x.trim()).slice(0,3))
  const phrases=parts.flat(),found=[]
  for(let i=0;i<phrases.length;i+=20)found.push(...await from.match(phrases.slice(i,i+20)))
  const order=[],models={},ids=new Map()
  let size=0
  let at=0,focus=''
  for(const [i,s] of result.shots.entries()){
    const matches=found.slice(at,at+=parts[i].length).filter(Boolean)
    s.enter=false
    for(const m of matches){
      const known=ids.get(from.id(m))
      if(known||order.length>=8)continue
      const model=await from.load(m)
      // Stop adding before the project grows too large to save.
      if(size+model.data.length>BUDGET*.9)continue
      size+=model.data.length
      ids.set(from.id(m),model.slug)
      models[model.slug]=model
      order.push(model.slug)
      if(!s.enter){focus=model.slug;s.enter=true}
    }
    if(!s.enter&&matches.length&&ids.has(from.id(matches[0])))focus=ids.get(from.id(matches[0]))
    s.cast=[...order];s.focus=focus
  }
  result.props=Object.fromEntries(order.map(id=>[id,propOf(models[id])]))
  return order.length
}
async function openStored(kind){
  const list=await fetch('api/'+kind).then(r=>r.ok?r.json():Promise.reject(Error('Could not list '+kind))).catch(e=>say(e.message))
  if(!list)return
  if(!list.length)return say(kind==='projects'?'No saved projects yet':'No generated presets yet')
  dialog(kind==='projects'?'Saved projects':'Generated presets','<label>Choose<select id=stored>'+list.map(x=>'<option value="'+escape(x.id)+'">'+escape(x.title)+' · '+escape(x.modified.slice(0,16).replace('T',' '))+'</option>').join('')+'</select></label>','Open',async()=>{
    const res=await fetch('api/'+kind+'/'+encodeURIComponent($('stored').value))
    if(!res.ok)throw Error('Could not open that file')
    replaceProject(await res.json())
  })
}
function openProject(file){
  if(!file)return
  file.text().then(t=>replaceProject(JSON.parse(t))).catch(e=>say(e.message))
}
function loadModel(file,meta){
  if(!file)return
  if(modelSet())return say('In a model set, add models from the Grab3D library')
  if(file.size>55*1024*1024)return say('The import limit is 55 MB.')
  const reader=new FileReader()
  return new Promise(done=>{
  reader.onload=async()=>{
    try{
      const bytes=await file.arrayBuffer()
      if(new DataView(bytes).getUint32(0,true)!==0x46546c67)throw Error('Choose a binary GLB file')
      await stage.load(bytes)
      for(const k of Object.keys(images))delete images[k]
      edit(()=>{
        project.model={name:file.name,...meta,data:reader.result}
        shot().subject='Imported'
        shot().camera=traffic()?'Tracking':'Wide'
        stage.activeModel=project.model
      })
      done(true)
    }catch(e){say('GLB import failed: '+e.message);done(false)}
  }
  reader.readAsDataURL(file)
  })
}
const onePrompt=newOnePrompt({$,escape,say,opts,propOf,prune,weight,thumb,exportDialog:()=>exportDialog(),budget:BUDGET,
  grounds:{forest:'forest ground',grass:'grass',snow:'snow',sand:'sand',rock:'rock',mud:'mud',asphalt:'asphalt'},
  silent,step:text=>tester?.step(text),
  desktop:()=>desktop,project:()=>project,template:()=>structuredClone(bases.set.shots[0]),
  replace:p=>replaceProject(p),
  edit:fn=>edit(()=>fn(project)),
  async ready(){await stage.ready;await Promise.all(stage.loadingProps?.values()??[])}})
function bind(){
  click('newProject',onePrompt.start)
  click('undo',()=>undo(history,future));click('redo',()=>undo(future,history))
  click('director',director)
  click('project',()=>menu($('project'),[
    ...(desktop?[['New project from one prompt…',onePrompt.start],...(project.plan?[['Review shots…',onePrompt.review]]:[])]:[]),
    ['Rename project',()=>dialog('Rename project','<label>Project name<input id=newTitle maxlength=70 value="'+escape(project.title)+'"></label>','Rename',()=>edit(()=>project.title=$('newTitle').value.trim()||'New project'))],
    ['Open project…',()=>$('openFile').click()],
    ...(desktop?[['Groq API key…',()=>keyDialog('groq')],['EasyVoice API key…',()=>keyDialog('easyvoice')],['Sketchfab API token…',()=>keyDialog('sketchfab')]]:[]),
    ['Asset credits…',creditsDialog],
    ...(desktop?[['Open saved project…',()=>openStored('projects')],['Open generated preset…',()=>openStored('presets')]]:[]),
    ['Download project',()=>download(new Blob([json()],{type:'application/json'}),safeName()+'.maker')],
    ['Load example',()=>replaceProject(structuredClone(bases.harbor))],
    ['Load traffic example',()=>replaceProject(structuredClone(bases.traffic))]
  ]))
  $('openFile').onchange=e=>{openProject(e.target.files[0]);e.target.value=''}
  $('glb').onchange=e=>{loadModel(e.target.files[0]);e.target.value=''}
  click('save',()=>save().catch(e=>say(e.message)))
  click('export',exportDialog)
  click('camera',()=>menu($('camera'),angles().map(a=>[a,()=>updateShot({camera:a})])))
  click('aspect',()=>menu($('aspect'),['16:9','9:16','1:1'].map(a=>[a,()=>setAspect(a)])))
  click('back',()=>seek(startOf(time-startOf(selected)>.22?selected:Math.max(0,selected-1))))
  click('next',()=>seek(startOf(Math.min(project.shots.length-1,selected+1))))
  click('play',play)
  click('loop',()=>{looping=!looping;$('loop').classList.toggle('on',looping)})
  click('rate',()=>menu($('rate'),[.5,1,1.5,2].map(n=>[n+'×',()=>{pause();rate=n;$('rate').textContent=n+'×'}])))
  click('mute',()=>edit(()=>project.sound=!project.sound))
  click('safe',()=>{const g=$('guides');g.hidden=!g.hidden;$('safe').classList.toggle('on',!g.hidden)})
  click('maximize',()=>document.body.classList.toggle('large'))
  const showPanel=hide=>{document.body.classList.toggle('collapsed',hide);$('openPanel').hidden=!hide}
  click('closePanel',()=>showPanel(true));click('openPanel',()=>showPanel(false))
  click('copy',()=>duplicate());click('scissors',()=>duplicate(true))
  click('remove',removeShot)
  const zoom=v=>{$('scale').value=v;timeline()}
  $('scale').oninput=e=>zoom(e.target.value)
  click('fit',()=>zoom(100));click('grow',()=>zoom(Number($('scale').value)+25));click('shrink',()=>zoom(Number($('scale').value)-25))
  const strip=$('strip')
  const scrub=e=>{
    const r=strip.getBoundingClientRect()
    seek((e.clientX-r.left)/r.width*total())
  }
  strip.onpointerdown=e=>{
    if(e.button!==0)return
    if(e.target.closest('.word'))tab='Captions'
    strip.setPointerCapture(e.pointerId)
    scrub(e)
  }
  strip.onpointermove=e=>{if(strip.hasPointerCapture(e.pointerId))scrub(e)}
  strip.onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.idx)seek(startOf(+e.target.dataset.idx))}
  const frame=$('frame')
  click('orbit',()=>{tab='Camera';$('orbit').classList.toggle('on');inspector();paintFrame()})
  let drag
  frame.onpointerdown=e=>{
    if(!$('orbit').classList.contains('on'))return
    pause();remember()
    frame.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,pan:shot().pan,tilt:shot().tilt}
  }
  frame.onpointermove=e=>{
    if(!drag)return
    shot().pan=Math.min(180,Math.max(-180,drag.pan+(e.clientX-drag.x)*.35))
    shot().tilt=Math.min(5,Math.max(-3,drag.tilt+(e.clientY-drag.y)*.012))
    paintFrame()
  }
  frame.onlostpointercapture=()=>{if(drag){drag=null;changed()}}
  window.addEventListener('keydown',e=>{
    if(exporting||$('modal').open||e.target.matches('input,textarea,select'))return
    if(e.code==='Space'){e.preventDefault();play()}
    if(e.code==='Escape')document.body.classList.remove('large')
    if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();seek(time+(e.code==='ArrowLeft'?-1:1)/24)}
    if(e.ctrlKey&&e.code==='KeyZ'){e.preventDefault();$('undo').click()}
    if(e.ctrlKey&&e.code==='KeyY'){e.preventDefault();$('redo').click()}
    if(e.ctrlKey&&e.code==='KeyS'){e.preventDefault();$('save').click()}
  })
  new ResizeObserver(()=>{if(!exporting){fit();paintFrame()}}).observe($('stage'))
}


let exportAbort
function exportDialog(){
  pause()
  const formats=exportFormats(!!desktop)
  if(!formats.length)return say('This browser cannot record video. Use the desktop app.')
  dialog('Export video','<p>'+(desktop?'Frames are rendered one by one and encoded to MP4 with FFmpeg.':'The browser records in real time. Keep this tab visible. Use the desktop app for frame-exact MP4.')+'</p><label>Resolution<select id=res><option value=1280>720p</option><option value=1920 selected>1080p</option><option value=640>360p draft</option></select></label><label>Format<select id=container>'+formats.map(f=>'<option value="'+f.id+'">'+f.label+'</option>').join('')+'</select></label>'+(desktop?'<label>CPU use<select id=cpu><option value=low>Low (slowest)</option><option value=balanced selected>Balanced</option><option value=full>Full (fastest)</option></select></label>':'')+'<p>'+project.aspect+' · '+tc(total())+' · 24 FPS · audio '+(project.sound?'on':'off')+'</p>','Start export',()=>{
    const long=Number($('res').value),format=$('container').value,cpu=$('cpu')?.value
    setTimeout(()=>runExport(long,format,cpu),0)
  })
}
async function runExport(long,format,cpu){
  const [w,h]=dims(project.aspect,long)
  exporting=true
  exportAbort=new AbortController()
  const modal=$('modal')
  modal.innerHTML='<h2>Exporting video</h2><progress id=bar2 max=1 value=0 style="width:100%"></progress><p id=status>Preparing…</p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button></div>'
  click('cancel',()=>exportAbort.abort())
  modal.oncancel=e=>e.preventDefault()
  modal.showModal()
  try{
    await stage.ready
    await Promise.all(stage.loadingProps?.values()??[])
    await document.fonts.load('900 40px DM')
    const result=await exportVideo({project:silent()?{...project,sound:false}:project,render,canvas:$('view'),captions:$('subtitles'),width:w,height:h,fps:24,format,cpu,name:safeName(),signal:exportAbort.signal,
      onProgress:(value,text)=>{$('bar2').value=value;$('status').textContent=text;tester?.progress(value,text)}})
    if(result.blob){
      download(result.blob,result.name)
      const owed=credits(project)
      if(owed.length)download(new Blob([owed.join('\n')],{type:'text/plain'}),result.name+'.credits.txt')
      say('Downloaded '+result.name)
      modal.close()
    }else{
      modal.innerHTML='<h2>Export complete</h2><p id=done></p><div class=row><div class=push></div><a id=dl class=outline download>Download a copy</a><button class=primary id=cancel>Done</button></div>'
      $('done').textContent=result.path
      $('dl').href=result.url
      click('cancel',()=>modal.close())
    }
    return result
  }catch(e){
    modal.close()
    say(e.name==='AbortError'?'Export cancelled':'Export failed: '+e.message)
  }finally{
    modal.oncancel=null
    exporting=false
    fit();paintFrame()
  }
}
async function start(){
  $('modal').addEventListener('close',()=>{if(toastNode)document.body.append(toastNode)})
  const [harbor,road,clearing]=await Promise.all(['library/harbor.json','library/traffic.json','library/set.json'].map(async path=>{
    const res=await fetch(path)
    if(!res.ok)throw Error('The starter project is missing: '+path)
    return res.json()
  }))
  bases={harbor,traffic:road,set:clearing}
  desktop=await fetch('api/status').then(r=>r.ok?r.json():null).catch(()=>null)
  project=structuredClone(bases.harbor)
  catalog=await fetch('library/catalog.json').then(r=>r.ok?r.json():null).then(c=>c?.assets??[]).catch(()=>[])
  bind()
  try{
    await storage()
    const last=await record(silent()?'test':'last')
    if(last)project=validate(last)
  }catch(e){say('Could not restore the last project: '+e.message)}
  await document.fonts.load('900 40px DM').catch(()=>{})
  renderUI()
  paintFrame()
  $('wait').hidden=true
  if(silent()&&location.pathname==='/test'){
    tester=newTestMode(testHost)
    tester.connect()
  }
}
// What the test-mode commands may use: the same functions the buttons call.
const testHost={$,say,hold,dims,
  state:()=>({project,selected,time,playing,looping,rate,tab,section,canUndo:!!history.length,canRedo:!!future.length,exporting}),
  desktop:()=>desktop,bases:()=>bases,catalog:()=>catalog,
  startOf,preview,selectShot,seek,play,pause,edit,replaceProject,updateShot,insertShot,removeShot,duplicate,move,setAspect,save,
  undo:()=>undo(history,future),redo:()=>undo(future,history),
  select(i){selected=i;time=preview(i)},
  show(values){
    if('tab' in values)tab=values.tab
    if('section' in values)section=values.section
    if('rate' in values){pause();rate=values.rate;$('rate').textContent=rate+'×'}
    if('zoom' in values)$('scale').value=values.zoom
    renderUI();paintFrame()
  },
  results(source,query,rows){
    section='Assets'
    highQuality=source==='sketchfab'||source==='polyhaven-texture'
    if(source==='grab3d'){grabQuery=query;grabResults=rows}
    else if(highQuality){hqKind=source==='sketchfab'?'model':'texture';hqQuery=query;hqResults=rows}
    else{sourceKind=source;sourceQuery=query;sourceResults=rows}
    sidebar();paintFrame()
  },
  presets:()=>shotPresets[sceneOf(project)],starter,
  generate,useAsset,loadModel,withProp,fits,propOf,grab3d,sketchfab,fromSources,onePrompt,runExport,
  async ready(){await stage.ready;await Promise.all(stage.loadingProps?.values()??[]);paintFrame()}
}
start().catch(e=>{$('wait').hidden=false;$('wait').textContent='3DMaker could not start: '+e.message;console.error(e)})
