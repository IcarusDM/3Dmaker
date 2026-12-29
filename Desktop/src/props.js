// Library models placed beside the subject in a shot. Shared by the harbor and traffic stages.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

export function newProps(scene){
  const loaded=new Map()
  let current=null
  const place=(entry,time,x,y,z,size,turn)=>{
    entry.holder.visible=true
    entry.holder.position.set(x,y,z)
    entry.holder.scale.setScalar(size)
    entry.holder.rotation.y=turn
    entry.mixer.setTime(time)
  }
  return {
    has:id=>loaded.has(id),
    async load(id,bytes){
      const asset=await new GLTFLoader().parseAsync(bytes,'')
      const model=asset.scene,bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3())
      const longest=Math.max(...size.toArray())
      if(!Number.isFinite(longest)||longest<=0)throw Error('Empty geometry')
      // Normalise to a largest side of 1, centred, standing on y = 0.
      const center=bounds.getCenter(new T.Vector3())
      model.scale.multiplyScalar(1/longest)
      model.position.sub(new T.Vector3(center.x,bounds.min.y,center.z).multiplyScalar(1/longest))
      const holder=new T.Group()
      holder.add(model)
      holder.visible=false
      scene.add(holder)
      const mixer=new T.AnimationMixer(model)
      if(asset.animations.length)mixer.clipAction(asset.animations[0]).play()
      loaded.set(id,{holder,mixer})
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
