from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
    shell=next((Path(os.environ['LOCALAPPDATA'])/'ms-playwright').glob('chromium_headless_shell-*/chrome-headless-shell-win64/chrome-headless-shell.exe'))
    b=p.chromium.launch(executable_path=shell,args=['--enable-unsafe-swiftshader'])
    page=b.new_page(viewport={'width':960,'height':540})
    page.on('pageerror',lambda e:print('error',e.stack))
    page.on('console',lambda m:print(m.text[:650]))
    page.set_content('<style>body{margin:0}</style><canvas></canvas>')
    page.add_script_tag(path='Desktop/tests/temp.js')
    for i,mode in enumerate(['Wide','Tracking','Below water','Beacon','Overhead','Close-up']):
        page.evaluate('(m)=>draw(m)',mode)
        page.screenshot(path=f'Desktop/tests/camera{i}.png')
    b.close()
