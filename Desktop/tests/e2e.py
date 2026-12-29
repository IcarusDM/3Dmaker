"""End-to-end check of the editor in Chromium. Run from Desktop after `npm run build`:
python tests/e2e.py   (artifacts are kept in tests/artifacts)"""
import array, json, subprocess, sys, time, urllib.error, urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from harness import DESKTOP, server, launch, watch, ART, PORT

WEB = DESKTOP.parent / 'Web'
SCRIPT = """[Wide] The harbor wakes at dawn.
Milo starts to steer the little launch.
[Below water] The rudder cuts through the current.
[Overhead] Their route bends around the island.
The beacon fades into the night."""
results = []

def check(name, ok, detail=''):
    results.append((name, bool(ok)))
    print(('PASS ' if ok else 'FAIL ') + name + (f'  [{detail}]' if detail else ''), flush=True)

def until(page, js, seconds=60):
    # Polls with evaluate(): wait_for_function needs eval, which the server's CSP blocks.
    end = time.time() + seconds
    while not page.evaluate(js):
        if time.time() > end:
            raise TimeoutError(js)
        time.sleep(.2)

def state(page):
    """The project as autosaved in the browser, after pending writes finish."""
    until(page, "document.querySelector('#saved span').textContent==='Saved locally'")
    return page.evaluate("""()=>new Promise((ok,no)=>{const r=indexedDB.open('3DMaker-Studio',1)
      r.onsuccess=()=>{const g=r.result.transaction('studio').objectStore('studio').get('last');g.onsuccess=()=>{r.result.close();ok(g.result)};g.onerror=()=>no(g.error)}})""")

def commit(locator, value):
    locator.fill(str(value))
    locator.evaluate('e => e.blur()')   # text fields fire "change" on blur
    time.sleep(.15)

def menu(page, anchor, label):
    page.click(anchor)
    page.locator('#menu button', has_text=label).click()

def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-show_entries',
                          'format=duration:stream=codec_type,codec_name,width,height,pix_fmt,nb_read_frames,r_frame_rate',
                          '-of', 'json', str(path)], capture_output=True, text=True, check=True).stdout
    info = json.loads(out)
    streams = {s['codec_type']: s for s in info['streams']}
    return streams, float(info['format'].get('duration', 0))

def peak(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-vn', '-f', 's16le', '-ac', '1', '-'], capture_output=True, check=True).stdout
    return max(map(abs, array.array('h', raw)), default=0) / 32767

def sheet(video, out, seconds, width):
    frames = max(1, int(seconds * 24 / 8))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(video), '-vf', f'select=not(mod(n\\,{frames})),scale={width}:-1,tile=4x2',
                    '-frames:v', '1', str(out)], check=True)

def export(page, size, label):
    page.click('#export')
    page.select_option('#res', str(size))
    started = time.time()
    page.click('#accept')
    page.wait_for_selector('#done', timeout=900000)
    path = page.locator('#done').inner_text()
    page.click('#cancel')
    print(f'     {label}: exported in {time.time() - started:.0f}s -> {path}')
    return path

def verify(path, label, width, height, seconds, sound=True):
    streams, length = probe(path)
    v = streams.get('video', {})
    check(f'{label} is H.264 yuv420p {width}x{height}', (v.get('codec_name'), v.get('pix_fmt'), v.get('width'), v.get('height')) == ('h264', 'yuv420p', width, height), str(v))
    check(f'{label} has every frame at 24 fps', v.get('r_frame_rate') == '24/1' and int(v.get('nb_read_frames', 0)) == round(seconds * 24), f"{v.get('nb_read_frames')} frames, {length:.2f}s")
    if sound:
        level = peak(path)
        check(f'{label} has audible AAC audio', streams.get('audio', {}).get('codec_name') == 'aac' and level > .05, f'peak {level:.2f}')
    else:
        check(f'{label} has no audio stream', 'audio' not in streams)

