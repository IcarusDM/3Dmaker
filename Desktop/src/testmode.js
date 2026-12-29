// Test mode, page side: runs command-line commands on the live editor at /test, through the same functions
// its buttons use. Nothing here runs unless the server was started with --test.
import {compile,validate,sceneOf,anglesFor,duration,credits,readingTime} from './director.js'

const lights=['Daylight','Sunset','Moonlight'],aspects=['16:9','9:16','1:1'],treeNames=['Bare','Sparse','Natural','Dense']
const textures=['shep-texture','grab3d-texture','polyhaven-texture']

export function newTestMode(host){
  const {$}=host
  const active=new Map(),pending=[]
  let pageId='',source,flushTimer,stateDirty=true,draft=null,lastStep=''
  const S=()=>host.state()
  const P=()=>host.state().project

  // ---- reporting --------------------------------------------------------------------------------------------
  const note=(type,text,job)=>{
    const one=job??(active.size===1?[...active.values()][0]:null)
    pending.push({type,text,agent:one?.agent,command:one?.command})
    soon()
  }
  function soon(){flushTimer??=setTimeout(()=>{flushTimer=null;report()},120)}
  // Reports go one at a time, so a result never overtakes the events before it.
  let chain=Promise.resolve()
  function report(result){
    chain=chain.then(async()=>{
      const message={page:pageId,signals:pending.splice(0)}
      if(stateDirty||result){message.state=snapshot();stateDirty=false}
      if(result)message.result=result
      await fetch('api/test/report',{method:'POST',body:JSON.stringify(message)})
    }).catch(e=>console.error('Test mode report failed',e))
    return chain
  }
  function snapshot(){
    const s=S(),p=s.project
    return {title:p.title,id:p.id,scene:sceneOf(p),aspect:p.aspect,seed:p.seed,trees:treeNames[p.trees],sound:!!p.sound,
      duration:Math.round(duration(p)*100)/100,selected:s.selected+1,time:Math.round(s.time*100)/100,playing:s.playing,canUndo:s.canUndo,canRedo:s.canRedo,exporting:s.exporting,
      shots:p.shots.map((x,i)=>({n:i+1,id:x.id,name:x.name,camera:x.camera,light:x.light,duration:x.duration,line:x.line,captions:x.captions,
        ...(x.title?{title:x.title}:{}),...(x.callout?{callout:x.callout}:{}),...(x.cast?{cast:x.cast,focus:x.focus}:{}),...(x.prop?{prop:x.prop}:{}),...(x.voice?{voiced:true}:{})})),
      models:Object.entries(p.props??{}).map(([id,a])=>({id,name:a.name})),
      ...(p.model?{imported:p.model.name}:{}),...(p.texture?{texture:p.texture.name}:{}),
      ...(p.plan?{plan:{objects:p.plan.objects.map(o=>({id:o.id,name:o.name,model:p.casting?.[o.id]?.prop??null}))}}:{}),
      ...(draft?{pipeline:{planned:draft.plan.title,objects:draft.plan.objects.map(o=>({id:o.id,name:o.name,picks:draft.cast?.[o.id]?.order??[],candidates:draft.cast?.[o.id]?.candidates.length??null}))}}:{})}
  }

  // The top bubble says what is being done until the last command ends.
  const label=job=>job.command+(job.agent==='main'?'':' ['+job.agent+']')
  function bubble(){
    if(active.size)host.hold('Doing '+[...active.values()].map(label).join(' · '))
    return 'Doing '+[...active.values()].map(label).join(' · ')
  }

  // ---- helpers ----------------------------------------------------------------------------------------------
  const fail=message=>{throw Error(message)}
  const number=(v,what)=>{const n=Number(v);if(v===undefined||v===''||!Number.isFinite(n))fail(what+' must be a number');return n}
  const flag=v=>{if(v===true||['on','true','yes','1'].includes(String(v)))return true;if(v===false||['off','false','no','0'].includes(String(v)))return false;fail('Use on or off')}
  const pick=(v,choices,what)=>choices.find(c=>String(c).toLowerCase()===String(v).toLowerCase())??fail(what+' must be one of: '+choices.join(', '))
  const text=(args,from=0)=>args._.slice(from).join(' ')
  // A shot is named by number (1-based) or id; without one, the current shot.
  function find(ref){
    const p=P()
    if(ref===undefined||ref===true)return S().selected
    const at=/^\d+$/.test(ref)?Number(ref)-1:p.shots.findIndex(s=>s.id===ref)
    if(!p.shots[at])fail('No shot '+ref+' (the project has '+p.shots.length+')')
    return at
  }
  function focus(ref,tab){
    const i=find(ref)
    host.pause()
    if(tab)host.show({tab})
    host.selectShot(i,host.preview(i))
    return i
  }
  // Feature functions report refusals as a message and leave the project alone; make that a failure.
  async function mustChange(run,job){
    const before=P()
    await run()
    if(P()===before)fail(job.messages.at(-1)??'Nothing changed')
  }
  // Changes one shot, checked by the same rules as a saved project.
  function change(ref,values){
    const i=focus(ref),p=P()
    validate({...p,shots:p.shots.map((s,n)=>n===i?{...s,...values}:s)})
    host.updateShot(values)
    return i
  }
  const numeric=['duration','zoom','pan','tilt','motion','brightness','travel','yaw','x','z','wind','at','followers','calloutX','calloutY']
  const boolean=['captions','follow','route','oncoming','birds','actor','wake','enter']
  const textual={name:44,line:220,title:60,callout:40,color:7,emphasis:7,routeColor:7,camera:20,light:12,transition:8,subject:20,focus:80}
  function typed(key,value){
    if(numeric.includes(key))return number(value,key)
    if(boolean.includes(key))return flag(value)
    if(!Object.hasOwn(textual,key))fail('Unknown shot setting: '+key)
    value=String(value===true?'':value)
    if(value.length>textual[key])fail(key+' holds at most '+textual[key]+' characters')
    if(key==='camera')return pick(value,anglesFor(P()),'camera')
    if(key==='light')return pick(value,lights,'light')
    if(key==='transition')return pick(value,['Cut','Fade'],'transition')
    return value
  }
  async function api(path,body){
    const res=await fetch('api/'+path,body===undefined?undefined:{method:'POST',body:JSON.stringify(body)})
    const data=await res.json().catch(()=>({}))
    if(!res.ok)fail(data.error||'Request failed')
    return data
  }
  async function stored(kind,name){
    const rows=await api(kind)
    const want=String(name).toLowerCase()
    const row=rows.find(r=>r.id.toLowerCase()===want)??rows.find(r=>r.id.toLowerCase().replace(/\.(maker|json)$/,'')===want)??rows.find(r=>r.title.toLowerCase()===want)
    if(!row)fail('Not found in '+kind+': '+name)
    return api(kind+'/'+encodeURIComponent(row.id))
  }
  const load=p=>host.replaceProject(p)

  // ---- models -----------------------------------------------------------------------------------------------
  const sourceOf=(args,id)=>args.source??(/^[0-9a-f]{32}$/i.test(id)?'sketchfab':'grab3d')
  async function fetchModel(source,id){
    if(source==='grab3d')return host.grab3d('model/'+encodeURIComponent(id))
    if(source==='sketchfab')return host.sketchfab('model/'+encodeURIComponent(id))
    if(source!=='shep-model')fail('Models come from grab3d, sketchfab or shep-model')
    return host.fromSources('asset?source=shep-model&id='+encodeURIComponent(id))
  }
  const slugsOf=p=>new Set(Object.keys(p.props??{}))
  async function addModel(args,replaceSubject){
    const id=args._[0]??fail('Give a model id (see search)'),source=sourceOf(args,id),where=find(args.shot)
    const shotId=P().shots[where].id
    host.say('Downloading '+id+'…')
    const model=await fetchModel(source,id)
    const at=P().shots.findIndex(s=>s.id===shotId)
    if(at<0)fail('That shot was removed while downloading')
    focus(shotId)
    if(replaceSubject&&sceneOf(P())!=='set'){
      const bytes=await (await fetch(model.data)).blob()
      if(!await host.loadModel(new File([bytes],model.slug+'.glb'),host.propOf(model)))fail('The model could not be imported')
    }else{
      if(P().kit)fail('This scene is already built from a model kit')
      if(!host.fits(P(),model))fail('The project is full: '+model.name+' is too large to add')
      host.edit(()=>host.withProp(P(),at,model))
      const s=P().shots[at]
      if(sceneOf(P())==='set'?!s.cast.includes(model.slug):s.prop!==model.slug)fail('A set holds 8 models')
    }
    return {model:model.slug,name:model.name,license:model.license}
  }
  const slugFor=(source,id)=>source==='sketchfab'&&!id.startsWith('sf-')?'sf-'+id:id

  // ---- pipeline ---------------------------------------------------------------------------------------------
  const planned=()=>draft??fail('Run plan first')
  async function makePlan(data,args){
    const raw=data?.plan??data
    if(!raw?.shots||!raw?.objects)fail('The plan file needs "objects" and "shots"')
    const seconds=Number(args.seconds??data.seconds)||raw.shots.length*4.5
    const prompt=String(args.prompt??data.prompt??raw.title??'Test mode')
    const plan=await api('test/plan',{plan:raw,prompt,seconds})
    draft={plan,cast:null,quality:'standard',format:data.format??'16:9'}
    const dropped=raw.shots.length-plan.shots.length
    host.say('Plan ready · '+plan.shots.length+' shots, '+plan.objects.length+' objects'+(dropped>0?' · '+dropped+' shots over the limit of 20':''))
    return {title:plan.title,objects:plan.objects,shots:plan.shots.map((s,i)=>({n:i+1,...s}))}
  }
  async function makeCast(quality){
    const d=planned()
    d.quality=pick(quality??'standard',['standard','high'],'quality')
    if(d.quality==='high'&&!host.desktop().sketchfab)fail('High quality needs the Sketchfab API token')
    host.say('Searching models for '+d.plan.objects.map(o=>o.name).join(', ')+'…')
    d.cast=await api('test/candidates',{objects:d.plan.objects,quality:d.quality})
    return Object.fromEntries(d.plan.objects.map(o=>[o.id,{object:o.name,candidates:d.cast[o.id].candidates.map(c=>({id:c.id,name:c.name,license:c.license,author:c.author,bytes:c.bytes}))}]))
  }
  // picks: {objectId or name: id | [ids] | "none"}
  function choose(objects,cast,picks){
    for(const [key,value] of Object.entries(picks??{})){
      const o=objects.find(o=>o.id===key||o.name.toLowerCase()===key.toLowerCase())??fail('No planned object '+key)
      const ids=[value].flat().map(String),entry=cast[o.id]??fail('No search results for '+o.name)
      if(ids[0]==='none'){entry.order=[];entry.none=true;continue}
      for(const id of ids)if(!entry.candidates.some(c=>c.id===id))fail(id+' is not a candidate for '+o.name)
      entry.order=ids;entry.none=false
    }
  }
  function autoPick(objects,cast,auto){
    const open=objects.filter(o=>!cast[o.id]?.order.length&&!cast[o.id]?.none&&cast[o.id]?.candidates.length)
    if(open.length&&!auto)fail('Pick a model for: '+open.map(o=>o.id+' ('+o.name+')').join(', ')+'. Or use --auto to take the first result.')
    for(const o of open)cast[o.id].order=cast[o.id].candidates.slice(0,4).map(c=>c.id)
  }
  async function makeStage(args){
    const d=planned()
    if(!d.cast)fail('Run cast first')
    autoPick(d.plan.objects,d.cast,!!args.auto)
    const format=pick(args.aspect??d.format,aspects,'aspect')
    const {project,note:remark}=await host.onePrompt.build({prompt:d.plan.prompt,seconds:d.plan.seconds,format,quality:d.quality,voice:'af_heart'},{plan:d.plan,cast:d.cast})
    load(project)
    draft=null
    host.say('Ready to review'+remark)
    return {shots:project.shots.length,seconds:Math.round(duration(project)*10)/10,models:Object.values(project.props).map(a=>a.name),note:remark.replace(/^ · /,'')}
  }
  function reviewRows(){
    const p=P()
    if(!p.plan)fail('This project was not made from a plan (run stage first)')
    return p.shots.map((s,i)=>({n:i+1,id:s.id,camera:s.camera,duration:s.duration,line:s.line,
      objects:(p.plan.shots.find(x=>x.id===s.id)?.objects??[]).map(id=>({id,name:p.plan.objects.find(o=>o.id===id)?.name,model:p.casting[id]?.prop??null,
        others:(p.casting[id]?.candidates??[]).filter(c=>slugFor(c.source,c.id)!==p.casting[id].prop).map(c=>c.id)}))}))
  }
  async function exportVideo(args){
    const res={360:640,720:1280,1080:1920}[args.res??1080]??fail('res is 360, 720 or 1080')
    const cpu=pick(args.cpu??'balanced',['low','balanced','full'],'cpu')
    host.pause()
    const result=await host.runExport(res,'mp4',cpu)
    if(!result?.path)fail(lastStep||'Export failed')
    if($('modal').open)$('modal').close()
    host.say('Exported · '+result.path)
    const video=result.probe.streams.find(s=>s.codec_type==='video')
    return {path:result.path,url:result.url,seconds:Number(result.probe.format.duration),bytes:Number(result.probe.format.size),width:video.width,height:video.height,audio:result.probe.streams.some(s=>s.codec_type==='audio')}
  }

  // ---- commands ---------------------------------------------------------------------------------------------
  const run={
    async new(args){
      const scene=pick(args.scene??'set',['set','harbor','traffic'],'scene')
      const p=structuredClone(host.bases()[scene])
      p.id=crypto.randomUUID()
      p.title=(text(args)||(typeof args.title==='string'?args.title:'')||'New project').slice(0,70)
      p.aspect=pick(args.aspect??'16:9',aspects,'aspect')
      p.shots=[{...p.shots[0],id:crypto.randomUUID()}]
      for(const k of ['plan','casting','recipe','quality','narrator'])delete p[k]
      draft=null
      load(p)
    },
    async example(args){
      const scene=pick(args._[0],['harbor','traffic','set'],'example')
      load(structuredClone(host.bases()[scene]))
    },
    async open(args){load(args.data??await stored('projects',text(args)||fail('Give a project title or file')))},
    async preset(args){load(await stored('presets',text(args)||fail('Give a preset name')))},
    async template(args){
      const asset=host.catalog().find(a=>a.id===args._[0]&&['template','model'].includes(a.type)&&a.path)??fail('No template or model '+args._[0]+' (see catalog)')
      if(asset.type==='template')return host.useAsset(asset)
      const res=await fetch('library/'+asset.path)
      if(!res.ok)fail('Missing library file: '+asset.path)
      if(!await host.loadModel(new File([await res.blob()],asset.path.split('/').pop())))fail('The model could not be imported')
    },
    async undo(args,job){for(let i=number(args._[0]??1,'count');i>0;i--)await mustChange(host.undo,job)},
    async redo(args,job){for(let i=number(args._[0]??1,'count');i>0;i--)await mustChange(host.redo,job)},
    async projects(){return api('projects')},
    async presets(){return api('presets')},
    async catalog(){
      return {assets:host.catalog().filter(a=>['template','model'].includes(a.type)).map(a=>({id:a.id,type:a.type,name:a.name})),
        shotPresets:host.presets().map(([label])=>label)}
    },
    async rename(args){const title=text(args).trim().slice(0,70)||fail('Give a title');host.edit(()=>P().title=title)},
    async save(args,job){await host.save();return {message:job.messages.at(-1)}},
    async dump(){return P()},
    async credits(){return credits(P())},
    async aspect(args){host.setAspect(pick(args._[0],aspects,'aspect'))},

    async select(args){focus(args._[0])},
    async 'add-shot'(args){
      if(args.after!==undefined)focus(args.after)
      const camera=pick(args.camera??anglesFor(P())[0],anglesFor(P()),'camera')
      const line=args.line!==undefined?typed('line',args.line):undefined
      const length=args.duration!==undefined?number(args.duration,'duration'):undefined
      if(length!==undefined&&!(length>=.5&&length<=30))fail('duration is 0.5 to 30')
      host.insertShot(String(args.name??'New shot').slice(0,44),camera)
      const values={...(line!==undefined?{line}:{}),...(length!==undefined?{duration:length}:{})}
      if(Object.keys(values).length)change(undefined,values)
      return {shot:S().selected+1}
    },
    async delete(args,job){focus(args._[0]);if(P().shots.length===1)fail('A project keeps at least one shot');await mustChange(host.removeShot,job)},
    async move(args,job){
      const from=find(args._[0]),to=find(args._[1]??fail('Give the new position'))
      focus(args._[0])
      if(from!==to)await mustChange(()=>host.move(to-from),job)
    },
    async duplicate(args,job){focus(args._[0]);await mustChange(()=>host.duplicate(),job)},
    async split(args,job){
      const i=find(args._[0]),s=P().shots[i]
      focus(args._[0])
      host.seek(host.startOf(i)+(args.at!==undefined?number(args.at,'at'):s.duration/2))
      if(S().selected!==i)fail('--at is past the end of the shot')
      await mustChange(()=>host.duplicate(true),job)
    },
    async set(args){
      const rest=[...args._]
      const ref=rest[0]&&!rest[0].includes('=')?rest.shift():args.shot
      const pairs=rest.map(x=>{const at=x.indexOf('=');if(at<1)fail('Write settings as key=value');return [x.slice(0,at),x.slice(at+1)]})
      if(!pairs.length)fail('Give at least one key=value')
      const values=Object.fromEntries(pairs.map(([k,v])=>[k,typed(k,v)]))
      const camera=['camera','zoom','pan','tilt','motion'],caption=['line','captions','emphasis','title','callout','calloutX','calloutY']
      host.show({tab:Object.keys(values).some(k=>camera.includes(k))?'Camera':Object.keys(values).some(k=>caption.includes(k))?'Captions':'Scene'})
      change(ref,values)
    },
    async line(args){
      const value=typed('line',text(args,1).trim()||fail('Give the new text'))
      host.show({section:'Script'})
      change(args._[0],{line:value})
    },
    async camera(args){host.show({tab:'Camera'});change(args.shot,{camera:typed('camera',text(args))})},
    async 'reset-camera'(args){host.show({tab:'Camera'});change(args.shot,{pan:0,tilt:0,motion:.65,zoom:1})},
    async light(args){host.show({tab:'Scene'});change(args.shot,{light:typed('light',args._[0])})},
    async title(args){host.show({tab:'Captions'});change(args.shot,{title:typed('title',text(args))})},
    async callout(args){
      host.show({tab:'Captions'})
      const values={callout:typed('callout',text(args))}
      if(args.x!==undefined)values.calloutX=number(args.x,'x')
      if(args.y!==undefined)values.calloutY=number(args.y,'y')
      change(args.shot,values)
    },
    async captions(args){
      const on=flag(args._[0])
      host.show({tab:'Captions'})
      if(args.shot!==undefined)change(args.shot,{captions:on})
      else host.edit(()=>P().shots.forEach(s=>s.captions=on))
    },
    async 'caption-style'(args){
      host.show({tab:'Captions'})
      if(args.color!==undefined)change(args.shot,{emphasis:typed('emphasis',args.color)})
      const i=focus(args.shot),{emphasis,captions}=P().shots[i]
      validate({...P(),shots:P().shots.map(s=>({...s,emphasis,captions}))})
      host.edit(()=>P().shots.forEach(s=>Object.assign(s,{emphasis,captions})))
    },
    async 'shot-preset'(args,job){
      const i=focus(args.shot),presets=host.presets()
      const label=pick(text(args),presets.map(p=>p[0]),'preset')
      host.show({section:'Assets'})
      const [,index,camera]=presets.find(p=>p[0]===label)
      const from=host.starter().shots[index]
      host.selectShot(i,host.preview(i))
      await mustChange(()=>host.updateShot(sceneOf(P())==='traffic'?{camera,at:from.at,travel:from.travel,follow:from.follow,followers:from.followers,route:from.route}:{camera,subject:'Launch'}),job)
    },
    async sound(args){const on=flag(args._[0]);host.edit(()=>P().sound=on)},
    async trees(args){const n=treeNames.indexOf(pick(args._[0],treeNames,'trees'));host.show({tab:'Scene'});host.edit(()=>P().trees=n)},
    async regen(args){
      const value=args.seed!==undefined?Math.floor(number(args.seed,'seed')):Math.floor(Math.random()*999999)
      host.edit(()=>P().seed=value)
    },

    async script(args){
      const script=typeof args.data==='string'?args.data:fail('Give --file with one line per shot')
      const type=pick(args.scene??sceneOf(P()),['set','harbor','traffic'],'scene')
      const models=pick(args.models??(type==='set'?'grab3d':'none'),['none','grab3d','high'],'models')
      const light=pick(args.light??(type===sceneOf(P())?P().shots[S().selected].light:host.bases()[type].shots[0].light),lights,'light')
      const format=pick(args.aspect??P().aspect,aspects,'aspect')
      compile(script,structuredClone(host.bases()[type]),format,light) // fail early on a bad line or cue
      host.say('Staging the script…')
      await host.generate({type,script,format,lighting:light,hq:models==='high',grab:models==='grab3d'})
    },

    async search(args){
      const query=text(args),source=pick(args.source??'grab3d',['grab3d','sketchfab','shep-model',...textures],'source')
      host.say('Searching '+source+'…')
      const rows=source==='grab3d'?await host.grab3d('search?q='+encodeURIComponent(query)):
        source==='sketchfab'?await host.sketchfab('search?q='+encodeURIComponent(query)):
        await host.fromSources('search?source='+source+'&q='+encodeURIComponent(query))
      host.results(source,query,rows)
      return rows.slice(0,24).map(m=>({id:m.slug??m.uid??m.id,name:m.name,license:m.license,...(m.author?{author:m.author}:{}),...(m.bytes?{bytes:m.bytes}:{})}))
    },
    async add(args){return addModel(args,false)},
    async use(args){return addModel(args,true)},
    async 'remove-model'(args,job){
      const id=args._[0]??fail('Give a model id')
      const i=focus(args.shot),p=P()
      const slug=p.props?.[id]?id:'sf-'+id
      if(sceneOf(p)==='set'){
        if(!p.shots.slice(i).some(s=>s.cast.includes(slug)))fail(id+' is not on set from this shot on')
        host.edit(()=>{for(const s of P().shots.slice(i)){s.cast=s.cast.filter(x=>x!==slug);if(s.focus===slug)s.focus=''}})
      }else{
        if(p.shots[i].prop!==slug)fail('That shot does not hold '+id)
        host.edit(()=>delete P().shots[i].prop)
      }
    },
    async swap(args){
      const [what,id]=args._
      if(!what||!id)fail('swap <object or model id> <new id>')
      const p=P(),object=p.plan?.objects.find(o=>o.id===what||o.name.toLowerCase()===what.toLowerCase())
      const old=object?p.casting[object.id].prop:p.props?.[what]?what:'sf-'+what
      if(object){
        // The planned path, as the review screen's Swap button does it.
        const entry=p.casting[object.id]
        const known=entry.candidates.find(c=>c.id===id)
        if(known){await host.onePrompt.swap(object.id,id);return {model:P().casting[object.id].prop}}
      }
      if(!p.props?.[old])fail('No model '+what+' in this project')
      const source=sourceOf(args,id),model=await fetchModel(source,id)
      if(!host.fits(P(),model))fail('That model is too large to add to this project')
      host.edit(()=>{
        const project=P(),was=project.props[old]??fail(what+' was removed while downloading')
        project.props={...project.props,[model.slug]:{...host.propOf(model),...(was.meters?{meters:was.meters,spot:was.spot}:{})}}
        for(const s of project.shots){
          if(s.prop===old)s.prop=model.slug
          if(s.cast)s.cast=[...new Set(s.cast.map(x=>x===old?model.slug:x))]
          if(s.focus===old)s.focus=model.slug
        }
        if(object)project.casting={...project.casting,[object.id]:{...project.casting[object.id],prop:model.slug}}
        if(model.slug!==old){const {[old]:gone,...rest}=project.props;project.props=rest}
      })
      return {model:model.slug,name:model.name}
    },
    async 'import-glb'(args){
      if(typeof args.data!=='string')fail('Give a .glb file')
      const bytes=await (await fetch(args.data)).blob()
      focus(args.shot)
      if(!await host.loadModel(new File([bytes],String(args.filename??'model.glb'))))fail('The model could not be imported')
    },
    async texture(args){
      const id=args._[0]??fail('Give a texture id (see search --source polyhaven-texture)')
      const source=pick(args.source??'polyhaven-texture',textures,'source')
      const asset=await host.fromSources('asset?source='+source+'&id='+encodeURIComponent(id))
      host.edit(()=>P().texture=host.propOf(asset))
      const shows=sceneOf(P())==='set'||P().kit
      return {texture:asset.name,...(shows?{}:{note:'This scene has no textured ground to show it'})}
    },

    async plan(args){return makePlan(args.data??fail('Give --file plan.json'),args)},
    async cast(args){return makeCast(args.quality)},
    async pick(args){
      const d=planned()
      if(!d.cast)fail('Run cast first')
      choose(d.plan.objects,d.cast,args.data??(args._.length>1?{[args._[0]]:args._.slice(1)}:fail('pick <object> <model id>, or --file picks.json')))
      return Object.fromEntries(d.plan.objects.map(o=>[o.id,{object:o.name,picks:d.cast[o.id].none?'none':d.cast[o.id].order}]))
    },
    async stage(args){return makeStage(args)},
    async review(args){
      const rows=reviewRows()
      if(args._[0]==='close'){if($('modal').open)$('modal').close()}
      else await host.onePrompt.review()
      return rows
    },
    async rewrite(args){
      reviewRows()
      const i=focus(args._[0]??fail('Give a shot'))
      await host.onePrompt.rewrite(P().shots[i].id,text(args,1))
      return reviewRows()[i]
    },
    async 'redo-shot'(args){
      reviewRows()
      const data=args.data??fail('Give --file shot.json with "shot" and "new_objects"')
      const i=focus(args._[0]??fail('Give a shot')),p=P(),id=p.shots[i].id
      const made=await api('test/shot',{plan:p.plan,id,shot:data})
      if(made.objects.length){
        made.cast=await api('test/candidates',{objects:made.objects,quality:p.quality??'standard'})
        // Picks for new objects are named by object name, or by the key used in the file.
        const picks=Object.fromEntries(Object.entries(data.picks??{}).map(([k,v])=>[data.new_objects?.find(o=>o.key===k)?.name??k,v]))
        choose(made.objects,made.cast,picks)
        autoPick(made.objects,made.cast,!!args.auto)
      }
      await host.onePrompt.redo(id,'',made)
      return reviewRows()[i]
    },
    async export(args){return exportVideo(args)},
    async pipeline(args){
      const data=args.data??fail('Give --file with plan and picks')
      const step=async(name,work)=>{host.say('Pipeline: '+name+'…');return work()}
      await step('plan',()=>makePlan(data,args))
      const found=await step('cast',()=>makeCast(args.quality??data.quality))
      choose(draft.plan.objects,draft.cast,data.picks)
      const open=draft.plan.objects.filter(o=>!draft.cast[o.id].order.length&&!draft.cast[o.id].none&&draft.cast[o.id].candidates.length)
      if(open.length&&!args.auto)return {stopped:'after cast',needPicks:open.map(o=>o.id),candidates:found,next:'pick, then stage'}
      const staged=await step('stage',()=>makeStage(args))
      const review=reviewRows()
      if(args.export)return {staged,export:await step('export',()=>exportVideo(args))}
      await host.onePrompt.review()
      return {staged,review}
    },

    async play(){if(!S().playing)host.play()},
    async pause(){host.pause()},
    async seek(args){host.seek(number(args._[0],'seconds'))},
    async rate(args){host.show({rate:pick(args._[0],[.5,1,1.5,2],'rate')})},
    async loop(args){if(flag(args._[0])!==S().looping)$('loop').click()},
    async tab(args){host.show({tab:pick(args._[0],['Scene','Camera','Captions'],'tab')})},
    async section(args){host.show({section:pick(args._[0],['Shots','Script','Assets'],'section')})},
    async view(args){
      const name=pick(args._[0],['safe','expand','orbit','panel'],'view'),on=flag(args._[1])
      const now={safe:()=>!$('guides').hidden,expand:()=>document.body.classList.contains('large'),orbit:()=>$('orbit').classList.contains('on'),panel:()=>!document.body.classList.contains('collapsed')}[name]()
      if(on!==now)$(name==='panel'?(on?'openPanel':'closePanel'):{safe:'safe',expand:'maximize',orbit:'orbit'}[name]).click()
    },
    async 'timeline-zoom'(args){const v=number(args._[0],'zoom');if(!(v>=100&&v<=400))fail('zoom is 100 to 400');host.show({zoom:v})},
  }
  const keepsDialog=new Set(['review','projects','presets','catalog','dump','credits'])

  async function perform(job){
    job.messages=[]
    active.set(job.id,job)
    bubble()
    let answer
    try{
      // A dialog left open would hide the change being made.
      if(!keepsDialog.has(job.command)&&$('modal').open&&!S().exporting&&active.size===1)$('modal').close()
      const args={...job.args,_:(job.args._??[]).map(String)}
      const action=run[job.command]??fail('Unknown command: '+job.command)
      lastStep=''
      const result=await action(args,job)
      await host.ready()
      answer={id:job.id,ok:true,message:job.command+' done',result,messages:job.messages}
    }catch(e){
      console.error(e)
      answer={id:job.id,ok:false,message:e.name==='AbortError'?'Cancelled':e.message,messages:job.messages}
    }
    active.delete(job.id)
    stateDirty=true
    if(active.size)bubble()
    else{host.hold('');host.say((answer.ok?'Done · ':'Failed · ')+label(job)+(answer.ok?'':' · '+answer.message))}
    await report(answer)
  }

  return {
    connect(){
      source=new EventSource('api/test/events')
      source.addEventListener('hello',e=>{pageId=JSON.parse(e.data).page;stateDirty=true;report();host.say('Test mode · waiting for commands')})
      source.addEventListener('command',e=>perform(JSON.parse(e.data)))
      source.addEventListener('replaced',()=>{source.close();host.say('Test mode moved to another tab')})
      window.addEventListener('error',e=>note('error',e.message))
      window.addEventListener('unhandledrejection',e=>note('error',String(e.reason?.message??e.reason)))
      // Playback, clicks and typing by hand are part of the state too.
      let last=''
      setInterval(()=>{
        const s=S(),mark=s.selected+'/'+s.playing+'/'+(s.playing?0:s.time)
        if(mark!==last){last=mark;stateDirty=true;soon()}
      },500)
    },
    said(message){
      for(const job of active.values())job.messages.push(message)
      note('message',message)
    },
    step(message){
      lastStep=message
      host.say(message)
    },
    progress(value,message){
      lastStep=message
      const tenth=Math.floor(value*10)
      if(message!==this.seen&&(!message.startsWith('Rendering')||tenth!==this.tenth)){this.seen=message;this.tenth=tenth;note('step',message)}
      if(active.size)host.hold(bubble()+' — '+message)
    },
    changed(){stateDirty=true;note('change',P().title+' · '+P().shots.length+' shots')},
  }
}
