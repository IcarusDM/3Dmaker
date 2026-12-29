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
