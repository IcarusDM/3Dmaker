// Low-poly vehicles and buildings for the traffic scene. Vehicles face +x and stand on y=0.
import * as T from 'three'
import {kit,group} from './scenery.js'

export const vehicleKinds=['Van','Pickup','Sedan','Bus','Tractor','Truck']

// One kit per scene shares materials between all vehicles.
export function garage(){
  const {mesh,box,cyl,merge}=kit()
  const lamps=new T.MeshBasicMaterial({color:'#fff3c4'})
  const tail=new T.MeshBasicMaterial({color:'#e3362b'})
  const tyre='#1d2027',glass='#2f4a63',trim='#3a3f49',hub='#c9ced6'
  function wheel(parent,x,z,r){
    const w=group(parent,x,r,z)
    cyl(w,tyre,0,0,0,r,r,.34,12).rotation.x=Math.PI/2
    const side=Math.sign(z)*.18
    cyl(w,hub,0,0,side,r*.42,r*.42,.04,8).rotation.x=Math.PI/2
    box(w,trim,0,0,side*1.12,r*.62,r*.13,.02)
    merge(w)
    w.userData.radius=r
    return w
  }
  function build(kind,paint,{driver=false}={}){
    const root=new T.Group(),body=group(root),wheels=[]
    const coat=typeof paint==='string'?paint:paint
    const axle=(x,r,z=.93)=>{for(const s of [-1,1])wheels.push(wheel(root,x,s*z,r))}
    const lights=(front,back,y,w=.62)=>{
      for(const s of [-1,1]){box(body,lamps,front,y,s*w,.06,.18,.34);box(body,tail,back,y,s*w,.06,.2,.3)}
    }
    // Cab windows: glass all round with painted pillars and roof, so a driver shows through the side.
    const cab=(x,y,length,height,width,open)=>{
      box(body,coat,x,y+height+.07,0,length+.08,.14,width+.06)
      for(const dx of [-length/2+.06,length/2-.06])for(const s of [-1,1])box(body,coat,x+dx,y+height/2,s*(width/2-.04),.12,height,.09)
      box(body,glass,x+length/2-.03,y+height/2,0,.05,height-.06,width-.18)
      box(body,glass,x-length/2+.03,y+height/2,0,.05,height-.06,width-.18)
      if(!open)for(const s of [-1,1])box(body,glass,x,y+height/2,s*(width/2-.07),length-.2,height-.06,.05)
    }
    if(kind==='Van'){
      box(body,coat,0,.86,0,3.7,.74,1.86)
      box(body,coat,-.85,1.55,0,1.95,.66,1.84)
      cab(.6,1.23,.95,.62,1.82,driver)
      box(body,coat,1.6,1.28,0,.55,.12,1.7)
      for(const s of [-1,1])box(body,glass,-.62,1.6,s*.93,.75,.38,.03)
      for(const x of [-1.45,-.95,-.45])box(body,trim,x,1.95,0,.12,.08,1.6)
      box(body,trim,1.88,.66,0,.12,.28,1.92);box(body,trim,-1.88,.66,0,.12,.28,1.92)
      lights(1.86,-1.86,.98)
      axle(1.18,.43);axle(-1.2,.43)
    }else if(kind==='Pickup'){
      box(body,coat,0,.82,0,3.8,.6,1.82)
      cab(.35,1.12,1.3,.68,1.76,driver)
      box(body,coat,1.45,1.18,0,.9,.14,1.76)
      for(const s of [-1,1])box(body,coat,-1.12,1.3,s*.86,1.55,.38,.1)
      box(body,coat,-1.88,1.3,0,.1,.38,1.82)
      box(body,'#9a7650',-1.15,1.36,.1,.8,.45,.9)
      box(body,trim,1.93,.66,0,.12,.26,1.9)
      lights(1.91,-1.92,.92)
      axle(1.25,.44);axle(-1.22,.44)
    }else if(kind==='Sedan'){
      box(body,coat,0,.7,0,3.5,.52,1.74)
      cab(-.2,.96,1.6,.52,1.6,driver)
      box(body,trim,1.77,.54,0,.1,.2,1.8);box(body,trim,-1.77,.54,0,.1,.2,1.8)
      lights(1.76,-1.76,.76)
      axle(1.12,.37,.86);axle(-1.12,.37,.86)
    }else if(kind==='Bus'){
      box(body,coat,0,1.05,0,5.4,.9,2.05)
      box(body,coat,0,2.34,0,5.4,.16,2.05)
      for(let i=0;i<7;i++)for(const s of [-1,1])box(body,coat,-2.64+i*.88,1.9,s*.98,.12,.82,.09)
      box(body,glass,0,1.88,0,5.25,.74,1.9)
      box(body,'#f4efe2',0,1.36,0,5.42,.09,2.08)
      lights(2.71,-2.71,.9,.7)
      axle(1.75,.48,1.02);axle(-1.7,.48,1.02)
    }else if(kind==='Truck'){
      box(body,coat,1.65,1.12,0,1.4,.9,1.96)
      cab(1.65,1.57,1.3,.7,1.9,driver)
      box(body,'#d9d4c8',-.75,1.75,0,3.1,1.75,2.02)
      box(body,coat,-.75,1.45,0,3.14,.24,2.06)
      box(body,trim,0,.7,0,4.7,.22,1.3)
      lights(2.37,-2.32,.92,.68)
      axle(1.7,.48,1);axle(-.7,.48,1);axle(-1.8,.48,1)
    }else{ // Tractor
      box(body,coat,.65,1.05,0,1.55,.55,.9)
      box(body,coat,-.55,.92,0,1.1,.4,1.25)
      cab(-.55,1.15,1,.95,1.2,driver)
      cyl(body,trim,1.05,1.65,.28,.07,.07,.75)
      for(const s of [-1,1])box(body,coat,-.65,1.42,s*.86,1.1,.12,.42)
      lights(1.43,-1.14,1.1,.3)
      axle(1,.38,.68);axle(-.65,.72,.88)
    }
    if(driver){
      const x=kind==='Truck'?1.6:kind==='Van'?.62:kind==='Bus'?2.1:kind==='Tractor'?-.55:kind==='Sedan'?.05:.4
      const y=kind==='Truck'?1.6:kind==='Van'?1.2:kind==='Bus'?1.5:kind==='Sedan'?.86:1.1
      const person=group(body,x,y,.25)
      box(person,'#e9b13b',0,.14,0,.34,.34,.55)
      box(person,'#e7a073',0,.45,0,.3,.3,.3)
      box(person,'#3d2430',-.07,.62,0,.36,.12,.36)
      box(person,'#3d2430',-.17,.46,0,.1,.32,.36)
      for(const s of [-1,1])box(person,tyre,.16,.48,s*.08,.02,.05,.05)
    }
    merge(body)
    root.userData={wheels}
    return root
  }
  return {build,lamps}
}
export function roll(vehicle,distance){
  for(const w of vehicle.userData.wheels)w.rotation.z=-distance/w.userData.radius
}

