# 3DMaker

Desktop-first 3D video editor with two scene types (harbor boat crossing, road-trip traffic story). Script → storyboard → edited shots → timeline → video.

## Launch (Windows)

Double-click `Desktop\3DMaker.cmd`. It installs packages if missing, rebuilds the editor, starts a server on
`http://127.0.0.1:4310/` and opens your browser. Closing the console window stops it.

Needs Node.js and, for MP4 export, FFmpeg and ffprobe on `PATH`.

Environment variables: `MAKER_PORT` (default 4310), `MAKER_DATA` (where projects/exports go), `FFMPEG`,
`FFPROBE`, `MAKER_NO_OPEN` (do not open a browser).

## Rebuild and test (from `Desktop`)

| Command | What it does |
|---|---|
| `npm run build` | Bundles `src/editor.js` into `Web/studio.js` |
| `npm start` | Starts the server |
| `npm run catalog` | Validates assets and rewrites `Web/library/catalog.json` |
| `npm test` | End-to-end test in headless Chromium (about 12 minutes) |
| `python tests/smoke.py` | Quick launch check |
| `python tools/make_buoy.py` | Regenerates the buoy GLB |
| `python tools/export_assets.py [name ...]` | Regenerates the other model GLBs and previews (all, or just those named) |

Tests need Python with Playwright. Test output is kept in `tests/artifacts`.

## Deploy to the web

Host the `Web` folder on any static HTTPS host. There is no server API there, so:

- video export records the preview in real time (MP4 or WebM, depending on the browser); slow machines drop frames;
- "Save project" downloads a `.maker` file;
- generated storyboards are not stored as presets.

Projects autosave in the browser (IndexedDB) in both versions.

## Where files go (desktop)

| Folder | Contents |
|---|---|
| `Desktop\Projects` | Saved `.maker` projects. A different project with the same title gets a numbered name. |
| `Desktop\Library\presets` | Every generated storyboard, with its script and settings. Never overwritten. |
| `Desktop\Exports` | Finished MP4 files |
| `Web\library` | Built-in reusable assets and `catalog.json` |

## Editing

- **Script to scene** — one line per shot, up to 20. A leading cue picks the camera: `[Wide]`, `[Tracking]`,
  `[Close-up]`, `[Overhead]`, `[Below water]`, `[Beacon]`. Without one, keywords decide.
  This is a **local rule-based planner, not AI**. It stages one of the two built-in scene types (picked in the
  dialog): it does not create new models or locations from the words.
- **Inspector** — Scene (lighting, subject, environment), Camera (angle, zoom, orbit, height, dolly),
  Captions (text, highlight color, title card, callout arrow).
- **Timeline** — click to seek; split, duplicate, delete. The audio lane shows the real soundtrack peaks.
- **Assets** — shot presets, templates, saved models, and binary GLB import (up to 55 MB; first animation plays).
  An imported model replaces the boat in that shot.
- Shortcuts: Space, ← →, Ctrl+Z, Ctrl+Y, Ctrl+S.

## Traffic story

Choose **Traffic story** in *Script to scene*, or **Load traffic example** in the project menu. The map
(highway, gravel shortcut, long way round, fields, village, farmhouse) is generated from the project seed;
**Generate new map** in the inspector makes another.

- Camera cues: `[Tracking]`, `[Overhead]`, `[Route map]`, `[Roadside]`, `[Close-up]`, `[Destination]`.
- Words place the hero on the route: *stuck, jam, traffic* (in the queue), *turn, spotted, track* (turn-off),
  *home, house, arrive* (destination). Other lines fill the gaps. *follow, everyone, behind* makes the queue
  take the shortcut too.
- Inspector: hero vehicle and paint, position on route (0 = back of the jam, 0.4 = turn-off, 1 = destination),
  distance covered in the shot, queue length, oncoming traffic, route highlight and color.
- A traffic project has `"scene": "traffic"`. Projects without `scene` are harbor projects.

## Reusing and adding assets

`Web/library/catalog.json` lists each asset with a stable `id`, source files, settings, preview, recipe and
provenance. Templates and models appear under **Assets**. To add one:

1. Put the file in `Web/library/models` or `Web/library/templates` (a saved `.maker` file is a valid template),
   or copy a storyboard from `Desktop\Library\presets`.
