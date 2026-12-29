import * as T from 'three'

export const loops=[
  {name:'Scramble', duration:4},
  {name:'Reach', duration:5},
  {name:'Spread', duration:6},
  {name:'Still pose', duration:0}
]
const $=id=>document.getElementById(id)
const TAU=Math.PI*2
const rad=Math.PI/180
const rotation=new T.Quaternion()
const angles=new T.Euler()

// Offsets are relative to the sculpture's falling pose. Author them in
// rear-view axes so the offsets work across the rig's different bone rolls.
export function createPose(rig,carrier){
  const bones=new Map()
  rig.updateMatrixWorld(true)
  rig.traverse(bone=>{
    if(!bone.isBone)return
    const axes=bone.getWorldQuaternion(new T.Quaternion())
    bones.set(bone.name.replaceAll('.',''),{bone,rest:bone.quaternion.clone(),axes,inverse:axes.clone().invert()})
  })
  function apply(name){
    const joint=bones.get(name)
    joint.bone.quaternion.copy(joint.rest).multiply(joint.inverse).multiply(rotation).multiply(joint.axes)
  }
  function bend(name,x,y,z){
    rotation.setFromEuler(angles.set(x*rad,y*rad,z*rad,'ZXY'))
    apply(name)
  }
  // Derive a hinge from each limb's own bend plane. The starting
  // right knee is already deeply flexed, so extension uses negative angles.
  function hinge(first,middle,end){
    const position=key=>bones.get(key).bone.getWorldPosition(new T.Vector3())
    const pivot=position(middle)
    const axis=pivot.clone().sub(position(first)).cross(position(end).sub(pivot)).normalize()
    return degrees=>{
      rotation.setFromAxisAngle(axis,degrees*rad)
      apply(middle)
    }
  }
  const limbs=['L','R'].map(side=>{
    const suffix=side
    const elbow=hinge('UpperArm'+suffix,'Forearm'+suffix,'Hand'+suffix)
    const knee=hinge('Thigh'+suffix,'Shin'+suffix,'Foot'+suffix)
    const sign=side==='L'?1:-1
    return {
      arm(sweep,depth,flex,wrist,grip){
        bend('Shoulder'+suffix,0,-depth*.1,sweep*.115)
        bend('UpperArm'+suffix,depth,sign*depth*.32+(side==='L'?10:0),sweep*.885)
        elbow(flex)
        bend('Hand'+suffix,wrist*.6,sign*wrist*.45,-wrist)
        for(const [i,finger] of ['Index','Middle','Ring','Little'].entries()){
          const curl=(.62+i*.17)*grip
          bend(finger+'1'+suffix,0,sign*curl,sign*(i-1.5)*grip*.14)
          bend(finger+'2'+suffix,0,sign*curl*.82,0)
          bend(finger+'3'+suffix,0,sign*curl*.38,0)
        }
        bend('Thumb1'+suffix,0,sign*grip*.55,sign*grip*.51)
      },
      leg(sweep,lift,flex,ankle){
        bend('Thigh'+suffix,lift,sign*sweep*.25,sweep)
        knee(flex)
        bend('Foot'+suffix,ankle,sign*ankle*.38,-sign*ankle*.26)
        bend('Midfoot'+suffix,ankle*.32,0,0)
        bend('Toes'+suffix,-ankle*.45,0,0)
      }
    }
  })
  const [left,right]=limbs
  function torso(lean,yaw,roll,drop,turn,nod){
    carrier.rotation.set(lean*rad,yaw*rad,roll*rad,'ZXY')
    carrier.position.set(-roll*.005,drop,0)
    bend('Spine',lean*.38,turn*.25,-roll*.38)
    bend('Chest',lean*.35,turn*.47,-roll*.27)
    bend('UpperChest',lean*.22,turn*.28,-roll*.28)
    bend('Neck',nod*.44,-turn*.4,roll*.27)
    bend('Head',nod*.56,-turn*.57,-roll*.45)
  }
  function pose(index,t){
    const p=TAU*t
    const pulse=(cycles,delay=0)=>.5-.5*Math.cos(p*cycles-delay)
    const wave=(cycles,delay=0)=>Math.sin(p*cycles-delay)
    if(index===0){
      // A startled flail. The catching hand changes sides twice while
      // the trailing leg bends a beat after each thigh swings forward.
      const catchL=pulse(2),catchR=pulse(2,Math.PI+.3)
      const kick=wave(3), flutter=wave(4,.65)
      torso(4*wave(2),6*wave(1),4*wave(2),-.036*wave(1),9*wave(2,.32),8*wave(3,.7))
      left.arm(10+(48-10*wave(1))*catchL,9*wave(2,.6),3+40*pulse(2,1),15*wave(4,.8),16*pulse(3,.6))
      right.arm(6+(49+9*wave(1,.46))*catchR,-18*wave(2,.35),-10+49*pulse(2,3.9),-17*flutter,14*pulse(3,2))
      left.leg(-9+24*kick,-12+18*wave(3,.5),5+68*pulse(3,1.9),14*flutter)
      right.leg(-18-15*kick,6+15*wave(3,2.6),-36+39*wave(3,.8),-13*wave(4,1.5))
    }else if(index===1){
      // Both hands reach overhead. The knees pull up as the elbows
      // recoil, then one leg extends before the next reach.
      const reach=pulse(1),pull=pulse(1,.78),knee=pulse(1,1.4)
      torso(-6*wave(1),-7*wave(1),-5*wave(1,.5),-.047*wave(1),8*wave(1,.3),-12*reach+5*wave(2))
      left.arm(43-52*reach,6-13*pull,41*(1-pull),12*wave(2),21*(1-pulse(1,.95)))
      right.arm(8+85*reach,-8*wave(2),40-55*pull,14*wave(2,.9),19*(1-pulse(1,1.3)))
      left.leg(-16+24*knee,-10-21*knee,5+66*knee,12*wave(2,.8))
      right.leg(-42+34*pull,18*wave(1,.5),-74+74*pull,10*wave(2,2))
    }else if(index===2){
      // Open into a wide, arched skydiving pose, then draw the arms
      // down and scissor the legs in opposite directions.
      const spread=pulse(1),recover=pulse(1,.65)
      torso(8*wave(1,.5),8*wave(1),6*wave(1),-.046*wave(1)+.022,-10*wave(1,.6),7*wave(2))
      left.arm(83-55*spread,5+7*wave(1),-7+26*pulse(2,.7),9*wave(2,.34),9*pulse(2))
      right.arm(-24+64*spread,-13*wave(1),-17+24*pulse(2,1.7),-14*wave(2),10*pulse(2,1))
      left.leg(27-54*recover,17*wave(1),4+40*pulse(2,1.1),14*wave(2,.5))
      right.leg(-39+40*spread,-10*wave(1),-47-43*wave(1,.46),-13*wave(2,.4))
    }else{
      for(const j of bones.values())j.bone.quaternion.copy(j.rest)
      carrier.rotation.set(0,0,0)
      carrier.position.setScalar(0)
    }
  }
  return pose
}

