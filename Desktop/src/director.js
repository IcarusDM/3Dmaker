export const angles=['Wide','Tracking','Close-up','Overhead','Below water','Beacon']
export const trafficAngles=['Tracking','Overhead','Route map','Roadside','Close-up','Destination']
export const vehicles=['Van','Pickup','Sedan','Bus','Tractor','Truck']
export const setAngles=['Wide','Push in','Close-up','Overhead','Orbit']
export const sceneOf=p=>p?.scene==='traffic'?'traffic':p?.scene==='set'?'set':'harbor'
export const anglesFor=p=>({traffic:trafficAngles,set:setAngles,harbor:angles})[sceneOf(p)]
export const duration=p=>p.shots.reduce((n,s)=>n+s.duration,0)
export function timing(p,t){
  let start=0
  for(const [index,shot] of p.shots.entries()){
    if(t<start+shot.duration||index===p.shots.length-1){
      return {index,start,shot,progress:Math.min(1,Math.max(0,(t-start)/shot.duration))}
    }
    start+=shot.duration
  }
}
function scriptLines(script){
  const lines=script.split(/\n+/).map(l=>l.trim()).filter(Boolean)
  if(!lines.length||lines.length>20)throw Error('Use 1 to 20 lines, one shot per line.')
  return lines
}
// Splits "[Camera cue] spoken line".
function parseLine(text,cameras){
  const tag=text.match(/^\[([^\]]+)\]/)?.[1]
  const line=text.replace(/^\[.*?\]\s*/,'').trim()
  if(!line)throw Error('Each shot needs a line of text.')
  const camera=cameras.find(s=>s.toLowerCase()===tag?.toLowerCase())
  if(tag&&!camera)throw Error('Unknown camera: '+tag)
  return {line,camera}
}
const titleOf=(line,fallback)=>line.replace(/^\[.*?\]\s*/,'').split(' ').slice(0,6).join(' ').slice(0,55)||fallback
export const readingTime=line=>Math.min(14,Math.max(2.5,Math.round((1+line.split(/\s+/).length*.4)*2)/2))
// Rule-based traffic planner (keywords, not AI): picks cameras and moves the hero vehicle along the route.
function compileTraffic(script,preset,ratio,lighting){
  const lines=scriptLines(script),p=structuredClone(preset)
  p.title=titleOf(lines[0],'New road trip')
  p.aspect=ratio
  const parsed=lines.map(text=>parseLine(text,trafficAngles))
  // Story beats pin a place on the route (0 = back of the jam, .4 = turn-off, 1 = destination).
  const beat=line=>/\b(home|arriv\w*|house|door|porch|farm|doorstep|parked)\b/i.test(line)?.95:
    /\b(follow\w*|everyone|everybody|behind|convoy)\b/i.test(line)?null:
    /\b(turn\w*|spott\w*|track|sign|swerv\w*|veer\w*|junction|pulled off)\b/i.test(line)?.42:
    /\b(stuck|jam|traffic|standstill|waiting|highway|crawl\w*|honk\w*)\b/i.test(line)?.14:null
  const places=parsed.map(x=>beat(x.line))
  places[0]??=.14
  places[places.length-1]??=lines.length>1?.93:.14
  for(let i=1;i<places.length;i++){
    if(places[i]===null){
      let j=i
      while(places[j]===null)j++
      places[i]=places[i-1]+(Math.max(places[i-1],places[j])-places[i-1])/(j-i+1)
    }
    places[i]=Math.max(places[i],places[i-1])
  }
  let follow=false
  p.shots=parsed.map(({line,camera},i)=>{
    const shot=structuredClone(preset.shots[i%preset.shots.length])
    follow||=/\b(follow\w*|everyone|everybody|behind|convoy|all of them)\b/i.test(line)
    shot.camera=camera||(/\b(map|route|shortcut|way round|miles)\b/i.test(line)?'Route map':
      /\b(above|overhead|aerial|queue|line of)\b/i.test(line)?'Overhead':
      beat(line)===.95?'Destination':beat(line)===.42?'Roadside':
      /\b(face|eyes|smile\w*|grin\w*|mirror|hands|wheel)\b/i.test(line)?'Close-up':
      /\b(dr[io]ve\w*|speed\w*|follow\w*|behind|bounc\w*|rumbl\w*)\b/i.test(line)?'Tracking':shot.camera)
    shot.name=shot.camera+' '+String(i+1).padStart(2,'0')
    shot.line=line.slice(0,220)
    shot.duration=readingTime(line)
    shot.id=crypto.randomUUID()
    shot.at=Math.round(places[i]*1000)/1000
    shot.travel=places[i]<.3?.05:places[i]>.9?.07:.16
    shot.follow=follow
    shot.followers=follow?14:9
    shot.route=shot.camera==='Route map'||/\b(route|map|shortcut|way)\b/i.test(line)
    shot.transition=i&&/\b(night|later|fade\w*|evening)\b/i.test(line)?'Fade':'Cut'
    shot.light=lighting
    shot.title='';shot.callout=''
    shot.pan=0;shot.tilt=0;shot.zoom=1
    return shot
  })
  delete p.model
  p.recipe={source:'script',script,lighting,ratio,template:'traffic-v1'}
  return p
}
// Rule-based model-set planner (not AI). The models themselves are matched afterwards from the script.
function compileSet(script,preset,ratio,lighting){
  const lines=scriptLines(script),p=structuredClone(preset)
  p.title=titleOf(lines[0],'New set story')
  p.aspect=ratio
  p.shots=lines.map((text,i)=>{
    const {line,camera}=parseLine(text,setAngles)
    const shot=structuredClone(preset.shots[0])
    shot.camera=camera||(/\b(look\w*|inside|open\w*|small|tiny|finds?|spots?)\b/i.test(line)?'Close-up':/\b(above|map|everything|whole)\b/i.test(line)?'Overhead':
      /\b(around|gather\w*|together)\b/i.test(line)?'Orbit':!i?'Wide':i===lines.length-1?'Orbit':i%2?'Push in':'Close-up')
    Object.assign(shot,{id:crypto.randomUUID(),name:shot.camera+' '+String(i+1).padStart(2,'0'),line:line.slice(0,220),duration:Math.max(3.5,readingTime(line)),
      light:lighting,transition:'Cut',cast:[],focus:'',enter:false,title:'',callout:''})
    return shot
  })
  delete p.model
  p.recipe={source:'script',script,lighting,ratio,template:'model-set-v1'}
  return p
}
export function compile(script,preset,ratio,lighting){
  if(sceneOf(preset)==='set')return compileSet(script,preset,ratio,lighting)
  if(sceneOf(preset)==='traffic')return compileTraffic(script,preset,ratio,lighting)
  const lines=scriptLines(script)
  const p=structuredClone(preset)
  p.title=titleOf(lines[0],'New crossing')
  p.aspect=ratio
  p.shots=lines.map((text,i)=>{
    const shot=structuredClone(preset.shots[i%preset.shots.length])
    const {line,camera}=parseLine(text,angles)
    shot.camera=camera||(/underwater|rudder|below|current|beneath/i.test(line)?'Below water':/above|overhead|aerial|route|map/i.test(line)?'Overhead':/beacon|lighthouse|shore|home/i.test(line)?'Beacon':/hands|face|eye|look|smile/i.test(line)?'Close-up':/speed|steer|ride|pilot|sail/i.test(line)?'Tracking':shot.camera)
    shot.name=shot.camera+' '+String(i+1).padStart(2,'0')
    shot.line=line.slice(0,220)
    shot.duration=readingTime(line)
    shot.id=crypto.randomUUID()
    shot.travel=/rush|fast|race/i.test(line)?3.8:1.7
    shot.transition=i&&/disappear|fade|night/i.test(line)?'Fade':'Cut'
    shot.light=lighting
    shot.yaw=shot.camera==='Below water'?0:10
    return shot
  })
  p.recipe={source:'script',script,lighting,ratio,template:'harbor-v1'}
  return p
}