2. Add an entry to `Desktop/tools/catalog.mjs` with a new id. Do not reuse ids.
3. Run `npm run catalog`.

Procedural assets (environment, shaders, animations, effects, sound) are cataloged by source function;
they are reused through the editor's settings, not as standalone files.

## Source map

| File | Role |
|---|---|
| `src/editor.js` | UI, editing, undo, captions, project storage |
| `src/director.js` | Shot planner, timing, project validation |
| `src/stage.js` | Harbor scene, cameras, water, GLB loading; hands traffic projects to `traffic.js` |
| `src/roadmap.js` | Seeded road map and hero route (no Three.js) |
| `src/traffic.js`, `src/vehicles.js` | Traffic scene and cameras; vehicles and houses |
| `src/scenery.js`, `src/vessel.js` | Procedural environment, lighthouse, pine, boat and pilot |
| `src/overlays.js` | Title card and callout arrow |
| `src/output.js` | Procedural audio and video export |
| `server.mjs` | Localhost server, storage, FFmpeg |

## AI script writing (Groq) and voiceover (EasyVoice)
Two keys, both used only by the local server and never saved in projects:

| Service | What it does | Import | Or set |
| --- | --- | --- | --- |
| Groq | writes and revises scripts, times spoken words | project menu → **Groq API key…** | `GROQ_API_KEY` |
| EasyVoice (easyvoice.ae) | speaks the captions | project menu → **EasyVoice API key…** | `EASYVOICE_API_KEY` |

Imported keys are kept in `Desktop\groq.key` and `Desktop\easyvoice.key` and win over the variables.

**Script writing:** in **Script to scene**, describe the video, then **Write new** or **Change current**.
Groq writes the lines and camera cues; shot staging is still the local rule-based planner.

**Voiceover:** in **Captions → Voiceover** (or **Script → Voice all shots**) pick a voice and tone.
EasyVoice returns no word times, so Groq Whisper listens to each clip to sync the highlighted word.
Editing a caption mutes its old voice until you generate it again. Results are cached in
`Desktop\Library\voice`. EasyVoice free keys are limited to 5,000 characters a day.

Optional: `GROQ_TEXT_MODEL`, `GROQ_STT_MODEL`, `GROQ_BASE_URL`, `EASYVOICE_BASE_URL`.

## Grab3D models