// Timber house with a gable roof, porch and chimney. Faces +z.
export function buildHouse(parent,{wall='#e8d9b5',roof='#a4452f',scale=1}={}){
  const {mesh,box,cyl,merge}=kit()
  const house=group(parent),dark='#4b3a35',glass='#31485f',white='#fbf4e2'
  house.scale.setScalar(scale)
  const gable=(w,h,d,color,y)=>{
    const shape=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(w/2,0),new T.Vector2(0,h)])
    const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false})
    g.translate(0,0,-d/2)
    mesh(house,g,color,0,y,0)
  }
  box(house,'#8d8279',0,.2,0,6.2,.4,4.4)
  box(house,wall,0,1.8,0,6,2.8,4.2)
  gable(6.02,2,4.2,wall,3.2)
  const pitch=Math.atan2(2,3)
  for(const s of [-1,1])box(house,roof,s*1.68,4.27,0,4.05,.18,4.9).rotation.z=-s*pitch
  box(house,'#8b4a3c',1.8,4.6,-.8,.6,1.7,.6)
  box(house,dark,0,1.35,2.13,.95,1.9,.08)
  for(const x of [-2,2])for(const y of [1.75]){
    box(house,white,x,y,2.13,1.15,1.15,.06);box(house,glass,x,y,2.17,.95,.95,.05)
    box(house,white,x,y,2.2,.07,.95,.03);box(house,white,x,y,2.2,.95,.07,.03)
    for(const s of [-1,1])box(house,'#3f6b5c',x+s*.73,y,2.16,.26,1.15,.07)
  }
  cyl(house,white,0,3.75,2.13,.42,.42,.08,12).rotation.x=Math.PI/2
  cyl(house,glass,0,3.75,2.19,.3,.3,.05,12).rotation.x=Math.PI/2
  box(house,'#9b7653',0,.42,2.9,3.4,.12,1.5)
  for(const x of [-1.55,1.55])box(house,white,x,1.55,3.5,.14,2.2,.14)
  box(house,roof,0,2.75,2.95,3.7,.14,1.7).rotation.x=.22
  merge(house)
  return house
}
