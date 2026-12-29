import bpy as b,bmesh,os
from mathutils import Vector
path=os.path.abspath
b.ops.wm.open_mainfile(filepath=path('work/hi.blend'))
obj=b.context.object
bm=bmesh.new()
bm.from_mesh(obj.data)
uv=bm.loops.layers.uv.active
for s in (1,-1):
    for limit,root in [(.016,.859),(.038,.857),(.0625,.851)]:
        def local(v):
            return s*v.co.x>root-.012 and abs(v.co.y-limit)<.009 and v.co.z>.4
        edges=[e for e in bm.edges if any(local(v) for v in e.verts)]
        faces={f for e in edges for f in e.link_faces}
        geom=list(faces)+list({e for f in faces for e in f.edges})+list({v for f in faces for v in f.verts})
        cut=bmesh.ops.bisect_plane(bm,geom=geom,dist=.000001,plane_co=(0,limit,0),plane_no=(0,1,0))['geom_cut']
        cut=[e for e in cut if isinstance(e,bmesh.types.BMEdge) and s*(e.verts[0].co.x+e.verts[1].co.x)/2>root]
        print('cut',s,limit,len(cut))
        assert len({v for e in cut for v in e.verts})==len(cut)+1
        bmesh.ops.split_edges(bm,edges=cut)
        borders=[e for e in bm.edges if e.is_boundary and all(abs(v.co.y-limit)<.000003 and s*v.co.x>root-.008 for v in e.verts)]
        print('border',len(borders))
        assert len(borders)==2*len(cut)
        for sign in (1,-1):
            half=[e for e in borders if (e.link_faces[0].calc_center_median().y-limit)*sign>0]
            vs={v for e in half for v in e.verts}
            assert len(half)==len(cut)
            sample=half[len(half)//2].link_faces[0].loops[0][uv].uv.copy()
            ends=[v for v in vs if sum(1 for e in v.link_edges if e.is_boundary)==2 and any(e not in half and e.is_boundary for e in v.link_edges)]
            assert len(ends)==2
            for v in vs:
                if v not in ends:v.co.y+=sign*.0008*min(1,max(0,(s*v.co.x-root)/.022))
            edge=bm.edges.get(ends) or bm.edges.new(ends)
            result=bmesh.ops.triangle_fill(bm,edges=half+[edge],use_beauty=True)
            for f in result['geom']:
                if isinstance(f,bmesh.types.BMFace):
                    f.smooth=True
                    for loop in f.loops:loop[uv].uv=sample
print('boundary',sum(e.is_boundary for e in bm.edges),'non manifold',sum(not e.is_manifold for e in bm.edges))
bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>3])
bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
bm.to_mesh(obj.data)
print(len(obj.data.polygons))
bm.free()
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=path('work/split.blend'))

