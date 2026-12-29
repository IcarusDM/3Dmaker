// 3DMaker local server: serves Web/, stores projects and generated presets, encodes MP4 with FFmpeg.
// Listens on 127.0.0.1 only.
import {createServer} from 'node:http'
import {spawn,execFile} from 'node:child_process'
import {createReadStream} from 'node:fs'
import {mkdir,readFile,writeFile,readdir,stat,rm,rename,mkdtemp} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {validate} from './src/director.js'
import {createVoice} from './voice.mjs'
import {provider} from './apikeys.mjs'
import {createWriter} from './writer.mjs'
import {createSources} from './sources.mjs'
import {createGrab3d} from './grab3d.mjs'
import {createSketchfab} from './sketchfab.mjs'
import {createOneShot} from './oneshot.mjs'
import {createTestMode} from './testmode.mjs'
import {cpus,setPriority,constants as osConstants} from 'node:os'

const root=path.dirname(fileURLToPath(import.meta.url))
const web=path.resolve(root,'../Web')
const data=process.env.MAKER_DATA?path.resolve(process.env.MAKER_DATA):root
const dirs={projects:path.join(data,'Projects'),presets:path.join(data,'Library','presets'),exports:path.join(data,'Exports')}
// Test mode: a command line drives the editor at /test, and Groq and EasyVoice are never called.
const testing=process.argv.includes('--test')
const port=Number(process.env.MAKER_PORT)||(testing?4320:4310)
const hosts=new Set(['127.0.0.1:'+port,'localhost:'+port])
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.maker':'application/json','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.mp4':'video/mp4','.txt':'text/plain; charset=utf-8','.webp':'image/webp'}
const jobs=new Map()
const grab3d=createGrab3d({cacheDir:path.join(data,'Library','grab3d')})
// Encoding may use at most MAKER_CPU percent of the cores (the export dialog can ask for less).
const cpuCap=Math.min(100,Math.max(10,Number(process.env.MAKER_CPU)||100))/100
const threadsFor=share=>Math.max(1,Math.floor(cpus().length*Math.min(cpuCap,share)))
const keys={
  groq:provider({name:'Groq',base:process.env.GROQ_BASE_URL||'https://api.groq.com/openai/v1',env:'GROQ_API_KEY',file:process.env.GROQ_KEY_FILE||path.join(root,'groq.key'),
    check:(base,key)=>fetch(base+'/models',{headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(20_000)})}),
  // EasyVoice documents no key check, so speak two characters.
  easyvoice:provider({name:'EasyVoice',base:process.env.EASYVOICE_BASE_URL||'https://easyvoice.ae/api/v1',env:'EASYVOICE_API_KEY',file:process.env.EASYVOICE_KEY_FILE||path.join(root,'easyvoice.key'),
    check:(base,key)=>fetch(base+'/audio/speech',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({input:'Ok',voice:'af_heart',response_format:'wav'}),signal:AbortSignal.timeout(30_000)})})
}
keys.sketchfab=provider({name:'Sketchfab',base:'https://api.sketchfab.com/v3',env:'SKETCHFAB_API_TOKEN',file:process.env.SKETCHFAB_KEY_FILE||path.join(root,'sketchfab.key'),
  check:(base,key)=>fetch(base+'/me',{headers:{Authorization:'Token '+key},signal:AbortSignal.timeout(20_000)})})
if(testing)for(const name of ['groq','easyvoice'])keys[name]={name:keys[name].name,base:keys[name].base,key:async()=>'',source:async()=>'none',
  set:async()=>{throw new Reject(409,'Test mode: Groq and EasyVoice are off')}}
const sketchfab=createSketchfab({cacheDir:path.join(data,'Library','sketchfab'),token:keys.sketchfab.key,vocabulary:()=>grab3d.names()})
const oneShot=createOneShot({groq:keys.groq,grab3d,sketchfab})
const voice=createVoice({cacheDir:path.join(data,'Library','voice'),easyvoice:keys.easyvoice,groq:keys.groq})
const write=createWriter({groq:keys.groq})
const sources=createSources({cacheDir:path.join(data,'Library','sources')})
const keyStatus=async()=>({voice:!!await keys.easyvoice.key(),writer:!!await keys.groq.key(),sketchfab:!!await keys.sketchfab.key(),keys:{groq:await keys.groq.source(),easyvoice:await keys.easyvoice.source(),sketchfab:await keys.sketchfab.source()}})
const testMode=testing?createTestMode({oneShot}):null
const ffmpeg=process.env.FFMPEG||'ffmpeg',ffprobe=process.env.FFPROBE||'ffprobe'
const hasFfmpeg=await new Promise(ok=>execFile(ffmpeg,['-version'],e=>ok(!e)))

