// Test mode, server side. Only loaded into the routes when the server is started with --test.
// Carries commands from the command line to the /test page and the answers back, for up to 4 agents.
import {command,COMMANDS} from './testcommands.mjs'

const MAX_AGENTS=4
const IDLE=2*60_000    // an agent silent this long gives up its place
const PAGE_WAIT=60_000 // how long a command waits for a page to be there

export function createTestMode({oneShot}){
  let page=null,pageNumber=0,nextId=1,signalNumber=0,state=null
  const queue=[],running=new Map(),agents=new Map(),signals=[]

  function signal(entry){
    signals.push({n:++signalNumber,time:new Date().toISOString(),...entry})
    if(signals.length>1000)signals.shift()
  }
  const busy=name=>[...queue,...running.values()].some(j=>j.agent===name)
  function claim(name){
    for(const [other,seen] of agents)if(!busy(other)&&Date.now()-seen>IDLE)agents.delete(other)
    if(!agents.has(name)&&agents.size>=MAX_AGENTS)return false
    agents.set(name,Date.now())
    return true
  }
  function finish(job,answer){
    clearTimeout(job.timer)
    running.delete(job.id)
    const at=queue.indexOf(job)
    if(at>=0)queue.splice(at,1)
    if(agents.has(job.agent))agents.set(job.agent,Date.now())
    signal({type:answer.ok?'done':'error',agent:job.agent,command:job.command,text:answer.message??''})
    job.reply(answer)
    pump()
  }
  // Commands start in order. An 'alone' command waits for the page to be free and holds back the ones behind it.
  function pump(){
    if(!page)return
    const taken=new Set([...running.values()].map(j=>j.agent))
    for(const job of [...queue]){
      if([...running.values()].some(j=>j.alone)||running.size>=MAX_AGENTS)return
      if(job.alone&&running.size)return
      if(taken.has(job.agent))continue
      queue.splice(queue.indexOf(job),1)
      clearTimeout(job.timer)
      running.set(job.id,job)
      taken.add(job.agent)
      signal({type:'start',agent:job.agent,command:job.command})
      page.res.write('event: command\ndata: '+JSON.stringify({id:job.id,command:job.command,args:job.args,agent:job.agent})+'\n\n')
    }
  }
  function dropPage(reason){
    page=null
    signal({type:'page',text:reason})
    for(const job of [...running.values()])finish(job,{ok:false,message:'The page '+reason+' while this command was running'})
    for(const job of queue)job.timer=setTimeout(()=>finish(job,{ok:false,message:'No /test page is open'}),PAGE_WAIT)
  }
  const summary=()=>({page:!!page,running:[...running.values()].map(j=>({agent:j.agent,command:j.command})),
    queued:queue.map(j=>({agent:j.agent,command:j.command})),agents:[...agents.keys()],state,lastSignal:signalNumber})

  async function route(req,res,name,url,{send,body,parse,Reject}){
    const json=async limit=>parse(await body(req,limit))??{}
    const post=req.method==='POST'
    // The command channel is for the command line, which sends no Origin; pages may not use it.
    if(['command','agents','stop'].includes(name)&&req.headers.origin)throw new Reject(403,'Use the command line')
    if(name==='events'&&req.method==='GET'){
      // The newest page drives; an older tab is told to let go.
      if(page){page.res.end('event: replaced\ndata: {}\n\n');dropPage('was replaced')}
      res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
      const mine=page={id:String(++pageNumber),res}
      res.write('event: hello\ndata: '+JSON.stringify({page:mine.id})+'\n\n')
      const beat=setInterval(()=>res.write(': beat\n\n'),15_000)
      res.on('close',()=>{clearInterval(beat);if(page===mine)dropPage('was closed')})
      signal({type:'page',text:'connected'})
      for(const job of queue)clearTimeout(job.timer)
      pump()
      return
    }
    if(name==='command'&&post){
      const {command:what,args={},agent='main'}=await json(130_000_000)
      const spec=command(what)
      if(!spec||spec.kind==='server')throw new Reject(400,'Unknown command: '+what)
      const who=String(agent).slice(0,32)
      if(!claim(who))throw new Reject(429,'All '+MAX_AGENTS+' agent places are taken ('+[...agents.keys()].join(', ')+'). Release one with: agents --release <name>')
      const job={id:nextId++,command:what,args,agent:who,alone:spec.kind==='alone'}
      job.reply=answer=>{job.done=true;if(!res.writableEnded&&!res.destroyed)send(res,200,answer)}
      // A command line that gives up takes its waiting command with it.
      res.on('close',()=>{const at=queue.indexOf(job);if(at>=0&&!job.done){clearTimeout(job.timer);queue.splice(at,1);pump()}})
      queue.push(job)
      if(!page)job.timer=setTimeout(()=>finish(job,{ok:false,message:'No /test page is open. Open it in a browser.'}),PAGE_WAIT)
      pump()
      return
    }
    if(name==='report'&&post){
      // From the page: results, events and the latest state. Only the current page is believed.
      const data=await json(100_000_000)
      if(!page||data.page!==page.id)throw new Reject(409,'This page is no longer in charge')
      for(const s of data.signals??[])signal({type:s.type,agent:s.agent,command:s.command,text:String(s.text??'').slice(0,400)})
      if(data.state)state=data.state
      const job=data.result&&running.get(data.result.id)
      if(job){const {id,...answer}=data.result;finish(job,{...answer,state})}
      return send(res,200,{})
    }
    if(name==='state'&&!post)return send(res,200,summary())
    if(name==='signals'&&!post){
      const since=Number(url.searchParams.get('since'))||0
      return send(res,200,{last:signalNumber,signals:signals.filter(s=>s.n>since)})
    }
    if(name==='agents'&&post){
      const {release}=await json(2_000)
      if(release){
        if(busy(release))throw new Reject(409,release+' still has a command running')
        agents.delete(release)
      }
      return send(res,200,{limit:MAX_AGENTS,agents:[...agents.keys()].map(a=>({name:a,busy:busy(a)}))})
    }
    // The pipeline checks Groq's answers with these; here the answers come from the agent.
    if(name==='plan'&&post){
      const {plan,prompt,seconds}=await json(200_000)
      const length=Math.min(120,Math.max(10,Number(seconds)||30))
      try{return send(res,200,oneShot.finishPlan(plan,String(prompt??'').slice(0,1000),length))}
      catch(e){throw new Reject(400,e.message.replace('Groq returned an empty plan. Try describing the things to show.','The plan needs shots (with line, camera, objects) and objects (with key, name)').replace('Groq returned','The plan has'))}
    }
    if(name==='shot'&&post){
      const {plan,id,shot}=await json(200_000)
      try{return send(res,200,oneShot.finishShot(shot,plan,id))}
      catch(e){throw new Reject(400,e.message.replace('Groq returned','The new shot has'))}
    }
    if(name==='candidates'&&post){
      const {objects,quality}=await json(100_000)
      const {wanted,found}=await oneShot.candidates(objects,quality)
      return send(res,200,Object.fromEntries(wanted.map((o,i)=>[o.id,{order:[],candidates:found[i].map(({tags,about,...r})=>r)}])))
    }
    if(name==='help'&&!post)return send(res,200,COMMANDS)
    if(name==='stop'&&post){
      send(res,200,{stopped:true})
      setTimeout(()=>process.exit(0),100)
      return
    }
    throw new Reject(404,'Not found')
  }
  return {route}
}
