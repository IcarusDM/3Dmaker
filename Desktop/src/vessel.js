import * as T from 'three'
import {kit,group,seed} from './scenery.js'

export function buildBoat(world){
  const {mesh,cyl,line,box,rock,merge}=kit()
  const vessel=group(world),hull=group(vessel)
  const wood='#a55430',trim='#512d2b',cream='#ffdf9c',black='#13212d'
  const paint=new T.MeshStandardMaterial({color:'#c03927',flatShading:true,side:T.DoubleSide})
  const glow=new T.MeshBasicMaterial({color:'#fff9ae'})
  const ribs=[[-2,.57,.63],[-1.6,.74,.55],[-.5,.85,.51],[.64,.8,.56],[1.42,.54,.72],[1.94,.21,.9],[2.18,.018,1]]
  function skin(section,c){
    const p=[]
    const tri=(a,b,d)=>p.push(...a,...b,...d)
    const rows=ribs.map(([x,w,h])=>section(x,w,h))
    for(let i=1;i<rows.length;i++){
      const a=rows[i-1],b=rows[i]
      for(let j=0;j<a.length-1;j++){tri(a[j],a[j+1],b[j]);tri(b[j],a[j+1],b[j+1])}
    }
    for(const row of [rows[0],rows.at(-1)])for(let i=2;i<row.length;i++)tri(row[0],row[i-1],row[i])
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.computeVertexNormals()
    mesh(hull,g,c)
  }
  skin((x,w,h)=>[[x,h,-w],[x*.95,.04,-w*.76],[x*.88,-.31,-w*.34],[x*.88,-.31,w*.34],[x*.95,.04,w*.76],[x,h,w]],paint)
  skin((x,w,h)=>[[x,h-.07,-w*.97],[x,h-.07,w*.97]],wood)
  for(const s of [-1,1]){
    for(let i=1;i<ribs.length;i++){
      const [x,w,h]=ribs[i-1],[X,W,H]=ribs[i]
      for(const [c,o,r] of [[trim,0,.065],[cream,-.117,.034],[black,-.39,.021]]){
        line(hull,c,[x,h+o,w*s],[X,H+o,W*s],r)
      }
      line(hull,'#f8b864',[x,h+.032,w*s],[X,H+.032,W*s],.038)
    }
    for(let i=0;i<3;i++)cyl(hull,trim,.45+i*.26,.31,.79*s,.063,.063,.025,10).rotation.x=Math.PI/2
  }
  for(let i=-6;i<=6;i++)box(hull,i%2?wood:'#b86a3e',i*.22,.49,0,.21,.052,1.2)
  for(const x of [-1.4,-.34,.82])box(hull,'#65362b',x,.56,0,.24,.13,1.36)
  for(const x of [-1.18,.98]){
    box(hull,'#824021',x,.76,0,.5,.42,.65)
    for(let j=-1;j<=1;j++)box(hull,'#d07838',x,.78+j*.12,.33,.49,.095,.035)
    for(let s of [-1,1])box(hull,trim,x+s*.19,.77,.36,.06,.44,.04)
  }
  // Hand-painted life ring and a mooring rope on the gunwale.
  for(let i=0;i<8;i++)mesh(hull,new T.TorusGeometry(.236,.067,7,6,Math.PI/4+.015),i%2?'#ff5e28':'#fff1c6',-.91,.42,.88).rotation.z=i*Math.PI/4
  for(let j=0;j<3;j++)mesh(hull,new T.TorusGeometry(.185,.023,6,16),cream,1.38,.691+j*.042,0).rotation.x=Math.PI/2
  box(hull,black,-2.03,.26,0,.33,.68,.55)
  box(hull,'#274257',-2.08,.61,0,.38,.27,.58)
  box(hull,'#bb4132',-2.08,.57,0,.39,.06,.59)
  cyl(hull,trim,-1.65,1.52,-.5,.021,.037,2.02)
  cyl(hull,cream,-1.65,2.55,-.5,.057,.057,.067)
  const flag=group(vessel,-1.65,2.51,-.5)
  const flaggeo=new T.BufferGeometry()
  flaggeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,-.35,0,-.75,-.12,0],3))
  mesh(flag,flaggeo,new T.MeshBasicMaterial({color:'#ff4a20',side:T.DoubleSide}))
  // Bow light, dashboard and tiller
  cyl(hull,black,1.69,.99,0,.037,.052,.42)
  cyl(hull,glow,1.69,1.23,0,.095,.105,.22)
  for(let i=0;i<2;i++)cyl(hull,black,1.69,1.11+i*.23,0,.12,.12,.047)
  box(hull,'#7d432e',.4,.76,0,.23,.52,.55)
  box(hull,black,.4,1.04,0,.26,.1,.61).rotation.z=.18
  for(let i=0;i<2;i++)line(hull,black,[.41,1.06,.17*i],[.21,1.17,.23*i],.025)
  merge(hull)
  const person=group(vessel,-.26,.56,0)
  const coat=new T.MeshStandardMaterial({color:'#ffac19',flatShading:true})
  const orange='#d36915',pants='#263445',skinTone='#ec9564',hair='#492b2d'
  for(let s of [-1,1]){
    line(person,pants,[0,.53,.15*s],[.28,.16,.17*s],.13)
    box(person,black,.32,.09,.17*s,.3,.15,.24)
    line(person,coat,[0,.75,.23*s],[.04,.51,.34*s],.125)
    line(person,orange,[.04,.51,.34*s],[.4,.59,.18*s],.1)
    rock(person,skinTone,.44,.61,.18*s,.1,.084,.09,1)
  }
  cyl(person,coat,0,.49,0,.265,.34,.73,9)
  cyl(person,'#ffdc6f',0,.32,0,.331,.34,.078,9)
  rock(person,orange,-.12,.82,0,.28,.15,.34,1)
  box(person,'#385363',-.31,.55,0,.25,.53,.43)
  box(person,'#6e8780',-.45,.59,0,.061,.18,.4)
  for(const s of [-1,1])box(person,trim,-.45,.55,s*.138,.077,.48,.04)
  const head=group(person,0,.89,0)
  cyl(head,skinTone,.05,.235,0,.244,.225,.463,10)
  rock(head,skinTone,.28,.25,0,.083,.072,.069)
  rock(head,hair,-.117,.29,0,.225,.285,.285,1)
  for(const s of [-1,1]){
    rock(head,skinTone,-.018,.206,s*.217,.067,.078,.067,1)
    rock(head,black,.207,.255,s*.157,.026,.045,.03,1)
    box(head,hair,.201,.33,s*.16,.044,.026,.087)
    rock(head,'#fb8050',.179,.168,s*.168,.04,.024,.038)
    rock(head,hair,-.058,.316,s*.209,.077,.111,.06,1)
  }
  line(head,trim,[.259,.124,-.044],[.26,.127,.047],.011)
  rock(head,'#ec541c',0,.478,0,.313,.248,.317,2)
  cyl(head,'#f67223',0,.42,0,.327,.328,.14,16)
  for(let i=0;i<28;i++)cyl(head,'#eb5b18',.324*Math.sin(i*.2244),.42,.324*Math.cos(i*.2244),.01,.009,.123,5)
  box(head,cream,.126,.423,.307,.12,.073,.017).rotation.y=.37
  rock(head,'#fe9927',0,.742,0,.093,.093,.093,1)
  cyl(head,'#aa3024',0,-.005,0,.27,.28,.125)
  cyl(head,'#e3482a',0,.044,0,.289,.29,.063)
  const scarf=group(person,-.22,.914,.06)
  for(let i=0;i<5;i++)box(scarf,'#c43324',-.108*i,0,0,.119,.053,.14)
  const wake=group(world)
  const rand=seed(43)
  for(let i=0;i<120;i++){
    const t=rand(),s=i%2?1:-1
    const spl=rock(wake,i%4?'#b2f2e8':'#edf9ea',0,0,0,.028+t*.093,.028+rand()*.049,.039)
    spl.userData={t,s,f:rand()}
  }
  return {vessel,flag,person,head,scarf,wake,paint,coat}
}
