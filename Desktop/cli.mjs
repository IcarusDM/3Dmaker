// Command line for test mode: node cli.mjs --test <command> [arguments]. See docs/README.md, "Test mode".
import {spawn} from 'node:child_process'
import {openSync} from 'node:fs'
import {readFile,writeFile,stat} from 'node:fs/promises'
import {request} from 'node:http'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {COMMANDS,command} from './testcommands.mjs'

const root=path.dirname(fileURLToPath(import.meta.url))

// --name value, --switch, and plain words. Words may follow a switch that takes no value.
const SWITCHES=new Set(['test','auto','export','follow','no-open'])
function parse(argv){
  const args={_:[]}
  for(let i=0;i<argv.length;i++){
    const a=argv[i]
    if(!a.startsWith('--')){args._.push(a);continue}
    const [key,inline]=a.slice(2).split(/=(.*)/s)
    if(inline!==undefined)args[key]=inline
    else if(!SWITCHES.has(key)&&i+1<argv.length&&!argv[i+1].startsWith('--'))args[key]=argv[++i]
    else args[key]=true
  }
  return args
}
const argv=parse(process.argv.slice(2))
const port=Number(argv.port||process.env.MAKER_PORT)||4320
const address='http://127.0.0.1:'+port
const sleep=ms=>new Promise(ok=>setTimeout(ok,ms))

// node:http, because an export can keep an answer waiting far longer than fetch allows.
function http(route,body){
  return new Promise((ok,fail)=>{
    const data=body===undefined?null:Buffer.from(JSON.stringify(body))
    const req=request(address+route,{method:data?'POST':'GET',headers:data?{'Content-Type':'application/json','Content-Length':data.length}:{}},res=>{
      const chunks=[]
      res.on('data',c=>chunks.push(c))
      res.on('end',()=>{
        let json
        try{json=JSON.parse(Buffer.concat(chunks))}catch{return fail(Error('Unexpected answer from the server ('+res.statusCode+')'))}
        res.statusCode<300?ok(json):fail(Error(json.error||'Server error '+res.statusCode))
      })
    })
    req.on('error',fail)
    req.end(data??undefined)
  })
}
async function server(){
  try{return await http('/api/status')}
  catch(e){if(e.code==='ECONNREFUSED')return null;throw e}
}
async function running(){
  const status=await server()
  if(!status)throw Error('No test server on port '+port+'. Start it with: node cli.mjs --test start')
  if(!status.test)throw Error('Port '+port+' has a normal 3DMaker server. Stop it or use --port.')
}
function help(){
  const lines=['Usage: node cli.mjs --test <command> [arguments] [--agent name] [--port n]','',
    'Session',
    '  start [--new [title] | --open name|file | --example x | --preset name | --template id] [--no-open]',
    '  serve      run the test server in this window',
    '  stop       stop the test server',
    '  flow file.json   run a list of commands in order: [{"command":"new","args":{"_":["Demo"]}}, ...]']
  let group='Session'
  for(const c of COMMANDS){
    if(c.group!==group){group=c.group;lines.push('',group)}
    lines.push('  '+c.usage,'      '+c.about)
  }
  console.log(lines.join('\n'))
}
// Files are read here, so the server and page never open paths.
async function attach(name,args){
  const types={'.json':t=>JSON.parse(t),'.maker':t=>JSON.parse(t),'.txt':t=>t}
  let file=typeof args.file==='string'?args.file:null
  delete args.file
  if(!file&&['open','import-glb'].includes(name)&&args._.length){
    const maybe=args._.join(' ')
    if(await stat(maybe).then(s=>s.isFile(),()=>false)){file=maybe;args._=[]}
  }
  if(!file)return args
  const kind=path.extname(file).toLowerCase()
  if(kind==='.glb')args.data='data:model/gltf-binary;base64,'+(await readFile(file)).toString('base64')
  else{
    const text=(await readFile(file,'utf8')).replace(/^﻿/,'')
    args.data=(types[kind]??types['.txt'])(text)
  }
  args.filename=path.basename(file)
  return args
}
async function send(name,args,agent){
  const spec=command(name)
  if(!spec)throw Error('Unknown command: '+name+' (see help)')
  const out=name==='dump'&&typeof args.out==='string'?args.out:null
  delete args.out
  const answer=await http('/api/test/command',{command:name,args:await attach(name,args),agent})
  if(out&&answer.ok){await writeFile(out,JSON.stringify(answer.result,null,2));answer.result={written:path.resolve(out)}}
  // Full state is long; show it for changes in brief, and in full with "state".
  if(answer.state){
    const {shots,...rest}=answer.state
    answer.state={...rest,shots:shots.map(s=>s.n+'. '+s.name+' · '+s.camera+' · '+s.duration+'s · '+s.line)}
  }
  return answer
}
const show=value=>console.log(JSON.stringify(value,null,2))

