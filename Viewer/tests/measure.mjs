import * as T from 'three'
import fs from 'fs'
import {createMotion} from '../src/fallMotion.js'
global.Option=class{}
const stub={add(){},setAttribute(){},style:{setProperty(){}},classList:{toggle(){}}}
global.document={getElementById(){return stub}}
const src=fs.readFileSync('models/Falling-Full.glb')
const n=src.readUInt32LE(12),g=JSON.parse(src.subarray(20,20+n))
const nodes=g.nodes.map(v=>{
 const o=new T.Bone()
 o.name=v.name.replaceAll('.','')
 if(v.translation)o.position.fromArray(v.translation)
 if(v.rotation)o.quaternion.fromArray(v.rotation)
 return o
})
g.nodes.forEach((o,i)=>o.children?.forEach(c=>nodes[i].add(nodes[c])))
const base=nodes.at(-1),scene=new T.Scene(),rig=new T.Group(),carrier=new T.Group()
scene.add(carrier)
carrier.position.set(-.008,.033,0)
rig.add(base)
rig.rotation.y=Math.PI
rig.position.set(-.123,-.938,-.052)
scene.add(rig)
carrier.attach(rig)
const motion=createMotion(rig,carrier,()=>{})
function get(idx){
 let a=g.accessors[idx],v=g.bufferViews[a.bufferView]
 return new ({5126:Float32Array,5123:Uint16Array,5121:Uint8Array}[a.componentType])(src.buffer,src.byteOffset+28+n+(a.byteOffset||0)+(v.byteOffset||0),a.count*({VEC3:3,VEC4:4,MAT4:16})[a.type])
}
const sk=g.skins[0],inv=get(sk.inverseBindMatrices),attr=g.meshes[0].primitives[0].attributes
const bones=sk.joints.map(i=>nodes[i]), binds=bones.map((o,i)=>new T.Matrix4().fromArray(inv,16*i))
const weights=get(attr.WEIGHTS_0),ids=get(attr.JOINTS_0),v=get(attr.POSITION)
const point=new T.Vector3(),rest=new T.Vector3(),total=new T.Vector3()
for(let i=0;i<=3;i++){
 motion.choose(i)
 let min=10,max=-10,minx=10,maxx=-10
 let vals=[]
 for(let k=0;k<=48;k++){
   stub.value=k*1000/48
   stub.oninput()
   scene.updateMatrixWorld(true)
   const matrices=bones.map((bone,j)=>bone.matrixWorld.clone().multiply(binds[j]))
   let bottom=10,top=-10
   for(let j=0;j<v.length/3;j+=72){
     rest.fromArray(v,3*j)
     total.setScalar(0)
     for(let q=4*j;q<4*j+4;q++)if(weights[q])total.addScaledVector(point.copy(rest).applyMatrix4(matrices[ids[q]]),weights[q])
     let y=total.y*.9945-total.z*.105
     bottom=Math.min(bottom,y);top=Math.max(top,y)
     minx=Math.min(minx,total.x);maxx=Math.max(maxx,total.x)
   }
   if(k%6===0)vals.push([bottom,top].map(x=>+x.toFixed(2)))
   min=Math.min(min,bottom);max=Math.max(max,top)
 }
 console.log(i,min,max,minx,maxx,JSON.stringify(vals))
}

