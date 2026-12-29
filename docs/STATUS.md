# Status (2026-12-29)

## Works
- **New project from one prompt** (desktop): description, length, format, quality and narrator in; Groq plans
  the script, shots and objects with real sizes, Groq picks each model from search results, then models,
  ground, title card and narration are staged. Progress and cancel. A review screen swaps one model, re-records
  one line or redoes one shot, and export happens only on approval. The plan is saved as `project.plan`
  (scene-independent) with `project.casting`. Clearing setting only; no character actions
- Storyboard, timeline, shot add/split/duplicate/reorder/delete, camera presets
- Scenes: harbor, traffic, model set, and a harbor built from library models (Dawn Crossing)
- Captions with word highlight, title cards, callouts, ambient sound, ducking under narration
- Groq script writing and revising (lines and camera cues)
- EasyVoice narration with Groq Whisper word timing; clips and transcripts are cached
- Models: Grab3D, 3d.shep.bot; textures: Grab3D, Poly Haven via shep.bot
- High quality mode (desktop): Sketchfab CC0 / CC Attribution models and Poly Haven 4K textures, in Script to
  scene and under Assets. Sketchfab models are sized by what their name says (tent, barrel, wolf…)
- Asset credits list (project menu), written as `<video>.credits.txt` beside each MP4
- Saving, presets, asset catalog, GLB import, MP4 export (16:9, 9:16, 1:1) with CPU limit
- Test mode (`node cli.mjs --test`): a command line drives the live editor at `/test`, without Groq or audio, with
  up to 4 agents. Run end to end on 2026-12-29: shot and model commands, plan to silent MP4, four parallel agents.
  Not tried: browser opening by `start`, 720p/1080p export from it, export of a traffic project

## Not complete
- No revision by instruction, preview-before-apply, or compare
- No locks, per-layer undo or shot takes; undo is 45 whole-project snapshots
- "Generate shots" replaces every shot and drops voices and props
- No character actions, IK, falling or motion speed curves; imported models play one clip
- No addable effects (light rays, fog, rain, particles), no music or effects library
- No free camera keyframes or dragging objects in the viewport
- The library-model harbor can only be created by `tools/dawn-shep.mjs`, not from the editor
- Each scene type is separate hand-written code
- Web build: no AI writing, narration or model sources (they need the local server)
- No licence warning on export; credits are a text file, not drawn into the video
- High quality: only model sets and library-model harbors have a textured ground; a project holds roughly
  55 MB of downloaded assets, so large Sketchfab models are skipped; no control to turn or resize a model; matching by words can pick an odd one ("tent" → circus tent)
- `Desktop/docs/README.md` does not yet describe the "More sources" panel

## Known flaws
- Dawn Crossing underwater shot: the boat model's dry-dock stands show, and the seabed rocks look like they float
- Model matching is by words only ("a tent" picks a circus tent)

## One-prompt limits (seen on 2026-12-29)
- Narration can still imply movement or arrangements the clearing cannot show
- Group shots of small objects still show them small, above all in 9:16; placement is by size group, not by
  what the story says
- Groq calls set their own output limit, retry twice, then drop the strict schema (`Desktop/groq.mjs`);
  rejected output is logged to the server console
- Lengths run 10 to 20 percent over the request, because shots are fitted to the speech
- An object with no suitable search result is left out and named in a message

## Verification
| Check | Last result | Since then |
| --- | --- | --- |
| `npm test` (editor) | 81/81 | **not rerun** after EasyVoice, Groq writing, new sources, library harbor |
| One-prompt (2026-12-29) | real runs in High and Standard; rewrite, redo, swap and cancel; MP4s exported and frames checked (High) | long suites not run; 1:1 not tried; no Standard export |
| Groq retries and shot framing (2026-12-29) | plans of 15 to 120 s, forced rejections; Robot reel reframed at 9:16 and checked in 16:9 | 1:1 not tried |
| `tests/voice_e2e.py` | 23/23 (fake services) | transcript reuse changed, not rerun |
| `tests/grab3d_e2e.py` | 13/13 | not rerun |
| High quality mode (2026-12-29) | search, thumbnails, matching, 4K texture, panel clicked through; download path with a stubbed service | — |
| High quality, real token (2026-12-29) | real downloads, 4-shot set scene, MP4 + credits file, one animated model; frames checked | harbor and traffic scenes not tried |
| "More sources" panel | never clicked through | |

The owner asked on 2026-12-29 to skip testing for speed during that round.

## Licences
High quality mode accepts only CC0 and CC Attribution 4.0 Sketchfab models (NonCommercial, NoDerivatives,
ShareAlike, Editorial and store licences are left out). Attribution must travel with any video that shows a
CC Attribution model. Sketchfab's developer terms (sketchfab.com/developers/terms, 4.6) expect end users to
log in with their Sketchfab account inside an app; this app uses the owner's own API token instead, which is
fine to try privately but should be checked before anyone else is given the app.
Downloaded files keep a `.json` provenance record beside them. Polyfork models are "Royalty Free", not CC0:
check their terms before making this repository public or passing files on. `Dev_Files/` videos are
third-party reference material. Keep the repository private.

## Waiting on the owner
The decisions in [PLAN.md section 8](PLAN.md): visual style, character type, first slice (proposed: one
character, one cliff scene, "reach toward the camera, slow the fall, add light rays"), and licence policy.
