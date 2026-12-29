// Writes Web/library/catalog.json: every reusable asset with a stable id, sources, settings and provenance.
// Run: npm run catalog. Ids are permanent; add a new .v2 entry instead of changing what an id means.
import {readFile,writeFile,stat} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {validate} from '../src/director.js'

const library=new URL('../../Web/library/',import.meta.url)
const rootDir=new URL('../../',import.meta.url)
const prototype={origin:'Original procedural work from the 3DMaker prototype (AI-generated code; the project brief names Codex).',thirdPartyContent:'none',recorded:'2026-12-29'}
const session={origin:'Original work generated with Claude Code.',thirdPartyContent:'none',recorded:'2026-12-29'}
const model=(slug,name,sources,settings,command,provenance=prototype)=>({id:'model.'+slug+'.v1',type:'model',name,path:'models/'+slug+'.glb',preview:'previews/'+slug+'.png',sources,settings,recipe:{command},provenance})
const code=(id,type,name,sources,settings,provenance=prototype)=>({id,type,name,sources,settings,provenance})
const exportCmd='python tools/export_assets.py'
const vehicle=(kind,name,paint)=>model('traffic-'+kind,name,['Desktop/src/vehicles.js#garage','Desktop/tools/export-assets.js'],{paint},exportCmd+' traffic-'+kind,session)

