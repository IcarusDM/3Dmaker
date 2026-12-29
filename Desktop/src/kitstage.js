// The harbor crossing built entirely from downloaded library models. Sky and water are shaders and the
// island and shore are textured discs; every object standing on them is a model from the project.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {palettes,group,seed} from './scenery.js'
import {atmosphere} from './stage.js'
import {applyTexture} from './texture.js'

export function newKitStage(canvas,settings){
  const kit=settings.kit
  const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,alpha:false})
  const camera=new T.PerspectiveCamera(38,16/9,.04,166)
  const scene=new T.Scene()
  const uni=atmosphere(scene)
  const [sky,water]=scene.children
  scene.fog=new T.FogExp2(0xefaa83,.028)
  const hemi=new T.HemisphereLight(0xffecd1,0x917196,1.7)
  const sun=new T.DirectionalLight(0xffd498,2.7)
  sun.position.set(-5,7,-4)
  const fill=new T.DirectionalLight(0xfff3e0,1.05)
  fill.position.set(2,4,6)
  scene.add(hemi,sun,fill)
  const rand=seed((settings.seed||1)>>>0)
  const land=new T.MeshStandardMaterial({color:'#6f8f55',roughness:1})
  const above=group(scene),underwater=group(scene),boat=group(scene),birds=group(scene),buoy=group(scene),decor=group(scene)
  const disc=(x,z,rx,rz,h)=>{
    const m=new T.Mesh(new T.CylinderGeometry(1,1.15,h,28),land)
    m.scale.set(rx,1,rz);m.position.set(x,h/2-.08,z);above.add(m)
  }
  disc(4.6,-6,2.4,1.9,.5);disc(-11,-14,8,4,.45);disc(14,-15,7,4,.45)
  const bed=new T.Mesh(new T.PlaneGeometry(60,30),new T.MeshStandardMaterial({color:'#3d6a6c',roughness:1}))
  bed.rotation.x=-Math.PI/2;bed.position.set(0,-3.65,-8);underwater.add(bed)
  const loaded=new Map()
  let decorProp=null
  // Each model is scaled so its largest side is 1, centred, standing on y = 0.
  async function parse(bytes){
    const asset=await new GLTFLoader().parseAsync(bytes,'')
    const model=asset.scene,bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3())
    const longest=Math.max(...size.toArray())
    if(!Number.isFinite(longest)||longest<=0)throw Error('Empty geometry')
    const center=bounds.getCenter(new T.Vector3())
    model.scale.multiplyScalar(1/longest)
    model.position.sub(new T.Vector3(center.x,bounds.min.y,center.z).multiplyScalar(1/longest))
    return {model,animations:asset.animations,size:size.divideScalar(longest)}
  }
  const put=(parent,source,x,y,z,scale,turn=0)=>{
    const holder=new T.Group(),copy=source.model.clone(true)
    holder.add(copy);holder.position.set(x,y,z);holder.scale.setScalar(scale);holder.rotation.y=turn
    parent.add(holder)
    return holder
  }
  const rad=d=>(d||0)*Math.PI/180
  const build={
    boat:m=>{
      // Lay the hull along x, then apply the chosen heading.
      const along=m.size.z>m.size.x?Math.PI/2:0
      put(boat,m,0,-(kit.boat.draft??.12),0,kit.boat.length??3.4,along+rad(kit.boat.turn))
    },
    pilot:m=>{
      const p=kit.pilot,holder=put(boat,m,p.x??-.4,p.y??.25,0,(p.height??1.25)/m.size.y,rad(p.turn??90))
      holder.name='pilot'
    },
    lighthouse:m=>put(above,m,4.6,.4,-6,(kit.lighthouse.height??4.4)/m.size.y,rad(kit.lighthouse.turn)),
    tree:m=>{
      const many=[0,14,26,40][settings.trees??2]
      for(let i=0;i<many;i++){
        const left=i%2===0,x=left?-17+rand()*12:9+rand()*11,z=(left?-14:-15)+(rand()-.5)*5
        put(above,m,x,.35,z,(1.8+rand()*1.8)/m.size.y,rand()*6.28)
      }
      for(const [x,z,h] of [[6.2,-6.6,1.7],[3.1,-6.9,1.3]])put(above,m,x,.4,z,h/m.size.y,rand()*6.28)
    },
    rock:m=>{
      for(let i=0;i<9;i++){
        const a=i/9*6.28+rand()*.3
        put(above,m,4.6+Math.cos(a)*2.4,-.12,-6+Math.sin(a)*1.9,.55+rand()*.6,rand()*6.28)
      }
      for(let i=0;i<14;i++)put(above,m,(i%2?-1:1)*(5+rand()*11),-.15,-10.5-rand()*2,.6+rand(),rand()*6.28)
      for(let i=0;i<26;i++)put(underwater,m,(rand()-.5)*18,-3.6,-1-rand()*5,.7+rand()*1.1,rand()*6.28)
    },
    bird:m=>{for(let i=0;i<5;i++)put(birds,m,0,0,0,.5,0)},
    buoy:m=>put(buoy,m,0,-.15,0,(kit.buoy.height??1.1)/m.size.y)
  }
  const props={
    has:id=>loaded.has(id),
    async load(id,bytes){
      const source=await parse(bytes)
      loaded.set(id,source)
      for(const [role,make] of Object.entries(build))if(kit[role]?.id===id)make(source)
    }
  }
  function draw(shot,u,time,w,h){
    if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
    camera.aspect=w/h
    const portrait=w<h,colors=palettes[shot.light],night=shot.light==='Moonlight',sub=shot.camera==='Below water'
    for(let i=0;i<7;i++)uni['c'+i].value.set(colors[i])
    uni.clock.value=time;uni.wind.value=shot.wind
    scene.fog.color.set(night?'#544877':shot.light==='Sunset'?'#bc8894':colors[8])
    scene.fog.density=sub?.063:.028
    scene.background=sub?scene.fog.color:null
    land.color.set(land.map?(night?'#7d83b5':'#ffffff'):'#6f8f55')
    hemi.intensity=(night?.63:1.32)*shot.brightness
    sun.color.set(colors[7]);sun.intensity=(night?.82:3.1)*shot.brightness
    fill.intensity=(night?.4:1.4)*shot.brightness
    sky.visible=water.visible=above.visible=!sub
    underwater.visible=sub
    const bx=shot.x+(u-.5)*shot.travel,z=shot.z
    boat.position.set(bx,.045+Math.sin(time*2.8)*.042*shot.wind,z)
    boat.rotation.set(.03*Math.sin(time*3)*shot.wind,rad(shot.yaw),.031*Math.cos(time*2.4)*shot.wind)
    const pilot=boat.getObjectByName('pilot')
    if(pilot)pilot.visible=shot.actor
    birds.visible=shot.birds
    birds.children.forEach((b,i)=>{
      b.position.set(-8+i*1.5+time*.4,3.8+Math.sin(i*2.7)*.5+Math.cos(time+i)*.2,-9+i*.5)
      b.rotation.y=Math.PI/2
    })
    buoy.visible=!sub
    buoy.position.set(-3.4,Math.sin(time*2)*.06*shot.wind,-1.6)
    buoy.rotation.z=Math.sin(time*1.7)*.07*shot.wind
    const pos=new T.Vector3(),target=new T.Vector3()
    switch(shot.camera){
      case 'Tracking':pos.set(bx+4.8,2.08,z+5);target.set(bx,.94,z);break
      case 'Close-up':pos.set(bx+2.6,1.8,z+2.8);target.set(bx,.9,z);break
      case 'Overhead':pos.set(bx+.05,10,z+1.1);target.set(bx,0,z);break
      case 'Below water':pos.set(bx+.21,.3,z+6.1);target.set(bx-.48,-.5,z);break
      case 'Beacon':pos.set(1.1,3.05,3.85);target.set(4.6,2.4,-6);break
      default:pos.set(bx*.32,2.85,10.3);target.set(.23,1.5,0)
    }
    if(portrait&&shot.camera==='Wide'){pos.set(bx+3.5,2.9,z+8.6);target.set(bx+.36,1.15,z)}
    const wide=shot.camera==='Tracking'||sub
    pos.sub(target).multiplyScalar((1-shot.motion*(u-.5)*.27)/shot.zoom*(portrait?(wide?1.6:1.32):1))
    pos.applyAxisAngle(T.Object3D.DEFAULT_UP,rad(shot.pan))
    pos.y+=shot.tilt
    camera.position.copy(pos.add(target))
    camera.lookAt(target)
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
  }
  function dispose(){
    scene.traverse(o=>{o.geometry?.dispose();for(const m of [o.material].flat())m?.dispose()})
    renderer.dispose()
  }
  const load=async()=>{throw Error('This scene is built from library models')}
  return {dispose,draw,load,props,setTexture:url=>applyTexture(land,url,5),exportables:{boat,world:scene}}
}
