# For agents working on 3DMaker

A desktop-first 3D video editor: script → shots → 3D scenes → captions and narration → MP4.
Read in this order: this file, [docs/STATUS.md](docs/STATUS.md), [docs/PLAN.md](docs/PLAN.md),
then the user guide [Desktop/docs/README.md](Desktop/docs/README.md).

## Branch rules (from the owner)
- **Work and commit on `Alpha`.** Commit as you make changes.
- **Never commit, merge or push to `main`** unless the owner has approved that exact version as final.
- `main` holds the snapshot taken when the repository was created (2026-12-29).

## How work is organised (from the owner)
- A **planning thread** holds the owner's discussion: plans, reviews and change requests. It monitors and manages.
- One **development thread** does all the implementation, in this checkout, on `Alpha`.
- The development thread may run **up to 4 agents at once**. Give them separate files; only one writes
  `Desktop/src/editor.js`, `server.mjs` or `Web/studio.js` at a time. Rebuild and commit after their work joins.
- The planning thread edits only `docs/` while the development thread is working.


- Edit `Desktop/` and `Web/` (plus root docs). `Viewer/` is a separate earlier project: leave it unchanged.
- `Dev_Files/` is read-only reference material.
- Keep generated test assets and downloaded models; do not clean them up.
- **Videos are not committed** (owner's rule, 2026-12-29). `.gitignore` excludes them; they stay on the PC.
- `.gitattributes` turns line-ending conversion off. Leave it that way.

## Secrets
API keys live in `Desktop/groq.key`, `Desktop/easyvoice.key` and `Desktop/sketchfab.key` (ignored by git) or in
`GROQ_API_KEY` / `EASYVOICE_API_KEY` / `SKETCHFAB_API_TOKEN`. Never print, commit or send a key anywhere else. The owner types keys into the app.

## Run it (Windows)
Needs Node 24, FFmpeg on PATH, and for tests Python with Playwright and Pillow.

```powershell
cd Desktop
npm install
npm run build      # bundles src/editor.js into Web/studio.js (commit both)
npm run start      # http://127.0.0.1:4310
```
`npm test` is the editor suite. `python tests/voice_e2e.py` and `python tests/grab3d_e2e.py` use local
stand-ins, so they need no key or network. `npm run catalog` rebuilds `Web/library/catalog.json`.

## Code map
| File | Role |
| --- | --- |
| `Desktop/src/editor.js` | editor UI, timeline, undo, dialogs |
| `Desktop/src/director.js` | project validation and the rule-based shot planner |
| `Desktop/src/stage.js` | harbor renderer and scene dispatch |
| `Desktop/src/traffic.js`, `roadmap.js`, `vehicles.js` | traffic story |
| `Desktop/src/setstage.js` | model set (clearing) |
| `Desktop/src/kitstage.js` | harbor built from library models |
| `Desktop/src/output.js`, `voice.js` | audio mix, export, word timing |
| `Desktop/server.mjs` | local server and API |
| `Desktop/writer.mjs`, `voice.mjs`, `apikeys.mjs` | Groq scripts, EasyVoice + Whisper, keys |
| `Desktop/grab3d.mjs`, `sources.mjs` | Grab3D, 3d.shep.bot, Grab3D and Poly Haven textures, zip reading |
| `Desktop/oneshot.mjs`, `src/oneprompt.js` | one-prompt projects: Groq plan and model choice; progress and review screen |
| `Desktop/groq.mjs` | dependable JSON from Groq: token limit, retries, fallback |
| `Desktop/sketchfab.mjs` | High quality mode: Sketchfab search, download, glTF → GLB |
| `Desktop/tools/dawn-shep.mjs` | rebuilds Dawn Crossing from shep.bot models (server running) |

## Where saved work is
`Desktop/Library/` downloaded models, textures, voice clips · `Desktop/Projects/` saved projects ·
`Desktop/Exports/` rendered videos · `Web/library/` built-in catalog and templates ·
`Desktop/tests/artifacts/` test outputs.