const assets=[
  model('launch-with-pilot','Harbor launch and pilot',['Desktop/src/vessel.js#buildBoat','Desktop/tools/export-assets.js'],{paint:'#c03927'},exportCmd),
  model('pilot-milo','Milo, the pilot',['Desktop/src/vessel.js#buildBoat','Desktop/tools/export-assets.js'],{pose:'seated at helm'},exportCmd),
  model('lighthouse','Lighthouse and cottage',['Desktop/src/scenery.js#buildBeacon','Desktop/tools/export-assets.js'],{},exportCmd),
  model('pine','Low-poly pine',['Desktop/src/scenery.js#buildPine','Desktop/tools/export-assets.js'],{seed:27,height:3},exportCmd),
  model('channel-buoy','Channel buoy (spinning lamp)',['Desktop/tools/make_buoy.py'],{sides:10,animation:'spin, 4 s loop'},'python tools/make_buoy.py',session),
  vehicle('van','Delivery van with driver','#22b3ad'),
  vehicle('pickup','Pickup truck','#e2a12f'),
  vehicle('sedan','Sedan','#c94b3c'),
  vehicle('bus','Country bus','#376ea8'),
  vehicle('truck','Box truck','#8a4d78'),
  vehicle('tractor','Tractor','#3f7d5c'),
  model('farmhouse','Farmhouse with porch',['Desktop/src/vehicles.js#buildHouse','Desktop/tools/export-assets.js'],{},exportCmd+' farmhouse',session),
  {id:'template.orchard-shortcut.v1',type:'template',name:'The Orchard Shortcut (traffic)',path:'traffic.json',sources:['Web/library/scripts/orchard-shortcut.txt','Desktop/src/director.js#compile'],settings:{scene:'traffic',aspect:'16:9',seed:41},recipe:{planner:'local rule-based traffic planner, then title card, callout and sunset ending added'},provenance:session},
  {id:'script.orchard-shortcut.v1',type:'script',name:'Orchard Shortcut script',path:'scripts/orchard-shortcut.txt',sources:['Web/library/scripts/orchard-shortcut.txt'],settings:{scene:'traffic',format:'one shot per line, optional [Camera] cue'},provenance:session},
  code('environment.road-map.v1','environment','Seeded countryside road map (highway, shortcut, fields, village)',['Desktop/src/roadmap.js#roadMap','Desktop/src/traffic.js#landscape'],{seed:'project.seed',trees:'0-3'},session),
  code('animation.traffic.v1','animation','Route following, queued and oncoming traffic, turning wheels',['Desktop/src/traffic.js#newTrafficStage'],{driver:'shot.at, shot.travel, time'},session),
  code('effect.route-highlight.v1','effect','Drawn-in route highlight and map pins',['Desktop/src/traffic.js#newTrafficStage'],{camera:'Route map',field:'shot.route'},session),
  code('audio.road-soundscape.v1','sound','Synthesized road noise, engine, horns, gravel and birds',['Desktop/src/output.js#roadAudio'],{seed:'project.seed+2',exportRate:48000},session),
  {id:'template.last-crossing.v1',type:'template',name:'The Last Crossing',path:'harbor.json',sources:['Web/library/harbor.json'],settings:{aspect:'16:9',seed:27},provenance:prototype},
  {id:'template.dawn-crossing.v1',type:'template',name:'Dawn Crossing (with overlays)',path:'templates/dawn-crossing.json',sources:['Web/library/scripts/dawn-crossing.txt','Desktop/src/director.js#compile'],settings:{lighting:'Daylight',aspect:'16:9'},recipe:{planner:'local rule-based shot planner, then title card and callout added'},provenance:session},
  {id:'script.dawn-crossing.v1',type:'script',name:'Dawn Crossing script',path:'scripts/dawn-crossing.txt',sources:['Web/library/scripts/dawn-crossing.txt'],settings:{format:'one shot per line, optional [Camera] cue'},provenance:session},
  code('environment.alpine-harbor.v1','environment','Alpine harbor shoreline',['Desktop/src/scenery.js#buildLand'],{seed:'project.seed',trees:'0-3'}),
  code('material.sky-and-water.v1','texture','Procedural sky and water shader (no image textures)',['Desktop/src/stage.js#atmosphere','Desktop/src/scenery.js#palettes'],{palettes:['Sunset','Daylight','Moonlight']}),
  code('effect.waterline-cutaway.v1','effect','Underwater cutaway and flow arrows',['Desktop/src/stage.js#newStage'],{camera:'Below water'}),
  code('animation.boat-crossing.v1','animation','Boat bob, pilot head, flag, rudder, wake and birds',['Desktop/src/stage.js#newStage'],{driver:'time in seconds',wind:'0-3'}),
  code('effect.word-captions.v1','effect','Word-highlight captions',['Desktop/src/editor.js#drawCaption'],{emphasis:'#ffda69'}),
  code('effect.title-card.v1','effect','Animated title card',['Desktop/src/overlays.js#drawTitleCard'],{field:'shot.title'},session),
  code('effect.callout-arrow.v1','effect','Explanatory callout arrow',['Desktop/src/overlays.js#drawCallout'],{fields:['shot.callout','shot.calloutX','shot.calloutY']},session),
  code('audio.harbor-soundscape.v1','sound','Synthesized water, wind, motor, birds and bubbles',['Desktop/src/output.js#makeAudio'],{seed:'project.seed+1',exportRate:48000},session),
  code('voice.easyvoice-pipeline.v1','sound','EasyVoice voiceover with Groq word-timed captions',['Desktop/voice.mjs','Desktop/apikeys.mjs','Desktop/src/voice.js','Desktop/tests/voice_e2e.py'],{tts:'easyvoice.ae kokoro-82m',stt:'whisper-large-v3-turbo'},session),
  code('writer.groq-script.v1','template','Groq script writer',['Desktop/writer.mjs'],{model:'openai/gpt-oss-120b'},session),
  code('environment.model-set.v1','environment','Model set: forest clearing built from the script',['Desktop/src/setstage.js','Web/library/set.json'],{spots:8},session),
  code('integration.grab3d.v1','effect','Grab3D CC0 model search, download and props',['Desktop/grab3d.mjs','Desktop/src/props.js','Desktop/tests/grab3d_e2e.py'],{source:'https://grab3d.com/api/v1/'},session),
  code('scene.stage-check.v1','test-scene','Camera angle test scene',['Desktop/tests/checkscene.js','Desktop/tests/screen.py'],{}),
  code('scene.e2e.v1','test-scene','End-to-end editor test and its kept outputs',['Desktop/tests/e2e.py','Desktop/tests/artifacts'],{},session)
]

const ids=new Set()
for(const a of assets){
  if(ids.has(a.id))throw Error('Duplicate id '+a.id)
  ids.add(a.id)
  for(const s of a.sources)await stat(new URL(s.split('#')[0],rootDir)).catch(()=>{throw Error(a.id+': missing source '+s)})
  if(a.preview)await stat(new URL(a.preview,library))
  if(a.path){
    const bytes=await readFile(new URL(a.path,library))
    if(a.type==='template')validate(JSON.parse(bytes))
    a.bytes=bytes.length
    a.sha256=createHash('sha256').update(bytes).digest('hex')
  }
}
await writeFile(new URL('catalog.json',library),JSON.stringify({version:1,assets},null,2)+'\n')
console.log(assets.length+' assets → '+fileURLToPath(new URL('catalog.json',library)))
