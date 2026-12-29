# 3DMaker: review and plan (2026-12-29)

Nothing in this document is built yet unless the "What exists" sections say so.

## 1. Vision

You direct, the app performs. A script becomes a set of shots you can watch at once. Then you revise by
talking or clicking, and only what you asked for changes.

> "Make him reach toward the camera, slow the fall, and add light rays through the clouds."

The app shows that as three separate proposed changes. Camera and captions are locked, so they cannot move.
You preview, accept, and later undo just the lighting.

Three rules that follow from this:

1. **Everything is data.** A shot is a description the renderer plays. No one-off code per video.
2. **AI proposes, you accept.** AI never edits the project directly. It returns a list of operations.
3. **Buttons and AI use the same operations.** Anything AI can do, you can do by hand, and the reverse.

## 2. The pipeline today

| Step | What happens now | State |
| --- | --- | --- |
| Idea → script | Groq writes lines and camera cues ("Write new" / "Change current") | Works |
| Script → shots | Local keyword rules, per scene type. Not AI | Works, shallow |
| Shots → models | Word matching against Grab3D; shep.bot search by hand | Works, crude |
| Edit | Inspector sliders, timeline, undo/redo | Works |
| Voice | EasyVoice speaks, Groq Whisper times the words, results cached | Works |
| Preview | Three.js in the editor | Works |
| Export | FFmpeg MP4, 16:9 / 9:16 / 1:1 | Works |
| Revise | Edit by hand, or regenerate **everything** | Missing |

### Scene types (each is its own hand-written code)

| Scene | What can change | What cannot |
| --- | --- | --- |
| Harbor | boat paint, position, light, camera | the layout; the pilot only bobs |
| Traffic | vehicle, route position, queue | the map's design |
| Model set | which library models appear | placement (8 fixed spots), no people actions |
| Library-model harbor | built by `tools/dawn-shep.mjs` only | not creatable from the editor |

This split is the main limit. Every new kind of story currently needs new code.

## 3. What we have and do not have

### Works
- Storyboard, timeline, shot add/split/duplicate/reorder/delete, five-ish camera presets per scene
- Captions with word highlight, title cards, callouts, generated ambient sound, ducking under voice
- Save/open projects, presets, asset catalog with provenance, GLB import
- Sources: Grab3D models and textures, 3d.shep.bot models and textures
- CPU limit on export

### Partly
- **Undo:** 45 snapshots of the whole project, one straight line. It cannot undo only lighting.
- **Characters:** an imported model plays its first animation clip. No choosing, blending or posing.
- **Model swap:** props can be added and removed; swapping a set or kit model in place is not possible.
- **Web version:** editing works; AI writing, voice and model sources need the desktop server.
- **Licences:** recorded per asset, but there is no credits list or export warning.

### Missing
- Revising by instruction; preview-before-apply; A/B compare
- Locks; per-layer history; shot versions ("takes")
- Regenerate one shot without losing the rest (today Generate drops voices and props)
- Actions (walk, reach, fall, sit), inverse kinematics, motion speed curves
- Effects (light rays, rain, fog banks, particles) as addable things
- Free camera keyframes; drag objects in the viewport
- Story memory (who "him" is across shots)
- Music and sound effects from a library

### Not verified right now
- The main editor test last passed (81/81) **before** EasyVoice, Groq writing, the new sources and the
  library-model harbor. It was not rerun. The "More sources" panel has not been clicked through.
- There is no git repository, so there is no safety net for a rebuild.

## 4. Proposed design

### 4.1 A shot is made of layers

```
project
  cast        characters and objects with stable ids, names and aliases ("Milo", "him")
  world       terrain, sky, set dressing
  shots[]
    story     line, intent ("he slips and falls")
    actors    who is here, where, what each one does over time
    motion    paths, falls, speed curve
    camera    framing and keyframes
    lighting  time of day, key lights, exposure
    effects   rays, fog, particles
    text      captions, titles, callouts
    audio     voice, sound effects, music
    locks     any of the layers above
```

Each layer of each shot keeps its own revision list. "Undo the lighting change" restores the previous
`lighting` revision and leaves `actors` and `motion` as they are. Ordinary Ctrl+Z still undoes the last
whole step.

### 4.2 One change set

