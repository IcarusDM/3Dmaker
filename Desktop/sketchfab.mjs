// Sketchfab client for "High quality" mode: free, downloadable CC0 and CC Attribution models only.
// Search is public. Downloading needs the user's own API token, which is only ever sent to api.sketchfab.com.
// Docs: https://sketchfab.com/developers/download-api and https://docs.sketchfab.com/data-api/v3/
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import path from 'node:path'
import {ApiError} from './apikeys.mjs'
import {unzipAll} from './sources.mjs'
import {bestMatch} from './grab3d.mjs'

const API='https://api.sketchfab.com/v3'
// Exact hosts: the API, its thumbnails and the signed archive downloads.
const HOSTS=['api.sketchfab.com','media.sketchfab.com','sketchfab-prod-media.s3.amazonaws.com']
// NonCommercial, NoDerivatives, ShareAlike, Editorial and store licences are left out.
const LICENSES={cc0:'CC0 Public Domain',by:'CC Attribution 4.0'}
const MB=1024*1024
// A project file holds its models as text and may be 90 MB, so single models are kept well below that.
const ARCHIVE_LIMIT=40*MB,MODEL_LIMIT=45*MB,AUTO_LIMIT=20*MB,AUTO_FACES=300_000
const UNSUPPORTED=['KHR_draco_mesh_compression','KHR_texture_basisu','EXT_meshopt_compression']

const allowed=url=>{try{const u=new URL(url);return u.protocol==='https:'&&HOSTS.includes(u.hostname)}catch{return false}}

async function get(url,limit,headers={}){
  if(!allowed(url))throw new ApiError(502,'Sketchfab pointed to a site the app does not fetch from')
  let res
  try{res=await fetch(url,{headers:{'User-Agent':'3DMaker',...headers},signal:AbortSignal.timeout(180_000)})}
  catch{throw new ApiError(502,'Could not reach Sketchfab')}
  if(res.status===401||res.status===403)throw new ApiError(400,'Sketchfab refused the request. Check the API token.')
  if(res.status===429)throw new ApiError(429,'Sketchfab is limiting requests. Wait a minute and try again.')
  if(!res.ok)throw new ApiError(502,'Sketchfab returned '+res.status)
  if(!allowed(res.url))throw new ApiError(502,'Sketchfab redirected to an unknown site')
  const parts=[]
  let size=0
  for await(const chunk of res.body){
    size+=chunk.length
    if(size>limit)throw new ApiError(413,'That Sketchfab model is too large for a project')
    parts.push(chunk)
  }
  return Buffer.concat(parts)
}
const json=async(url,headers)=>JSON.parse((await get(url,8*MB,headers)).toString('utf8'))

