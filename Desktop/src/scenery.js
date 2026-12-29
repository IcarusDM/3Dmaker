import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const palettes={
  Sunset:['#435a81','#d58e91','#ffb16f','#ffeea7','#3a939d','#0d506b','#ffd581','#ffc48c','#eb9f75','#9c6973'],
  Daylight:['#3f89c1','#83cbed','#fff3d2','#fffce7','#49bfd0','#1b7e94','#dcffff','#fffbe1','#b3dfeb','#609da9'],
  Moonlight:['#111632','#293567','#a07297','#ffedda','#324875','#101c38','#a2cdff','#99baff','#8782a3','#343858']
}
export const at=(group,obj,x,y,z)=>{obj.position.set(x,y,z);group.add(obj);return obj}
export function group(parent,x=0,y=0,z=0){return at(parent,new T.Group(),x,y,z)}
export function seed(s){
  return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}
}
const pi=Math.PI
export function kit(){
  const mats=new Map()
  function mat(color){
    if(typeof color==='object')return color
    if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,flatShading:true,roughness:.9,side:T.DoubleSide}))
    return mats.get(color)
  }
  const mesh=(g,geo,c,x=0,y=0,z=0)=>at(g,new T.Mesh(geo,mat(c)),x,y,z)
  const box=(g,c,x,y,z,w,h,d)=>mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z)
  const cyl=(g,c,x,y,z,a,b,h,n=12)=>mesh(g,new T.CylinderGeometry(a,b,h,n),c,x,y,z)
  function rock(g,c,x,y,z,w,h,d,detail=0){
    const o=mesh(g,new T.IcosahedronGeometry(1,detail),c,x,y,z)
    o.scale.set(w,h,d);return o
  }
  function line(g,c,a,b,r,n=8){
    const p=new T.Vector3(...a),q=new T.Vector3(...b)
    const o=cyl(g,c,...p.clone().lerp(q,.5).toArray(),r,r,p.distanceTo(q),n)
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.sub(p).normalize())
    return o
  }
  function merge(g){
    g.updateWorldMatrix(true,true)
    const inverse=g.matrixWorld.clone().invert(),groups=new Map()
    g.traverse(o=>{
      if(!o.isMesh)return
      const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
      geo.deleteAttribute("uv")
      geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))
      if(!groups.has(o.material))groups.set(o.material,[])
      groups.get(o.material).push(geo)
    })
    g.clear()
    for(const [m,all] of groups)mesh(g,mergeGeometries(all),m)
  }
  return {mesh,box,cyl,rock,line,merge}
}
export function buildPine({group:g,rand,cyl},x,y,z,h){
  const t=group(g,x,y,z)
  t.rotation.y=rand()*pi
  cyl(t,'#452e2c',0,h*.26,0,h*.019,h*.039,h*.52,6)
  const colors=rand()>.5?['#122d35','#1a4241','#285650','#397060']:['#172c39','#1a3842','#245152','#36615a']
  for(let k=0;k<4;k++){
    const r=h*(.214-.03*k)
    cyl(t,colors[k],0,h*(.34+.15*k),0,0,r,h*(.46-.025*k),7).rotation.y=k*1.7
  }
  return t
}
export function buildBeacon(island,{box,cyl,mesh}){
  // Lighthouse, catwalk, lantern room and adjoining keeper's cottage.
  const tower=group(island,0,1.83,0)
  const ivory='#ffebc6',red='#cf452a',iron='#2c2633'
  for(let i=0;i<5;i++){
    cyl(tower,i%2?red:ivory,0,.32+i*.64,0,.73-(i+1)*.063,.73-i*.063,.645,16)
    if(i%2===0)box(tower,iron,0,.31+i*.64,.708-i*.063,.135,.24,.066)
  }
  cyl(tower,iron,0,3.2,0,.645,.49,.16,16)
  cyl(tower,ivory,0,3.31,0,.66,.66,.09,16)
  const glow=new T.MeshBasicMaterial({color:0xffed99})
  cyl(tower,glow,0,3.69,0,.345,.35,.67)
  for(let i=0;i<12;i++){
    const theta=pi*i/6
    for(const r of [.62,.37])cyl(tower,iron,Math.cos(theta)*r,3.35+(r===.62?.16:.34),Math.sin(theta)*r,.022,.022,r===.62?.34:.7,5)
  }
  cyl(tower,iron,0,4.03,0,.46,.46,.08)
  cyl(tower,red,0,4.24,0,.06,.52,.38)
  cyl(tower,iron,0,4.58,0,.017,.026,.48)
  for(const y of [3.64,3.48])mesh(tower,new T.TorusGeometry(.62,.02,4,24),iron,0,y,0).rotation.x=pi/2
  const hut=group(island,-1.29,1.28,.3)
  hut.rotation.y=.4
  box(hut,'#cd5932',0,.54,0,1.31,1.08,1.05)
  for(const s of [-1,1]){
    box(hut,iron,s*.382,1.23,0,.94,.1,1.32).rotation.z=-s*.53
    box(hut,ivory,s*.38,.59,.538,.32,.37,.03)
    box(hut,glow,s*.38,.59,.56,.26,.31,.03)
    box(hut,iron,s*.38,.59,.581,.024,.31,.02)
  }
  box(hut,'#493946',.34,1.48,-.26,.21,.8,.23)
  for(let i=0;i<15;i++){
    const u=i/14
    box(island,'#955534',-1.25+u*.27,.20+.99*u,3.72-u*2.7,.68,.11,.24)
  }
}
export function buildLand(world,settings){
  const {mesh,box,cyl,rock,line,merge}=kit()
  const land=group(world),rand=seed(settings.seed)
  const range=(a,b)=>a+rand()*(b-a)
  const stone=['#534451','#785554','#5b4852','#463c49','#8a695f']
  const pine=(g,x,y,z,h)=>buildPine({group:g,rand,cyl},x,y,z,h)
  // Overlapping ridgelines, with faceted ledges and snow at the peaks.
  for(let i=0;i<3;i++){
    const z=-38+10*i
    const ridge=group(land,0,-.2,z)
    const ridgeColors=[['#a67074','#c88279'],['#805e72','#ae7470'],['#4e5066','#705665']][i]
    for(let k=-8;k<=8;k++){
      const x=k*4.8+range(-1.6,1.6)+i*2
      const h=(i===0?range(6,11):i===1?range(3,7):range(1.7,4.2))*(x<0&&x>-13?.47:1)
      const mountain=group(ridge,x,0,rand()*2)
      const cap=i===0||h>5.1
      const w=range(6,10)
      const base=cyl(mountain,ridgeColors[k&1],0,h/2,0,0,w,h,7)
      base.rotation.y=rand()*pi
      if(cap){
        const g=new T.ConeGeometry(w*.245,h*.25,7)
        const pos=g.attributes.position
        for(let j=0;j<pos.count;j++)if(pos.getY(j)<0)pos.setY(j,pos.getY(j)-.28*rand())
        mesh(mountain,g,'#f6c4ac',0,h*.875,0).rotation.y=base.rotation.y
      }
      mountain.rotation.z=range(-.31,.27)
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<51;i++){
      const z=range(-16,3)
      const edge=6.9+z*.17+(s===-1?.1:1)
      const x=s*(edge+range(0,9))
      const h=range(.45,1.4)+.07*(Math.abs(x)-edge)
      rock(land,stone[i%5],x,0,z,range(1.35,3),h,range(1,2)).rotation.y=rand()*pi
      for(let k=0;k<settings.trees;k++)pine(land,x+rand(),h*.6,z+rand(),range(1.1,3.8))
    }
  }
  for(let i=0;i<115;i++){
    const x=range(-23,23),z=range(-18,-14)
    const h=range(.27,1.4)*Math.min(1,Math.abs(x+4)/6)
    rock(land,'#293c48',x,0,z,2,.65*h,2)
    pine(land,x,h*.39,z,range(.65,1.8))
  }
  const island=group(land,5.4,0,-6)
  for(let i=0;i<75;i++){
    const a=rand()*2*pi,r=rand()*3.3
    const x=r*Math.sin(a),z=r*Math.cos(a)
    const h=2.04-r*.44+rand()*.38
    const o=rock(island,stone[i%5],x,-.12,z,range(.45,1.45),h,range(.75,1.3))
    o.rotation.y=rand()*pi
    if(r>1.7&&z<1)pine(island,x,h*.62,z,range(1,2.45))
  }
  for(let i=0;i<45;i++){
    const theta=rand()*pi*2,r=range(2.9,4)
    rock(island,stone[i%5],Math.cos(theta)*r,0,Math.sin(theta)*r,.36,.14+rand()*.27,.46)
  }
  buildBeacon(island,{box,cyl,mesh})
  merge(land)
  const sky=group(world)
  const clouds=new T.MeshBasicMaterial()
  for(let i=0;i<32;i++){
    const x=range(-30,30),y=range(5,14),z=range(-38,-24),w=range(.8,5)
    for(let j=0;j<4;j++)rock(sky,clouds,x+range(-2,2),y+j*.15,z,w*.74,range(.09,.28),.62)
  }
  merge(sky)
  const birds=[]
  for(let i=0;i<6;i++){
    const bird=group(world)
    for(let s of [-1,1]){
      const wing=group(bird)
      line(wing,'#352f37',[0,0,0],[s*.16,.095,0],.023)
      line(wing,'#352f37',[s*.16,.095,0],[s*.29,.04,0],.015)
    }
    birds.push(bird)
  }
  return {clouds,sky,birds}
}