// Who to credit for the downloaded assets a project actually uses.
export function credits(p){
  const used=new Set([...p.shots.flatMap(s=>[s.prop,...(s.cast??[])]),...Object.values(p.kit??{}).map(m=>m?.id)])
  const assets=[...Object.entries(p.props??{}).filter(([id])=>used.has(id)).map(([,a])=>a),
    ...(p.texture?[p.texture]:[]),...(p.model&&p.shots.some(s=>s.subject==='Imported')?[p.model]:[])].filter(a=>a.license)
  const lines=assets.map(a=>'"'+a.name+'"'+(a.author?' by '+a.author:'')+' · '+a.license+(a.licenseUrl?' ('+a.licenseUrl+')':'')+(a.source?' · '+a.source:''))
  if(assets.some(a=>a.source?.includes('sketchfab.com')))lines.push('Downloadable models provided by Sketchfab (https://sketchfab.com).')
  if(assets.some(a=>a.source?.includes('polyhaven.com')))lines.push('Powered by Poly Haven (https://polyhaven.com).')
  return [...new Set(lines)]
}
export function validate(p){
  if(p?.version!==1||typeof p.title!=='string'||!['16:9','9:16','1:1'].includes(p.aspect)||!Number.isInteger(p.seed)||![0,1,2,3].includes(p.trees)||!Array.isArray(p.shots)||!p.shots.length||p.shots.length>20)throw Error('Invalid 3DMaker project.')
  // Project files are untrusted: the model is fetched, so only inline data is allowed.
  if(p.model!==undefined&&(typeof p.model?.name!=='string'||typeof p.model.data!=='string'||!p.model.data.startsWith('data:')))throw Error('Invalid model data.')
  if(p.clips!==undefined&&(!p.clips||typeof p.clips!=='object'||Object.values(p.clips).some(v=>typeof v!=='string'||!v.startsWith('data:audio/wav;base64,'))))throw Error('Invalid voice audio.')
  if(p.props!==undefined&&(!p.props||typeof p.props!=='object'||Object.values(p.props).some(v=>typeof v?.name!=='string'||typeof v.data!=='string'||!v.data.startsWith('data:'))))throw Error('Invalid prop data.')
  if(p.scene!==undefined&&!['harbor','traffic','set'].includes(p.scene))throw Error('Unknown scene type.')
  const traffic=p.scene==='traffic',set=p.scene==='set'
  const flags=traffic?['captions','follow','route','oncoming','birds']:set?['birds','captions','enter']:['actor','wake','birds','captions']
  const numbers=[['duration',.5,30],['zoom',.4,3],['motion',-3,3],['tilt',-5,5],['pan',-180,180],['brightness',0,3],
    ...(set?[['travel',-8,8],['x',-9,9]]:traffic?[['at',-.5,1.5],['travel',-1,1],['followers',0,14]]:[['travel',-8,8],['yaw',-360,360],['x',-9,9],['z',-8,7],['wind',0,4]])]
  const ids=new Set()
  for(const s of p.shots){
    if(!(set?['Set']:traffic?[...vehicles,'Imported']:['Launch','Imported']).includes(s.subject))throw Error('Invalid subject.')
    if(p.kit!==undefined&&!Object.values(p.kit).every(m=>typeof p.props?.[m?.id]?.data==='string'))throw Error('Invalid model kit.')
    if(p.texture!==undefined&&!String(p.texture?.data).startsWith('data:image/'))throw Error('Invalid texture.')
    if(set&&(!Array.isArray(s.cast)||s.cast.length>8||!s.cast.every(id=>typeof p.props?.[id]?.data==='string')||typeof s.focus!=='string'))throw Error('Invalid set.')
    for(const k of flags)if(typeof s[k]!=='boolean')throw Error('Invalid '+k)
    if(!anglesFor(p).includes(s.camera)||!['Daylight','Sunset','Moonlight'].includes(s.light)||!['Cut','Fade'].includes(s.transition)||typeof s.name!=='string'||typeof s.line!=='string'||typeof s.id!=='string'||ids.has(s.id))throw Error('Invalid shot data.')
    ids.add(s.id)
    if(s.prop!==undefined&&typeof p.props?.[s.prop]?.data!=='string')throw Error('Invalid prop.')
    const v=s.voice
    if(v!==undefined&&(typeof v?.clip!=='string'||typeof p.clips?.[v.clip]!=='string'||typeof v.text!=='string'||typeof v.name!=='string'||typeof v.direction!=='string'||!Number.isFinite(v.duration)||!Array.isArray(v.words)||!v.words.length||!v.words.every(w=>Array.isArray(w)&&w.length===2&&w.every(Number.isFinite))))throw Error('Invalid voiceover.')
    // Overlay fields are optional so older projects still open.
    for(const k of ['title','callout'])if(s[k]!==undefined&&(typeof s[k]!=='string'||s[k].length>60))throw Error('Invalid '+k)
    for(const k of ['calloutX','calloutY'])if(s[k]!==undefined&&!(s[k]>=0&&s[k]<=1))throw Error('Invalid '+k)
    for(const [k,lo,hi] of numbers){
      if(!Number.isFinite(s[k])||s[k]<lo||s[k]>hi)throw Error('Invalid '+k)
    }
    for(const k of traffic?['color','emphasis','routeColor']:['color','emphasis'])if(!/^#[\da-f]{6}$/i.test(s[k]))throw Error('Invalid color')
  }
  return p
}
