"""Generates the low-poly channel buoy (original geometry, spinning lamp) as a binary GLB.
Run from Desktop: python tools/make_buoy.py"""
import json, math, struct
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / 'Web' / 'library' / 'models' / 'channel-buoy.glb'
SIDES = 10

def band(r0, y0, r1, y1):
    """Flat-shaded tapered ring between two radii."""
    tris = []
    for i in range(SIDES):
        a, b = (2 * math.pi * k / SIDES for k in (i, i + 1))
        p = lambda r, y, t: (r * math.cos(t), y, r * math.sin(t))
        q = [p(r0, y0, a), p(r1, y1, a), p(r1, y1, b), p(r0, y0, b)]
        tris += [(q[0], q[1], q[2]), (q[0], q[2], q[3])]
    return [t for t in tris if len({*t}) == 3]

def normal(t):
    u = [t[1][i] - t[0][i] for i in range(3)]
    v = [t[2][i] - t[0][i] for i in range(3)]
    n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    length = math.hypot(*n) or 1
    return [c / length for c in n]

blob, views, accessors = bytearray(), [], []

def add(rows, kind, bounds=False):
    flat = [c for row in rows for c in (row if isinstance(row, (list, tuple)) else [row])]
    views.append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': len(flat) * 4})
    blob.extend(struct.pack(f'<{len(flat)}f', *flat))
    acc = {'bufferView': len(views) - 1, 'componentType': 5126, 'count': len(rows), 'type': kind}
    if bounds:
        cols = list(zip(*[r if isinstance(r, (list, tuple)) else [r] for r in rows]))
        acc['min'], acc['max'] = [min(c) for c in cols], [max(c) for c in cols]
    accessors.append(acc)
    return len(accessors) - 1

def mesh(tris, material):
    positions = [list(v) for t in tris for v in t]
    normals = [normal(t) for t in tris for _ in range(3)]
    return {'primitives': [{'attributes': {'POSITION': add(positions, 'VEC3', True), 'NORMAL': add(normals, 'VEC3')}, 'material': material}]}

def material(name, rgb, glow=0):
    return {'name': name, 'doubleSided': True, 'emissiveFactor': [c * glow for c in rgb],
            'pbrMetallicRoughness': {'baseColorFactor': [*rgb, 1], 'metallicFactor': 0, 'roughnessFactor': .9}}

materials = [material('red', (.62, .05, .02)), material('cream', (.95, .8, .5)), material('iron', (.025, .025, .04)), material('lamp', (1, .72, .2), .9)]
meshes = [
    mesh(band(0, -.35, .75, 0) + band(.75, 0, .62, .38) + band(.42, .72, .28, 1.25), 0),
    mesh(band(.62, .38, .42, .72) + band(.28, 1.25, 0, 1.3), 1),
    mesh(band(.05, 1.28, .05, 1.62) + band(.2, 1.62, .2, 1.67), 2),
    # The lamp is square-ish and off-centre so the spin is visible.
    mesh(band(0, 1.67, .2, 1.82) + band(.2, 1.82, 0, 2.0), 3),
]
nodes = [{'name': n, 'mesh': i} for i, n in enumerate(['hull', 'stripe', 'mast', 'lamp'])]
times = [0, 1, 2, 3, 4]
quats = [[0, math.sin(t * math.pi / 4), 0, math.cos(t * math.pi / 4)] for t in times]
ti, qi = add(times, 'SCALAR', True), add(quats, 'VEC4')
doc = {'asset': {'version': '2.0', 'generator': '3DMaker tools/make_buoy.py'}, 'scene': 0, 'scenes': [{'nodes': [0, 1, 2, 3]}],
       'nodes': nodes, 'meshes': meshes, 'materials': materials, 'buffers': [{'byteLength': len(blob)}], 'bufferViews': views,
       'accessors': accessors, 'animations': [{'name': 'spin', 'samplers': [{'input': ti, 'output': qi}],
                                               'channels': [{'sampler': 0, 'target': {'node': 3, 'path': 'rotation'}}]}]}
text = json.dumps(doc, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_bytes(struct.pack('<III', 0x46546C67, 2, 28 + len(text) + len(blob)) + struct.pack('<II', len(text), 0x4E4F534A) + text
                + struct.pack('<II', len(blob), 0x004E4942) + bytes(blob))
print(OUT, OUT.stat().st_size, 'bytes')
