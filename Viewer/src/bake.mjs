import fs from 'node:fs'
import * as T from 'three'
import {loops,createPose} from './fallMotion.js'

// Preserve the original skin, 4K texture and mesh buffers. Append a sampled
// version of the viewer's motions for editors that read glTF animation clips.
const file=fs.readFileSync('models/Falling-Full.glb')
const size=file.readUInt32LE(12)
const gltf=JSON.parse(file.subarray(20,20+size))
const bin=file.subarray(28+size)
const chunks=[bin]
let offset=bin.length
function put(values,width){
  const data=Buffer.from(new Float32Array(values).buffer)
  const bufferView=gltf.bufferViews.push({buffer:0,byteOffset:offset,byteLength:data.length})-1
  chunks.push(data)
  offset+=data.length
  const a={bufferView,componentType:5126,count:values.length/width,type:{1:'SCALAR',3:'VEC3',4:'VEC4'}[width]}
  if(width===1){a.min=[0];a.max=[values.at(-1)]}
  return gltf.accessors.push(a)-1
}
const graph=gltf.nodes.map(n=>{
  const bone=new T.Bone()
  bone.name=n.name
  if(n.translation)bone.position.fromArray(n.translation)
  if(n.rotation)bone.quaternion.fromArray(n.rotation)
  if(n.scale)bone.scale.fromArray(n.scale)
  return bone
})
gltf.nodes.forEach((node,i)=>node.children?.forEach(c=>graph[i].add(graph[c])))
const rig=new T.Group(),carrier=new T.Group()
rig.rotation.y=Math.PI
for(const n of gltf.scenes[gltf.scene].nodes)rig.add(graph[n])
const pose=createPose(rig,carrier)
const root=gltf.skins[0].joints.find(i=>graph[i].name==='Root')
const original=graph.map(b=>b.quaternion.clone())
const fps=30
// The viewer faces the camera by rotating the scene 180 degrees about Y.
// Transform its pivot motion into model space on the skeleton root.
const basis=rig.quaternion.clone()
const center=new T.Vector3(.115,.971,-.052)
const q=new T.Quaternion(), translate=new T.Vector3()
gltf.animations=[]
for(const [index,clip] of loops.entries()){
  if(!clip.duration)continue
  const steps=clip.duration*fps
  const times=put(Array.from({length:steps+1},(_,i)=>i/fps),1)
  const frames=graph.map(()=>[])
  const positions=[]
  for(let frame=0;frame<=steps;frame++){
    pose(index,frame===steps?0:frame/steps)
    q.copy(basis).invert().multiply(carrier.quaternion).multiply(basis)
    translate.copy(carrier.position).applyQuaternion(basis).add(center)
    translate.sub(center.clone().applyQuaternion(q))
    positions.push(...translate.toArray())
    for(const id of gltf.skins[0].joints){
      const value=id===root?q:graph[id].quaternion
      frames[id].push(...value.toArray())
    }
  }
  const anim={name:clip.name,channels:[],samplers:[]}
  function channel(node,path,output){
    const sampler=anim.samplers.push({input:times,output,interpolation:'LINEAR'})-1
    anim.channels.push({sampler,target:{node,path}})
  }
  channel(root,'translation',put(positions,3))
  for(const id of gltf.skins[0].joints){
    const track=frames[id]
    const base=original[id].toArray()
    if(track.some((v,i)=>Math.abs(v-base[i%4])>1e-6)){
      channel(id,'rotation',put(track,4))
    }
  }
  gltf.animations.push(anim)
  console.log(clip.name,clip.duration,'seconds,',anim.channels.length,'tracks')
}
gltf.buffers[0].byteLength=offset
const json=Buffer.from(JSON.stringify(gltf))
const padded=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)])
const header=Buffer.alloc(20)
header.write('glTF')
header.writeUInt32LE(2,4)
header.writeUInt32LE(28+padded.length+offset,8)
header.writeUInt32LE(padded.length,12)
header.write('JSON',16)
const binHeader=Buffer.alloc(8)
binHeader.writeUInt32LE(offset)
binHeader.write('BIN',4)
fs.writeFileSync('models/Falling-Animated.glb',Buffer.concat([header,padded,binHeader,...chunks]))
