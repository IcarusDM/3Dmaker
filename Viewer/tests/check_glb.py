import bpy
import os
import numpy as np

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath("models/Falling-Animated.glb"),guess_original_bind_pose=True)
scene=bpy.context.scene
arm=next(o for o in scene.objects if o.type=="ARMATURE")
mesh=next(o for o in scene.objects if o.type=="MESH")
assert len(arm.data.bones)==87
assert len(mesh.data.polygons)==670068
tracks=arm.animation_data.nla_tracks
print([tr.name for tr in tracks])
assert len(tracks)==3
arm.animation_data.action=None
def sample(frame):
    scene.frame_set(frame)
    target=mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return np.array([target.data.vertices[i].co[:] for i in range(0,len(target.data.vertices),101)])
for clip in tracks:
    for other in tracks:other.mute=other!=clip
    strip=clip.strips[0]
    start,end=int(strip.frame_start),int(strip.frame_end)
    base=sample(start)
    delta=np.max(np.abs(sample((start+end)//2)-base))
    seam=np.max(np.abs(sample(end)-base))
    print(clip.name,start,end,delta,seam)
    assert delta>.02 and seam<.0001

