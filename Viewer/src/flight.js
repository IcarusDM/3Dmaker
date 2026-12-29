import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

import {createMotion,air} from './fallMotion.js'

const $ = id => document.getElementById(id)
const view = $('view')
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(25,1,.002,150)
const pivot = new T.Group()
const carrier = new T.Group()
pivot.add(carrier)
const photo = new T.OrthographicCamera(-1,1,1,-1,.01,40)
const dust=air()
scene.add(dust)
let locked=true, motion, lamp
const lockView=on=>{
  if(!model)return
  if(flying())document.exitPointerLock()
  locked=on
  document.body.classList.toggle('photo',on)
  $('photo').setAttribute('aria-pressed',String(on))
  $('free').setAttribute('aria-pressed',String(!on))
  dust.visible=on&&$('clip').value!=='3'
  floor.visible=!on&&pressed('grid')
  $('grid').disabled=on
  const activeCamera=on?photo:camera
  activeCamera.add(lamp)
  reset()
}
$('photo').onclick=()=>lockView(true)
$('free').onclick=()=>lockView(false)
const turn = new T.Quaternion()
const right = new T.Vector3()
const up = new T.Vector3()
scene.add(pivot)
camera.rotation.order = 'YXZ'
scene.add(camera)
const keys = new Set()
const velocity = new T.Vector3()
let renderer, model, rig, helper, surface, floor, timer, dirty = true
let lastW = -1000, sprint = false, speedIndex = 4, drag, moved, focus
const rates = [.05,.1,.25,.5,1,1.5,2,3,5,8,12]
const home = new T.Vector3(0,0,0)
const startPosition=new T.Vector3()
const flash = (msg,ms=1700) => {
  clearTimeout(timer)
  $('notice').textContent = msg
  $('notice').hidden = false
  if(ms) timer=setTimeout(()=>$('notice').hidden=true,ms)
}
const pressed = id => $(id).getAttribute('aria-pressed')==='true'
const flying = () => document.pointerLockElement===view
function clearMotion(){
  keys.clear()
  velocity.setScalar(0)
  sprint=false
  focus=null
  drag=null
  view.style.cursor=''
}
function reset(resetFigure=true){
  clearMotion()
  if(resetFigure) pivot.quaternion.identity()
  camera.position.copy(home)
  camera.position.z+=2.14/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)))*Math.max(1,1/camera.aspect)
  startPosition.copy(camera.position)
  camera.rotation.set(0,0,0,'YXZ')
  dirty=true
}
function resize(){
  const atStart = camera.rotation.y===0 && camera.rotation.x===0 && camera.position.distanceTo(startPosition)<.001
  camera.aspect=innerWidth/innerHeight
  camera.updateProjectionMatrix()
  const portrait=innerWidth<=860
  const margin=portrait?128:136
  const size=Math.max(2.12,2.08/camera.aspect,2.065*innerHeight/Math.max(innerHeight-margin,innerHeight*.55))
  photo.top=size/2
  photo.bottom=-photo.top
  photo.right=photo.top*camera.aspect
  photo.left=-photo.right
  photo.position.set(0,.45,5)
  photo.lookAt(0,-.078,0)
  photo.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.8))
  renderer.setSize(innerWidth,innerHeight,false)
  if(atStart) reset(false)
  dirty=true
}
function studio(){
  const ambient=new T.HemisphereLight(0xf2f7ff,0xc1b4af,1.03)
  scene.add(ambient)
  function light(x,y,z,color,strength){
    const lamp=new T.DirectionalLight(color,strength)
    lamp.position.set(x,y,z)
    scene.add(lamp)
    return lamp
  }
  light(-3,4,1.6,0xffe3c6,2.95)
  light(2,1,2.5,0xe4f3ff,.74)
  light(1,2,-3,0xfff0d6,2.3)
  lamp=new T.PointLight(0xffffff,0,0,0)

  scene.add(photo)
  floor=new T.Mesh(new T.PlaneGeometry(140,140),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`varying vec3 world;
    void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
    fragmentShader:`varying vec3 world;
    float lines(vec2 xy){
      vec2 gap=abs(fract(xy-.5)-.5)/max(fwidth(xy),vec2(.0001));
      return 1.-smoothstep(.0,1.05,min(gap.x,gap.y));
    }
    void main(){
      vec2 p=world.xz;
      float fade=1.-smoothstep(1.,6.7,length(p));
      float grid=(lines(p*4.)*.14+lines(p)*.07)*fade;
      float shade=.45*exp(-dot(p*vec2(1.48,2.9),p*vec2(1.48,2.9)));
      gl_FragColor=vec4(mix(vec3(.005,.012,.018),vec3(.42,.61,.66),grid/max(grid+shade,.0001)),grid+shade);
    }`
  }))
  floor.rotation.x=-Math.PI/2
  floor.position.y=-.96
  scene.add(floor)
  const toggles={
    grid:on=>floor.visible=on&&!locked,
    wire:on=>{
      if(surface){
        surface.wireframe=on
        surface.color.set(on?0x8ae2cc:0xffffff)
        surface.map=on?null:surface.userData.original
        surface.needsUpdate=true
      }
    },
    bones:on=>{
      if(!rig)return
      if(!helper){
        helper=new T.SkeletonHelper(rig)
        helper.material.depthTest=false
        helper.material.depthWrite=false
        helper.renderOrder=4
        const colors=helper.geometry.attributes.color
        for(let i=0;i<colors.count;i++) colors.setXYZ(i,.35,1,.78)
        const joints=new T.Points(helper.geometry,new T.PointsMaterial({size:.014,color:0xeefffc,depthTest:false,depthWrite:false}))
        joints.renderOrder=5
        helper.add(joints)
        scene.add(helper)
      }
      helper.visible=on
      surface.transparent=on
      surface.opacity=on?.31:1
      surface.depthWrite=!on
      surface.needsUpdate=true
    },
    light:on=>lamp.intensity=on?2.15:0
  }
  for(const [name,set] of Object.entries(toggles)){
    $(name).onclick=()=>{
      if(name==='grid'&&locked)return
      if(!model)return
      $(name).setAttribute('aria-pressed',String(!pressed(name)))
      set(pressed(name))
      dirty=true
    }
  }
}
function changeSpeed(step){
  speedIndex=T.MathUtils.clamp(speedIndex+step,0,rates.length-1)
  const rate=rates[speedIndex]
  $('rate').textContent=rate.toFixed(rate===.05||rate===.25?2:1)+'×'
}
function look(dx,dy){
  focus=null
  camera.rotation.y-=dx*.00165
  camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-dy*.00165,-Math.PI*.499,Math.PI*.499)
  dirty=true
}
function rotateFigure(dx,dy){
  focus=null
  right.set(1,0,0).applyQuaternion(camera.quaternion)
  up.set(0,1,0).applyQuaternion(camera.quaternion)
  pivot.quaternion.premultiply(turn.setFromAxisAngle(up,dx*.006))
  pivot.quaternion.premultiply(turn.setFromAxisAngle(right,dy*.006)).normalize()
  dirty=true
}
function aimAtSurface(){
  if(locked)return
  if(!model)return
  const ray=new T.Raycaster()
  camera.updateMatrixWorld()
  ray.setFromCamera(new T.Vector2(),camera)
  model.computeBoundingSphere()
  model.boundingBox=null
  const hit=ray.intersectObject(model,false)[0]
  if(!hit){flash('Aim at the figure to focus');return}
  clearMotion()
  focus=hit.point.clone().addScaledVector(ray.ray.direction,-.22)
}
async function enter(){
  if(locked||flying()||!model)return
  try{await view.requestPointerLock()}
  catch{flash('Drag to look around · WASD to move')}
}
document.addEventListener('pointerlockchange',()=>{
  document.body.classList.toggle('lock',flying())
  clearMotion()
  if(flying()){
    view.focus()
    flash('Move with WASD · Scroll for speed · F to focus',2800)
  }
})
document.addEventListener('pointerlockerror',()=>flash('Drag to look around · WASD to move'))
view.onpointerdown=e=>{
  if(e.button===1)e.preventDefault()
  if(locked||flying()||!model||drag)return
  view.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,rotate:e.button===1}
  if(drag.rotate){
    view.style.cursor='grabbing'
    focus=null
  }
  moved=false
}
view.onmousedown=e=>{if(e.button===1)e.preventDefault()}
view.onauxclick=e=>{if(e.button===1)e.preventDefault()}
view.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||flying())return
  const x=e.clientX-drag.x,y=e.clientY-drag.y
  if(!moved&&Math.hypot(x,y)<3)return
  moved=true
  if(drag.rotate)rotateFigure(x,y)
  else look(x,y)
  drag.x=e.clientX
  drag.y=e.clientY
}
view.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!drag.rotate&&!moved&&e.pointerType==='mouse'&&e.button===0)enter()
  drag=null
  view.style.cursor=''
}
view.onpointercancel=view.onlostpointercapture=()=>{
  drag=null
  view.style.cursor=''
}
document.addEventListener('mousemove',e=>{
  if(!flying())return
  if(e.buttons&4)rotateFigure(e.movementX,e.movementY)
  else look(e.movementX,e.movementY)
})
window.addEventListener('wheel',e=>{
  if(locked||$('guide').open)return
  e.preventDefault()
  if(e.deltaY)changeSpeed(-Math.sign(e.deltaY))
},{passive:false})
window.addEventListener('blur',clearMotion)
$('fly').onclick=enter
$('slower').onclick=()=>changeSpeed(-1)
$('faster').onclick=()=>changeSpeed(1)
$('reset').onclick=()=>reset()
$('info').onclick=()=>$('help').click()
$('full').onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }catch{flash('Use F11 for fullscreen')}
}
$('help').onclick=()=>{
  clearMotion()
  if(flying())document.exitPointerLock()
  $('guide').showModal()
}
$('close').onclick=()=>$('guide').close()
$('guide').onclick=e=>{if(e.target!==$('guide'))return
  const rect=e.target.getBoundingClientRect()
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)e.target.close()}
const shortcuts={KeyR:'reset',KeyG:'grid',KeyV:'wire',KeyB:'bones',KeyL:'light',KeyH:'help',Equal:'faster',Minus:'slower',NumpadAdd:'faster',NumpadSubtract:'slower'}
const movement=['KeyW','KeyA','KeyS','KeyD','Space','ShiftLeft','ShiftRight','ControlLeft','ControlRight','KeyE','KeyQ']
window.addEventListener('keydown',e=>{
  if($('guide').open||e.altKey||e.metaKey)return
  const code=e.code
  if(e.target.matches('select,input')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','Space'].includes(code))return
  if(!e.repeat&&!e.ctrlKey&&model){
    if(code==='KeyC'){lockView(!locked);return}
    if(code==='KeyP'||(locked&&code==='Space'&&!e.target.closest('button'))){e.preventDefault();$('play').click();return}
    if(/^Digit[1-4]$/.test(code)){motion.choose(Number(code.slice(-1))-1);return}
  }
  if(movement.includes(code)){
    if(locked)return
    e.preventDefault()
    if(e.repeat||!model)return
    if(code==='KeyW'){
      sprint=performance.now()-lastW<300
      lastW=performance.now()
    }
    focus=null
    keys.add(code)
  }else if(!e.repeat&&!e.ctrlKey){
    if(shortcuts[code])$(shortcuts[code]).click()
    if(code==='KeyF')aimAtSurface()
  }
})
window.addEventListener('keyup',e=>{
  keys.delete(e.code)
  if(e.code==='KeyW')sprint=false
})
const held=(...k)=>Number(k.some(code=>keys.has(code)))
const dest=new T.Vector3()
let last=performance.now()
function update(t){
  const dt=Math.min((t-last)/1000,.055)
  last=t
  if(focus){
    camera.position.lerp(focus,1-Math.exp(-dt*13))
    if(camera.position.distanceTo(focus)<.001){camera.position.copy(focus);focus=null}
    dirty=true
  }else if(keys.size||velocity.lengthSq()>1e-7){
    dest.set(held('KeyD')-held('KeyA'),held('Space','KeyE')-held('ShiftLeft','ShiftRight','KeyQ'),held('KeyS')-held('KeyW'))
    dest.normalize().applyAxisAngle(T.Object3D.DEFAULT_UP,camera.rotation.y)
    dest.multiplyScalar(.94*rates[speedIndex]*(sprint||held('ControlLeft','ControlRight')?3:1))
    velocity.lerp(dest,1-Math.exp(-dt*19))
    camera.position.addScaledVector(velocity,dt)
    dirty=true
  }
  motion.tick(t)
  if(dirty){renderer.render(scene,locked?photo:camera);dirty=false}
  requestAnimationFrame(update)
}
async function start(){
  renderer=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true,powerPreference:'high-performance'})
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.18
  studio()
  const payload=$('payload')
  const encoded=payload.textContent
  payload.remove()
  const bytes=new Uint8Array(encoded.length/4*3-(encoded.endsWith('==')?2:encoded.endsWith('=')?1:0))
  for(let start=0;start<encoded.length;start+=262144){
    const str=atob(encoded.slice(start,start+262144))
    const offset=start/4*3
    for(let i=0;i<str.length;i++)bytes[offset+i]=str.charCodeAt(i)
  }
  const gltf=await new GLTFLoader().parseAsync(bytes.buffer,'')
  rig=gltf.scene
  scene.add(rig)
  rig.updateMatrixWorld(true)
  rig.traverse(o=>{if(o.isSkinnedMesh)model=o})
  if(!model)throw Error('No skinned mesh found')
  surface=model.material
  surface.userData.original=surface.map
  surface.side=T.FrontSide
  surface.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
  rig.rotation.y=Math.PI
  rig.position.set(-.123,-.938,0)
  rig.updateMatrixWorld(true)
  model.computeBoundingSphere()
  model.computeBoundingBox()
  const center=model.boundingBox.getCenter(new T.Vector3())
  rig.position.z=center.z
  pivot.position.copy(rig.localToWorld(center))
  pivot.attach(rig)
  carrier.attach(rig)
  model.frustumCulled=false
  motion=createMotion(rig,carrier,progress=>{
    dust.visible=locked&&$('clip').value!=='3'
    dust.material.uniforms.phase.value=progress
    dirty=true
  })
  lockView(true)
  window.addEventListener('resize',resize)
  resize()
  $('notice').hidden=true
  requestAnimationFrame(update)
}
start().catch(error=>{
  console.error(error)
  flash('3D view unavailable. Open this file in a browser with WebGL 2 enabled.',0)
})
