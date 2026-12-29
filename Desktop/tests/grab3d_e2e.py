"""Grab3D integration and CPU limit check against a fake local Grab3D (no network needed).
Run from Desktop after `npm run build`: python tests/grab3d_e2e.py"""
import json, os, subprocess, sys, time, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from harness import DESKTOP, ART, launch, watch

PORT, MOCK = 4430, 4431
OUT = ART / 'grab3d' / time.strftime('%Y%m%d-%H%M%S')
GLB = (DESKTOP.parent / 'Web' / 'library' / 'models' / 'channel-buoy.glb').read_bytes()
THUMB = (DESKTOP.parent / 'Web' / 'library' / 'previews' / 'pine.png').read_bytes()
hits, results = [], []

def check(name, ok, detail=''):
    results.append(bool(ok))
    print(('PASS ' if ok else 'FAIL ') + name + (f'  [{detail}]' if detail else ''), flush=True)

def model(slug, name, url=None):
    return {'slug': slug, 'name': {'en': name}, 'tags': [name.lower(), 'stylized'], 'category': 'props', 'license': 'CC0-1.0',
            'page': f'https://grab3d.com/models/{slug}/', 'origin': {'aiContent': False},
            'media': {'thumbnailSmall': f'http://127.0.0.1:{MOCK}/m/{slug}.webp'},
            'files': [{'format': 'glb', 'variant': 'full', 'bytes': len(GLB), 'url': url or f'http://127.0.0.1:{MOCK}/dl/{slug}.glb'}]}

