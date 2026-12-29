// Keys for outside services. A key imported in the editor wins over the environment variable.
import {readFile,writeFile,rm} from 'node:fs/promises'

export class ApiError extends Error{constructor(status,message){super(message);this.status=status}}

export function provider({name,base,file,env,check}){
  const imported=async()=>(await readFile(file,'utf8').catch(()=>'')).trim()
  const key=async()=>await imported()||(process.env[env]??'').trim()
  return {
    name,base,key,
    source:async()=>await imported()?'imported':process.env[env]?'environment':'none',
    // Checks the key with the service before keeping it. It is written here and never sent back.
    async set(value){
      value=String(value??'').trim()
      if(!value){await rm(file,{force:true});return}
      if(!/^[\x21-\x7e]{12,200}$/.test(value))throw new ApiError(400,'That does not look like an API key')
      let res
      try{res=await check(base,value)}catch{throw new ApiError(502,'Could not reach '+name+' to check the key')}
      if(res.status===401||res.status===403)throw new ApiError(400,name+' rejected that key')
      await writeFile(file,value+'\n',{mode:0o600})
    }
  }
}

export async function request(service,route,init){
  const secret=await service.key()
  if(!secret)throw new ApiError(503,'No '+service.name+' API key. Import it in the editor.')
  for(let attempt=0;;attempt++){
    let res
    try{res=await fetch(service.base+route,{...init(),headers:{Authorization:'Bearer '+secret,...init().headers},signal:AbortSignal.timeout(90_000)})}
    catch{throw new ApiError(502,'Could not reach '+service.name)}
    if(res.ok)return res
    const wait=Number(res.headers.get('retry-after'))
    // Short rate-limit waits are retried; daily limits are reported.
    if(res.status===429&&attempt<3&&wait>0&&wait<=65){await new Promise(ok=>setTimeout(ok,wait*1000));continue}
    const body=await res.json().catch(()=>({}))
    const detail=body.error?.message??body.error??body.message??''
    // upstream, code and failed (what a model wrote before the service rejected it) help the caller recover.
    throw Object.assign(new ApiError(res.status===429?429:502,service.name+' '+res.status+': '+String(detail||res.statusText).slice(0,300)),
      {upstream:res.status,code:body.error?.code??'',failed:body.error?.failed_generation})
  }
}
