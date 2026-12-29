from pathlib import Path
from base64 import b64encode

root=Path(__file__).resolve().parent.parent
src=root/'src'
deps=root/'node_modules'
def data(p):
    return b64encode(p.read_bytes()).decode()

html=(src/'viewer.html').read_text('utf-8')
js=(src/'viewer.bundle.js').read_text('utf-8').replace('</script','<\\/script')
html=html.replace('FONT_DATA',data(deps/'@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2'))
html=html.replace('SCRIPT_DATA',js).replace('MESH_DATA',data(root/'models/Falling-Full.glb'))
for licensefile in [deps/'three/LICENSE',deps/'@fontsource-variable/dm-sans/LICENSE']:
    html+='\n<!--\n'+licensefile.read_text('utf-8')+'\n-->\n'
(root/'Falling-Viewer.html').write_text(html,encoding='utf-8')