class Grab(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        hits.append(self.path)
        if self.path == '/api/v1/models.json':
            body = json.dumps({'models': [model('wooden-barrel', 'Wooden Barrel'), model('treasure-chest', 'Treasure Chest'),
                                          model('sail-boat', 'Sail Boat'), model('evil-crate', 'Evil Crate', 'http://example.invalid/x.glb')]}).encode()
        else:
            body = THUMB if self.path.startswith('/m/') else GLB
        self.send_response(200)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

def until(page, js, seconds=90):
    end = time.time() + seconds
    while not page.evaluate(js):
        if time.time() > end:
            raise TimeoutError(js)
        time.sleep(.2)

def state(page):
    until(page, "document.querySelector('#saved span').textContent==='Saved locally'")
    return page.evaluate("""()=>new Promise(ok=>{const r=indexedDB.open('3DMaker-Studio',1)
      r.onsuccess=()=>{const g=r.result.transaction('studio').objectStore('studio').get('last');g.onsuccess=()=>{r.result.close();ok(g.result)}}})""")

def ffmpeg_process(server):
    query = ("Get-CimInstance Win32_Process -Filter \"Name='ffmpeg.exe' and ParentProcessId=" + str(server) + "\""
             " | ForEach-Object { \"$($_.Priority)|$($_.CommandLine)\" }")
    return subprocess.run(['powershell', '-NoProfile', '-Command', query], capture_output=True, text=True).stdout.strip()

OUT.mkdir(parents=True)
mock = ThreadingHTTPServer(('127.0.0.1', MOCK), Grab)
Thread(target=mock.serve_forever, daemon=True).start()
env = dict(os.environ, MAKER_PORT=str(PORT), MAKER_DATA=str(OUT), GRAB3D_BASE=f'http://127.0.0.1:{MOCK}')
proc = subprocess.Popen(['node', 'server.mjs'], cwd=DESKTOP, env=env)
url = f'http://127.0.0.1:{PORT}/'
try:
    for _ in range(100):
        try:
            urllib.request.urlopen(url + 'api/status', timeout=1); break
        except OSError:
            time.sleep(.1)
    with sync_playwright() as p:
        browser = launch(p)
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        errors = watch(page)
        page.goto(url)
        page.wait_for_selector('#wait', state='hidden', timeout=90000)
        page.click('#director')
        page.select_option('#sceneType', 'harbor')
        page.fill('#script', '[Wide] A wooden barrel floats past the boat.\n[Wide] Milo spots an old chest.\n[Wide] The boat sails on.')
        page.check('#useGrab')
        page.click('#accept')
        page.wait_for_selector('#modal', state='hidden', timeout=90000)
        s = state(page)
        check('generation adds matching models', [x.get('prop') for x in s['shots']] == ['wooden-barrel', 'treasure-chest', None], str([x.get('prop') for x in s['shots']]))
        check('the scene\'s own things are not duplicated', 'sail-boat' not in json.dumps(list(s['props'])))
        check('models are embedded with licence and source', all(v['data'].startswith('data:model/gltf-binary') and v['license'] == 'CC0-1.0' and v['source'] for v in s['props'].values()))
        check('downloads are cached with provenance', (OUT / 'Library' / 'grab3d' / 'wooden-barrel.json').exists())
        time.sleep(2)
        page.locator('.shot').first.click()
        page.locator('#frame').screenshot(path=OUT / 'harbor-prop.png')
        with_prop = page.locator('#frame').screenshot()
        page.click('#dropProp')
        check('prop can be removed', 'prop' not in state(page)['shots'][0] and page.locator('#frame').screenshot() != with_prop)
        page.click('#undo')

        page.locator('#sections button', has_text='Assets').click()
        page.fill('#grabQuery', 'crate')
        page.click('#grabForm button')
        page.wait_for_selector('text=No matching models.')
        check('off-site download links are dropped', page.locator('.grab').count() == 0)
        page.fill('#grabQuery', 'barrel')
        page.click('#grabForm button')
        page.wait_for_selector('.grab')
        until(page, "[...document.querySelectorAll('.grab img')].every(i=>i.complete&&i.naturalWidth>0)")
        page.screenshot(path=OUT / 'search.png')
        page.locator('.shot, #sections button', has_text='Shots').first.click()
        page.locator('.shot').nth(2).click()
        page.locator('#sections button', has_text='Assets').click()
        page.locator('.grab [data-use=prop]').first.click()
        until(page, "!!document.getElementById('dropProp')")
        check('search result can be added to a shot', state(page)['shots'][2]['prop'] == 'wooden-barrel')
        check('index is downloaded once', hits.count('/api/v1/models.json') == 1 and hits.count('/dl/wooden-barrel.glb') == 1, str(hits))

        page.locator('#sections button', has_text='Shots').click()
        page.click('#director')
        page.select_option('#sceneType', 'traffic')
        page.fill('#script', '[Tracking] A wooden barrel sits by the road.\n[Overhead] Traffic crawls.')
        page.check('#useGrab')
        page.click('#accept')
        page.wait_for_selector('#modal', state='hidden', timeout=90000)
        time.sleep(2)
        page.locator('.shot').first.click()
        page.locator('#frame').screenshot(path=OUT / 'traffic-prop.png')
        check('traffic shots take props too', state(page)['shots'][0].get('prop') == 'wooden-barrel')

        page.click('#export')
        page.select_option('#res', '640')
        page.select_option('#cpu', 'low')
        page.click('#accept')
        seen = ''
        end = time.time() + 600
        last = 0
        while time.time() < end and not page.locator('#done').count():
            seen = seen or ffmpeg_process(proc.pid)
            if time.time() - last > 15:
                last = time.time()
                print('     export:', page.evaluate("[document.getElementById('status')?.textContent,document.getElementById('toast').textContent]"), flush=True)
            if not page.locator('#modal').is_visible():
                break
        expected = max(1, int(os.cpu_count() * .3))
        check('low CPU export limits FFmpeg threads', f'-threads {expected} ' in seen, seen[:200])
        check('limited FFmpeg runs below normal priority', seen.split('|')[0] == '6', seen.split('|')[0])
        check('export with props finishes', page.locator('#done').count() == 1)
        check('no page errors', not errors, '; '.join(errors))
        browser.close()
finally:
    proc.terminate(); proc.wait(); mock.shutdown()
print(f'\n{sum(results)}/{len(results)} checks passed · artifacts in {OUT}')
sys.exit(0 if all(results) else 1)
