import bpy,os
b=bpy
b.ops.wm.read_factory_settings(use_empty=True)
b.ops.import_scene.gltf(filepath=r'models/model.glb')
obj=b.context.object
b.ops.object.mode_set(mode='EDIT')
b.ops.mesh.select_all(action='SELECT')
b.ops.mesh.remove_doubles(threshold=.000001)
b.ops.object.mode_set(mode='OBJECT')
mod=obj.modifiers.new('Game mesh','DECIMATE')
mod.ratio=48000/len(obj.data.polygons)
mod.use_collapse_triangulate=True
b.ops.object.modifier_apply(modifier=mod.name)
print(len(obj.data.vertices),len(obj.data.polygons))
b.ops.object.shade_smooth()
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('work/base.blend'))

