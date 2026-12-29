"""Voiceover and script-writing check against fake local EasyVoice and Groq APIs (no keys or network needed).
Run from Desktop after `npm run build`: python tests/voice_e2e.py"""
import array, io, json, math, os, re, struct, subprocess, sys, time, urllib.request, wave
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from harness import DESKTOP, ART, launch, watch

PORT, MOCK = 4420, 4421
OUT = ART / 'voice' / time.strftime('%Y%m%d-%H%M%S')
SECRET = 'test-key-not-real'
VOICEKEY = 'ev_test-key-not-real'
LONG = ('The launch keeps going past the point, ' * 6)[:214].rstrip(' ,') + '.'
SCRIPT = f'[Wide] The harbor wakes at dawn.\n[Tracking] {LONG}'
seen = {'speech': [], 'transcriptions': 0, 'limited': False, 'spoken': []}
results = []

def check(name, ok, detail=''):
    results.append(bool(ok))
    print(('PASS ' if ok else 'FAIL ') + name + (f'  [{detail}]' if detail else ''), flush=True)

def tone(seconds, rate=24000):
    buffer = io.BytesIO()
    with wave.open(buffer, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
        w.writeframes(b''.join(struct.pack('<h', int(14000 * math.sin(2 * math.pi * 1000 * i / rate))) for i in range(int(seconds * rate))))
    data = bytearray(buffer.getvalue())
    data[4:8] = data[40:44] = b'\xff\xff\xff\xff'   # streamed WAVs can declare unknown lengths
    return bytes(data)

class Groq(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def reply(self, status, body, kind='application/json', headers={}):
        self.send_response(status)
        for k, v in {'Content-Type': kind, 'Content-Length': str(len(body)), **headers}.items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)
    def do_GET(self):   # Groq key check
        ok = self.headers['Authorization'] in ('Bearer ' + SECRET, 'Bearer imported-' + SECRET)
        self.reply(200 if ok else 401, b'{}')
    def do_POST(self):
        body = self.rfile.read(int(self.headers['Content-Length']))
        expected = (VOICEKEY, 'ev_imported-' + SECRET) if self.path == '/audio/speech' else (SECRET, 'imported-' + SECRET)
        if self.headers['Authorization'] not in ['Bearer ' + k for k in expected]:
            return self.reply(401, b'{"error":{"message":"Invalid API Key"}}')
        if self.path == '/chat/completions':
            seen['chat'] = json.loads(body)
            content = json.dumps({'lines': [{'camera': 'Wide', 'text': 'A campfire burns.'}, {'camera': 'Close-up', 'text': 'A frog watches.'}]})
            return self.reply(200, json.dumps({'choices': [{'message': {'content': content}}]}).encode())
        if self.path == '/audio/speech':
            if json.loads(body)['input'] == 'Ok':
                return self.reply(200, tone(.3), 'audio/wav')
            request = json.loads(body)
            if not seen['limited']:
                seen['limited'] = True
                return self.reply(429, b'{"error":{"message":"slow down"}}', headers={'Retry-After': '1'})
            seen['speech'].append(request)
            words = request['input'].split()
            seen['spoken'] += words
            return self.reply(200, tone(.3 * len(words) + .2), 'audio/wav')
        seen['transcriptions'] += 1
        assert b'timestamp_granularities[]' in body and b'verbose_json' in body
        # A long pause after the first word, and one word heard differently.
        words, seen['spoken'] = seen['spoken'], []
        out = [{'word': 'harbour' if w == 'harbor' else w, 'start': 0 if i == 0 else .6 + .28 * i, 'end': .25 if i == 0 else .85 + .28 * i} for i, w in enumerate(words)]
        self.reply(200, json.dumps({'text': ' '.join(words), 'words': out}).encode())

def until(page, js, seconds=60):
    end = time.time() + seconds
    while not page.evaluate(js):
        if time.time() > end:
            raise TimeoutError(js)
        time.sleep(.2)

def state(page):
    until(page, "document.querySelector('#saved span').textContent==='Saved locally'")
    return page.evaluate("""()=>new Promise(ok=>{const r=indexedDB.open('3DMaker-Studio',1)
      r.onsuccess=()=>{const g=r.result.transaction('studio').objectStore('studio').get('last');g.onsuccess=()=>{r.result.close();ok(g.result)}}})""")

def goertzel(samples, rate, hz):
    k, s1, s2 = 2 * math.cos(2 * math.pi * hz / rate), 0, 0
    for x in samples:
        s1, s2 = x + k * s1 - s2, s1
    return math.sqrt(max(0, s1 * s1 + s2 * s2 - k * s1 * s2)) / max(1, len(samples))

def serve(key):
    env = dict(os.environ, EASYVOICE_BASE_URL=f'http://127.0.0.1:{MOCK}', EASYVOICE_API_KEY=key.replace(SECRET, VOICEKEY) if key == SECRET else key, EASYVOICE_KEY_FILE=str(OUT / 'easyvoice.key'), MAKER_PORT=str(PORT), MAKER_DATA=str(OUT), GROQ_BASE_URL=f'http://127.0.0.1:{MOCK}', GROQ_API_KEY=SECRET, GROQ_KEY_FILE=str(OUT / 'groq.key'))
    proc = subprocess.Popen(['node', 'server.mjs'], cwd=DESKTOP, env=env)
    url = f'http://127.0.0.1:{PORT}/'
    for _ in range(100):
        try:
            urllib.request.urlopen(url + 'api/status', timeout=1); break
        except OSError:
            time.sleep(.1)
    return proc, url

def open_captions(page, url):
    page.goto(url)
    page.wait_for_selector('#wait', state='hidden', timeout=90000)
    page.locator('#tabs button', has_text='Captions').click()

OUT.mkdir(parents=True)
mock = ThreadingHTTPServer(('127.0.0.1', MOCK), Groq)
Thread(target=mock.serve_forever, daemon=True).start()
proc, url = serve(SECRET)
try:
    with sync_playwright() as p:
        browser = launch(p)
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        errors = watch(page)
        page.goto(url)
        page.wait_for_selector('#wait', state='hidden', timeout=90000)
        page.click('#director'); page.fill('#script', SCRIPT); page.click('#accept')
        page.wait_for_selector('#modal', state='hidden', timeout=60000)
        before = state(page)
        page.locator('#tabs button', has_text='Captions').click()
        page.select_option('#voiceName', 'bm_daniel')
        page.select_option('#voiceStyle', 'warm')
        page.click('#voiceAll')
        page.wait_for_selector('#modal', state='hidden', timeout=90000)
        s = state(page)
        shots = s['shots']
        check('every shot gets a voice', all('voice' in x for x in shots), page.locator('#toast').inner_text())
        check('rate limit was retried', seen['limited'])
        check('one speech request per line', len(seen['speech']) == 2, str(len(seen['speech'])))
        check('voice and tone are sent to EasyVoice', all(r['voice'] == 'bm_daniel' and r['ev_tone'] == 'warm' and r['response_format'] == 'wav' for r in seen['speech']))
        first = shots[0]['voice']
        check('one time per caption word', len(first['words']) == len(shots[0]['line'].split()) and first['synced'])
        check('timing comes from the transcript', abs(first['words'][2][0] - 1.16) < .01, str(first['words']))
        check('misheard word is placed between its neighbours', first['words'][0][1] <= first['words'][1][0] <= first['words'][2][0])
        check('shots stretch to fit the voice', all(x['duration'] >= x['voice']['duration'] + .2 for x in shots))
        check('key never reaches the project', SECRET not in json.dumps(s))
        used = len(seen['speech'])
        page.click('#voiceAll')
        page.wait_for_selector('#modal', state='hidden', timeout=60000)
        check('unchanged lines come from the cache', len(seen['speech']) == used)

        page.locator('.shot').first.click()
        # t=0.7s: the transcript says word 1; spreading words evenly would highlight word 0.
        strip = page.locator('#strip').bounding_box()
        total = sum(x['duration'] for x in state(page)['shots'])
        page.mouse.click(strip['x'] + strip['width'] * 1.45 / total, strip['y'] + 10)
        page.locator('#frame').screenshot(path=OUT / 'highlight.png')
        page.locator('#timeline').screenshot(path=OUT / 'timeline.png')

        field = page.locator('#properties textarea')
        field.fill('A different line now.'); field.evaluate('e => e.blur()')
        check('editing a caption mutes its old voice', 'muted' in page.locator('#properties').inner_text())
        page.click('#undo')
        check('undo restores the voiced caption', 'word timing from the audio' in page.locator('#properties').inner_text())

        page.click('#save'); page.wait_for_selector('#toast:not([hidden])')
        saved = next((OUT / 'Projects').glob('*.maker'))
        kept = json.loads(saved.read_text(encoding='utf-8'))
        check('saved project carries its audio', len(kept['clips']) == 2 and all(v.startswith('data:audio/wav;base64,') for v in kept['clips'].values()))
        page.reload(); page.wait_for_selector('#wait', state='hidden', timeout=90000)
        check('reload keeps the voiceover', all('voice' in x for x in state(page)['shots']))

        page.click('#export'); page.select_option('#res', '640'); page.click('#accept')
        page.wait_for_selector('#done', timeout=600000)
        video = page.locator('#done').inner_text(); page.click('#cancel')
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-vn', '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
        audio = array.array('h', raw)
        part = lambda a, b: goertzel(audio[int(a * 16000):int(b * 16000)], 16000, 1000)
        start2 = kept['shots'][0]['duration']
        inside, gap = part(.5, 1.2), part(start2 - .25, start2 - .05)
        check('exported MP4 has the voice in shot 1', inside > 10 * max(gap, 1), f'{inside:.0f} vs {gap:.0f}')
        check('exported MP4 has the voice in shot 2', part(start2 + .5, start2 + 1.2) > 10 * max(gap, 1))
        check('no page errors', not errors, '; '.join(errors))
        browser.close()

        # Wrong key: the message from Groq is shown, and nothing changes.
        proc.terminate(); proc.wait()
        proc, url = serve('wrong-key')
        browser = launch(p)
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        open_captions(page, url)
        page.click('#voiceOne')
        page.wait_for_selector('#toast:not([hidden])', timeout=60000)
        check('a rejected key is reported', 'Invalid API Key' in page.locator('#toast').inner_text(), page.locator('#toast').inner_text())
        page.wait_for_selector('#toast', state='hidden', timeout=30000)
        def import_key(value):
            page.click('#voiceKey')
            page.fill('#apiKey', value)
            page.click('#accept')
        import_key('wrong-key-wrong-key-wrong')
        page.wait_for_selector('#toast:not([hidden])')
        check('importing a bad key is refused', 'rejected' in page.locator('#toast').inner_text() and not (OUT / 'easyvoice.key').exists())
        page.click('#cancel')
        import_key('ev_imported-' + SECRET)
        page.wait_for_selector('#modal', state='hidden', timeout=30000)
        status = urllib.request.urlopen(url + 'api/status').read().decode()
        check('imported key is saved and overrides the environment', (OUT / 'easyvoice.key').read_text().strip() == 'ev_imported-' + SECRET and '"imported"' in status)
        check('key is never sent back', SECRET not in status and SECRET not in page.content())
        page.click('#director'); page.select_option('#sceneType', 'set')
        page.fill('#aiPrompt', 'a quiet night'); page.click('#aiWrite')
        until(page, "document.getElementById('script').value.startsWith('[Wide] A campfire burns.')")
        check('Groq writes the script into the box', seen['chat']['response_format']['json_schema']['strict'] and 'a quiet night' in seen['chat']['messages'][1]['content'])
        page.click('#aiRevise')
        until(page, "!document.getElementById('aiRevise').disabled")
        check('revising sends the current script', 'Current script' in seen['chat']['messages'][1]['content'])
        page.click('#cancel')
        browser.close()
finally:
    proc.terminate(); proc.wait(); mock.shutdown()
print(f'\n{sum(results)}/{len(results)} checks passed · artifacts in {OUT}')
sys.exit(0 if all(results) else 1)
