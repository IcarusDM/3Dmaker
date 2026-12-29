import bpy as b,os,numpy as np
from mathutils import Vector
path=os.path.abspath
b.ops.wm.open_mainfile(filepath=path('models/Falling-Full.blend'))
rig=next(o for o in b.context.scene.objects if o.type=='ARMATURE')
obj=next(o for o in b.context.scene.objects if o.type=='MESH')
scene=b.context.scene
print('Rig',len(rig.pose.bones),rig.animation_data.action.name,obj.data.name)
assert len(rig.pose.bones)==87
assert len(obj.data.polygons)==670068
assert all(v.groups and len(v.groups)<=4 and abs(sum(g.weight for g in v.groups)-1)<.0001 for v in obj.data.vertices)
assert any(im.packed_file and im.size[0]==4096 for im in b.data.images)
b.context.preferences.filepaths.save_version=0
def coords(o):
    m=o.evaluated_get(b.context.evaluated_depsgraph_get())
    return [m.matrix_world @ v.co for v in m.data.vertices]

source=coords(obj)
assert np.max(abs(np.asarray(source)-np.load('work/posedcoords.npy')))<.00002
if rig.mode=='POSE':b.ops.object.mode_set(mode='OBJECT')
rig.animation_data.action=None
for j in rig.pose.bones:j.matrix_basis.identity()
for j in rig.pose.bones:j.rotation_quaternion=(1,0,0,0)
scene.frame_set(1)
b.context.view_layer.update()
assert max((v.co-p).length for v,p in zip(obj.data.vertices,coords(obj)))<.0001
scene.camera.data.ortho_scale=2.24
scene.camera.location=Vector((0,-5,.9))
scene.camera.rotation_euler=(Vector((0,0,.9))-scene.camera.location).to_track_quat('-Z','Y').to_euler()
scene.render.filepath='//Statue-Full.png'
rig.select_set(True)
b.context.view_layer.objects.active=rig
b.ops.object.mode_set(mode='POSE')
for area in b.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.overlay.show_overlays=True
        v.overlay.show_floor=False
        v.overlay.show_axis_x=False
        v.overlay.show_axis_y=False
b.ops.wm.save_as_mainfile(filepath=path('models/Statue-Full.blend'),compress=True)
b.ops.object.mode_set(mode='OBJECT')
prior=set(scene.objects)
b.ops.import_scene.gltf(filepath=path('models/Falling-Full.glb'),guess_original_bind_pose=True)
copy=next(o for o in scene.objects if o not in prior and o.type=='MESH')
b.context.view_layer.update()
from mathutils.kdtree import KDTree
tree=KDTree(len(source))
for i,v in enumerate(source):tree.insert(v,i)
tree.balance()
print('GLB check',len(source),len(coords(copy)),max(tree.find(v)[2] for v in coords(copy)))

assert max(tree.find(v)[2] for v in coords(copy))<.0001
print('PASS')