// Sketchfab's glTF download is a zip of scene.gltf, scene.bin and textures; the project stores one GLB.
export function gltfToGlb(files){
  const name=[...files.keys()].find(n=>n.toLowerCase().endsWith('.gltf'))
  if(!name)throw new ApiError(502,'The download had no glTF scene')
  const doc=JSON.parse(files.get(name).toString('utf8')),base=path.posix.dirname(name)
  const read=uri=>{
    if(uri.startsWith('data:'))return Buffer.from(uri.slice(uri.indexOf(',')+1),'base64')
    const found=files.get(path.posix.join(base,decodeURIComponent(uri)))
    if(!found)throw new ApiError(502,'The model is missing the file '+uri.slice(0,80))
    return found
  }
  const chunks=[]
  let length=0
  const append=bytes=>{
    const at=length,pad=(4-bytes.length%4)%4
    chunks.push(bytes,Buffer.alloc(pad))
    length+=bytes.length+pad
    return at
  }
  const offsets=(doc.buffers??[]).map(b=>append(read(b.uri)))
  doc.bufferViews??=[]
  for(const view of doc.bufferViews){
    view.byteOffset=(view.byteOffset??0)+offsets[view.buffer]
    view.buffer=0
  }
  for(const image of doc.images??[]){
    if(!image.uri)continue
    const bytes=read(image.uri)
    image.mimeType=bytes[0]===0x89?'image/png':bytes[0]===0xff?'image/jpeg':'image/webp'
    image.bufferView=doc.bufferViews.push({buffer:0,byteOffset:append(bytes),byteLength:bytes.length})-1
    delete image.uri
  }
  // The renderer no longer reads specular/glossiness materials, so keep their colour as a normal material.
  const old='KHR_materials_pbrSpecularGlossiness'
  for(const m of doc.materials??[]){
    const s=m.extensions?.[old]
    if(!s)continue
    m.pbrMetallicRoughness={baseColorFactor:s.diffuseFactor??[1,1,1,1],metallicFactor:0,roughnessFactor:1-(s.glossinessFactor??.5),
      ...(s.diffuseTexture?{baseColorTexture:s.diffuseTexture}:{})}
    delete m.extensions[old]
  }
  for(const list of ['extensionsUsed','extensionsRequired'])if(doc[list]){
    doc[list]=doc[list].filter(e=>e!==old)
    if(!doc[list].length)delete doc[list]
  }
  doc.buffers=[{byteLength:length}]
  let text=Buffer.from(JSON.stringify(doc))
  text=Buffer.concat([text,Buffer.alloc((4-text.length%4)%4,' ')])
  const head=Buffer.alloc(20),binHead=Buffer.alloc(8)
  head.writeUInt32LE(0x46546c67,0);head.writeUInt32LE(2,4);head.writeUInt32LE(28+text.length+length,8)
  head.writeUInt32LE(text.length,12);head.writeUInt32LE(0x4e4f534a,16)
  binHead.writeUInt32LE(length,0);binHead.writeUInt32LE(0x004e4942,4)
  return Buffer.concat([head,text,binHead,...chunks])
}
// The extensions a model cannot be shown without.
function required(glb){
  try{return JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12))).extensionsRequired??[]}catch{return []}
}
const isGlb=b=>b.length>20&&b.readUInt32LE(0)===0x46546c67

