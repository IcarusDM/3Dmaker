// Script writing and revising with a Groq text model. It writes the words and picks camera cues;
// the staging of each shot is still done by the rule-based planner.
import {ApiError,request} from './apikeys.mjs'
import {trafficAngles,angles,setAngles} from './src/director.js'

const MODEL=process.env.GROQ_TEXT_MODEL||'openai/gpt-oss-120b'
const scenes={
  harbor:{cameras:angles,about:'A small boat with a pilot named Milo crosses a harbor inlet past a lighthouse. Only this setting exists.'},
  traffic:{cameras:trafficAngles,about:'A road trip: a driver is stuck in a highway traffic jam, takes a gravel shortcut past farms and arrives at a house. Only this setting exists.'},
  set:{cameras:setAngles,about:'A forest clearing where objects appear as the story names them. Name one or two concrete, small, physical things per line (for example campfire, lantern, treasure chest, backpack, frog, barrel, shovel). At most 7 different things in the whole story. People cannot be shown.'}
}

export function createWriter({groq}){
  return async function write({prompt,scene,current=''}){
    prompt=String(prompt??'').trim().slice(0,1000)
    current=String(current??'').slice(0,3000)
    const spec=scenes[scene]
    if(!prompt)throw new ApiError(400,'Describe the video you want')
    if(!spec)throw new ApiError(400,'Unknown scene type')
    const schema={type:'object',additionalProperties:false,required:['lines'],properties:{lines:{type:'array',items:{type:'object',additionalProperties:false,required:['camera','text'],
      properties:{camera:{type:'string',enum:spec.cameras},text:{type:'string'}}}}}}
    const res=await request(groq,'/chat/completions',()=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
      model:MODEL,
      messages:[
        {role:'system',content:'You write narration for short 3D videos. One line per shot, 3 to 8 shots, each a single spoken sentence under 110 characters. No stage directions in the text. Write original content. Scene: '+spec.about},
        {role:'user',content:current?'Current script:\n'+current+'\n\nRevise it as follows: '+prompt:prompt}
      ],
      response_format:{type:'json_schema',json_schema:{name:'script',strict:true,schema}}
    })}))
    let lines
    try{lines=JSON.parse((await res.json()).choices[0].message.content).lines}catch{throw new ApiError(502,'Groq did not return a script')}
    lines=(Array.isArray(lines)?lines:[]).slice(0,20).map(l=>{
      const text=String(l?.text??'').replace(/\s+/g,' ').replace(/^\[.*?\]\s*/,'').trim().slice(0,200)
      return text&&'['+(spec.cameras.includes(l.camera)?l.camera:spec.cameras[0])+'] '+text
    }).filter(Boolean)
    if(!lines.length)throw new ApiError(502,'Groq returned an empty script')
    return {script:lines.join('\n'),model:MODEL}
  }
}
