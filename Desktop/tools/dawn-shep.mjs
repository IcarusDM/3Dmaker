// Rebuilds Dawn Crossing using only models found through 3d.shep.bot. Needs the app server running.
import {readFile,writeFile} from 'node:fs/promises'
const API='http://127.0.0.1:4310/api/',root=new URL('../../',import.meta.url)
const call=async(route,init)=>{
  const res=await fetch(API+route,init),data=await res.json()
  if(!res.ok)throw Error(route.split('?')[0]+': '+data.error)
  return data
}
const asset=(source,id)=>call('sources/asset?source='+source+'&id='+encodeURIComponent(id))
const picks={
  boat:['polyfork:small-fishing-boat-4ac0e3',{length:3.5,turn:0,draft:.45}],
  pilot:['grab3d:cozy-villager-fisherman',{height:1.25,turn:90,x:-1.1,y:-.08}],
  lighthouse:['polyfork:harbour-lighthouse-b80263',{height:4.4}],
  tree:['polyfork:tall-pine-tree-ab4108',{}],
  rock:['polyfork:andesite-hill-boulder-81148d',{}],
  bird:['polyfork:herring-gull-base',{}],
  buoy:['threedassets:harbor-and-tackle-channel-buoy-d1782707',{height:1.1}]
}
const project=JSON.parse(await readFile(new URL('Web/library/templates/dawn-crossing.json',root)))
project.title='Dawn Crossing (shep.bot)'
delete project.id;delete project.model;delete project.recipe
project.props={};project.kit={};project.clips={}
for(const [role,[id,settings]] of Object.entries(picks)){
  const m=await asset('shep-model',id)
  project.props[m.slug]={name:m.name,data:m.data,license:m.license,source:m.page}
  project.kit[role]={id:m.slug,...settings}
  console.log(role,'|',m.name,'|',m.license,'|',m.page)
}
const grass=await asset('grab3d-texture','cozy-grass')
project.texture={name:grass.name,data:grass.data,license:grass.license,source:grass.page}
for(const shot of project.shots){
  const {audio,...voice}=await call('voice',{method:'POST',body:JSON.stringify({text:shot.line,voice:'am_michael',direction:'warm'})})
  const clip=voice.id
  project.clips[clip]=audio
  shot.voice={clip,text:voice.text,name:voice.voice,direction:voice.direction,duration:voice.duration,words:voice.words}
  shot.duration=Math.max(shot.duration,Math.ceil((voice.duration+.6)*2)/2)
  delete shot.prop
}
await writeFile(new URL('Web/library/templates/dawn-crossing-shep.json',root),JSON.stringify(project))
console.log(JSON.stringify(await call('save',{method:'POST',body:JSON.stringify(project)})))
