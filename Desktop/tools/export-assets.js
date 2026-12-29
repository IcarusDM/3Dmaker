// Browser side of tools/export_assets.py: builds each procedural model alone, returns GLB + preview.
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {kit,group,seed,buildPine,buildBeacon} from '../src/scenery.js'
import {buildBoat} from '../src/vessel.js'
import {garage,buildHouse} from '../src/vehicles.js'

const vehicle=(kind,paint,options)=>world=>{const v=garage().build(kind,paint,options);world.add(v);return v}
const builders={
  'traffic-van':vehicle('Van','#22b3ad',{driver:true}),
  'traffic-pickup':vehicle('Pickup','#e2a12f'),
  'traffic-sedan':vehicle('Sedan','#c94b3c'),
  'traffic-bus':vehicle('Bus','#376ea8'),
  'traffic-truck':vehicle('Truck','#8a4d78'),
  'traffic-tractor':vehicle('Tractor','#3f7d5c',{driver:true}),
  'farmhouse'(world){return buildHouse(world)},
  'launch-with-pilot'(world){const b=buildBoat(world);b.wake.removeFromParent();return b.vessel},
  'pilot-milo'(world){const b=buildBoat(world);b.person.position.set(0,0,0);world.clear();world.add(b.person);return b.person},
  'lighthouse'(world){const g=group(world);buildBeacon(g,kit());return g},
  'pine'(world){const g=group(world),{cyl}=kit();buildPine({group:g,rand:seed(27),cyl},0,0,0,3);return g}
}
window.make=async name=>{
  const scene=new T.Scene(),root=builders[name](scene)
  root.name=name
  scene.add(new T.HemisphereLight(0xffecd1,0x6d6a96,1.8))
  const sun=new T.DirectionalLight(0xffd498,2.4);sun.position.set(3,6,5);scene.add(sun)
  const box=new T.Box3().setFromObject(root),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3())
  const camera=new T.PerspectiveCamera(30,4/3,.05,200)
  camera.position.copy(center).add(new T.Vector3(.55,.35,1).normalize().multiplyScalar(size.length()*1.75))
  camera.lookAt(center)
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
  renderer.setSize(480,360,false);renderer.setClearColor('#2a2b36');renderer.render(scene,camera)
  const preview=renderer.domElement.toDataURL('image/png')
  const glb=await new GLTFExporter().parseAsync(root,{binary:true})
  renderer.dispose()
  const bytes=new Uint8Array(glb)
  let text=''
  for(let i=0;i<bytes.length;i+=32768)text+=String.fromCharCode(...bytes.subarray(i,i+32768))
  return {preview,glb:btoa(text)}
}
