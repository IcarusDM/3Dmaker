# Falling Figure viewer

Double-click **Falling-Viewer.html** to run offline in a WebGL 2 browser. You can copy that single file to another machine. Keep the whole folder to edit the viewer or reuse the assets. All paths here are relative to the Viewer folder.

## Playback

- Use the clip menu or 1–3 for the falling loops and 4 for the original still. P pauses and resumes. Drag the timeline to inspect any point.
- Photo view holds the rear angle. C switches to Free flight. Click the scene to capture the mouse and use Esc to release it.
- Move with WASD, Space to rise, Shift to descend, scroll to change speed. Hold middle mouse and drag to rotate the figure in Free flight. R resets the view.
- B shows the skeleton. V toggles wireframe. H opens controls.

## Assets

- models/Falling-Animated.glb contains the full mesh, embedded material and rig, and three named clips sampled at 30 frames per second. Select an action after importing into Blender. The still pose is the default pose.
- models/Falling-Full.glb supplies the viewer's full-resolution figure. The viewer evaluates the three clips live from src/fallMotion.js.
- models/Falling-Full.blend opens in the falling pose. models/Statue-Full.blend is the neutral rig. Files without the Full suffix are the earlier lightweight versions. models/model.glb is the original input.
- previews contains the Blender renders. The blender folder holds the model preparation scripts. The full-resolution sequence is original, split, rounded, posedout, verifyhi. The lighter version uses reduce, rig, fall. Run Blender scripts from this directory with a fresh scratch workspace if recreating assets, as they write to work, models and previews.

## Editing and rebuilding

Run commands from this directory. Node.js and Python 3 are needed to rebuild. The dependencies in node_modules are included for Windows. Use npm ci to restore them from package-lock.json if needed.

- src/flight.js controls the camera, renderer, and interaction. src/viewer.html contains the layout and styles. src/fallMotion.js defines the motion and controls.
- npm run build bundles the source and embeds the model, fonts and licenses into Falling-Viewer.html.
- npm run bake samples the same poses into models/Falling-Animated.glb. Run both commands after changing motion. The animation code expects this character's rig and proportions.
- npm test runs the offline browser checks using Python Playwright and Chromium. tests/check_glb.py verifies the exported clips in Blender. tests/measure.mjs checks framing with Node.js.
