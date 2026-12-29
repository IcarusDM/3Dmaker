// Traffic-story stage: generated countryside and road map, a hero vehicle on a route, queued and
// oncoming traffic, route highlighting and cameras. Every frame depends only on (shot, u, time).
import {newProps} from './props.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {kit,group,seed,buildPine} from './scenery.js'
import {roadMap,sample,GAP} from './roadmap.js'
import {garage,roll,buildHouse,vehicleKinds} from './vehicles.js'

export const trafficPalettes={
  Daylight:{top:'#3f7fc4',horizon:'#cfe8f5',sun:'#fff3d8',sky:'#e8f4ff',ground:'#6c7a4a',hemi:1.5,key:2.2},
  Sunset:{top:'#43558c',horizon:'#ffbd8a',sun:'#ffcc9a',sky:'#ffe3da',ground:'#8a7288',hemi:1.55,key:2.3},
  Moonlight:{top:'#10163a',horizon:'#3f4a7d',sun:'#a9bdfa',sky:'#8d9be0',ground:'#2b2d4a',hemi:.85,key:.9}
}
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
const paints=['#c94b3c','#e2a12f','#3f7d5c','#376ea8','#8a4d78','#d8d3c5','#c96f35','#56616f','#7c2f3b','#2f8d8a']

// Flat strip that follows a path. Returns a geometry whose draw range grows along the path.
function ribbon(path,width,y,from=0,to=path.total,offset=0){
  const pos=[],n=Math.max(1,Math.ceil((to-from)/.6))
  let last
  for(let i=0;i<=n;i++){
    const p=sample(path,from+(to-from)*i/n)
    const rx=-p.dz,rz=p.dx
    const a=[p.x+rx*(offset-width/2),y,p.z+rz*(offset-width/2)],b=[p.x+rx*(offset+width/2),y,p.z+rz*(offset+width/2)]
    if(last)pos.push(...last[0],...last[1],...a,...a,...last[1],...b)
    last=[a,b]
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.computeVertexNormals()
  return g
}

function landscape(scene,map,settings){
  const {mesh,cyl,box,rock,merge}=kit()
  const rand=seed((settings.seed^0x5f3759df)>>>0)
  const range=(a,b)=>a+rand()*(b-a)
  const p1=range(0,6),p2=range(0,6),p3=range(0,6)
  const hill=(x,z,clear=map.clearance(x,z))=>{
    const n=.55+.3*Math.sin(x*.09+p1)*Math.cos(z*.11+p2)+.2*Math.sin((x+z)*.17+p3)
    const far=smooth(32,70,Math.hypot(x*.8,z))
    return smooth(4,22,clear)*n*(3.5+9*far)
  }
  // Fields are flat colour patches that make the map readable from above.
  const fields=[]
  for(let tries=0;fields.length<9&&tries<200;tries++){
    const x=range(-50,45),z=range(-42,8),w=range(8,15),d=range(6,11)
    if(map.clearance(x,z)<Math.hypot(w,d)/2-1||fields.some(f=>Math.abs(f.x-x)<(f.w+w)/2+1&&Math.abs(f.z-z)<(f.d+d)/2+1))continue
    fields.push({x,z,w,d,color:['#d9b44e','#9b7fc4','#a97f4f','#c9c558'][fields.length%4]})
  }
  const flat=(x,z)=>fields.some(f=>Math.abs(x-f.x)<f.w/2+1&&Math.abs(z-f.z)<f.d/2+1)
  const ground=new T.PlaneGeometry(300,240,200,160)
  ground.rotateX(-Math.PI/2)
  const at=ground.attributes.position,colors=[]
  const grass=['#6f9c46','#79a74b','#668f41','#82ab50'].map(c=>new T.Color(c))
  const tint=new T.Color()
  for(let i=0;i<at.count;i++){
    const x=at.getX(i),z=at.getZ(i)
    const clear=map.clearance(x,z),h=flat(x,z)?0:hill(x,z,clear)
    at.setY(i,h-.03)
    const k=(Math.sin(x*.31+p2)+Math.sin(z*.27+p3)+2)*.75
    tint.copy(grass[Math.floor(k)%4]).lerp(new T.Color('#a8bd68'),Math.min(1,h/11))
    colors.push(tint.r,tint.g,tint.b)
  }
  ground.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  ground.computeVertexNormals()
  scene.add(new T.Mesh(ground,new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true})))
  const land=group(scene)
  for(const f of fields){
    box(land,f.color,f.x,.005,f.z,f.w,.03,f.d)
    const rows=Math.floor(f.d/.9)
    const furrow='#'+new T.Color(f.color).multiplyScalar(.72).getHexString()
    for(let i=1;i<rows;i++)box(land,furrow,f.x,.035,f.z-f.d/2+i*.9,f.w-.5,.02,.22)
  }
  // Roads: verge, surface, then markings, each a little higher so they never flicker.
  map.roads.forEach((road,i)=>{
    const {path,width,kind}=road,lift=i*.004
    if(kind==='track'){
      mesh(land,ribbon(path,width+.9,.03+lift),'#8f7c58')
      mesh(land,ribbon(path,width,.05+lift),'#b7a98d')
      for(const s of [-.7,.7])mesh(land,ribbon(path,.45,.06+lift,0,path.total,s),'#9d8d71')
      for(let k=0;k<330;k++){
        const p=sample(path,rand()*path.total),o=range(-1.6,1.6)
        rock(land,['#cfc3a8','#857660','#a7987c'][k%3],p.x-p.dz*o,.06,p.z+p.dx*o,.09,.05,.11)
      }
    }else{
      mesh(land,ribbon(path,width+1.3,.04+lift),'#b9b3a4')
      mesh(land,ribbon(path,width,.07+lift),kind==='highway'?'#40434d':'#4c4f58')
      if(kind==='highway'){
        for(const s of [-.13,.13])mesh(land,ribbon(path,.1,.09,0,path.total,s),'#f0c33c')
        for(const s of [-3.35,3.35])mesh(land,ribbon(path,.12,.09,0,path.total,s),'#e9e6da')
      }else for(let s=1;s<path.total-1;s+=3)mesh(land,ribbon(path,.12,.09+lift,s,s+1.4),'#e9e6da')
    }
  })
  // Farm gate posts and a yard at the destination.
  const [hx,hz]=map.house
  box(land,'#c2ae86',hx-1,.02,hz+4.2,11,.05,5)
  for(let i=0;i<11;i++){
    box(land,'#f0e6cf',hx-6.5+i*1.3,.45,hz-5.2,.12,.9,.12)
    if(i<10)box(land,'#f0e6cf',hx-5.85+i*1.3,.65,hz-5.2,1.3,.09,.06)
  }
  const home=buildHouse(land)
  home.position.set(hx,0,hz)
  const barn=buildHouse(land,{wall:'#a9402f',roof:'#4a4f5c',scale:.72})
  barn.position.set(hx+8.2,0,hz+1.5);barn.rotation.y=-Math.PI/2
  const [vx,vz]=map.village
  for(let i=0;i<7;i++){
    const x=vx+(i%3)*7+range(-1,1),z=vz-Math.floor(i/3)*8+range(-1,1)
    if(map.clearance(x,z)<2.5)continue
    const h=buildHouse(land,{wall:['#e6dcc4','#c9d3cf','#e3c29c'][i%3],roof:['#8d3f34','#4d5868','#6b5140'][i%3],scale:.6})
    h.position.set(x,0,z);h.rotation.y=range(-.5,.5)
  }
  // Sign at the turn-off.
  const sx=map.jx+3.4,sz=map.jz-5.4
  cyl(land,'#6b5140',sx,1,sz,.1,.1,2)
  box(land,'#f4ead2',sx,2,sz,1.7,.75,.14)
  box(land,'#3f6b5c',sx-.1,2,sz+.08,.9,.16,.03)
  const arrow=cyl(land,'#3f6b5c',sx+.48,2,sz+.08,0,.24,.3,3)
  arrow.rotation.z=-Math.PI/2
  const trees=[0,200,480,850][settings.trees]
  for(let i=0,n=0;n<trees&&i<trees*4;i++){
    const x=range(-95,95),z=range(-80,70)
    const clear=map.clearance(x,z)
    // Keep the chase camera's side of the route free of trees.
    const near=map.route.points.some((p,i)=>i%4===0&&map.route.length[i]>map.turnAt-40&&Math.hypot(p[0]-x,p[1]-z)<8.5)
    if(clear<2.4||near||flat(x,z)||(Math.abs(x-hx)<14&&z>hz-4&&z<hz+18))continue
    buildPine({group:land,rand,cyl},x,hill(x,z,clear)-.1,z,range(1.7,4.6));n++
  }
  merge(land)
}

