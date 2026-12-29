# Quick launch check: starts the server, opens the editor, prints errors, saves a screenshot.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from harness import server, launch, watch, ART

with server() as url, sync_playwright() as p:
    browser = launch(p)
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    errors = watch(page)
    page.goto(url)
    page.wait_for_selector('#wait', state='hidden', timeout=60000)
    page.screenshot(path=ART / 'editor.png')
    print('renderer:', page.evaluate("""()=>{const g=document.getElementById('view').getContext('webgl2');const e=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)}"""))
    browser.close()
    print('errors:', errors)
    sys.exit(1 if errors else 0)