```json
{"request": "Make him reach toward the camera, slow the fall, add light rays",
 "changes": [
  {"id": "c1", "op": "actor.act",    "shot": "s3", "actor": "milo", "action": "reach", "target": "camera"},
  {"id": "c2", "op": "motion.speed", "shot": "s3", "actor": "milo", "from": 1.0, "to": 3.0, "rate": 0.4},
  {"id": "c3", "op": "effect.add",   "shot": "s3", "type": "light_rays", "strength": 0.6}
 ]}
```

The app checks every operation against its schema and the locks, applies it to a **copy**, and plays old and
new side by side. You accept all, some or none. A request that needs a locked layer is reported, not forced.

### 4.3 Revision sizes

| Size | Example | What is redone |
| --- | --- | --- |
| Tweak | "slower", "warmer" | one value |
| Swap | "use a red rowboat" | one asset, same position and actions |
| Remake shot | "do this as a close-up chase" | unlocked layers of one shot |
| Story change | "he never falls; he jumps" | script first, then only the affected shots |

## 5. Operations list

| Group | Operations |
| --- | --- |
| Project | create, open, save, version, compare versions, export |
| Story | write, rewrite, split into shots, rename character, list affected shots |
| Shot | add, delete, reorder, split, duplicate, remake, set duration, set transition |
| Lock | lock, unlock (per layer, per shot or whole project) |
| Cast | add, remove, swap asset (keeps actions), rename, set alias |
| Actor | place, move along path, act (idle/walk/reach/sit/fall/…), look at, hold |
| Motion | speed curve, pause, ease, fall settings |
| Camera | frame (wide/close/…), follow, orbit, keyframe, shake |
| Lighting | time of day, key/fill, exposure, colour mood |
| Effect | add, adjust, remove (rays, fog, rain, dust, sparks, splash) |
| World | sky, ground texture, place scenery, scatter |
| Text | caption style, title, callout |
| Audio | voice, sound effect, music, volume |
| Asset | search, preview, import, tag, credit |
| AI | plan from idea, interpret revision → change set, explain what it will change |
| History | preview, accept, reject, undo step, undo layer, restore take |

## 6. Integrations

| Service | Used for | State |
| --- | --- | --- |
| Groq text | script today; next: turning requests into change sets | connected |
| Groq Whisper | word timing | connected |
| EasyVoice | narration (5,000 characters a day on free) | connected |
| Grab3D | models, textures | connected |
| 3d.shep.bot | model and texture search | connected |
| FFmpeg | MP4 | connected |
| Rigged characters + animation clips | actions | **needed**: pick one skeleton standard and CC0 source |
| Sound effects and music | audio layer | needed |
| HDRI skies | lighting | optional |

Groq plans changes; it cannot create new 3D shapes or animations. Those come from libraries and from
procedural code. If nothing matches a request, the app should say so.

## 7. Plan

Each phase ends with something you can watch.

| Phase | Build | Done when |
| --- | --- | --- |
| 0. Safety | git, rerun tests, fix the underwater shot, credits list | clean baseline committed |
| 1. Shot format | layered shot document, one data-driven scene renderer, convert the old scenes | old videos look the same from the new format |
| 2. Operations and history | operation list, locks, per-layer undo, takes | lock camera, change light, undo only light |
| 3. Characters and motion | rigged character, action clips, reach (IK), fall with speed curve | "reach" and "slow the fall" work by button |
| 4. Effects | light rays, fog, rain, particles | rays through clouds by button |
| 5. AI revision | request → change set → side-by-side preview → accept | your example sentence works end to end |
| 6. Story level | character memory, story rewrites touching only affected shots | change the ending, other shots untouched |

AI revision is deliberately after phases 2–4: it can only ask for operations that already exist.

**Recommended first slice:** one character, one cliff-and-sky scene, your exact sentence. It is narrow, but it
exercises every layer (actor, motion, effect, locks, undo) and shows whether the design holds before we
convert everything.

## 8. Decisions needed

1. **Look:** stylised low-poly (recommended: matches the free libraries) or realistic.
2. **Characters:** one standard humanoid rig first (recommended), or any imported creature.
3. **First slice** as above, or convert the existing scenes first.
4. **Licences:** CC0 only, or also "Royalty Free" assets such as Polyfork's.