export function createSketchfab({cacheDir,token,vocabulary}){
  const thumbs=new Map(),searches=new Map()
  const uidOf=uid=>{if(!/^[a-f0-9]{32}$/.test(uid))throw new ApiError(400,'Unknown Sketchfab model');return uid}
  const thumbOf=m=>[...(m.thumbnails?.images??[])].sort((a,b)=>a.width-b.width).find(t=>t.width>=200)?.url
  function brief(m,license){
    const archive=m.archives?.gltf?.size?m.archives.gltf:m.archives?.glb
    const url=thumbOf(m)
    if(url)thumbs.set(m.uid,url)
    return {uid:m.uid,name:String(m.name).slice(0,80),author:String(m.user?.displayName||m.user?.username||'Unknown'),license,
      bytes:archive?.size??0,faces:archive?.faceCount||m.faceCount||0,resolution:archive?.textureMaxResolution??0,likes:m.likeCount??0,page:String(m.viewerUrl??''),
      tags:(m.tags??[]).slice(0,8).map(t=>String(t.name??t.slug??'').slice(0,30)),about:String(m.description??'').replace(/\s+/g,' ').slice(0,160)}
  }
  // One request per licence: the search applies only a single licence filter.
  async function search(query){
    query=String(query).trim().slice(0,60)
    if(!query)return []
    const hit=searches.get(query)
    if(hit&&Date.now()-hit.at<600_000)return hit.rows
    const pages=await Promise.all(Object.keys(LICENSES).map(async slug=>{
      const p=new URLSearchParams({type:'models',q:query,downloadable:'true',license:slug,count:'24'})
      const {results=[]}=await json(API+'/search?'+p)
      return results.filter(m=>m.isDownloadable&&!m.isAgeRestricted).map(m=>brief(m,LICENSES[slug]))
    }))
    // Interleave so both licences keep their relevance order, then drop what a project cannot hold.
    const rows=[]
    for(let i=0;i<24;i++)for(const list of pages)if(list[i])rows.push(list[i])
    const usable=[...new Map(rows.filter(m=>m.bytes>0&&m.bytes<=ARCHIVE_LIMIT).map(m=>[m.uid,m])).values()].slice(0,30)
    searches.set(query,{at:Date.now(),rows:usable})
    return usable
  }
  // The best liked, well textured model whose name really mentions the thing asked for.
  async function pick(noun){
    const head=noun.toLowerCase().split(/\s+/).at(-1)
    // "Old Barrel" is a barrel; "Chest mimic" is not a chest, so names ending in the word come first.
    const words=m=>m.name.toLowerCase().replace(/\[.*?\]|\(.*?\)/g,' ').match(/[a-z]+/g)??[]
    const same=w=>w===head||w===head+'s'
    const rank=m=>(words(m).some(same)?1:0)+(same(words(m).at(-1)??'')?2:0)+(m.resolution>=2048?4:0)
    return (await search(noun)).filter(m=>m.bytes<=AUTO_LIMIT&&m.faces<=AUTO_FACES&&words(m).some(same))
      .sort((a,b)=>rank(b)-rank(a)||b.likes-a.likes)[0]??null
  }
  return {
    search,
    // Grab3D's model names serve as the list of objects a line can name; only the noun is sent to Sketchfab.
    async match(lines){
      const names=await vocabulary(),out=[]
      for(const line of (Array.isArray(lines)?lines:[]).slice(0,20)){
        const noun=bestMatch(String(line).slice(0,220),names)?.name
        out.push(noun?await pick(noun):null)
      }
      return out
    },
    async thumb(uid){
      uidOf(uid)
      const url=thumbs.get(uid)??thumbOf(await json(API+'/models/'+uid))
      if(!url)throw new ApiError(404,'No preview')
      const bytes=await get(url,3*MB)
      return {bytes,type:bytes[0]===0x89?'image/png':'image/jpeg'}
    },
    // Downloads are kept with their author and licence so they can be reused and credited.
    async model(uid){
      uidOf(uid)
      const file=path.join(cacheDir,uid+'.glb'),record=path.join(cacheDir,uid+'.json')
      let meta=await readFile(record,'utf8').then(JSON.parse).catch(()=>null)
      // Copies cached from the reduced GLB archive (1024 px textures) are fetched again.
      let bytes=meta?.archive&&await readFile(file).catch(()=>null)
      if(!bytes){
        const secret=await token()
        if(!secret)throw new ApiError(503,'No Sketchfab API token. Add it from the project menu.')
        const info=await json(API+'/models/'+uid)
        const license=LICENSES[info.license?.slug]
        if(!license||!info.isDownloadable||info.isAgeRestricted)throw new ApiError(400,'That model is not free to use under CC0 or CC Attribution')
        const links=await json(API+'/models/'+uid+'/download',{Authorization:'Token '+secret})
        // The glTF archive has the textures at full size; Sketchfab's GLB archive shrinks them to 1024 px.
        let archive='gltf'
        if(links.gltf?.url&&links.gltf.size<=ARCHIVE_LIMIT){
          bytes=gltfToGlb(unzipAll(await get(links.gltf.url,ARCHIVE_LIMIT),MODEL_LIMIT))
        }else{
          if(!links.glb?.url||links.glb.size>ARCHIVE_LIMIT)throw new ApiError(413,'That Sketchfab model is too large for a project')
          archive='glb'
          bytes=await get(links.glb.url,MODEL_LIMIT)
          if(!isGlb(bytes)||required(bytes).includes('KHR_materials_pbrSpecularGlossiness'))throw new ApiError(502,'Sketchfab did not return a usable model')
        }
        if(bytes.length>MODEL_LIMIT)throw new ApiError(413,'That Sketchfab model is too large for a project')
        if(required(bytes).some(e=>UNSUPPORTED.includes(e)))throw new ApiError(502,'That model uses a compression the renderer cannot read')
        meta={uid,name:String(info.name).slice(0,80),author:String(info.user?.displayName||info.user?.username||'Unknown'),authorUrl:info.user?.profileUrl??'',
          license,licenseUrl:info.license.url??'',page:String(info.viewerUrl??''),provider:'Sketchfab',archive,faces:info.faceCount??0,downloaded:new Date().toISOString()}
        await mkdir(cacheDir,{recursive:true})
        await writeFile(file,bytes)
        await writeFile(record,JSON.stringify(meta,null,2))
      }
      return {...meta,slug:'sf-'+uid,data:'data:model/gltf-binary;base64,'+bytes.toString('base64')}
    }
  }
}
