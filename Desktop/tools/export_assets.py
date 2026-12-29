"""Exports the procedural models to Web/library/models (GLB) with preview PNGs.
Run from Desktop: python tools/export_assets.py [name ...]   (no names = all)"""
import base64, subprocess, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

DESKTOP = Path(__file__).resolve().parent.parent
LIBRARY = DESKTOP.parent / 'Web' / 'library'
sys.path.insert(0, str(DESKTOP / 'tests'))
from harness import launch, watch

with tempfile.TemporaryDirectory() as temp:
    bundle = Path(temp) / 'assets.js'
    subprocess.run(f'npx esbuild tools/export-assets.js --bundle --outfile="{bundle}" --log-level=warning', shell=True, cwd=DESKTOP, check=True)
    with sync_playwright() as p:
        browser = launch(p)
        page = browser.new_page()
        errors = watch(page)
        page.set_content('<body></body>')
        page.add_script_tag(path=str(bundle))
        NAMES = ['launch-with-pilot', 'pilot-milo', 'lighthouse', 'pine', 'traffic-van', 'traffic-pickup', 'traffic-sedan',
                 'traffic-bus', 'traffic-truck', 'traffic-tractor', 'farmhouse']
        for name in sys.argv[1:] or NAMES:
            if name != 'channel-buoy':   # the buoy GLB comes from make_buoy.py; only the others are built here
                asset = page.evaluate('n => make(n)', name)
                (LIBRARY / 'models' / f'{name}.glb').write_bytes(base64.b64decode(asset['glb']))
                (LIBRARY / 'previews' / f'{name}.png').write_bytes(base64.b64decode(asset['preview'].split(',', 1)[1]))
                print(name, (LIBRARY / 'models' / f'{name}.glb').stat().st_size, 'bytes')
        browser.close()
        if errors:
            sys.exit(str(errors))
