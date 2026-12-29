# For agents working on 3DMaker

A desktop-first 3D video editor: script → shots → 3D scenes → captions and narration → MP4.
Read in this order: this file, [docs/STATUS.md](docs/STATUS.md), [docs/NEXT.md](docs/NEXT.md), [docs/PLAN.md](docs/PLAN.md),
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

## Test mode
Drive the live editor from the command line to work on one feature, operation or the whole pipeline.
**You do Groq's job:** script, plan, model picks and redo text are arguments or JSON files. No audio.
Run from `Desktop`; port 4320 (`--port` changes it). Details and file shapes: [user guide, Test mode](Desktop/docs/README.md#test-mode).

```powershell
node cli.mjs --test start --new "Camp"     # server + browser at http://127.0.0.1:4320/test
```

Every command is `node cli.mjs --test <command>`; the examples below leave that prefix out.

```text
session    start --open "Night at the Camp"  ·  serve  ·  stop  ·  flow steps.json
           state  ·  signals --since 40 --follow  ·  agents --release a2  ·  help
project    new "Demo" --scene harbor --aspect 9:16  ·  example traffic  ·  open "Demo"  ·  preset preset-….json
           template template.dawn-crossing.v1  ·  projects  ·  presets  ·  catalog  ·  rename "Better name"
           save  ·  dump --out demo.maker  ·  credits  ·  aspect 1:1  ·  undo 3  ·  redo
shots      select 2  ·  add-shot --name Fire --camera "Push in" --line "A fire glows." --duration 4 --after 1
           delete 3  ·  move 3 1  ·  duplicate 2  ·  split 2 --at 1.5  ·  set 2 zoom=1.4 pan=25 light=Sunset
           line 1 A quiet clearing at dusk.  ·  camera Orbit --shot 2  ·  reset-camera --shot 2
           light Moonlight --shot 1  ·  title "Night Camp" --shot 1  ·  callout "Look" --x 0.3 --y 0.6 --shot 2
           captions off --shot 3  ·  caption-style --shot 1 --color "#66ddff"  ·  shot-preset "Island beacon"
           sound off  ·  trees Dense  ·  regen --seed 42
script     script --file lines.txt --scene set --light Moonlight --aspect 16:9 --models grab3d
models     search barrel --source sketchfab  ·  add wine-barrel --shot 2  ·  use rain-barrel --shot 1
           remove-model wine-barrel --shot 2  ·  swap campfire cauldron  ·  import-glb model.glb
           texture brown_mud_leaves_01 --source polyhaven-texture
pipeline   plan --file plan.json  ·  cast --quality high  ·  pick tent bell-tent  ·  pick --file picks.json
           stage --auto  ·  review  ·  review close  ·  rewrite 1 "A new line."  ·  redo-shot 3 --file shot.json
           export --res 1080 --cpu full  ·  pipeline --file all.json --auto --export
view       play  ·  pause  ·  seek 3.2  ·  rate 2  ·  loop off  ·  tab Camera  ·  section Assets
           view safe on  ·  view orbit off  ·  timeline-zoom 200
```

- Answers are JSON: `ok`, `message`, `result`, `messages` (what the toast said) and the new `state`. Exit code 1 on failure.
- **Up to 4 agents** work at once: give each `--agent a1` … `a4` (or set `MAKER_AGENT`). One command per agent runs at a
  time, different agents side by side; `new`, `open`, `script`, `undo`, pipeline and `export` run alone. An agent holds
  its place for 2 minutes after its last command.
- Code: `Desktop/cli.mjs` (command line), `testmode.mjs` (server channel), `src/testmode.js` (page handlers),
  `testcommands.mjs` (command list). A new feature gets a row in the list and a handler in `src/testmode.js`.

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
