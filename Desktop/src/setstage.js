// "Model set" scene: a forest clearing where the script's library models appear one by one and stay.
import * as T from 'three'
import {kit,group,seed,buildPine} from './scenery.js'
import {newProps} from './props.js'
import {applyTexture} from './texture.js'

// Fixed spots, filled in the order models enter the story, so nothing moves between shots.
export const SPOTS=[[0,0],[-2.7,.6],[2.7,.5],[-1.7,-2.3],[1.8,-2.4],[-4.2,-1.1],[4.2,-1.2],[0,-4]]
const SIZE=1.7
const skies={
  Daylight:{top:'#4b98d6',low:'#d9f1f5',ground:'#6fa45a',path:'#c9ab7c',sun:'#fff3d6',key:2.6,hemi:1.5,fog:'#cfe8ea'},
  Sunset:{top:'#4a4f8c',low:'#ffb277',ground:'#7a8a4a',path:'#b98a5c',sun:'#ffc07a',key:2.4,hemi:1.15,fog:'#d99a86'},
  Moonlight:{top:'#070b22',low:'#2c3763',ground:'#2f4a46',path:'#5b5a63',sun:'#a9bcff',key:1.1,hemi:.75,fog:'#1d2546'}
}

export function newSetStage(canvas,settings){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,alpha:false})
  const camera=new T.PerspectiveCamera(38,16/9,.05,200)
  const scene=new T.Scene()
  scene.fog=new T.Fog('#cfe8ea',18,55)
  const {mesh,cyl,rock,merge}=kit(),rand=seed((settings.seed||1)>>>0)
  const sky=new T.Mesh(new T.SphereGeometry(90,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{top:{value:new T.Color()},low:{value:new T.Color()}},
    vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 p;uniform vec3 top,low;void main(){
      gl_FragColor=vec4(mix(low,top,smoothstep(0.,.45,normalize(p).y)),1.);
      #include <colorspace_fragment>
    }`}))
  scene.add(sky)
  const grass=new T.MeshStandardMaterial({flatShading:true,roughness:1}),dirt=grass.clone()
  const ground=new T.Mesh(new T.CircleGeometry(60,48),grass)
  ground.rotation.x=-Math.PI/2
  scene.add(ground)
  const clearing=new T.Mesh(new T.CircleGeometry(6.2,28),dirt)
  clearing.rotation.x=-Math.PI/2
  clearing.position.set(0,.01,-1)
  clearing.scale.y=.75
  scene.add(clearing)
  const forest=group(scene)
  const density=[0,28,60,95][settings.trees??2]
  for(let i=0;i<density;i++){
    // Behind and beside the clearing only, so the camera's view stays open.
    const angle=Math.PI*(.9+rand()*1.2),radius=8+rand()*17
    buildPine({group:forest,rand,cyl},Math.cos(angle)*radius,0,Math.sin(angle)*radius-1,2+rand()*3.2)
  }
  for(let i=0;i<34;i++){
    const angle=rand()*Math.PI*2,radius=6.4+rand()*5
    if(Math.sin(angle)>.55)continue
    rock(forest,i%2?'#6d6673':'#857a78',Math.cos(angle)*radius,0,Math.sin(angle)*radius-1,.25+rand()*.55,.18+rand()*.4,.3+rand()*.5)
  }
  for(let i=0;i<90;i++){
    const x=(rand()-.5)*20,z=(rand()-.5)*16
    if(x*x/38+(z+1)*(z+1)/22<1)continue
    cyl(forest,i%3?'#4f7f46':'#b7c26a',x,.11,z,0,.07,.24,5)
  }
  merge(forest)
  const points=(count,color,size,spread)=>{
    const data=new Float32Array(count*3)
    for(let i=0;i<count;i++)data.set(spread(),i*3)
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.BufferAttribute(data,3))
    const cloud=new T.Points(geometry,new T.PointsMaterial({color,size,fog:false,transparent:true,depthWrite:false}))
    scene.add(cloud)
    return cloud
  }
  const stars=points(380,'#ffffff',.32,()=>{const a=rand()*Math.PI*2,h=.08+rand()*.9,r=Math.sqrt(1-h*h);return [Math.cos(a)*r*80,h*80,Math.sin(a)*r*80]})
  const fireflies=points(40,'#ffe98a',.07,()=>[(rand()-.5)*13,.3+rand()*2.3,(rand()-.5)*9-1])
  const moon=new T.Mesh(new T.SphereGeometry(2.2,20,14),new T.MeshBasicMaterial({color:'#fff6d8',fog:false}))
  moon.position.set(-17,19,-45)
  scene.add(moon)
  const hemi=new T.HemisphereLight(0xffffff,0x556644,1.2)
  const sun=new T.DirectionalLight(0xffffff,2)
  sun.position.set(-5,8,5)
  const glow=new T.PointLight('#ffae4a',0,11,1.6)
  scene.add(hemi,sun,glow)
  const props=newProps(scene)

  // Puts the camera along dir just far enough for every box to fit, leaving room for the title and captions.
  function fit(boxes,dir){
    const all=new T.Box3()
    for(const b of boxes)all.union(b)
    const target=all.getCenter(new T.Vector3()),forward=dir.clone().normalize().negate()
    const right=new T.Vector3().crossVectors(forward,T.Object3D.DEFAULT_UP).normalize(),up=new T.Vector3().crossVectors(right,forward)
    const tanV=Math.tan(camera.fov*Math.PI/360),tanH=tanV*camera.aspect,p=new T.Vector3()
    let distance=2.4
    for(const b of boxes)for(let i=0;i<8;i++){
      p.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).sub(target)
      const depth=p.dot(forward)
      distance=Math.max(distance,Math.abs(p.dot(right))/(tanH*.8)-depth,Math.abs(p.dot(up))/(tanV*.66)-depth)
    }
    target.addScaledVector(up,-distance*tanV*.05)
    return {target,pos:target.clone().addScaledVector(forward,-distance)}
  }
  function draw(shot,u,time,w,h){
    if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
    camera.aspect=w/h
    const portrait=w<h,night=shot.light==='Moonlight',look=skies[shot.light]
    sky.material.uniforms.top.value.set(look.top);sky.material.uniforms.low.value.set(look.low)
    scene.fog.color.set(look.fog)
    // A texture supplies its own colour, so it is only tinted by the light.
    grass.color.set(grass.map?'#ffffff':look.ground);dirt.color.set(dirt.map?'#cdb795':look.path)
    hemi.intensity=look.hemi*shot.brightness;sun.color.set(look.sun);sun.intensity=look.key*shot.brightness
    stars.visible=night;moon.visible=night
    moon.scale.setScalar(1)
    fireflies.visible=night&&shot.birds!==false
    fireflies.position.set(Math.sin(time*.5)*.25,Math.sin(time*.9)*.18,0)
    props.hideAll()
    let focus=new T.Vector3(0,0,0),fire=null,near=1,focusBox=null
    const boxes=[],planned=shot.cast.some(id=>props.spot(id))
    let loose=0
    shot.cast.forEach((id,i)=>{
      // Planned objects carry their own place, so size decides who stands in front.
      // A model added by hand to a planned set stands near the others, not at a far fixed spot.
      let [x,z]=props.spot(id)??(planned?[[2.7,.6],[-2.4,-.2],[2.4,-.2],[0,-.8]][loose++%4]:SPOTS[i%SPOTS.length])
      // A tall frame is narrow, so the set is drawn in from the sides and spread in depth.
      if(portrait){x*=.48;z*=z>0?1.9:1}
      const extent=props.extent(id)
      if(extent){
        const half=Math.max(extent.x,extent.z)*SIZE/2
        const box=new T.Box3(new T.Vector3(x-half,0,z-half),new T.Vector3(x+half,extent.y*SIZE,z+half))
        boxes.push(box)
        if(id===shot.focus)focusBox=box
      }
      // The newest arrival pops into place with a small overshoot.
      let pop=1
      if(id===shot.focus&&shot.enter){const t=Math.min(1,u*shot.duration/.7);pop=1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2)}
      props.place(id,time,x,.02,z,SIZE*Math.max(.001,pop),-x*.12)
      if(id===shot.focus){
        focus.set(x,0,z)
        // A close-up of a planned object moves in or out to suit its size.
        if(props.spot(id))near=Math.min(1.5,Math.max(.55,props.size(id)))
      }
      if(/campfire|fire|lantern|torch|candle/.test(id+' '+props.name(id).toLowerCase())&&!fire)fire=[x,z]
    })
    glow.intensity=fire?(night?22:shot.light==='Sunset'?10:2)*(1+.12*Math.sin(time*11)+.08*Math.sin(time*23)):0
    if(fire)glow.position.set(fire[0],1.1,fire[1]+.4)
    const pos=new T.Vector3(),target=new T.Vector3()
    switch(shot.camera){
      case 'Close-up':target.copy(focus).setY(.7*near);pos.copy(focus).add(new T.Vector3(focus.x<-.1?-1.3:1.3,2.7,3.5).multiplyScalar(near));break
      case 'Push in':target.copy(focus).multiplyScalar(.65).setY(.8);pos.set(focus.x*.5+1.2,3,8.6-u*2.4);break
      case 'Overhead':target.set(0,0,-1);pos.set(.05,13,3.4);break
      case 'Orbit':{const a=-.55+u*1.1;target.set(0,.8,-1);pos.set(Math.sin(a)*10,3.6,Math.cos(a)*10-1);break}
      default:target.set(0,.9,-1);pos.set(0,3.9,10.5)
    }
    // Planned scenes, and every tall frame, are framed from what the shot shows instead of fixed distances.
    const fitted=boxes.length&&(portrait||planned)
    if(fitted){
      const v=(x,y,z)=>new T.Vector3(x,y,z),high=portrait?.32:0
      let view
      switch(shot.camera){
        case 'Close-up':view=fit([focusBox??boxes.at(-1)],v(focus.x<-.1?-.35:.35,.5+high,1));break
        case 'Push in':{
          const from=fit(boxes,v(.15,.3+high,1)),to=fit([focusBox??boxes.at(-1)],v(.15,.3+high,1))
          view={target:from.target.lerp(to.target,u*.6),pos:from.pos.lerp(to.pos,u*.6)};break
        }
        case 'Overhead':view=fit(boxes,v(.005,1,.3));break
        case 'Orbit':{const a=-.55+u*1.1;view=fit(boxes,v(Math.sin(a),.34+high,Math.cos(a)));break}
        default:view=fit(boxes,v(0,.32+high,1))
      }
      target.copy(view.target);pos.copy(view.pos)
    }
    pos.sub(target).multiplyScalar((1-shot.motion*(u-.5)*.22)/shot.zoom*(portrait&&!fitted?(shot.camera==='Close-up'?1.3:1.75):1))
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
  const load=async()=>{throw Error('Add models from the Grab3D library in a model set')}
  return {dispose,draw,load,props,// The clearing shares the ground texture, tiled to the same size and tinted like trodden earth.
    setTexture:url=>applyTexture(grass,url,24).then(()=>{dirt.map=grass.map.clone();dirt.map.repeat.set(2.5,2.5);dirt.needsUpdate=true}),exportables:{world:scene}}
}