def editor_flow(p, url):
    browser = launch(p)
    page = browser.new_page(viewport={'width': 1440, 'height': 900}, accept_downloads=True)
    errors = watch(page)
    page.goto(url)
    page.wait_for_selector('#wait', state='hidden', timeout=90000)
    check('editor starts', state(page) is None or state(page)['title'])

    # Script -> storyboard
    presets_before = len(list((ART / 'Library' / 'presets').glob('*.json')))
    page.click('#director')
    page.fill('#script', SCRIPT)
    page.select_option('#lighting', 'Daylight')
    page.click('#accept')
    page.wait_for_selector('#modal', state='hidden', timeout=60000)
    s = state(page)
    check('script becomes 5 shots', len(s['shots']) == 5)
    check('camera cues and keywords pick cameras', [x['camera'] for x in s['shots']] == ['Wide', 'Tracking', 'Below water', 'Overhead', 'Beacon'], str([x['camera'] for x in s['shots']]))
    check('"night" line gets a fade', s['shots'][4]['transition'] == 'Fade')
    presets = list((ART / 'Library' / 'presets').glob('*.json'))
    check('generated preset stored with recipe', len(presets) == presets_before + 1 and 'rule-based' in json.loads(sorted(presets)[-1].read_text())['recipe']['generator'])

    # Shot edits, each followed by undo/redo where it matters
    commit(page.locator('[data-key=name]'), 'Dawn <b>harbor</b>')
    check('shot rename is stored and escaped', state(page)['shots'][0]['name'] == 'Dawn <b>harbor</b>' and page.locator('.shot strong b').count() == 0)
    commit(page.locator('[data-key=duration]'), 2.5)
    check('duration edit updates total', state(page)['shots'][0]['duration'] == 2.5)
    old = state(page)['shots'][0]['duration']
    page.click('#undo')
    undone = state(page)['shots'][0]['duration']
    page.click('#redo')
    check('undo then redo', undone != old and state(page)['shots'][0]['duration'] == old, f'{undone} -> {old}')

    page.click('#add')
    page.fill('#newName', 'Inserted')
    page.select_option('#newCamera', 'Close-up')
    page.click('#accept')
    s = state(page)
    check('add shot dialog inserts after selection', len(s['shots']) == 6 and s['shots'][1]['name'] == 'Inserted' and s['shots'][1]['camera'] == 'Close-up')
    page.click('#down')
    check('move shot down', state(page)['shots'][2]['name'] == 'Inserted')
    page.click('#remove')
    check('delete shot', len(state(page)['shots']) == 5)
    page.click('#copy')
    check('duplicate shot', len(state(page)['shots']) == 6)
    page.click('#undo')

    page.locator('.shot').nth(1).click()
    length = state(page)['shots'][1]['duration']
    strip = page.locator('#strip').bounding_box()
    total = sum(x['duration'] for x in state(page)['shots'])
    start = state(page)['shots'][0]['duration']
    page.mouse.click(strip['x'] + strip['width'] * (start + length / 2) / total, strip['y'] + 10)
    page.click('#scissors')
    parts = state(page)['shots'][1:3]
    check('split at playhead keeps duration and path', abs(sum(x['duration'] for x in parts) - length) < 1e-6 and
          abs((parts[0]['x'] + parts[0]['travel'] / 2) - (parts[1]['x'] - parts[1]['travel'] / 2)) < 1e-6)
    page.click('#undo')

    # Camera edits
    page.locator('.shot').first.click()
    page.locator('#tabs button', has_text='Camera').click()
    before = page.locator('#frame').screenshot()
    commit(page.locator('[data-key=zoom]'), 1.4)
    commit(page.locator('[data-key=pan]'), 25)
    shot = state(page)['shots'][0]
    check('camera zoom and orbit edit the shot', shot['zoom'] == 1.4 and shot['pan'] == 25)
    check('camera edit changes the picture', page.locator('#frame').screenshot() != before)
    page.click('#orbit')
    box = page.locator('#frame').bounding_box()
    page.mouse.move(box['x'] + 200, box['y'] + 150)
    page.mouse.down()
    page.mouse.move(box['x'] + 260, box['y'] + 150, steps=4)
    page.mouse.up()
    check('drag orbits the camera', state(page)['shots'][0]['pan'] > 40)
    page.click('#undo')
    check('one undo reverts the whole drag', state(page)['shots'][0]['pan'] == 25)
    page.click('#orbit')

    # Captions and audio
    page.locator('#tabs button', has_text='Captions').click()
    commit(page.locator('#properties textarea'), 'Morning light reaches the harbor.')
    page.locator('[data-key=captions]').click()
    check('caption text and visibility', state(page)['shots'][0]['line'].startswith('Morning') and state(page)['shots'][0]['captions'] is False)
    page.locator('[data-key=captions]').click()
    page.click('#audioTrack')
    check('audio track toggles', state(page)['sound'] is False)
    page.click('#audioTrack')

    # Playback
    page.click('#back')
    page.click('#play')
    time.sleep(2)
    page.click('#play')
    check('playback advances the clock', page.locator('#now').inner_text() != '00:00.00', page.locator('#now').inner_text())

    # Save, change, reopen
    page.click('#save')
    page.wait_for_selector('#toast:not([hidden])')
    saved = page.locator('#toast').inner_text().split('· ', 1)[1]
    original = state(page)
    check('project file written', json.loads(open(saved, encoding='utf-8').read())['shots'] == original['shots'], saved)
    menu(page, '#project', 'Load example')
    check('example replaces the edit', state(page)['title'] == 'The Last Crossing')
    menu(page, '#project', 'Open saved project')
    page.select_option('#stored', saved.replace('\\', '/').rsplit('/', 1)[1])
    page.click('#accept')
    page.wait_for_selector('#modal', state='hidden')
    check('saved project reopens identically', state(page)['shots'] == original['shots'])
    with page.expect_download() as dl:
        menu(page, '#project', 'Download project')
    download = ART / 'downloaded.maker'
    dl.value.save_as(download)
    menu(page, '#project', 'Load example')
    page.set_input_files('#openFile', str(download))
    time.sleep(.5)
    check('downloaded project opens from file', state(page)['shots'] == original['shots'])
    page.reload()
    page.wait_for_selector('#wait', state='hidden', timeout=90000)
    check('reload restores the last project', state(page)['shots'] == original['shots'])
    bad = ART / 'bad.maker'
    bad.write_text(json.dumps({**original, 'model': {'name': 'x', 'data': 'https://example.invalid/x.glb'}}))
    page.set_input_files('#openFile', str(bad))
    time.sleep(.5)
    check('project pointing at a remote model is rejected', 'model' not in state(page))

    # Export 16:9
    total = sum(x['duration'] for x in original['shots'])
    wide = export(page, 1920, '16:9 1080p')
    verify(wide, '16:9 export', 1920, 1080, total)
    sheet(wide, ART / 'sheet-16x9.png', total, 480)

    # GLB import, then 9:16 export
    page.locator('.shot').first.click()
    before = page.locator('#frame').screenshot()
    page.set_input_files('#glb', str(WEB / 'library' / 'models' / 'channel-buoy.glb'))
    until(page, "document.querySelector('[data-key=subject]')?.value==='Imported'")
    time.sleep(1)
    s = state(page)
    check('GLB import adds the model to the shot', s['model']['name'] == 'channel-buoy.glb' and s['shots'][0]['subject'] == 'Imported')
    page.locator('#frame').screenshot(path=ART / 'glb.png')
    check('imported model is visible', (ART / 'glb.png').read_bytes() != before)
    page.click('#undo')
    check('undo removes the import', 'model' not in state(page))
    page.click('#redo')
    menu(page, '#aspect', '9:16')
    check('aspect switches to 9:16', state(page)['aspect'] == '9:16')
    box = page.locator('#frame').bounding_box()
    check('preview frame is portrait', abs(box['width'] / box['height'] - 9 / 16) < .01)
    tall = export(page, 1280, '9:16 720p')
    verify(tall, '9:16 export', 720, 1280, total)
    sheet(tall, ART / 'sheet-9x16.png', total, 270)
    page.click('#save')
    page.wait_for_selector('#toast:not([hidden])')

    # Silent export and cancel
    page.click('#audioTrack')
    silent = export(page, 640, '9:16 silent draft')
    verify(silent, 'silent export', 360, 640, total, sound=False)
    page.click('#export')
    page.click('#accept')
    until(page, "document.getElementById('status')?.textContent.startsWith('Rendering')")
    page.click('#cancel')
    page.wait_for_selector('#modal', state='hidden', timeout=30000)
    check('export can be cancelled', 'cancelled' in page.locator('#toast').inner_text())
    # Library catalog, overlays
    page.locator('#sections button', has_text='Assets').click()
    page.locator('[data-library="template.dawn-crossing.v1"]').click()
    until(page, "document.getElementById('name').textContent==='Dawn Crossing'")
    s = state(page)
    check('library template loads with overlays', s['shots'][0]['title'] and s['shots'][2]['callout'])
    page.locator('#sections button', has_text='Assets').click()
    page.locator('[data-library="model.lighthouse.v1"]').click()
    until(page, "document.querySelector('[data-key=subject]')?.value==='Imported'")
    check('library model loads', state(page)['model']['name'] == 'lighthouse.glb')
    page.click('#undo')
    page.locator('#sections button', has_text='Shots').click()
    page.locator('.shot').nth(2).click()
    page.locator('#tabs button', has_text='Captions').click()
    with_callout = page.locator('#frame').screenshot()
    page.locator('#frame').screenshot(path=ART / 'overlay-callout.png')
    commit(page.locator('[data-key=callout]'), '')
    check('callout is drawn on the frame', page.locator('#frame').screenshot() != with_callout)
    page.click('#undo')
    page.locator('.shot').first.click()
    page.locator('#frame').screenshot(path=ART / 'overlay-title.png')
    check('no page or console errors', not errors, '; '.join(errors))
    browser.close()

