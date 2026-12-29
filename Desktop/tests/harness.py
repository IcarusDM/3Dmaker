# Shared test helpers. Test data is written to tests/artifacts (kept), not to the user's Projects.
import os, subprocess, time, urllib.request
from contextlib import contextmanager
from pathlib import Path

DESKTOP = Path(__file__).resolve().parent.parent
ART = DESKTOP / 'tests' / 'artifacts'
PORT = 4399

@contextmanager
def server():
    ART.mkdir(exist_ok=True)
    env = dict(os.environ, MAKER_PORT=str(PORT), MAKER_DATA=str(ART))
    proc = subprocess.Popen(['node', 'server.mjs'], cwd=DESKTOP, env=env)
    url = f'http://127.0.0.1:{PORT}/'
    try:
        for _ in range(100):
            try:
                urllib.request.urlopen(url + 'api/status', timeout=1)
                break
            except OSError:
                time.sleep(.1)
        if proc.poll() is not None:
            raise RuntimeError('server did not start')
        yield url
    finally:
        proc.terminate()
        proc.wait()

def limit_cpu(share=float(os.environ.get('MAKER_TEST_CPU', '.5'))):
    """Software rendering would use every core. Restrict this process (children inherit) and lower its priority."""
    if os.name != 'nt' or share >= 1:
        return
    import ctypes
    kernel = ctypes.windll.kernel32
    kernel.GetCurrentProcess.restype = ctypes.c_void_p
    handle = ctypes.c_void_p(kernel.GetCurrentProcess())
    kernel.SetProcessAffinityMask(handle, ctypes.c_size_t((1 << max(1, int(os.cpu_count() * share))) - 1))
    kernel.SetPriorityClass(handle, 0x4000)   # below normal

limit_cpu()

def launch(p):
    args = ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required']
    shells = sorted((Path(os.environ['LOCALAPPDATA']) / 'ms-playwright').glob('chromium_headless_shell-*/chrome-headless-shell-win64/chrome-headless-shell.exe'))
    # Prefer Playwright's headless shell; fall back to installed Chrome.
    if shells:
        return p.chromium.launch(executable_path=shells[-1], args=args)
    return p.chromium.launch(channel='chrome', args=args)

def watch(page):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: m.type == 'error' and errors.append(m.text + ' ' + str(m.location.get('url', ''))))
    return errors