class Reject extends Error{constructor(status,message){super(message);this.status=status}}
const send=(res,status,body,type='application/json')=>{
  res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
  res.end(type==='application/json'?JSON.stringify(body):body)
}
async function body(req,limit){
  const chunks=[]
  let size=0
  for await(const chunk of req){
    size+=chunk.length
    if(size>limit)throw new Reject(413,'Request is too large')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}
const parse=buffer=>{try{return JSON.parse(buffer.toString('utf8'))}catch{throw new Reject(400,'Invalid JSON')}}
const project=buffer=>{try{return validate(parse(buffer))}catch(e){throw new Reject(400,e.message)}}
const safe=name=>String(name).replace(/[^\w -]/g,'').trim().slice(0,65)||'3DMaker'
const exists=file=>stat(file).then(()=>true,()=>false)
const stamp=()=>new Date().toISOString().replace(/[-:]/g,'').replace('T','-').slice(0,15)

async function atomic(file,text){
  const temp=file+'.'+randomUUID()+'.tmp'
  await writeFile(temp,text)
  await rename(temp,file)
}
// A project keeps its file while its id matches; a different project with the same title gets a new file.
async function saveProject(p){
  await mkdir(dirs.projects,{recursive:true})
  const base=safe(p.title)
  for(let n=1;;n++){
    const file=path.join(dirs.projects,base+(n>1?' '+n:'')+'.maker')
    if(await exists(file)){
      const old=await readFile(file,'utf8').then(JSON.parse).catch(()=>null)
      if(!p.id||old?.id!==p.id)continue
    }
    await atomic(file,JSON.stringify(p,null,2))
    return file
  }
}
// Generated storyboards are kept forever: every one gets its own id.
async function savePreset(p){
  await mkdir(dirs.presets,{recursive:true})
  const id='preset-'+stamp()+'-'+randomUUID().slice(0,8)
  const stored={...p,id:undefined,recipe:{...p.recipe,id,generator:'local rule-based planner (director.js compile)',created:new Date().toISOString()}}
  await writeFile(path.join(dirs.presets,id+'.json'),JSON.stringify(stored,null,2),{flag:'wx'})
  return id
}
async function list(dir){
  const files=await readdir(dir).catch(()=>[])
  const rows=await Promise.all(files.filter(f=>/\.(json|maker)$/.test(f)).map(async f=>{
    const file=path.join(dir,f)
    try{
      const [text,info]=await Promise.all([readFile(file,'utf8'),stat(file)])
      return {id:f,title:JSON.parse(text).title,modified:info.mtime.toISOString()}
    }catch{return null}
  }))
  return rows.filter(Boolean).sort((a,b)=>b.modified.localeCompare(a.modified))
}
function inside(dir,name){
  const file=path.resolve(dir,name)
  if(!file.startsWith(dir+path.sep))throw new Reject(403,'Forbidden path')
  return file
}
async function file(res,target,extra={}){
  const info=await stat(target).catch(()=>null)
  if(!info?.isFile())throw new Reject(404,'Not found')
  res.writeHead(200,{'Content-Type':types[path.extname(target).toLowerCase()]||'application/octet-stream','Content-Length':info.size,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra})
  createReadStream(target).pipe(res)
}

async function dispose(id){
  const job=jobs.get(id)
  if(!job)return
  jobs.delete(id)
  if(job.proc&&job.proc.exitCode===null){job.proc.kill();await job.done}
  await rm(job.temp,{recursive:true,force:true}).catch(()=>{})
}
function encoder(job){
  const {fps,frames,audio,output}=job
  const args=['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','pipe:0']
  if(audio)args.push('-i',audio,'-c:a','aac','-b:a','160k')
  args.push('-vf','scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v','libx264','-preset','medium','-crf','18','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
    '-t',String(frames/fps),'-movflags','+faststart',output)
  args.splice(args.length-1,0,'-threads',String(job.threads))
  args.unshift('-filter_threads',String(job.threads),'-threads',String(job.threads))
  const proc=spawn(ffmpeg,args,{stdio:['pipe','ignore','pipe'],windowsHide:true})
  // Keep the rest of the computer responsive while encoding.
  try{if(job.threads<cpus().length)setPriority(proc.pid,osConstants.priority.PRIORITY_BELOW_NORMAL)}catch{}
  let log=''
  proc.stderr.on('data',d=>log=(log+d).slice(-2000))
  proc.stdin.on('error',()=>{})
  job.proc=proc
  job.done=new Promise(ok=>{
    proc.on('error',e=>ok({code:-1,log:e.message}))
    proc.on('close',code=>ok({code,log}))
  })
}
const probe=target=>new Promise((ok,fail)=>execFile(ffprobe,['-v','error','-show_entries','format=duration,size:stream=codec_name,codec_type,width,height,nb_frames','-of','json',target],(e,out)=>e?fail(e):ok(JSON.parse(out))))

async function exportRoute(req,res,parts,url){
  if(!hasFfmpeg)throw new Reject(503,'FFmpeg was not found on PATH')
  if(parts.length===2&&req.method==='POST'){
    const o=parse(await body(req,60_000))
    const even=n=>Number.isInteger(n)&&n>=2&&n<=1920&&n%2===0
    if(!even(o.width)||!even(o.height)||![24,30].includes(o.fps)||!Number.isInteger(o.frames)||o.frames<1||o.frames>18000)throw new Reject(400,'Invalid export settings')
    if(jobs.size>=2)throw new Reject(429,'Another export is already running')
    await mkdir(dirs.exports,{recursive:true})
    const id=randomUUID(),temp=await mkdtemp(path.join(tmpdir(),'3dmaker-'))
    const name=safe(o.name)+'-'+stamp()+'-'+id.slice(0,4)+'.mp4'
    jobs.set(id,{temp,fps:o.fps,frames:o.frames,sound:!!o.sound,next:0,name,credits:typeof o.credits==='string'?o.credits.slice(0,20_000):'',threads:threadsFor([.3,.5,1].includes(o.cpu)?o.cpu:.5),output:path.join(temp,'out.mp4')})
    return send(res,200,{id})
  }
  const id=parts[2],job=jobs.get(id)
  if(!job)throw new Reject(404,'Unknown export')
  if(req.method==='DELETE'){await dispose(id);return send(res,200,{})}
  if(req.method!=='POST')throw new Reject(405,'Method not allowed')
  if(parts[3]==='audio'){
    if(job.proc)throw new Reject(409,'Send audio before the first frame')
    job.audio=path.join(job.temp,'audio.wav')
    await writeFile(job.audio,await body(req,70_000_000))
    return send(res,200,{})
  }
  if(parts[3]==='frame'){
    if(Number(url.searchParams.get('n'))!==job.next||job.next>=job.frames)throw new Reject(409,'Frame out of order')
    const jpeg=await body(req,15_000_000)
    if(jpeg[0]!==0xff||jpeg[1]!==0xd8)throw new Reject(400,'Frames must be JPEG')
    if(!job.proc){
      if(job.sound&&!job.audio)throw new Reject(409,'Audio is missing')
      encoder(job)
    }
    if(job.proc.exitCode!==null)throw new Reject(500,'FFmpeg stopped: '+(await job.done).log)
    job.next++
    if(!job.proc.stdin.write(jpeg))await Promise.race([new Promise(ok=>job.proc.stdin.once('drain',ok)),job.done])
    return send(res,200,{})
  }
  if(parts[3]==='finish'){
    if(job.next!==job.frames)throw new Reject(409,'Missing frames')
    job.proc.stdin.end()
    const {code,log}=await job.done
    if(code!==0){await dispose(id);throw new Reject(500,'FFmpeg failed: '+log)}
    const target=path.join(dirs.exports,job.name)
    // The temp folder may be on another drive, so copy instead of rename.
    await writeFile(target,await readFile(job.output),{flag:'wx'})
    if(job.credits)await writeFile(target.replace(/\.mp4$/,'.credits.txt'),job.credits)
    const info=await probe(target)
    await dispose(id)
    return send(res,200,{path:target,url:'api/exports/'+encodeURIComponent(path.basename(target)),probe:info})
  }
  throw new Reject(404,'Not found')
}

async function route(req,res){
  if(!hosts.has(req.headers.host))throw new Reject(403,'Unknown host')
  const origin=req.headers.origin
  if(origin&&origin!=='http://'+req.headers.host)throw new Reject(403,'Cross-origin request refused')
  const url=new URL(req.url,'http://'+req.headers.host)
  let pathname
  try{pathname=decodeURIComponent(url.pathname)}catch{throw new Reject(400,'Bad URL')}
  const parts=pathname.split('/').filter(Boolean)
  if(parts[0]==='api'){
    const [,kind,name]=parts
    if(kind==='status')return send(res,200,{app:'3DMaker',ffmpeg:hasFfmpeg,...await keyStatus(),...(testing&&{test:true})})
    if(testing){
      if(kind==='test')return testMode.route(req,res,name,url,{send,body,parse,Reject})
      if(['script','voice','oneshot'].includes(kind))throw new Reject(409,'Test mode: Groq and EasyVoice are off. Supply the script, plan and picks through the command line.')
    }
    if(kind==='key'&&!name&&req.method==='POST'){
      // Only the editor page itself may change the key.
      if(!origin)throw new Reject(403,'Open the editor to set the key')
      const {provider:which,key}=parse(await body(req,1_000))??{}
      if(!Object.hasOwn(keys,which))throw new Reject(400,'Unknown service')
      await keys[which].set(key)
      return send(res,200,await keyStatus())
    }
    if(kind==='script'&&!name&&req.method==='POST')return send(res,200,await write(parse(await body(req,20_000))??{}))
    if(kind==='voice'&&!name&&req.method==='POST')return send(res,200,await voice.generate(parse(await body(req,5_000))??{}))
    if(kind==='grab3d'&&name==='search'&&req.method==='GET')return send(res,200,await grab3d.search(url.searchParams.get('q')??''))
    if(kind==='grab3d'&&name==='match'&&req.method==='POST')return send(res,200,await grab3d.match(parse(await body(req,10_000))?.lines))
    if(kind==='grab3d'&&name==='model'&&parts[3]&&req.method==='GET')return send(res,200,await grab3d.model(parts[3]))
    if(kind==='grab3d'&&name==='thumb'&&parts[3]&&req.method==='GET')return file(res,await grab3d.thumb(parts[3]))
    if(kind==='sources'&&name==='search'&&req.method==='GET')return send(res,200,await sources.search(url.searchParams.get('source'),url.searchParams.get('q')??''))
    if(kind==='sources'&&name==='asset'&&req.method==='GET')return send(res,200,await sources.asset(url.searchParams.get('source'),url.searchParams.get('id')??''))
    if(kind==='sources'&&name==='thumb'&&parts[3]&&req.method==='GET'){
      const {bytes,type}=await sources.thumb(parts[3])
      return send(res,200,bytes,type)
    }
    if(kind==='sketchfab'&&name==='search'&&req.method==='GET')return send(res,200,await sketchfab.search(url.searchParams.get('q')??''))
    if(kind==='sketchfab'&&name==='match'&&req.method==='POST')return send(res,200,await sketchfab.match(parse(await body(req,10_000))?.lines))
    if(kind==='sketchfab'&&name==='model'&&parts[3]&&req.method==='GET')return send(res,200,await sketchfab.model(parts[3]))
    if(kind==='sketchfab'&&name==='thumb'&&parts[3]&&req.method==='GET'){
      const {bytes,type}=await sketchfab.thumb(parts[3])
      return send(res,200,bytes,type)
    }
    if(kind==='oneshot'&&['plan','shot','cast'].includes(name)&&req.method==='POST')return send(res,200,await oneShot[name](parse(await body(req,60_000))??{}))
    if(kind==='export')return exportRoute(req,res,parts,url)
    if(kind==='exports'&&name&&req.method==='GET')return file(res,inside(dirs.exports,name))
    if(kind==='save'&&req.method==='POST')return send(res,200,{path:await saveProject(project(await body(req,90_000_000)))})
    if(kind==='presets'&&!name&&req.method==='POST')return send(res,200,{id:await savePreset(project(await body(req,90_000_000)))})
    if((kind==='projects'||kind==='presets')&&req.method==='GET'){
      if(!name)return send(res,200,await list(dirs[kind]))
      return file(res,inside(dirs[kind],name))
    }
    throw new Reject(404,'Not found')
  }
  if(req.method!=='GET'&&req.method!=='HEAD')throw new Reject(405,'Method not allowed')
  if(testing&&(!parts.length||pathname==='/test/')){res.writeHead(302,{Location:'/test'});return res.end()}
  return file(res,inside(web,testing&&pathname==='/test'?'index.html':parts.join('/')||'index.html'),{'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob:; media-src 'self' blob:"})
}

const server=createServer((req,res)=>route(req,res).catch(e=>{
  if(!e.status)console.error(e)
  if(res.headersSent)return res.destroy()
  send(res,e.status||500,{error:e.status?e.message:'Internal error'})
}))
server.on('error',e=>{
  console.error(e.code==='EADDRINUSE'?'Port '+port+' is in use. Is 3DMaker already running? Set MAKER_PORT to use another port.':e.message)
  process.exit(1)
})
server.listen(port,'127.0.0.1',()=>{
  const address='http://127.0.0.1:'+port+(testing?'/test':'/')
  console.log('3DMaker is running at '+address+(hasFfmpeg?'':'\nFFmpeg not found: MP4 export is unavailable.'))
  if(process.argv.includes('--open')&&!process.env.MAKER_NO_OPEN)spawn('cmd',['/c','start','',address],{detached:true,stdio:'ignore'}).unref()
})
