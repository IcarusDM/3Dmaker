import {newProps} from './props.js'
import {newSetStage} from './setstage.js'
import {newKitStage} from './kitstage.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {buildLand,palettes,group,kit} from './scenery.js'
import {buildBoat} from './vessel.js'
import {newTrafficStage} from './traffic.js'

export function atmosphere(world){
  const uni={clock:{value:0},wind:{value:1}}
  for(let i=0;i<7;i++)uni['c'+i]={value:new T.Color()}
  const material=fragmentShader=>new T.ShaderMaterial({
    uniforms:uni,side:T.DoubleSide,depthWrite:false,
    vertexShader:`varying vec3 wp;
    void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader:`varying vec3 wp;
    uniform vec3 c0,c1,c2,c3,c4,c5,c6;
    uniform float clock,wind;
    float hash(vec2 p){return fract(sin(dot(p,vec2(43.38,78.2)))*4339.26);}
    void main(){
    vec3 ray=normalize(wp-cameraPosition);
    vec3 sun=normalize(vec3(-.21,.129,-1.));
    float d=distance(sun.xz,ray.xz);
    ${fragmentShader}
    #include <colorspace_fragment>
    }`
  })
  const sky=new T.Mesh(new T.SphereGeometry(88,32,20),material(`
    float h=clamp(ray.y*2.7,0.,1.);
    vec3 col=mix(c2,c1,smoothstep(.0,.48,h));
    col=mix(col,c0,smoothstep(.31,1.,h));
    float sd=distance(ray,sun);
    col=mix(col,c3,.52*exp(-sd*6.));
    col+=c3*(.64*exp(-sd*18.)+1.85*(1.-smoothstep(.058,.059,sd)));
    gl_FragColor=vec4(col,1.);`))
  sky.renderOrder=-10
  world.add(sky)
  const water=new T.Mesh(new T.PlaneGeometry(160,160),material(`
    vec2 uv=wp.xz;
    float t=clock*wind;
    vec2 cell=vec2(uv.x*2.,uv.y*9.);
    cell.x+=.25*sin(floor(cell.y)*7.+t*1.7)+t*.6;
    float l=hash(floor(cell));
    float rip=sin(uv.y*12.+uv.x*2.8+t*1.4)*.045+sin(uv.y*22.-uv.x*1.9-t)*.029;
    float wave=smoothstep(.78,.98,l)*(1.-smoothstep(.15,.46,abs(fract(cell.y)-.5)));
    float f=smoothstep(.012,.34,-ray.y);
    vec3 col=mix(c4,c5,f)+vec3(.03,.095,.1)*(rip*3.+l*.45);
    float glint=abs(ray.x-sun.x+rip*.65);
    float path=exp(-glint*17.)*(1.-smoothstep(.12,.52,-ray.y));
    col=mix(col,c6,path*(.27+.57*l));
    col+=c6*wave*(path*3.+.018);
    col=mix(col,c2,.26*exp(8.*ray.y));
    gl_FragColor=vec4(col,1.);`))
  water.renderOrder=-5
  water.material.depthWrite=true
  water.rotation.x=-Math.PI/2
  world.add(water)
  return uni
}

export function newStage(canvas,settings){
  if(settings.scene==='traffic')return newTrafficStage(canvas,settings)
  if(settings.scene==='set')return newSetStage(canvas,settings)
  if(settings.kit)return newKitStage(canvas,settings)
  const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,alpha:false})
  const camera=new T.PerspectiveCamera(38,16/9,.04,166)
  const scene=new T.Scene()
  const uni=atmosphere(scene)
  const {sky,clouds,birds}=buildLand(scene,settings)
  const boat=buildBoat(scene)
  const {rock,box,line,cyl,mesh,merge}=kit()
  const hemi=new T.HemisphereLight(0xffecd1,0x917196,1.7)
  const sun=new T.DirectionalLight(0xffd498,2.7)
  sun.position.set(-5,7,-4)
  const fill=new T.DirectionalLight(0xfff3e0,1.05)
  fill.position.set(2,4,6)
  scene.add(hemi,sun,fill)
  scene.fog=new T.FogExp2(0xefaa83,.046)
  const underwater=group(scene),flows=[]
  const dark='#153347'
  for(let i=0;i<68;i++){
    const z=-2-Math.cos(i*1.8),x=Math.sin(i*9.97)*12
    rock(underwater,i%2?'#29575a':'#416468',x,-3.4,z,.85,.55,.72)
    for(let k=0;k<4;k++)line(underwater,'#16665b',[x+.07*k,-3.3,z],[x+Math.sin(k*3)*.4,-2.42-Math.cos(i+k)*.35,z+.23*k],.043)
  }
  merge(underwater)
  const rudder=group(boat.vessel,-1.13,-.22,0)
  line(rudder,dark,[0,.33,0],[0,-1.12,0],.047)
  box(rudder,'#bb6c38',-.18,-.83,0,.47,.88,.099)
  for(let i=0;i<5;i++)box(rudder,'#763d29',-.18,-.52-.15*i,.055,.45,.01,.015)
  for(let i=0;i<4;i++){
    const arrow=group(scene)
    for(const [a,b] of [[0,0],[.12,-.12],[.12,.12]])line(arrow,new T.MeshBasicMaterial({color:'#8deeff'}),[-.55,.0,0],[a||.5,b,0],.027)
    for(const sign of [1,-1])line(arrow,'#90f7ff',[.48,.0,0],[.28,.14*sign,0],.035)
    flows.push(arrow)
  }
  const waterline=new T.Mesh(new T.PlaneGeometry(46,6),new T.ShaderMaterial({
    uniforms:uni,transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float clock;void main(){
      float h=1.-p.y+.002*sin(p.x*550.+clock*3.)+.004*sin(p.x*130.+clock);
      if(h<0.)discard;
      float rim=1.-smoothstep(0.,.009,h);
      gl_FragColor=vec4(mix(mix(vec3(.1,.67,.76),vec3(.03,.23,.41),smoothstep(0.,.6,h)),vec3(.78,1.,.98),rim),.5+rim*.41);
    }`
  }))
  scene.add(waterline)
  const imported=group(scene)
  const props=newProps(scene)
  // Land props float on a small raft.
  const raft=group(scene)
  cyl(raft,'#8a5a36',0,-.02,0,.95,.95,.16,14)
  cyl(raft,'#5d3a26',0,-.1,0,1.02,1.02,.08,14)
  let mixer,custom
  async function load(bytes){
    const asset=await new GLTFLoader().parseAsync(bytes,'')
    const obj=asset.scene
    const bounds=new T.Box3().setFromObject(obj)
    const size=bounds.getSize(new T.Vector3())
    if(!Number.isFinite(size.length())||size.length()===0)throw Error('Empty geometry')
    const factor=3.8/Math.max(...size.toArray())
    obj.scale.multiplyScalar(factor)
    // Centre horizontally and stand the model on its base so it floats at the waterline.
    const center=bounds.getCenter(new T.Vector3())
    obj.position.sub(new T.Vector3(center.x,bounds.min.y,center.z).multiplyScalar(factor))
    imported.clear()
    imported.add(obj)
    custom=obj
    mixer=new T.AnimationMixer(obj)
    if(asset.animations.length)mixer.clipAction(asset.animations[0]).play()
  }
  function draw(shot,u,time,w,h){
    if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
    camera.aspect=w/h
    const portrait=w/h<1
    const colors=palettes[shot.light]
    for(let i=0;i<7;i++)uni['c'+i].value.set(colors[i])
    clouds.color.set(colors[7])
    scene.fog.color.set(shot.light==='Moonlight'?'#544877':shot.light==='Sunset'?'#bc8894':colors[8])
    scene.fog.density=.028
    uni.clock.value=time
    uni.wind.value=shot.wind
    const night=shot.light==='Moonlight'
    hemi.intensity=(night?.63:1.32)*shot.brightness
    sun.color.set(colors[7])
    sun.intensity=(night?.82:3.1)*shot.brightness
    fill.intensity=(night?.4:1.4)*shot.brightness
    sky.position.x=Math.sin(time*.09)*2
    for(let i=0;i<birds.length;i++){
      const b=birds[i]
      b.visible=shot.birds
      b.position.set(-9+i*.91+time*.4,4.2+Math.sin(i*2.7)*.51+Math.cos(time+i)*.2,-12+i*.42)
      b.children[0].rotation.z=Math.sin(time*5+i)*.53
      b.children[1].rotation.z=-b.children[0].rotation.z
    }
    const bx=shot.x+(u-.5)*shot.travel,z=shot.z
    const sub=shot.camera==='Below water'
    boat.vessel.position.set(bx,.045+Math.sin(time*2.8)*.042*shot.wind,z)
    boat.vessel.rotation.set(.03*Math.sin(time*3)*shot.wind,shot.yaw*.0174533,.031*Math.cos(time*2.4)*shot.wind)
    boat.paint.color.set(shot.color)
    boat.person.visible=shot.actor
    boat.head.rotation.y=-.51-.36*Math.sin(time*1.5)
    boat.head.rotation.z=.12*Math.sin(time*2.4)
    boat.person.rotation.z=.044*Math.cos(time*2.7)
    boat.flag.rotation.y=Math.sin(time*8)*.22
    boat.scarf.rotation.z=Math.sin(time*5)*.14
    boat.wake.position.set(bx,0,z)
    boat.wake.rotation.y=boat.vessel.rotation.y
    boat.wake.visible=shot.wake&&!sub
    for(const piece of boat.wake.children){
      const {t,s,f}=piece.userData
      const a=(t+time*.53)%1
      piece.position.set(1.9-5.6*a,.023+Math.sin(a*8+f)*.08,s*(.13+Math.min(.7,a*2.35)+f*a*.81))
      piece.scale.y=.015+Math.abs(Math.sin(a*7+f))*shot.wind*.061
    }
    underwater.visible=sub
    flows.forEach((flow,i)=>{
      flow.visible=sub&&shot.wake
      flow.position.set(bx-2.8+(time*1.3+i*.14)%1.5,-.53-i*.213,z+.29)
      flow.rotation.y=.2
    })
    rudder.rotation.y=.43*Math.sin(time*2.4)
    imported.visible=shot.subject==='Imported'&&!!custom
    boat.vessel.visible=!imported.visible
    if(imported.visible){
      imported.position.set(bx,-.4,z)
      imported.rotation.y=shot.yaw*.01745
      mixer.setTime(time)
    }
    const px=shot.x+(portrait?1.2:2.9),pz=shot.z-(portrait?2.6:1.4)
    raft.visible=props.show(shot.prop,time,px,.08,pz,1.5,-.4)&&!sub
    raft.position.set(px,0,pz)
    const push=shot.motion*(u-.5)
    const pos=new T.Vector3(),target=new T.Vector3()
    switch(shot.camera){
      case 'Tracking':pos.set(bx+4.8,2.08,z+5);target.set(bx,.94,z);break
      case 'Close-up':pos.set(bx+2.6,1.8,z+2.8);target.set(bx,1.4,z);break
      case 'Overhead':pos.set(bx+.05,10,z+1.1);target.set(bx,0,z);break
      case 'Below water':pos.set(bx+.21,.66,z+6.12);target.set(bx-.48,.19,z)
        scene.fog.density=.063;break
      case 'Beacon':pos.set(1.1,3.05,3.85);target.set(4.6,3,-6);break
      default:pos.set(bx*.32,2.85,10.3);target.set(.23,1.82,0)
    }
    waterline.visible=sub
    // The cutaway plane turns with the camera orbit and stays just clear of the hull.
    const view=shot.pan*Math.PI/180,rel=view-shot.yaw*Math.PI/180
    const clear=1.11*Math.abs(Math.cos(rel))+2.35*Math.abs(Math.sin(rel))
    waterline.position.set(bx+Math.sin(view)*clear,-3,z+Math.cos(view)*clear)
    waterline.rotation.y=view
    if(sub)scene.background=scene.fog.color
    else scene.background=null
    for(const o of scene.children)if(o.isMesh&&o.material.uniforms===uni&&o.geometry.type==='SphereGeometry')o.visible=!sub
    for(const o of scene.children)if(o.geometry?.type==='PlaneGeometry'&&o.material.uniforms===uni&&o!==waterline)o.visible=!sub
    if(portrait&&shot.camera==='Wide'){pos.set(bx+3.5,2.9,z+8.6);target.set(bx+.36,1.15,z)}
    const wide=shot.camera==='Tracking'||shot.camera==='Below water'
    pos.sub(target).multiplyScalar((1-push*.27)/shot.zoom*(portrait?(wide?1.6:1.32):1))
    pos.applyAxisAngle(T.Object3D.DEFAULT_UP,shot.pan*Math.PI/180)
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
  return {dispose,draw,load,props,exportables:{boat:boat.vessel,world:scene}}
}