ROAD = (WEB / 'library' / 'scripts' / 'orchard-shortcut.txt').read_text(encoding='utf-8').strip()
ROAD_CAMERAS = ['Tracking', 'Overhead', 'Roadside', 'Route map', 'Tracking', 'Overhead', 'Destination']

def map_checks():
    """The generated road map stays usable for any seed."""
    js = """import {roadMap,sample} from './src/roadmap.js'
    const bad=[]
    for(let s=0;s<200;s++){
      const m=roadMap(s),end=sample(m.route,m.route.total)
      let last=-1
      for(let a=0;a<=1;a+=.05){const d=m.metres(a);if(!(d>last))bad.push(s+': route goes backwards');last=d}
      if(Math.hypot(end.x-m.gate[0],end.z-m.gate[1])>.5)bad.push(s+': route misses the house')
      const turn=sample(m.route,m.metres(.4))
      if(Math.hypot(turn.x-m.jx,turn.z-m.jz)>3)bad.push(s+': turn-off is not at the junction')
      if(m.turnAt<60)bad.push(s+': no room for the queue')
    }
    console.log(JSON.stringify([bad.slice(0,5),JSON.stringify(roadMap(7).route.points)===JSON.stringify(roadMap(7).route.points),roadMap(7).jx!==roadMap(8).jx]))"""
    out = subprocess.run(['node', '--input-type=module', '-e', js], cwd=DESKTOP, capture_output=True, text=True, check=True).stdout
    bad, stable, varies = json.loads(out)
    check('road map is valid for 200 seeds', not bad, '; '.join(bad))
    check('road map is repeatable and varies by seed', stable and varies)