export function newTrafficStage(canvas,settings){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,alpha:false})
  const camera=new T.PerspectiveCamera(38,16/9,.3,700)
  const scene=new T.Scene()
  const map=roadMap(settings.seed)
  const sky=new T.Mesh(new T.SphereGeometry(400,32,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{top:{value:new T.Color()},horizon:{value:new T.Color()}},
    vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 top,horizon;void main(){
      gl_FragColor=vec4(mix(horizon,top,smoothstep(0.,.35,d.y)),1.);
      #include <colorspace_fragment>
    }`
  }))
  sky.renderOrder=-10
  scene.add(sky)
  const hemi=new T.HemisphereLight(0xffffff,0x666666,1.5)
  const sun=new T.DirectionalLight(0xffffff,2.2)
  sun.position.set(-6,9,5)
  scene.add(hemi,sun)
  scene.fog=new T.Fog('#cfe8f5',70,240)
  landscape(scene,map,settings)

  const {cyl,rock,box,merge}=kit()
  const cloudMaterial=new T.MeshBasicMaterial({color:'#ffffff',fog:false})
  const clouds=group(scene),puff=seed((settings.seed+5)>>>0)
  for(let i=0;i<18;i++){
    const x=puff()*260-130,y=30+puff()*26,z=-135-puff()*40
    for(let j=0;j<4;j++)rock(clouds,cloudMaterial,x+puff()*9-4,y+puff(),z,4+puff()*7,1+puff()*1.4,2,1)
  }
  merge(clouds)
  const birds=[]
  for(let i=0;i<6;i++){
    const bird=group(scene)
    for(const s of [-1,1])box(group(bird),'#3a3640',s*.34,0,0,.68,.04,.16)
    birds.push(bird)
  }

  const fleet=garage()
  const shadowMaterial=new T.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.26,depthWrite:false})
  const shadowGeometry=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
  const lengths={Van:4,Pickup:4.1,Sedan:3.7,Bus:5.6,Tractor:2.8,Truck:4.9}
  const car=(kind,color,options)=>{
    const holder=group(scene),model=fleet.build(kind,color,options)
    const shadow=new T.Mesh(shadowGeometry,shadowMaterial)
    shadow.scale.set(lengths[kind],1,2.3);shadow.position.y=.105
    holder.add(shadow,model)
    holder.userData={model,shadow}
    return holder
  }
  const rand=seed((settings.seed+11)>>>0)
  const kinds=['Sedan','Van','Sedan','Pickup','Sedan','Truck','Van','Sedan','Bus','Pickup','Tractor','Sedan']
  const pool=(n,shift)=>Array.from({length:n},(_,i)=>{
    const k=(i*5+shift+Math.floor(rand()*3))%kinds.length
    return car(kinds[k],paints[(i*3+shift+Math.floor(rand()*2))%paints.length],{driver:false})
  })
  const followers=pool(14,0),leaders=pool(5,4),jam=pool(16,7),oncoming=pool(9,2)
  // Hero: one model per vehicle kind, sharing a repaintable material.
  const paint=new T.MeshStandardMaterial({color:'#2aa7a1',flatShading:true,roughness:.7,side:T.DoubleSide})
  const heroes=Object.fromEntries(vehicleKinds.map(k=>[k,car(k,paint,{driver:true})]))
  const imported=group(scene)
  const props=newProps(scene)
  let mixer,custom
  async function load(bytes){
    const asset=await new GLTFLoader().parseAsync(bytes,'')
    const obj=asset.scene
    const bounds=new T.Box3().setFromObject(obj),size=bounds.getSize(new T.Vector3())
    if(!Number.isFinite(size.length())||size.length()===0)throw Error('Empty geometry')
    const factor=3.8/Math.max(...size.toArray())
    obj.scale.multiplyScalar(factor)
    const center=bounds.getCenter(new T.Vector3())
    obj.position.sub(new T.Vector3(center.x,bounds.min.y,center.z).multiplyScalar(factor))
    imported.clear();imported.add(obj)
    custom=obj
    mixer=new T.AnimationMixer(obj)
    if(asset.animations.length)mixer.clipAction(asset.animations[0]).play()
  }

  // Route highlight (shortcut) and the jammed way round, drawn above the road.
  const glow=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,fog:false,side:T.DoubleSide})
  const routeFrom=map.turnAt-34,routeTo=map.route.total
  const routeMaterial=glow('#38d6ff',.9),haloMaterial=glow('#38d6ff',.28),slowMaterial=glow('#ff4d3d',.8)
  const routeLine=new T.Mesh(ribbon(map.route,1,.16,routeFrom,routeTo),routeMaterial)
  const routeHalo=new T.Mesh(ribbon(map.route,2.4,.14,routeFrom,routeTo),haloMaterial)
  const slow=group(scene),LANE_OFFSET=1.75,way=map.roads[2].path
  slow.add(new T.Mesh(ribbon(map.roads[0].path,1,.13,130+map.jx,130+way.points[0][0],LANE_OFFSET),slowMaterial),new T.Mesh(ribbon(way,1,.13),slowMaterial))
  scene.add(routeLine,routeHalo)
  const pin=color=>{
    const g=group(scene),m=new T.MeshBasicMaterial({color,fog:false}),white=new T.MeshBasicMaterial({color:'#ffffff',fog:false})
    cyl(g,m,0,.75,0,.55,0,1.5,12)
    rock(g,m,0,1.85,0,.72,.72,.72,2)
    rock(g,white,0,2.45,0,.28,.2,.28,1)
    return g
  }
  const herePin=pin('#ff3d7f'),goalPin=pin('#ffc93c')

  const up=T.Object3D.DEFAULT_UP
  const place=(holder,p,bob=0)=>{
    holder.position.set(p.x,.02,p.z)
    holder.rotation.y=Math.atan2(-p.dz,p.dx)
    holder.userData.model.position.y=.06+bob
  }
  function draw(shot,u,time,w,h){
    if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
    const aspect=w/h,portrait=aspect<1
    camera.aspect=aspect
    const colors=trafficPalettes[shot.light],night=shot.light==='Moonlight'
    sky.material.uniforms.top.value.set(colors.top)
    sky.material.uniforms.horizon.value.set(colors.horizon)
    scene.fog.color.set(colors.horizon)
    hemi.color.set(colors.sky);hemi.groundColor.set(colors.ground);hemi.intensity=colors.hemi*shot.brightness
    sun.color.set(colors.sun);sun.intensity=colors.key*shot.brightness
    cloudMaterial.color.set(night?'#46507f':shot.light==='Sunset'?'#ffd3bd':'#ffffff')
    fleet.lamps.color.set(night?'#fff3c4':'#e9e4d2')
    const metres=map.metres(Math.min(1,Math.max(0,shot.at+(u-.5)*shot.travel)))
    const bob=k=>Math.sin(time*13+k*1.9)*.008

    // Hero
    const here=sample(map.route,metres)
    const useImported=shot.subject==='Imported'&&!!custom
    const kind=vehicleKinds.includes(shot.subject)?shot.subject:'Van'
    for(const k of vehicleKinds)heroes[k].visible=k===kind&&!useImported
    paint.color.set(shot.color)
    const hero=heroes[kind]
    place(hero,here,Math.abs(shot.travel)>.005?Math.sin(time*11)*.018:bob(0))
    roll(hero.userData.model,metres)
    hero.userData.model.visible=true
    imported.visible=useImported
    if(useImported){
      imported.position.set(here.x,.1,here.z)
      imported.rotation.y=Math.atan2(-here.dz,here.dx)
      mixer.setTime(time)
    }
    // A library prop stands on the verge beside the hero.
    const side=portrait?4.2:5.2
    props.show(shot.prop,time,here.x-here.dz*side+here.dx*2,.1,here.z+here.dx*side+here.dz*2,2.4,Math.atan2(-here.dz,here.dx))
    // The queue behind the hero. Without "follow" it waits at the turn-off.
    followers.forEach((f,i)=>{
      const k=i+1
      let s=metres-GAP*k-(k>1?.3:0)
      if(!shot.follow)s=Math.min(s,map.turnAt-6-GAP*i)
      f.visible=i<shot.followers&&s>0
      if(f.visible){place(f,sample(map.route,s),bob(k));roll(f.userData.model,s)}
    })
    // Cars ahead carry straight on and become the tail of the jam past the junction.
    const behind=Math.max(0,map.turnAt-metres)
    const nose=map.atJunction-behind
    leaders.forEach((c,i)=>{
      const s=Math.min(nose,map.atJunction-.5)+GAP*(i+1)+1
      place(c,sample(map.eastLane,s),bob(20+i));roll(c.userData.model,s)
    })
    jam.forEach((c,i)=>place(c,sample(map.eastLane,map.atJunction+GAP*(leaders.length+1)+2+i*(GAP+.5)+(i%3)*.3),bob(40+i)))
    oncoming.forEach((c,i)=>{
      c.visible=shot.oncoming
      const total=map.westLane.total
      const s=(i*total/oncoming.length+(i%3)*5+time*7.5)%total
      if(c.visible){place(c,sample(map.westLane,s));roll(c.userData.model,s)}
    })
    birds.forEach((b,i)=>{
      b.visible=shot.birds
      b.position.set(map.house[0]-22+i*1.7+((time*1.3)%40),8+Math.sin(i*2.7)+Math.sin(time+i)*.3,map.house[1]+i*.9)
      b.children[0].rotation.z=Math.sin(time*6+i)*.55
      b.children[1].rotation.z=-b.children[0].rotation.z
    })

    // Camera
    const overview=shot.camera==='Route map'
    const back=sample(map.route,metres-5),ahead=sample(map.route,metres+5)
    let fx=ahead.x-back.x,fz=ahead.z-back.z
    const norm=Math.hypot(fx,fz)||1
    fx/=norm;fz/=norm
    const f=new T.Vector3(fx,0,fz),r=new T.Vector3(-fz,0,fx)
    const car0=new T.Vector3(here.x,0,here.z)
    const pos=new T.Vector3(),target=new T.Vector3(),top=new T.Vector3(0,0,-1)
    let lens=38
    camera.up.set(0,1,0)
    switch(shot.camera){
      case 'Tracking':
        target.copy(car0).addScaledVector(f,-1.5).setY(1.1)
        pos.copy(car0).addScaledVector(f,-10).addScaledVector(r,6.5).setY(5.6);break
      case 'Close-up':
        target.copy(car0).addScaledVector(f,.5).setY(1.4)
        pos.copy(car0).addScaledVector(f,4.6).addScaledVector(r,3.9).setY(2.5);break
      case 'Overhead':
        target.copy(car0).addScaledVector(f,3)
        pos.copy(target).add(new T.Vector3(0,34,13));break
      case 'Roadside':{
        const junction=new T.Vector3(map.jx,1,map.jz)
        target.copy(junction).lerp(car0,.55).setY(1)
        pos.set(map.jx+9,5.2,map.jz+13.5);break
      }
      case 'Destination':
        target.set(map.house[0],2,map.house[1]).lerp(car0.clone().setY(1.2),.45)
        pos.copy(target).add(new T.Vector3(-11,8,19));break
      default:{ // Route map: fit both ways to the house in the frame, turned for portrait video.
        const points=[...map.route.points.filter((_,i)=>map.route.length[i]>=map.turnAt-20),...way.points,map.house,map.village]
        const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
        const cx=(Math.min(...xs)+Math.max(...xs))/2,cz=(Math.min(...zs)+Math.max(...zs))/2
        let wide=Math.max(...xs)-Math.min(...xs)+9,tall=Math.max(...zs)-Math.min(...zs)+11
        lens=34
        const turned=portrait&&wide>tall
        if(turned){[wide,tall]=[tall,wide]}
        // The lower part of the frame holds the captions, so the map is framed a little high.
        const height=Math.max(tall*1.18,wide/aspect)/(2*Math.tan(lens*Math.PI/360))
        const screenUp=turned?new T.Vector3(1,0,0):new T.Vector3(0,0,-1)
        target.set(cx,0,cz).addScaledVector(screenUp,-tall*.07)
        pos.copy(target).addScaledVector(screenUp,-height*.14).setY(height)
        top.copy(screenUp)
        camera.up.copy(screenUp)
      }
    }
    const fit=portrait&&!overview?(shot.camera==='Destination'?1.6:shot.camera==='Close-up'?1.2:1.35):1
    pos.sub(target).multiplyScalar((1-shot.motion*(u-.5)*.2)/shot.zoom*fit)
    pos.applyAxisAngle(up,shot.pan*Math.PI/180)
    if(overview)camera.up.applyAxisAngle(up,shot.pan*Math.PI/180)
    pos.y=Math.max(1.2,pos.y+shot.tilt*(overview?6:shot.camera==='Overhead'?3:1.2))
    camera.fov=lens
    camera.position.copy(pos.add(target))
    camera.lookAt(target)
    camera.updateProjectionMatrix()
    scene.fog.near=overview?600:shot.camera==='Overhead'?90:55
    scene.fog.far=overview?900:230

    // Highlight: drawn in along the route during map shots, steady otherwise.
    const reveal=overview?.25+.75*smooth(.05,.6,u):1
    for(const line of [routeLine,routeHalo]){
      line.visible=shot.route
      line.geometry.setDrawRange(0,Math.ceil(line.geometry.attributes.position.count/6*reveal)*6)
    }
    routeMaterial.color.set(shot.routeColor);haloMaterial.color.set(shot.routeColor)
    haloMaterial.opacity=overview?.4+.12*Math.sin(time*5):.2
    routeMaterial.opacity=overview?.95:.6
    slow.visible=shot.route&&overview
    const size=camera.position.distanceTo(car0)/(overview?44:52)*(portrait?.8:1)
    herePin.visible=overview||shot.camera==='Overhead'
    herePin.position.set(here.x,2.2+Math.abs(Math.sin(time*3))*.5,here.z)
    herePin.scale.setScalar(size)
    goalPin.visible=overview
    goalPin.position.set(map.house[0],5.2,map.house[1])
    goalPin.scale.setScalar(size*1.15)
    sky.position.copy(camera.position)
    renderer.render(scene,camera)
  }
  function dispose(){
    scene.traverse(o=>{o.geometry?.dispose();for(const m of [o.material].flat())m?.dispose()})
    renderer.dispose()
  }
  return {dispose,draw,load,props,map,exportables:{world:scene}}
}
