# Status (2026-12-29)

## Works
- Storyboard, timeline, shot add/split/duplicate/reorder/delete, camera presets
- Scenes: harbor, traffic, model set, and a harbor built from library models (Dawn Crossing)
- Captions with word highlight, title cards, callouts, ambient sound, ducking under narration
- Groq script writing and revising (lines and camera cues)
- EasyVoice narration with Groq Whisper word timing; clips and transcripts are cached
- Models: Grab3D, 3d.shep.bot; textures: Grab3D, Poly Haven via shep.bot
- Saving, presets, asset catalog, GLB import, MP4 export (16:9, 9:16, 1:1) with CPU limit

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
- No credits list or licence warning on export
- `Desktop/docs/README.md` does not yet describe the "More sources" panel

## Known flaws
- Dawn Crossing underwater shot: the boat model's dry-dock stands show, and the seabed rocks look like they float
- Model matching is by words only ("a tent" picks a circus tent)

## Verification
| Check | Last result | Since then |
| --- | --- | --- |
| `npm test` (editor) | 81/81 | **not rerun** after EasyVoice, Groq writing, new sources, library harbor |
| `tests/voice_e2e.py` | 23/23 (fake services) | transcript reuse changed, not rerun |
| `tests/grab3d_e2e.py` | 13/13 | not rerun |
| "More sources" panel | never clicked through | |

The owner asked on 2026-12-29 to skip testing for speed during that round.

## Licences
Downloaded files keep a `.json` provenance record beside them. Polyfork models are "Royalty Free", not CC0:
check their terms before making this repository public or passing files on. `Dev_Files/` videos are
third-party reference material. Keep the repository private.

## Waiting on the owner
The decisions in [PLAN.md section 8](PLAN.md): visual style, character type, first slice (proposed: one
character, one cliff scene, "reach toward the camera, slow the fall, add light rays"), and licence policy.