def traffic_flow(p, url):
    browser = launch(p)
    page = browser.new_page(viewport={'width': 1440, 'height': 900}, accept_downloads=True)
    errors = watch(page)
    page.goto(url)
    page.wait_for_selector('#wait', state='hidden', timeout=90000)
    frame = lambda: page.locator('#frame').screenshot()

    # Script -> traffic project
    page.click('#director')
    page.select_option('#sceneType', 'traffic')
    check('planner is labeled as not AI', 'not AI' in page.locator('#modal').inner_text())
    page.fill('#script', ROAD)
    page.select_option('#format', '16:9')
    page.click('#accept')
    page.wait_for_selector('#modal', state='hidden', timeout=60000)
    s = state(page)
    shots = s['shots']
    check('script becomes a traffic project', s['scene'] == 'traffic' and len(shots) == 7)
    check('traffic cameras follow the words', [x['camera'] for x in shots] == ROAD_CAMERAS, str([x['camera'] for x in shots]))
    places = [x['at'] for x in shots]
    check('hero advances along the route', places == sorted(places) and places[0] < .2 and places[-1] > .9, str(places))
    check('followers turn off once the story says so', [x['follow'] for x in shots] == [False] * 4 + [True] * 3)

    # Editing
    page.locator('.shot').nth(3).click()
    with_route = frame()
    frame_path = ART / 'traffic-route-map.png'
    page.locator('#frame').screenshot(path=frame_path)
    page.locator('[data-key=route]').click()
    check('route highlight toggles on the map', state(page)['shots'][3]['route'] is False and frame() != with_route)
    page.click('#undo')
    page.locator('.shot').nth(5).click()
    before = frame()
    commit(page.locator('[data-key=at]'), .6)
    check('route position moves the vehicle', state(page)['shots'][5]['at'] == .6 and frame() != before)
    page.click('#undo')
    before = frame()
    page.select_option('[data-key=subject]', 'Bus')
    check('hero vehicle can be changed', state(page)['shots'][5]['subject'] == 'Bus' and frame() != before)
    page.click('#undo')
    seed_before, before = state(page)['seed'], frame()
    page.click('#regen')
    check('new map is generated', state(page)['seed'] != seed_before and frame() != before)
    page.click('#undo')
    check('undo restores the old map', state(page)['seed'] == seed_before)
    part = state(page)['shots'][5]
    start = sum(x['duration'] for x in state(page)['shots'][:5])
    total = sum(x['duration'] for x in state(page)['shots'])
    strip = page.locator('#strip').bounding_box()
    page.mouse.click(strip['x'] + strip['width'] * (start + part['duration'] / 2) / total, strip['y'] + 10)
    page.click('#scissors')
    a, b = state(page)['shots'][5:7]
    check('split keeps the route continuous', abs((a['at'] + a['travel'] / 2) - (b['at'] - b['travel'] / 2)) < 1e-6 and abs(a['duration'] + b['duration'] - part['duration']) < 1e-6)
    page.click('#undo')
    page.locator('.shot').first.click()
    page.locator('#tabs button', has_text='Captions').click()
    commit(page.locator('#properties textarea'), 'Highway 9 was completely stuck.')
    check('traffic caption edits', state(page)['shots'][0]['line'] == 'Highway 9 was completely stuck.')

    # Save and reopen
    page.click('#save')
    page.wait_for_selector('#toast:not([hidden])')
    saved = page.locator('#toast').inner_text().split('· ', 1)[1]
    original = state(page)
    menu(page, '#project', 'Load example')
    check('boat example still loads after traffic', 'scene' not in state(page) and state(page)['title'] == 'The Last Crossing')
    menu(page, '#project', 'Open saved project')
    page.select_option('#stored', saved.replace('\\', '/').rsplit('/', 1)[1])
    page.click('#accept')
    page.wait_for_selector('#modal', state='hidden')
    check('traffic project reopens identically', state(page) == original)
    page.reload()
    page.wait_for_selector('#wait', state='hidden', timeout=90000)
    check('reload restores the traffic project', state(page) == original)
    bad = ART / 'bad-traffic.maker'
    bad.write_text(json.dumps({**original, 'title': 'Bad', 'scene': 'space'}))
    page.set_input_files('#openFile', str(bad))
    time.sleep(.5)
    check('unknown scene type is rejected', state(page)['title'] == original['title'])

    # Exports
    total = sum(x['duration'] for x in original['shots'])
    wide = export(page, 1280, 'traffic 16:9 720p')
    verify(wide, 'traffic 16:9 export', 1280, 720, total)
    sheet(wide, ART / 'traffic-16x9.png', total, 480)
    menu(page, '#aspect', '9:16')
    tall = export(page, 640, 'traffic 9:16 360p')
    verify(tall, 'traffic 9:16 export', 360, 640, total)
    sheet(tall, ART / 'traffic-9x16.png', total, 270)

    # Library
    page.locator('#sections button', has_text='Assets').click()
    page.locator('[data-library="model.traffic-bus.v1"]').click()
    until(page, "document.querySelector('[data-key=subject]')?.value==='Imported'")
    check('library vehicle loads as the hero', state(page)['model']['name'] == 'traffic-bus.glb')
    page.locator('#sections button', has_text='Assets').click()
    page.locator('[data-library="template.orchard-shortcut.v1"]').click()
    until(page, "document.getElementById('name').textContent==='The Orchard Shortcut'")
    check('traffic template loads', state(page)['scene'] == 'traffic')
    check('no page or console errors in the traffic scene', not errors, '; '.join(errors))
    browser.close()

