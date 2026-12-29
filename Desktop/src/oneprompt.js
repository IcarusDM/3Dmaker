// "New project" from one description: plan → cast → stage → voice → review. Export stays a separate, explicit step.
// The plan is stored in the project as project.plan and names no scene type; project.casting records which
// downloaded model stands for each planned object.
import {validate,readingTime} from './director.js'
import {VOICES,LEAD} from './voice.js'

export function newOnePrompt(ctx){
  const {$,escape,say,opts}=ctx
  let narrator=VOICES[0],quality='standard'

  async function call(path,body,signal){
    const res=await fetch('api/'+path,body===undefined?{signal}:{method:'POST',body:JSON.stringify(body),signal})
    const data=await res.json().catch(()=>({}))
    if(!res.ok)throw Error(data.error||'Request failed')
    return data
  }
  const fetchModel=(c,signal)=>call(c.source==='sketchfab'?'sketchfab/model/'+c.id:'grab3d/model/'+c.id,undefined,signal)
  const thumbOf=c=>(c.source==='sketchfab'?'api/sketchfab/thumb/':'api/grab3d/thumb/')+escape(c.id)
  const slugOf=c=>c.source==='sketchfab'?'sf-'+c.id:c.id
  const seconds=s=>Math.min(30,Math.max(2.5,Math.ceil((s+LEAD+.4)*10)/10))

  // Big things stand at the back, small ones in front, so nothing planned is hidden behind a larger model.
  const PLACES={small:[[-1.4,1.3],[1.5,1.2],[0,.7],[-3,.9],[3,.9]],medium:[[-2.4,-.2],[2.4,-.2],[0,-.8]],large:[[0,-3],[-3.4,-2.2],[3.4,-2.2],[1.6,-4.6]]}
  function place(meters,taken){
    const order=meters>1.8?['large','medium','small']:meters>.9?['medium','large','small']:['small','medium','large']
    const spot=order.flatMap(k=>PLACES[k]).find(s=>!taken.has(String(s)))??[0,-6]
    taken.add(String(spot))
    return spot
  }

  function missing(q){
    const desktop=ctx.desktop()
    if(!desktop)return 'This needs the desktop app.'
    if(!desktop.writer)return 'Add your Groq API key (project menu) to plan the video.'
    if(!desktop.voice)return 'Add your EasyVoice API key (project menu) for the narration.'
    if(q==='high'&&!desktop.sketchfab)return 'High quality needs your Sketchfab API token (project menu).'
    return ''
  }

  // A modal that shows what is happening and can stop it. Nothing changes the project until the work is done.
  async function progress(title,work){
    const modal=$('modal'),abort=new AbortController()
    if(modal.open)modal.close()
    modal.className=''
    modal.innerHTML='<h2>'+title+'</h2><progress id=oneBar style="width:100%"></progress><p id=oneStatus>Starting…</p><div class=row><div class=push></div><button class=outline id=cancel>Cancel</button></div>'
    $('cancel').onclick=()=>abort.abort()
    modal.oncancel=e=>{e.preventDefault();abort.abort()}
    modal.showModal()
    const step=(text,done,total)=>{
      $('oneStatus').textContent=text
      ctx.step?.(text)
      if(total){$('oneBar').max=total;$('oneBar').value=done}else $('oneBar').removeAttribute('value')
    }
    try{return await work(step,abort.signal)}
    finally{modal.oncancel=null;modal.close()}
  }

  // Downloads the first usable model of each object. taken holds the slugs other objects already use.
  async function download(objects,cast,signal,step,taken,room,spots=new Set()){
    const props={},casting={},notes=[]
    let size=0
    for(const [n,o] of objects.entries()){
      step('Downloading '+o.name+'…',n,objects.length)
      const entry=cast[o.id]??{order:[],candidates:[]}
      let slug=null
      for(const id of entry.order){
        const c=entry.candidates.find(c=>c.id===id)
        if(!c||taken.has(slugOf(c)))continue
        try{
          const model=await fetchModel(c,signal)
          // Room is kept for the narration, which is stored in the project too.
          if(size+model.data.length>room)continue
          size+=model.data.length
          slug=model.slug;taken.add(slug)
          props[slug]={...ctx.propOf(model),meters:o.size,spot:place(o.size,spots)}
          break
        }catch(e){if(signal.aborted)throw e}
      }
      if(!slug)notes.push(o.name)
      casting[o.id]={prop:slug,candidates:entry.candidates}
    }
    return {props,casting,notes}
  }

  const speak=(text,voice,signal)=>ctx.silent()?Promise.resolve(null):call('voice',{text,voice,direction:'neutral'},signal)
  const voiceOf=v=>({clip:v.id,text:v.text,name:v.voice,direction:v.direction,duration:v.duration,words:v.words,synced:v.synced})

  // supplied (test mode) stands in for Groq: {plan, cast}. Without sound, lines are timed by reading speed.
  async function build(input,supplied={}){
    return progress('Making your video',async(step,signal)=>{
      step('Planning the story with Groq…')
      const plan=supplied.plan??await call('oneshot/plan',{prompt:input.prompt,seconds:input.seconds},signal)
      step('Finding models for '+plan.objects.map(o=>o.name).join(', ')+'…')
      const cast=supplied.cast??await call('oneshot/cast',{plan,objects:plan.objects,quality:input.quality},signal)
      const got=await download(plan.objects,cast,signal,step,new Set(),62e6)
      if(!Object.keys(got.props).length)throw Error('No suitable model was found for any object. Try naming different things.')

      step('Fetching the ground texture…')
      let texture,groundNote=''
      try{
        const [first]=await call('sources/search?source=polyhaven-texture&q='+encodeURIComponent(ctx.grounds[plan.ground]??'grass'),undefined,signal)
        if(first)texture=ctx.propOf(await call('sources/asset?source=polyhaven-texture&id='+encodeURIComponent(first.id),undefined,signal))
      }catch(e){if(signal.aborted)throw e;groundNote=' · plain ground ('+e.message+')'}

      const clips={},voices=[]
      for(const [i,s] of plan.shots.entries()){
        if(ctx.silent())break
        step('Recording line '+(i+1)+' of '+plan.shots.length+'…',i,plan.shots.length)
        const v=await speak(s.line,input.voice,signal)
        clips[v.id]=v.audio;voices.push(v)
      }
      // Each shot lasts as long as its line; a short script gets a little breathing room, never more than 1.5 s a shot.
      const lengths=plan.shots.map((s,i)=>voices[i]?seconds(voices[i].duration):readingTime(s.line))
      const spare=Math.min(1.5,Math.max(0,(plan.seconds-lengths.reduce((a,b)=>a+b,0))/lengths.length))

      const template=ctx.template(),onSet=[]
      let focus=''
      const shots=plan.shots.map((s,i)=>{
        const here=s.objects.map(id=>got.casting[id]?.prop).filter(Boolean)
        const fresh=here.filter(slug=>!onSet.includes(slug)).slice(0,8-onSet.length)
        onSet.push(...fresh)
        focus=fresh[0]??here.find(slug=>onSet.includes(slug))??focus
        return {...template,id:s.id,name:s.camera+' '+String(i+1).padStart(2,'0'),line:s.line,camera:s.camera,light:plan.lighting,transition:'Cut',zoom:1,
          title:i?'':plan.title,callout:'',duration:Math.min(30,Math.round((lengths[i]+spare)*10)/10),cast:[...onSet],focus,enter:!!fresh.length,voice:voices[i]?voiceOf(voices[i]):undefined}
      })
      const project=validate({version:1,scene:'set',id:crypto.randomUUID(),title:plan.title,aspect:input.format,seed:1+Math.floor(Math.random()*9999),trees:2,sound:true,
        shots,props:got.props,clips,...(texture?{texture}:{}),plan,casting:got.casting,quality:input.quality,narrator:input.voice})
      signal.throwIfAborted()
      return {project,note:(got.notes.length?' · no model for '+got.notes.join(', '):'')+groundNote}
    })
  }

  function start(){
    const modal=$('modal')
    modal.className=''
    modal.innerHTML='<h2>New project from one prompt</h2><label>Describe the video<textarea id=onePrompt rows=3 maxlength=1000 placeholder="A quiet night at a mountain campsite, told like a bedtime story"></textarea></label>'+
      '<label>Length<select id=oneLength>'+[15,30,45,60,90].map(n=>'<option value='+n+(n===30?' selected':'')+'>About '+n+' seconds</option>').join('')+'</select></label>'+
      '<label>Format<select id=oneFormat>'+opts(['16:9','9:16','1:1'],'16:9')+'</select></label>'+
      '<label>Quality<select id=oneQuality><option value=standard'+(quality==='standard'?' selected':'')+'>Standard (Grab3D models)</option><option value=high'+(quality==='high'?' selected':'')+'>High (Sketchfab models)</option></select></label>'+
      '<label>Narrator<select id=oneVoice>'+opts(VOICES,narrator)+'</select></label>'+
      '<p>Scenes are an outdoor clearing with models placed in it. Characters cannot walk or act, and people are not shown.</p><p id=oneError></p>'+
      '<div class=row><div class=push></div><button class=outline id=cancel>Cancel</button><button class=primary id=accept>Create</button></div>'
    $('cancel').onclick=()=>modal.close()
    $('accept').onclick=async()=>{
      const input={prompt:$('onePrompt').value.trim(),seconds:Number($('oneLength').value),format:$('oneFormat').value,quality:$('oneQuality').value,voice:$('oneVoice').value}
      const problem=input.prompt?missing(input.quality):'Describe the video first.'
      if(problem){$('oneError').textContent=problem;return}
      narrator=input.voice;quality=input.quality
      try{
        const {project,note}=await build(input)
        ctx.replace(project)
        say('Ready to review'+note)
        await review()
      }catch(e){
        // Keep the form, so nothing typed is lost.
        start()
        $('onePrompt').value=input.prompt
        $('oneError').textContent=e.name==='AbortError'?'Cancelled. Downloads and recordings made so far are reused next time.':e.message
      }
    }
    if(!modal.open)modal.showModal()
  }

  const planShot=(p,s)=>p.plan.shots.find(x=>x.id===s.id)??{id:s.id,line:s.line,camera:s.camera,objects:[]}

  // Puts newly downloaded models and recordings into the project without disturbing what other shots use.
  function addAssets(project,props,clips){
    project.props={...project.props,...props}
    project.clips={...project.clips,...clips}
  }
  function tidy(project){
    ctx.prune(project)
    project.clips=Object.fromEntries(project.shots.filter(s=>s.voice).map(s=>[s.voice.clip,project.clips[s.voice.clip]]))
  }

  async function swap(objectId,candidateId){
    const p=ctx.project(),o=p.plan.objects.find(o=>o.id===objectId),entry=p.casting[objectId],c=entry.candidates.find(c=>c.id===candidateId)
    const model=await progress('Changing one model',async(step,signal)=>{step('Downloading '+c.name+'…');return fetchModel(c,signal)})
    if(ctx.weight(p)+model.data.length>ctx.budget)throw Error('That model is too large to add to this project')
    ctx.edit(project=>{
      const old=project.casting[objectId].prop,slug=model.slug
      const spot=project.props[old]?.spot??place(o.size,new Set(Object.values(project.props).map(a=>String(a.spot))))
      addAssets(project,{[slug]:{...ctx.propOf(model),meters:o.size,spot}},{})
      for(const s of project.shots){
        const introduced=!old&&planShot(project,s).objects.includes(objectId)
        if(old&&s.cast.includes(old))s.cast=[...new Set(s.cast.map(id=>id===old?slug:id))]
        else if(introduced&&!s.cast.includes(slug)&&s.cast.length<8)s.cast=[...s.cast,slug]
        if(old&&s.focus===old||introduced&&!s.focus)s.focus=slug
      }
      project.casting={...project.casting,[objectId]:{...entry,prop:slug}}
      tidy(project)
    })
  }

  async function rewrite(shotId,line){
    const p=ctx.project()
    line=line.replace(/\s+/g,' ').trim().slice(0,200)
    if(!line)throw Error('A shot needs a line')
    const v=await progress('Recording one line',async(step,signal)=>{step('Recording…');return speak(line,p.narrator??narrator,signal)})
    ctx.edit(project=>{
      const s=project.shots.find(s=>s.id===shotId)
      s.line=line;s.voice=v?voiceOf(v):undefined;s.duration=v?seconds(v.duration):readingTime(line)
      project.plan={...project.plan,shots:project.plan.shots.map(x=>x.id===shotId?{...x,line}:x)}
      addAssets(project,{},v?{[v.id]:v.audio}:{})
      tidy(project)
    })
  }

  async function redo(shotId,instruction,supplied){
    const p=ctx.project()
    const made=await progress('Redoing one shot',async(step,signal)=>{
      step(supplied?'Applying the new version of this shot…':'Asking Groq for a new version of this shot…')
      const {shot,objects}=supplied??await call('oneshot/shot',{plan:p.plan,id:shotId,instruction},signal)
      let got={props:{},casting:{},notes:[]}
      if(objects.length){
        step('Finding models for '+objects.map(o=>o.name).join(', ')+'…')
        const cast=supplied?.cast??await call('oneshot/cast',{plan:p.plan,objects,quality:p.quality},signal)
        got=await download(objects,cast,signal,step,new Set(Object.keys(p.props)),Math.max(0,ctx.budget-ctx.weight(p)),new Set(Object.values(p.props).map(a=>String(a.spot))))
      }
      step('Recording the new line…')
      return {shot,objects,got,voice:await speak(shot.line,p.narrator??narrator,signal)}
    })
    ctx.edit(project=>{
      const {shot,objects,got,voice}=made,s=project.shots.find(s=>s.id===shotId)
      project.casting={...project.casting,...got.casting}
      project.plan={...project.plan,objects:[...project.plan.objects,...objects],shots:project.plan.shots.map(x=>x.id===shotId?shot:x)}
      addAssets(project,got.props,voice?{[voice.id]:voice.audio}:{})
      // Models already on set stay where they are; new ones join this shot only.
      const here=shot.objects.map(id=>project.casting[id]?.prop).filter(Boolean)
      const fresh=here.filter(slug=>!s.cast.includes(slug)).slice(0,8-s.cast.length)
      s.cast=[...s.cast,...fresh]
      s.focus=here.find(slug=>s.cast.includes(slug))??s.focus
      Object.assign(s,{line:shot.line,camera:shot.camera,name:shot.camera+' '+s.name.split(' ').at(-1),enter:!!fresh.length,voice:voice?voiceOf(voice):undefined,duration:voice?seconds(voice.duration):readingTime(shot.line)})
      tidy(project)
    })
    if(made.got.notes.length)say('No model found for '+made.got.notes.join(', '))
  }

  async function review(){
    if(!ctx.project().plan)return say('Make a project from one prompt first')
    await ctx.ready()
    const modal=$('modal'),p=ctx.project()
    const run=work=>async()=>{
      // Whatever was typed in the review survives a failure.
      const typed=[...modal.querySelectorAll('article textarea,article input')].map(el=>el.value)
      try{await work()}catch(e){
        if(!modal.open||!modal.querySelector('article')){
          await review()
          modal.querySelectorAll('article textarea,article input').forEach((el,i)=>el.value=typed[i]??el.value)
        }
        say(e.name==='AbortError'?'Cancelled':e.message)
        return
      }
      await review()
    }
    const total=p.shots.reduce((n,s)=>n+s.duration,0)
    const rows=p.shots.map((s,i)=>{
      const planned=planShot(p,s)
      const objects=planned.objects.map(id=>{
        const o=p.plan.objects.find(o=>o.id===id),entry=p.casting[id]
        if(!o||!entry)return ''
        const prop=p.props[entry.prop]
        return '<button class=outline data-swap="'+escape(id)+'" data-shot="'+i+'">'+escape(o.name)+': '+escape(prop?.name??'no model')+' · Swap</button>'
      }).join('')
      return '<article class=review data-shot="'+escape(s.id)+'"><img alt="Shot '+(i+1)+'" src="'+ctx.thumb(s,i)+'"><div><small>Shot '+(i+1)+' · '+escape(s.camera)+' · '+s.duration.toFixed(1)+' s'+(s.voice?.text===s.line?'':' · not voiced')+'</small>'+
        '<textarea rows=2 maxlength=200 aria-label="Line of shot '+(i+1)+'">'+escape(s.line)+'</textarea><div class=choices>'+objects+'</div><div class=picker></div>'+
        '<div class=choices><button class=outline data-do=rewrite>Re-record edited line</button><input maxlength=200 aria-label="How to redo shot '+(i+1)+'" placeholder="How should it change? (optional)"><button class=outline data-do=redo>Redo this shot</button></div></div></article>'
    }).join('')
    modal.className='wide'
    modal.innerHTML='<h2>'+escape(p.title)+'</h2><p>'+p.shots.length+' shots · '+total.toFixed(1)+' s · '+escape(p.aspect)+' · outdoor clearing only, no character actions. Changes here touch only the shot or model you pick, and can be undone.</p>'+
      '<div id=reviewList>'+rows+'</div><div class=row><div class=push></div><button class=outline id=cancel>Open in editor</button><button class=primary id=accept>Approve and export…</button></div>'
    $('cancel').onclick=()=>modal.close()
    $('accept').onclick=()=>{modal.close();ctx.exportDialog()}
    modal.querySelectorAll('article').forEach(row=>{
      const id=row.dataset.shot
      row.querySelector('[data-do=rewrite]').onclick=run(()=>rewrite(id,row.querySelector('textarea').value))
      row.querySelector('[data-do=redo]').onclick=run(()=>redo(id,row.querySelector('input').value))
      row.querySelectorAll('[data-swap]').forEach(button=>button.onclick=()=>{
        const objectId=button.dataset.swap,entry=p.casting[objectId],picker=row.querySelector('.picker')
        picker.innerHTML=entry.candidates.length?entry.candidates.filter(c=>slugOf(c)!==entry.prop).map(c=>'<button class=choice data-id="'+escape(c.id)+'"><img alt="" loading=lazy src="'+thumbOf(c)+'"><span>'+escape(c.name)+'</span><small>'+escape((c.author?c.author+' · ':'')+c.license)+'</small></button>').join(''):'<p class=hint>The search found no other models.</p>'
        picker.querySelectorAll('[data-id]').forEach(el=>el.onclick=run(()=>swap(objectId,el.dataset.id)))
      })
    })
    if(!modal.open)modal.showModal()
  }

  return {start,review,build,swap,rewrite,redo}
}
