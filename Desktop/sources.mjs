// Extra online sources: 3d.shep.bot (a search over other asset sites) and Grab3D's texture packs.
// Files are fetched only from the hosts listed here. shep's /download route is left alone (its robots.txt
// disallows crawling it); the direct file links from /files are used instead.
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {inflateRawSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {ApiError} from './apikeys.mjs'

const SHEP='https://3d.shep.bot/v1',GRAB='https://grab3d.com'
const HOSTS=['3d.shep.bot','3dassets.dev','polyfork.dev','grab3d.com','polyhaven.org','polyhaven.com']
const LIMIT=15*1024*1024
const allowed=url=>{try{const u=new URL(url);return u.protocol==='https:'&&HOSTS.some(h=>u.hostname===h||u.hostname.endsWith('.'+h))}catch{return false}}

async function get(url,limit=LIMIT){
  if(!allowed(url))throw new ApiError(502,'That file is hosted on a site the app does not fetch from')
  let res
  try{res=await fetch(url,{headers:{'User-Agent':'3DMaker'},signal:AbortSignal.timeout(60_000)})}
  catch{throw new ApiError(502,'Could not reach '+new URL(url).hostname)}
  if(!res.ok)throw new ApiError(502,new URL(url).hostname+' returned '+res.status)
  if(!allowed(res.url))throw new ApiError(502,'The download redirected to an unknown site')
  const parts=[]
  let size=0
  for await(const chunk of res.body){
    size+=chunk.length
    if(size>limit)throw new ApiError(413,'That file is too large')
    parts.push(chunk)
  }
  return Buffer.concat(parts)
}
const json=async url=>JSON.parse((await get(url,8*1024*1024)).toString('utf8'))
const image=b=>b[0]===0x89&&b[1]===0x50?'image/png':b[0]===0xff&&b[1]===0xd8?'image/jpeg':b.toString('ascii',8,12)==='WEBP'?'image/webp':''

// Just enough ZIP reading to take one file out of a texture pack.
function unzip(zip,want){
  let end=zip.length-22
  while(end>=0&&zip.readUInt32LE(end)!==0x06054b50)end--
  if(end<0)throw new ApiError(502,'Bad texture archive')
  for(let at=zip.readUInt32LE(end+16),n=zip.readUInt16LE(end+10);n>0;n--){
    const method=zip.readUInt16LE(at+10),size=zip.readUInt32LE(at+20),nameLen=zip.readUInt16LE(at+28)
    const name=zip.toString('utf8',at+46,at+46+nameLen),local=zip.readUInt32LE(at+42)
    if(want.test(name)){
      const start=local+30+zip.readUInt16LE(local+26)+zip.readUInt16LE(local+28),body=zip.subarray(start,start+size)
      return method===8?inflateRawSync(body,{maxOutputLength:LIMIT}):body
    }
    at+=46+nameLen+zip.readUInt16LE(at+30)+zip.readUInt16LE(at+32)
  }
  throw new ApiError(502,'The texture pack has no colour map')
}

export function createSources({cacheDir}){
  const thumbs=new Map()
  let grabList=null
  const slugOf=id=>String(id).toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,80)
  async function shepSearch(query,texture){
    const p=new URLSearchParams({q:query,free:'true',downloadable:'true',limit:'24',type:texture?'texture':'model',
      providers:texture?'polyhaven':'threedassets,polyfork,grab3d'})
    const {results=[]}=await json(SHEP+'/search?'+p)
    return results.filter(r=>texture||r.formats?.includes('glb')).map(r=>{
      const key=createHash('sha1').update(r.id).digest('hex').slice(0,16)
      if(r.thumbnailUrl)thumbs.set(key,r.thumbnailUrl)
      return {id:r.id,name:String(r.title),license:r.license?.name??'See source',provider:r.provider,page:r.url,thumb:r.thumbnailUrl?key:''}
    })
  }
  async function grabTextures(query){
    grabList??=[...(await get(GRAB+'/textures/',4*1024*1024)).toString('utf8').matchAll(/href="\/textures\/([a-z-]+)\/([a-z0-9-]+)\/"/g)]
      .map(([,category,slug])=>({id:slug,name:slug.replace(/^cozy-/,'').replaceAll('-',' '),category,license:'CC0',provider:'grab3d',page:GRAB+'/textures/'+category+'/'+slug+'/',thumb:''}))
    const terms=String(query).toLowerCase().split(/\s+/).filter(Boolean)
    return [...new Map(grabList.map(t=>[t.id,t])).values()].filter(t=>terms.every(w=>(t.name+' '+t.category).includes(w))).slice(0,42)
  }
  async function fetchAsset(source,id){
    if(source==='grab3d-texture'){
      if(!/^[a-z0-9-]{3,60}$/.test(id))throw new ApiError(400,'Unknown texture')
      const bytes=unzip(await get(GRAB+'/dl/textures/'+id+'/'+id+'-1k.zip'),/basecolor\.png$/)
      return {bytes,meta:{name:id.replace(/^cozy-/,'').replaceAll('-',' '),license:'CC0',page:GRAB+'/textures/',provider:'grab3d'}}
    }
    if(!/^[a-z0-9]+:[\w .()-]{1,160}$/i.test(id))throw new ApiError(400,'Unknown asset id')
    const texture=source==='shep-texture',at=SHEP+'/assets/'+encodeURIComponent(id)
    const [info,listing]=await Promise.all([json(at),json(at+'/files?'+(texture?'format=jpg&resolution=1k&maps=diff':'format=glb'))])
    const file=listing.files?.find(f=>texture?/^jpe?g$|^png$/.test(f.format):f.format==='glb')
    if(!file)throw new ApiError(502,'No direct '+(texture?'image':'GLB')+' file for that asset')
    const bytes=await get(file.url)
    return {bytes,meta:{name:String(info.title??id),license:listing.license?.name??'See source',licenseUrl:listing.license?.url,attribution:!!listing.license?.attributionRequired,
      page:info.url??'',provider:id.split(':')[0],file:file.url}}
  }
  return {
    async search(source,query){
      query=String(query).trim().slice(0,60)
      if(source==='grab3d-texture')return grabTextures(query)
      if(!query)return []
      return shepSearch(query,source==='shep-texture')
    },
    // Downloads are kept with their provenance so they can be reused offline.
    async asset(source,id){
      if(!['shep-model','shep-texture','grab3d-texture'].includes(source))throw new ApiError(400,'Unknown source')
      const slug=slugOf(source==='grab3d-texture'?'grab3d-'+id:id),dir=path.join(cacheDir,source)
      let meta=await readFile(path.join(dir,slug+'.json'),'utf8').then(JSON.parse).catch(()=>null)
      let bytes=meta&&await readFile(path.join(dir,slug+'.bin')).catch(()=>null)
      if(!bytes){
        ;({bytes,meta}=await fetchAsset(source,String(id)))
        if(source==='shep-model'?bytes.length<20||bytes.readUInt32LE(0)!==0x46546c67:!image(bytes))throw new ApiError(502,'The source did not return a usable file')
        meta={id,source,...meta,downloaded:new Date().toISOString()}
        await mkdir(dir,{recursive:true})
        await writeFile(path.join(dir,slug+'.bin'),bytes)
        await writeFile(path.join(dir,slug+'.json'),JSON.stringify(meta,null,2))
      }
      const type=source==='shep-model'?'model/gltf-binary':image(bytes)
      return {...meta,slug,data:'data:'+type+';base64,'+bytes.toString('base64')}
    },
    async thumb(key){
      const url=thumbs.get(key)
      if(!url)throw new ApiError(404,'No preview')
      const bytes=await get(url,3*1024*1024),type=image(bytes)
      if(!type)throw new ApiError(404,'No preview')
      return {bytes,type}
    }
  }
}