def static_flow(p):
    """The deployable build: plain static hosting, no API."""
    class Quiet(SimpleHTTPRequestHandler):
        def log_message(self, *args): pass
    httpd = ThreadingHTTPServer(('127.0.0.1', PORT + 1), partial(Quiet, directory=str(WEB)))
    Thread(target=httpd.serve_forever, daemon=True).start()
    browser = launch(p)
    page = browser.new_page(viewport={'width': 1280, 'height': 800}, accept_downloads=True)
    errors = watch(page)
    page.goto(f'http://127.0.0.1:{PORT + 1}/')
    page.wait_for_selector('#wait', state='hidden', timeout=90000)
    check('static web build starts', page.locator('.shot').count() == 4)
    menu(page, '#project', 'Load traffic example')
    check('static web build shows the traffic scene', page.locator('.shot').count() == 7)
    menu(page, '#project', 'Load example')
    page.click('#project')
    check('static build hides desktop-only menu items', page.locator('#menu button', has_text='saved project').count() == 0)
    page.keyboard.press('Escape')
    page.mouse.click(5, 400)
    for _ in range(3):
        page.click('#remove')
    page.click('#export')
    page.select_option('#res', '640')
    with page.expect_download(timeout=180000) as dl:
        page.click('#accept')
    out = ART / ('web-recording.' + dl.value.suggested_filename.rsplit('.', 1)[1])
    dl.value.save_as(out)
    streams, _ = probe(out)
    frames = int(streams.get('video', {}).get('nb_read_frames', 0))
    check('static web records a video with audio', streams.get('video', {}).get('width') == 640 and 'audio' in streams and frames > 1, f'{out.name}, {frames} frames')
    unexpected = [e for e in errors if 'api/status' not in e]
    check('static build has no unexpected errors', not unexpected, '; '.join(unexpected))
    browser.close()
    httpd.shutdown()

def server_checks(url):
    def status(path, data=None, headers={}):
        try:
            return urllib.request.urlopen(urllib.request.Request(url + path, data=data, headers=headers), timeout=10).status
        except urllib.error.HTTPError as e:
            return e.code
    check('foreign Host is refused', status('api/status', headers={'Host': 'evil.example'}) == 403)
    check('cross-origin POST is refused', status('api/save', b'{}', {'Origin': 'https://evil.example'}) == 403)
    check('path traversal is refused', status('..%2FDesktop%2Fpackage.json') in (403, 404) and status('api/projects/..%2F..%2Fpackage.json') in (403, 404))
    check('invalid project is refused', status('api/save', b'{"version":1}') == 400)

map_checks()
with sync_playwright() as p:
    with server() as url:
        server_checks(url)
        editor_flow(p, url)
        traffic_flow(p, url)
    static_flow(p)
failed = [n for n, ok in results if not ok]
print(f'\n{len(results) - len(failed)}/{len(results)} checks passed')
sys.exit(1 if failed else 0)
