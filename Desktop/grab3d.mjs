// Grab3D (grab3d.com) client for the local server: a keyless API over a CC0 library of ready-made models.
// It searches and downloads existing models; it does not generate new ones.
// The index is cached for a day, as their developer page asks. Matching happens here, so scripts are not sent.
import {readFile,writeFile,mkdir,stat} from 'node:fs/promises'
import path from 'node:path'

const BASE=(process.env.GRAB3D_BASE||'https://grab3d.com').replace(/\/$/,'')
const LIMIT=15*1024*1024
export class Grab3dError extends Error{constructor(status,message){super(message);this.status=status}}

// Things the scenes already contain; matching them would only add a second boat or van.
const SKIP=new Set('boat ship launch harbor harbour water river road lighthouse beacon shore island van car truck bus sedan tractor pickup house home tree pine light night day dawn sun set'.split(' '))
const wordsOf=text=>String(text).toLowerCase().match(/[a-z0-9]+/g)??[]
const singular=w=>w.length>3&&w.endsWith('s')&&!w.endsWith('ss')?w.slice(0,-1):w

// Best model for a line: the full name scores highest, otherwise its last word ("Treasure Chest" → "chest").
export function bestMatch(line,models){
  const words=wordsOf(line).map(singular),text=' '+words.join(' ')+' '
  let best=null,score=0
  for(const m of models){
    const name=wordsOf(m.name).map(singular),head=name.at(-1)
    if(!head)continue
    let s=0
    if(text.includes(' '+name.join(' ')+' ')&&!(name.length===1&&SKIP.has(head)))s=100+name.length*10
    else if(head.length>2&&!SKIP.has(head)&&words.includes(head))s=50
    if(s&&!m.ai)s+=1
    s-=name.length*.1
    if(s>score){score=s;best=m}
  }
  return best
}

export function createGrab3d({cacheDir}){
  let index=null,loading=null
  // Only files from Grab3D itself are fetched, whatever the index says.
  const allowed=url=>{try{return new URL(url,BASE).origin===new URL(BASE).origin}catch{return false}}
  async function get(url,limit){
    let res
    try{res=await fetch(new URL(url,BASE),{signal:AbortSignal.timeout(60_000)})}
    catch{throw new Grab3dError(502,'Could not reach Grab3D')}
    if(!res.ok)throw new Grab3dError(502,'Grab3D returned '+res.status)
    if(!allowed(res.url))throw new Grab3dError(502,'Grab3D redirected to another site')
    const parts=[]
    let size=0
    for await(const chunk of res.body){
      size+=chunk.length
      if(size>limit)throw new Grab3dError(413,'That Grab3D file is too large')
      parts.push(chunk)
    }
    return Buffer.concat(parts)
  }
  async function download(){
    const file=path.join(cacheDir,'index.json')
    const age=await stat(file).then(s=>Date.now()-s.mtimeMs,()=>Infinity)
    const cached=()=>readFile(file,'utf8').then(JSON.parse).catch(()=>null)
    if(age<86_400_000){const hit=await cached();if(hit)return hit}
    try{
      const data=JSON.parse((await get('/api/v1/models.json',60*1024*1024)).toString('utf8'))
      const rows=(Array.isArray(data)?data:data.models??[]).map(m=>{
        const glbs=(m.files??[]).filter(f=>f.format==='glb'&&allowed(f.url)&&f.bytes<=LIMIT)
        const glb=glbs.find(f=>f.variant==='light')??glbs[0]
        return glb&&/^[a-z0-9-]+$/.test(m.slug)?{slug:m.slug,name:String(m.name?.en??m.name??m.slug),tags:(m.tags??[]).map(String),
          category:String(m.category??''),thumb:m.media?.thumbnailSmall??'',glb:glb.url,bytes:glb.bytes,license:String(m.license??''),page:String(m.page??''),ai:!!m.origin?.aiContent}:null
      }).filter(Boolean)
      if(!rows.length)throw new Grab3dError(502,'The Grab3D index had no usable models')
      await mkdir(cacheDir,{recursive:true})
      await writeFile(file,JSON.stringify(rows))
      return rows
    }catch(e){
      const stale=await cached()
      if(stale)return stale
      throw e
    }
  }
  async function models(){
    if(index&&Date.now()-index.at<86_400_000)return index.rows
    loading??=download().finally(()=>loading=null)
    index={rows:await loading,at:Date.now()}
    return index.rows
  }
  const find=async slug=>{
    const m=(await models()).find(m=>m.slug===slug)
    if(!m)throw new Grab3dError(404,'Unknown Grab3D model')
    return m
  }
  const brief=m=>({slug:m.slug,name:m.name,license:m.license,bytes:m.bytes,page:m.page,ai:m.ai})

  return {
    names:async()=>(await models()).map(m=>({name:m.name,ai:m.ai})),
    async search(query){
      const terms=wordsOf(query).map(singular)
      if(!terms.length)return []
      return (await models()).map(m=>{
        const name=wordsOf(m.name).map(singular).join(' '),all=name+' '+wordsOf([...m.tags,m.category].join(' ')).map(singular).join(' ')
        return {m,score:terms.every(t=>all.includes(t))?terms.filter(t=>name.includes(t)).length*10-name.length*.1+100:0}
      }).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,24).map(x=>brief(x.m))
    },
    async match(lines){
      const all=await models()
      return (Array.isArray(lines)?lines:[]).slice(0,20).map(line=>{const m=bestMatch(String(line).slice(0,220),all);return m?brief(m):null})
    },
    async thumb(slug){
      const m=await find(slug),file=path.join(cacheDir,m.slug+'.webp')
      if(!await stat(file).catch(()=>null)){
        if(!m.thumb||!allowed(m.thumb))throw new Grab3dError(404,'No preview')
        const bytes=await get(m.thumb,2*1024*1024)
        await mkdir(cacheDir,{recursive:true})
        await writeFile(file,bytes)
      }
      return file
    },
    // Downloaded models are kept with their provenance so they can be reused offline.
    async model(slug){
      const m=await find(slug),file=path.join(cacheDir,m.slug+'.glb')
      let bytes=await readFile(file).catch(()=>null)
      if(!bytes){
        bytes=await get(m.glb,LIMIT)
        if(bytes.length<20||bytes.readUInt32LE(0)!==0x46546c67)throw new Grab3dError(502,'Grab3D did not return a GLB model')
        await mkdir(cacheDir,{recursive:true})
        await writeFile(file,bytes)
        await writeFile(path.join(cacheDir,m.slug+'.json'),JSON.stringify({...brief(m),source:m.glb,provider:'Grab3D',downloaded:new Date().toISOString()},null,2))
      }
      return {...brief(m),data:'data:model/gltf-binary;base64,'+bytes.toString('base64')}
    }
  }
}