**Assets → Grab3D library** searches [grab3d.com](https://grab3d.com/), a library of existing CC0 models
(not a generator). **Add prop** places a model beside the subject in the current shot; **Use** replaces the
subject. **Script to scene → Add matching Grab3D models** adds one prop to each line that names a model.
Matching is simple word matching, so check the picks. The index is cached for a day and downloads are kept
with their licence and source in `Desktop\Library\grab3d`.

## New project from one prompt
Desktop only, with Groq and EasyVoice keys (and a Sketchfab token for High quality).

1. Press **New project**, describe the video and pick length, format, quality and narrator.
2. Watch the progress; **Cancel** leaves your current project as it was.
3. In the review screen, **Swap** a model, edit a line and **Re-record** it, or **Redo this shot**. Other shots
   keep their voices and models. Reopen it later from project menu → **Review shots…**.
4. **Approve and export…** opens the export dialog; the credits file is written beside the video.

Scenes are an outdoor clearing with models placed in it. Characters cannot walk or act.

## High quality mode
Desktop only. Tick **High quality** in **Script to scene**, or **High quality assets** under **Assets**.

- **Models** come from [Sketchfab](https://sketchfab.com/): free, downloadable CC0 and CC Attribution models.
  Searching needs no account; downloading needs your API token (sketchfab.com → Settings → Password & API).
  Add it with project menu → **Sketchfab API token…** (kept in `Desktop\sketchfab.key`), or set
  `SKETCHFAB_API_TOKEN`.
- **Textures** are CC0 [Poly Haven](https://polyhaven.com/) ground maps at 4K (2K when the 4K file is very
  large). Sketchfab has no separate texture library; its textures come inside the models.
- **Script to scene** matches the objects each line names (using Grab3D's model names as the word list) and, in
  a model set, picks a ground texture from the script. Matching is by words, so check the picks.
- **Scale:** each Sketchfab model is sized from its name (a barrel is smaller than a tent).
- **Size:** a project holds about 55 MB of downloaded assets. Script matching takes models up to 20 MB, manual
  search shows up to 40 MB.
- **Credit:** project menu → **Asset credits…** lists authors and licences. MP4 export writes the same list to
  `<video>.credits.txt`; show it wherever you publish the video.

Downloads are kept with author and licence in `Desktop\Library\sketchfab`.

## Test mode
For development: a command line drives the live editor, so each feature, operation and the whole pipeline can be run
and watched without Groq or audio. It works on the same projects as the app (`Desktop\Projects`).

```powershell
cd Desktop
```

```powershell
node cli.mjs --test start --new "Camp"
```

`start` runs a server on `http://127.0.0.1:4320/test` (if none is running), opens your browser there and loads the
project: `--new "Title"`, `--open <saved title or file.maker>`, `--example harbor|traffic|set`, `--preset <name>` or
`--template <catalog id>`; with none, the last test project returns. `--no-open` skips the browser; open the address
yourself. `serve` runs the server in the window instead, `stop` ends it, and `--port` or `MAKER_PORT` changes the port.
The normal app (port 4310) can stay running.

**What differs from the normal app**
- Every command is applied to the page you see. The bubble at the bottom says **Doing …** until it finishes.
- Groq and EasyVoice are never called: their keys are ignored and their routes answer 409. Whoever runs the commands
  writes the script, plan, model picks and new versions of shots.
- No audio: no narration, no playback sound, no audio track in the MP4. Captions are spread over each shot's length,
  and a planned shot lasts as long as its line takes to read.
- The page keeps its own autosave. `save` writes to `Desktop\Projects` like **Save project**; saving a project you
  opened updates its file.
- Model and texture searches and downloads are real (Grab3D, shep.bot, Poly Haven, Sketchfab with your token).
- `/test` and its command channel exist only on a server started with `--test`. It listens on this computer only and
  refuses other hosts and origins.

**Commands** (`node cli.mjs --test <command>`; `help` prints this list). A `<shot>` is its number or id; left out, it
means the shot on screen. Answers are JSON with `ok`, `message`, `result`, `messages` and the new `state`; a failed
command exits with code 1.

| Command | Does | Example |
| --- | --- | --- |
| `state` | Latest project state, queue and agents (answers even while an export runs) | `state` |
| `signals [--since n] [--follow]` | Events: commands, messages, progress steps, changes, errors | `signals --since 40 --follow` |
| `agents [--release name]` | Agents in this session (at most 4); --release frees a place | `agents --release a2` |
| `new [title] [--scene set\|harbor\|traffic] [--aspect 16:9\|9:16\|1:1]` | New one-shot project | `new "Demo" --scene harbor --aspect 9:16` |
| `example <harbor\|traffic\|set>` | Load a built-in starter project | `example traffic` |
| `open <saved title or file.maker>` | Open a saved project from Desktop/Projects, or a file | `open "Night at the Camp"` |
| `preset <name>` | Open a generated preset from Desktop/Library/presets | `preset preset-20261229-122821-88b1eab5` |
| `template <catalog id>` | Load a template or saved model from the asset catalog | `template template.dawn-crossing.v1` |
| `undo [count]` | Undo | `undo 3` |
| `redo [count]` | Redo | `redo` |
| `projects` | List saved projects | `projects` |
| `presets` | List generated presets | `presets` |
| `catalog` | List templates, models and shot presets | `catalog` |
| `rename <title>` | Rename the project | `rename "Better name"` |
| `save` | Save to Desktop/Projects | `save` |
| `dump [--out file.maker]` | Full project JSON | `dump --out demo.maker` |
| `credits` | Asset credits of the project | `credits` |
| `aspect <16:9\|9:16\|1:1>` | Format | `aspect 1:1` |
| `select <shot>` | Show a shot (shot = number, id, or omitted for the current one) | `select 2` |
| `add-shot [--name n] [--camera c] [--line text] [--duration s] [--after shot]` | Add a shot | `add-shot --camera "Push in" --line "A fire glows." --after 1` |
| `delete [shot]` | Delete a shot | `delete 3` |
| `move <from> <to>` | Reorder | `move 3 1` |
| `duplicate [shot]` | Duplicate a shot | `duplicate 2` |
| `split [shot] [--at seconds]` | Split a shot (default: in the middle) | `split 2 --at 1.5` |
| `set [shot] key=value ...` | Any shot setting: line, duration, camera, light, zoom, pan, tilt, title, ... | `set 2 zoom=1.4 pan=25 light=Sunset` |
| `line <shot> <text>` | Change a caption line | `line 1 A quiet clearing at dusk.` |
| `camera <preset> [--shot n]` | Camera preset (Wide, Push in, Close-up, ...) | `camera Orbit --shot 2` |
| `reset-camera [--shot n]` | Reset orbit, height, dolly and zoom | `reset-camera --shot 2` |
| `light <Daylight\|Sunset\|Moonlight> [--shot n]` | Lighting | `light Moonlight --shot 1` |
| `title <text> [--shot n]` | Title card (empty text removes it) | `title "Night Camp" --shot 1` |
| `callout <text> [--x 0..1] [--y 0..1] [--shot n]` | Callout arrow (empty text removes it) | `callout "Look" --x 0.3 --y 0.6 --shot 2` |
| `captions <on\|off> [--shot n]` | Captions on all shots, or one | `captions off --shot 3` |
| `caption-style [--shot n] [--color #rrggbb]` | Apply one shot's caption style to all shots | `caption-style --shot 1 --color "#66ddff"` |
| `shot-preset <label> [--shot n]` | Restage a shot with a preset from the Assets list | `shot-preset "Island beacon" --shot 1` |
| `sound <on\|off>` | Project sound flag (test mode never plays or exports audio) | `sound off` |
| `trees <Bare\|Sparse\|Natural\|Dense>` | Pines | `trees Dense` |
| `regen [--seed n]` | Regrow the forest / rebuild shoreline / new map | `regen --seed 42` |
| `script --file lines.txt [--scene set\|harbor\|traffic] [--light x] [--aspect x] [--models none\|grab3d\|high]` | Script to scene: one line per shot, "[Camera] words" | `script --file lines.txt --scene set --models grab3d` |
| `search <words> [--source grab3d\|sketchfab\|shep-model\|shep-texture\|grab3d-texture\|polyhaven-texture]` | Search; results also appear under Assets | `search barrel --source sketchfab` |
| `add <model id> [--source s] [--shot n]` | Add a model to a shot (in a set: from that shot on) | `add wine-barrel --shot 2` |
| `use <model id> [--source s] [--shot n]` | Replace the subject of a shot (harbor, traffic) | `use rain-barrel --shot 1` |
| `remove-model <model id> [--shot n]` | Take a model off (in a set: from that shot on) | `remove-model wine-barrel --shot 2` |
| `swap <object or model id> <new id> [--source s]` | Swap a model everywhere it stands | `swap campfire cauldron` |
| `import-glb <file.glb>` | Import a GLB as the subject | `import-glb model.glb` |
| `texture <id> [--source grab3d-texture\|shep-texture\|polyhaven-texture]` | Ground texture | `texture brown_mud_leaves_01` |
| `plan --file plan.json [--prompt text] [--seconds n]` | Stage 1: your plan, in the shape Groq is asked for | `plan --file plan.json` |
| `cast [--quality standard\|high]` | Stage 2: search models for every planned object | `cast --quality high` |
| `pick <object> <model id> [more ids] \| pick --file picks.json` | Stage 2: choose models, best first ("none" for no model) | `pick tent bell-tent` |
| `stage [--aspect x] [--auto]` | Stage 3: download, ground, title and shots (no narration) | `stage --auto` |
| `review [open\|close]` | Stage 4: review screen and its rows | `review close` |
| `redo-shot <shot> --file shot.json [--auto]` | Review: replace one shot with your new version | `redo-shot 3 --file shot.json` |
| `rewrite <shot> <text>` | Review: change one line (re-timed, not re-recorded) | `rewrite 1 "A new line."` |
| `export [--res 360\|720\|1080] [--cpu low\|balanced\|full]` | Stage 5: silent MP4 (approve) | `export --res 1080 --cpu full` |
| `pipeline --file all.json [--auto] [--export]` | Plan, cast, stage and review in one go | `pipeline --file all.json --auto --export` |
| `play` | Play the preview (silent) | `play` |
| `pause` | Pause | `pause` |
| `seek <seconds>` | Move the playhead | `seek 3.2` |
| `rate <0.5\|1\|1.5\|2>` | Playback speed | `rate 2` |
| `loop <on\|off>` | Loop playback | `loop off` |
| `tab <Scene\|Camera\|Captions>` | Inspector tab | `tab Camera` |
| `section <Shots\|Script\|Assets>` | Left panel | `section Assets` |
| `view <safe\|expand\|orbit\|panel> <on\|off>` | Safe areas, large preview, orbit drag, inspector | `view safe on` |
| `timeline-zoom <100..400>` | Timeline zoom | `timeline-zoom 200` |
| `flow <file.json>` | Run commands in order, stop at the first failure | `flow steps.json` |

`flow` file: `[{"command":"new","args":{"_":["Demo"]}}, {"command":"title","args":{"_":["Hello"],"shot":"1"}}]`
(`_` holds the plain words; `file` is read relative to the flow file).

**The pipeline without Groq**

1. `plan --file plan.json`, in the shape Groq is asked for:
   ```json
   {"prompt":"A quiet night camp","seconds":15,"format":"16:9",
    "plan":{"title":"Night at the Camp","mood":"calm","lighting":"Moonlight","ground":"forest",
     "objects":[{"key":"tent","name":"tent","search":"camping tent","look":"a small camping tent","size_m":2}],
     "shots":[{"line":"A small tent waits beneath the trees.","intent":"open","camera":"Wide","objects":["tent"]}]}}
   ```
   `lighting`: Daylight, Sunset, Moonlight. `ground`: forest, grass, snow, sand, rock, mud, asphalt. `camera`: Wide,
   Push in, Close-up, Overhead, Orbit. The plan gives objects the ids `o1`, `o2`, …
2. `cast` searches and lists candidates. Choose with `pick o1 bell-tent`, `pick tent dome-tent a-frame-tent`
   (best first), `pick lantern none`, or `pick --file picks.json` (`{"tent":"bell-tent"}`).
3. `stage` downloads and builds the project; `--auto` takes the first result for anything not picked.
4. `review` opens the review screen. `rewrite 1 "…"`, `swap tent bell-tent` and `redo-shot 3 --file shot.json`
   change one thing. `redo-shot` takes `{"shot":{"line":…,"intent":…,"camera":…,"objects":["o2","b"]},
   "new_objects":[{"key":"b","name":"barrel","search":"wooden barrel","look":"…","size_m":0.9}],"picks":{"b":"wine-barrel"}}`.
5. `export` renders a silent MP4 into `Desktop\Exports` and returns its path.

`pipeline --file all.json` runs 1–4 (and 5 with `--export`); the file is the plan file plus optional `"picks"` and
`"quality"`. Without picks or `--auto` it stops after `cast`. A plan not yet staged is lost if the page is reloaded.

**Several agents.** Up to 4 work at once, each named with `--agent` (or `MAKER_AGENT`). One command per agent runs at
a time; different agents run side by side, except `new`, `open`, `example`, `preset`, `template`, `undo`, `redo`,
`script`, the pipeline commands and `export`, which run alone. An agent keeps its place for 2 minutes after its last
command; `agents --release <name>` frees it sooner. They all edit one project.

## CPU use

- Preview playback redraws at 24 fps.
- The export dialog offers Low, Balanced (default) and Full: FFmpeg gets 30%, 50% or all cores, and Low and
  Balanced pause between frames. Limited encodes run at below-normal priority. `MAKER_CPU=40` caps the
  percentage for every export.
- Tests use half the cores at below-normal priority (`MAKER_TEST_CPU=1` removes the limit).

Extra tests: `python tests/voice_e2e.py` and `python tests/grab3d_e2e.py` run against local stand-ins for both
services, so they need no key or network (the voice test also covers script writing).

## Not built yet

First-person interactions, free-form road or map editing (the traffic map has one layout that varies by seed), a character animation system, image/video-to-3D,
interactive web exports, AI generation and AI-assisted revisions. AI providers are meant to plug in where
`compile()` in `director.js` produces a project: anything that returns a project passing `validate()` works.
