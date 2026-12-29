// Library models placed beside the subject in a shot. Shared by the harbor and traffic stages.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// Sketchfab models come in every unit, so each is normalised and then sized by what its name says it is.
// 1 is the standard prop size; names not listed keep it.
const SIZES={house:2,cabin:2,tree:2,truck:2,boat:1.6,car:1.6,tent:1.5,horse:1.3,person:1.1,man:1.1,woman:1.1,wolf:.8,rock:.8,table:.8,
  campfire:.7,fire:.7,torch:.7,barrel:.65,dog:.65,chair:.65,chest:.6,sword:.6,crate:.55,box:.5,lantern:.45,cat:.45,bird:.35,bucket:.35,
  bottle:.35,candle:.3,book:.3,apple:.3,mushroom:.3,key:.25}
export function realSize(prop){
  // A planned size in metres wins: the standard prop is 1.7 units, and one unit is about a metre.
  if(prop?.meters)return Math.min(3.6,Math.max(.6,prop.meters))/1.7
  if(!prop?.source?.includes('sketchfab.com'))return 1
  const words=String(prop.name).toLowerCase().replace(/\[.*?\]|\(.*?\)/g,' ').match(/[a-z]+/g)??[]
  const word=words.reverse().find(w=>Object.hasOwn(SIZES,w)||Object.hasOwn(SIZES,w.replace(/s$/,'')))
  return word?SIZES[word]??SIZES[word.replace(/s$/,'')]:1
}
export function newProps(scene){
  const loaded=new Map()
  let current=null
  const place=(entry,time,x,y,z,size,turn)=>{
    entry.holder.visible=true
    entry.holder.position.set(x,y,z)
    entry.holder.scale.setScalar(size*entry.size)
    entry.holder.rotation.y=turn
    entry.mixer.setTime(time)
  }
  return {
    has:id=>loaded.has(id),
    name:id=>loaded.get(id)?.name??'',
    spot:id=>loaded.get(id)?.spot,
    size:id=>loaded.get(id)?.size??1,
    // Width, height and depth of a model when placed at size 1.
    extent:id=>{const e=loaded.get(id);return e?e.dims.clone().multiplyScalar(e.size):null},
    async load(id,bytes,prop){
      const asset=await new GLTFLoader().parseAsync(bytes,'')
      const model=asset.scene,mixer=new T.AnimationMixer(model)
      // Measure an animated model in its first pose, not its bind pose.
      if(asset.animations.length){mixer.clipAction(asset.animations[0]).play();mixer.setTime(0)}
      model.updateMatrixWorld(true)
      const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3())
      const longest=Math.max(...size.toArray())
      if(!Number.isFinite(longest)||longest<=0)throw Error('Empty geometry')
      // Normalise to a largest side of 1, centred, standing on y = 0.
      const center=bounds.getCenter(new T.Vector3())
      // Scaled from outside, so an animation on the model's root cannot undo it.
      const fit=new T.Group()
      fit.add(model)
      fit.scale.setScalar(1/longest)
      fit.position.set(-center.x,-bounds.min.y,-center.z).multiplyScalar(1/longest)
      const holder=new T.Group()
      holder.add(fit)
      holder.visible=false
      scene.add(holder)
      loaded.set(id,{holder,mixer,dims:size.clone().divideScalar(longest),name:String(prop?.name??''),size:realSize(prop),spot:Array.isArray(prop?.spot)&&prop.spot.every(Number.isFinite)?prop.spot:null})
    },
    show(id,time,x,y,z,size,turn=0){
      if(current)current.holder.visible=false
      current=loaded.get(id)??null
      if(!current)return false
      place(current,time,x,y,z,size,turn)
      return true
    },
    hideAll(){for(const entry of loaded.values())entry.holder.visible=false},
    place(id,time,x,y,z,size,turn=0){
      const entry=loaded.get(id)
      if(entry)place(entry,time,x,y,z,size,turn)
    }
  }
}
