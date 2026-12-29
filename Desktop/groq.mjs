// JSON answers from a Groq text model, made dependable. Reasoning tokens count against the output limit, so
// the limit is set explicitly; a failed or cut-off answer is retried, the last time without the strict schema.
import {ApiError,request} from './apikeys.mjs'

export const MODEL=process.env.GROQ_TEXT_MODEL||'openai/gpt-oss-120b'
const reasons=/gpt-oss|qwen|deepseek/i.test(MODEL)
export const UNUSABLE='Groq could not finish that this time. Your text is still here: try again, or make the description or the video shorter.'

// The part of JSON Schema these requests use. Returns what is wrong, or nothing.
export function problem(value,schema,at='answer'){
  if(schema.type==='object'){
    if(!value||typeof value!=='object'||Array.isArray(value))return at+' is not an object'
    for(const [key,sub] of Object.entries(schema.properties)){
      if(value[key]===undefined)return at+'.'+key+' is missing'
      const found=problem(value[key],sub,at+'.'+key)
      if(found)return found
    }
    return
  }
  if(schema.type==='array'){
    if(!Array.isArray(value))return at+' is not a list'
    for(const [i,item] of value.entries()){
      const found=problem(item,schema.items,at+'['+i+']')
      if(found)return found
    }
    return
  }
  if(typeof value!==(schema.type==='integer'?'number':schema.type))return at+' is not a '+schema.type
  if(schema.enum&&!schema.enum.includes(value))return at+' is not an allowed value'
}

// check(answer) may return a reason to reject an answer that is valid but unusable.
export async function chatJson(groq,{name,schema,system,user,tokens=8000,check}){
  let limit=tokens,reason=''
  for(let attempt=0;attempt<4;attempt++){
    const strict=attempt<2
    const body={model:MODEL,max_completion_tokens:limit,...(reasons?{reasoning_effort:'low'}:{}),
      messages:[{role:'system',content:strict?system:system+'\nAnswer with one JSON object that follows this JSON schema exactly:\n'+JSON.stringify(schema)},{role:'user',content:user}],
      response_format:strict?{type:'json_schema',json_schema:{name,strict:true,schema}}:{type:'json_object'}}
    let text,cut=false
    try{
      const res=await request(groq,'/chat/completions',()=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}))
      const choice=(await res.json()).choices?.[0]
      text=choice?.message?.content
      cut=choice?.finish_reason==='length'
    }catch(e){
      // 413: the account's tokens-per-minute limit is smaller than what was asked for.
      if(e.upstream===413&&limit>2000){reason=e.message;limit=Math.floor(limit/2);continue}
      if(e.upstream!==400||!/json|schema|generat/i.test(e.message+' '+e.code))throw e
      reason=e.message
      // What Groq rejected is sometimes complete and correct apart from how it was wrapped.
      text=e.failed
      console.error('Groq '+name+' attempt '+(attempt+1)+': '+e.message+'\nfailed_generation: '+String(e.failed??'(none)').slice(0,2000))
    }
    if(text&&!cut)try{
      const answer=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1))
      const wrong=problem(answer,schema)||check?.(answer)
      if(!wrong)return answer
      reason=wrong
    }catch{reason='not valid JSON'}
    if(cut){reason='cut off at '+limit+' tokens';limit=Math.min(32000,limit*2)}
    console.error('Groq '+name+' attempt '+(attempt+1)+' unusable: '+reason)
  }
  throw new ApiError(502,UNUSABLE)
}