async function openPage(){
  const url=address+'/test'
  if(argv['no-open']||process.env.MAKER_NO_OPEN)return console.error('Open '+url+' in a browser.')
  const [program,parameters]=process.platform==='win32'?['cmd',['/c','start','',url]]:[process.platform==='darwin'?'open':'xdg-open',[url]]
  spawn(program,parameters,{detached:true,stdio:'ignore'}).unref()
}
async function start(){
  const status=await server()
  if(status&&!status.test)throw Error('Port '+port+' has a normal 3DMaker server. Stop it or use --port.')
  if(!status){
    const log=openSync(path.join(root,'test-mode.log'),'a')
    spawn(process.execPath,[path.join(root,'server.mjs'),'--test'],{cwd:root,detached:true,stdio:['ignore',log,log],windowsHide:true,env:{...process.env,MAKER_PORT:String(port)}}).unref()
    for(let i=0;!await server();i++){
      if(i>100)throw Error('The server did not start. See Desktop/test-mode.log')
      await sleep(200)
    }
  }
  let connected=(await http('/api/test/state')).page
  if(!connected){
    await openPage()
    for(let i=0;i<150&&!connected;i++){
      await sleep(400)
      connected=(await http('/api/test/state')).page
    }
  }
  const load=['new','open','example','preset','template'].find(k=>argv[k]!==undefined)
  if(load){
    const args={...argv,_:argv[load]===true?[]:[String(argv[load])]}
    for(const k of ['test','port','agent','no-open',load])delete args[k]
    const answer=await send(load,args,argv.agent||'main')
    show({server:address+'/test',started:!status,...answer})
    if(!answer.ok)process.exitCode=1
  }else show({server:address+'/test',started:!status,page:connected,state:(await http('/api/test/state')).state})
}
async function signals(){
  let since=Number(argv.since)||0
  for(;;){
    const got=await http('/api/test/signals?since='+since)
    for(const s of got.signals)console.log(s.n+' '+s.time.slice(11,19)+' '+s.type+(s.agent?' ['+s.agent+']':'')+(s.command?' '+s.command:'')+(s.text?' · '+s.text:''))
    since=got.last
    if(!argv.follow)return
    await sleep(500)
  }
}

async function main(){
  const [name,...rest]=argv._
  if(!name||name==='help')return help()
  if(name==='serve'){
    process.env.MAKER_PORT=String(port)
    process.argv.push('--test')
    return import('./server.mjs')
  }
  if(name==='start')return start()
  await running()
  if(name==='stop')return show(await http('/api/test/stop',{}))
  if(name==='state')return show(await http('/api/test/state'))
  if(name==='signals')return signals()
  if(name==='agents')return show(await http('/api/test/agents',{release:argv.release}))
  const agent=typeof argv.agent==='string'?argv.agent:process.env.MAKER_AGENT||'main'
  const args={...argv,_:rest}
  for(const k of ['test','port','agent'])delete args[k]
  if(name==='flow'){
    const steps=JSON.parse(await readFile(typeof args.file==='string'?args.file:rest[0],'utf8'))
    const base=path.dirname(path.resolve(typeof args.file==='string'?args.file:rest[0]))
    for(const [i,step] of steps.entries()){
      const a={_:[],...step.args}
      if(typeof a.file==='string')a.file=path.resolve(base,a.file)
      const answer=await send(step.command,a,step.agent??agent)
      console.log((i+1)+'/'+steps.length+' '+step.command+': '+(answer.ok?'ok':'FAILED · '+answer.message))
      if(!answer.ok){show(answer);process.exitCode=1;return}
      if(i===steps.length-1)show(answer)
    }
    return
  }
  const answer=await send(name,args,agent)
  show(answer)
  if(!answer.ok)process.exitCode=1
}
main().catch(e=>{console.error('Error: '+e.message);process.exitCode=1})