export function createMotion(rig,carrier,redraw){
  const pose=createPose(rig,carrier)
  let index=0, time=0, playing=true, speed=1, last=performance.now()
  const select=$('clip')
  loops.forEach((clip,i)=>select.add(new Option(clip.name,i)))
  const length=()=>loops[index].duration
  const stamp=val=>'0:'+String(Math.floor(val)).padStart(2,'0')
  function draw(){
    const progress=length()?time/length():0
    const phase=progress===1?0:progress
    pose(index,phase)
    $('track').value=progress*1000
    $('track').style.setProperty('--pct',progress*100+'%')
    $('time').textContent=stamp(time)+' / '+stamp(length())
    redraw(phase)
  }
  function play(value){
    playing=value&&length()>0
    last=performance.now()
    $('play').setAttribute('aria-label',playing?'Pause':'Play')
    $('play').classList.toggle('playing',playing)
    $('play').disabled=$('track').disabled=$('tempo').disabled=!length()
    draw()
  }
  function choose(i){
    index=i
    select.value=String(i)
    time=0
    play(true)
  }
  select.onchange=()=>choose(Number(select.value))
  $('play').onclick=()=>play(!playing)
  $('track').oninput=()=>{
    time=Number($('track').value)*length()/1000
    play(false)
  }
  $('restart').onclick=()=>{time=0;play(playing)}
  $('tempo').onclick=()=>{
    const speeds=[.25,.5,1,1.5,2]
    speed=speeds[(speeds.indexOf(speed)+1)%speeds.length]
    $('tempo').textContent=speed+'×'
  }
  choose(0)
  return {
    choose,
    tick(now){
      if(!playing)return
      time=(time+Math.max(0,now-last)*.001*speed)%length()
      last=now
      draw()
    }
  }
}

// A fixed camera needs a moving point of reference for continuous descent.
// Stagger the dust at different depths and wrap it outside the frame.
export function air(){
  const points=[]
  for(let i=0;i<430;i++)points.push(Math.random()*5-2.5,Math.random()*3,Math.random())
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  const dust=new T.Points(geometry,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{phase:{value:0}},
    vertexShader:`uniform float phase;
    varying float intensity;
    void main(){
      float layer=floor(position.z*3.);
      float h=mod(position.y+phase*3.*(1.+layer),3.)-1.5;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,h,-1.5+position.z*.7,1.);
      gl_PointSize=1.6+position.z*2.7;
      intensity=(.06+.29*position.z)*(1.-smoothstep(1.05,1.49,abs(h)));
    }`,
    fragmentShader:`varying float intensity;
    void main(){
      float d=length((gl_PointCoord-.5)*vec2(1.65,.75));
      gl_FragColor=vec4(1.,.91,.8,(1.-smoothstep(0.,.55,d))*intensity);
    }`
  }))
  dust.frustumCulled=false
  return dust
}
