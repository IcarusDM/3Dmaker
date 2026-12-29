import bpy as b
import os
b.ops.wm.read_factory_settings(use_empty=True)
b.ops.import_scene.gltf(filepath=r'models/model.glb')
obj=b.context.object
print(obj.matrix_world,len(obj.data.vertices),len(obj.data.polygons))
b.ops.object.mode_set(mode='EDIT')
b.ops.mesh.select_all(action='SELECT')
b.ops.mesh.remove_doubles(threshold=.0000001)
b.ops.object.mode_set(mode='OBJECT')
print(len(obj.data.vertices),len(obj.data.polygons))
assert len(obj.data.polygons)==665374
b.ops.object.shade_smooth()
for im in b.data.images:
    print(im.name,im.size[:],bool(im.packed_file))
    if not im.packed_file and im.source=='FILE':im.pack()
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('work/hi.blend'))

