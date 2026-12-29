import bpy as b,os,math
from mathutils import Vector,Matrix
path=os.path.abspath
b.ops.wm.open_mainfile(filepath=path('models/Statue.blend'))
rig=next(o for o in b.context.scene.objects if o.type=='ARMATURE')
obj=next(o for o in b.context.scene.objects if o.type=='MESH')
scene=b.context.scene
def frame(a,c):
    a=Vector(a).normalized()
    f=Vector(c).cross(a).normalized()
    return Matrix((a,f,a.cross(f))).transposed()
screen=Matrix(((-1,0,0),(0,-1,0),(0,0,1)))
def setbone(name,r):
    j=rig.pose.bones[name]
    parent=j.parent
    original=parent.matrix.to_3x3() @ parent.bone.matrix_local.to_3x3().inverted()
    j.rotation_quaternion=(j.bone.matrix_local.to_3x3().inverted() @ original.inverted() @ screen @ r @ j.bone.matrix_local.to_3x3()).to_quaternion()
    b.context.view_layer.update()
    if name=='Hips':print('desired',screen @ r,'actual',j.matrix.to_3x3() @ j.bone.matrix_local.to_3x3().inverted(), 'parent',original)
def aim(name,direction,normal,axis=(0,0,1)):
    j=rig.pose.bones[name]
    setbone(name,frame(direction,normal) @ frame(j.bone.tail_local-j.bone.head_local,axis).transposed())
for name,across,up in [
 ('Hips',(.88,-.43,-.21),(0,-.42,.91)),
 ('Spine',(.79,-.5,-.29),(-.07,-.52,.85)),
 ('Chest',(.69,-.58,-.42),(.04,-.54,.86)),
 ('UpperChest',(.58,-.64,-.51),(.2,-.56,.84)),
 ('Neck',(.62,-.55,-.55),(.3,-.52,.84)),
 ('Head',(.63,-.68,-.38),(.37,-.64,.77))]:
    setbone(name,frame(-Vector(across),up))
for side,clav,arm,fore,hand,back in [
 ('.L',(-.57,.57,.59),(-.45,.64,.63),(-.28,.8,.55),(-.54,.81,.18),(-.6,-.75,.54)),
 ('.R',(.64,-.58,-.48),(.75,.03,-.65),(.9,.12,-.41),(.98,.13,-.025),(0,-1,.05))]:
    aim('Shoulder'+side,clav,(.16,-.48,.87))
    aim('UpperArm'+side,arm,back)
    aim('Forearm'+side,fore,back)
    aim('Hand'+side,hand,back)
for side,thigh,shin,foot,front in [
 ('.L',(-.45,-.53,-.72),(-.52,-.36,-.81),(-.34,.36,-.87),(.6,.84,.02)),
 ('.R',(.69,.71,.06),(.04,-.68,-.73),(.49,.43,-.76),(-.65,.74,.88))]:
    aim('Thigh'+side,thigh,front,(0,-1,0))
    j=rig.pose.bones['Shin'+side]
    r=j.parent.matrix.to_3x3() @ j.parent.bone.matrix_local.to_3x3().inverted()
    swing=(r @ (j.bone.tail_local-j.bone.head_local)).rotation_difference(screen @ Vector(shin))
    setbone(j.name,screen @ swing.to_matrix() @ r)
    for part in ['Foot','Toes']:
        j=rig.pose.bones[part+side]
        j.rotation_quaternion=(j.bone.matrix_local.to_3x3().inverted() @ Matrix.Rotation(math.radians((46 if side=='.L' else 32) if part=='Foot' else -11),3,'X') @ j.bone.matrix_local.to_3x3()).to_quaternion()
        b.context.view_layer.update()
for j in rig.pose.bones:
    q=j.rotation_quaternion
    print(j.name,round(math.degrees(q.angle)),tuple(round(c,2) for c in q.axis))
for n in ['Hips','Head','Thigh.L','Thigh.R']:
    j=rig.pose.bones[n]
    print(n,j.matrix.to_3x3() @ j.bone.matrix_local.to_3x3().inverted())
print(rig.matrix_world)
for j in rig.pose.bones: print(j.name,*(round(c,2) for c in j.head), 'front',tuple(round(c,2) for c in (j.matrix.to_3x3() @ j.bone.matrix_local.to_3x3().inverted() @ Vector((0,-1,0)))))
target=Vector((-.135,.0,.967))
scene.world=b.data.worlds.new('Charcoal')
scene.world.color=(.049,.046,.052)
scene.render.engine='CYCLES'
scene.cycles.samples=4
scene.cycles.max_bounces=2
scene.cycles.use_denoising=True
scene.render.resolution_x=scene.render.resolution_y=680
scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX'
b.ops.object.camera_add(location=target+Vector((0,5,0)))
cam=b.context.object
scene.camera=cam
cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO'
cam.data.ortho_scale=1.92
for xyz,power,size in [((0,1,-1),3,2),((2,.65,3.4),203,1.05),((-2,1.6,2.5),61,1.35),((1,-2,2.6),115,1.4)]:
    b.ops.object.light_add(type='AREA',location=xyz)
    light=b.context.object
    light.data.energy=power
    light.data.color=(1,.905,.8)
    light.data.shape='DISK'
    light.data.size=size
    light.rotation_euler=(target-light.location).to_track_quat('-Z','Y').to_euler()
for v in obj.data.vertices:
    x,y,z=v.co
    if .148<x<.19 and -.018<y<.038 and z<.05: print('sole',round(x,3),round(y,3),round(z,3),round(v.normal.z,2))
b.ops.object.select_all(action='DESELECT')
rig.select_set(True)
b.context.view_layer.objects.active=rig
scene.frame_start=1
scene.frame_end=1
for j in rig.pose.bones:
    j.keyframe_insert(data_path='rotation_quaternion',frame=1,group=j.name)
action=rig.animation_data.action
action.name='Falling Greek Figure'
action.asset_mark()
action.use_fake_user=True
scene.frame_set(1)
b.context.view_layer.update()
obj.select_set(True)
b.context.preferences.filepaths.save_version=0
import json,struct
with open('models/Statue.glb','rb') as src:
    magic,version,length,n,kind=struct.unpack('<4sIIII',src.read(20))
    gltf=json.loads(src.read(n))
    buf=src.read()
from mathutils import Quaternion
rotations={}
for node in reversed(gltf['nodes']):
    p=rig.pose.bones.get(node['name'])
    if p and p.parent:
        x,y,z,w=node.get('rotation',[0,0,0,1])
        bind=rotations.get(p.parent.name,Quaternion((1,0,0,0)))[0] if p.parent.name in rotations else Quaternion((1,0,0,0))
        bind=bind @ Quaternion((w,x,-z,y))
        world=(p.matrix @ p.bone.matrix_local.inverted()).to_quaternion() @ bind
        rotations[p.name]=(bind,world)
        q=rotations[p.parent.name][1].inverted() @ world if p.parent.name in rotations else world
        node['rotation']=[q.x,q.z,-q.y,q.w]
doc=json.dumps(gltf,separators=(',',':')).encode()
doc+=b' '*(-len(doc)%4)
with open('models/Falling.glb','wb') as out:
    out.write(struct.pack('<4sIIII',magic,version,20+len(doc)+len(buf),len(doc),kind))
    out.write(doc)
    out.write(buf)
from mathutils import Vector
def coords(o):
    m=o.evaluated_get(b.context.evaluated_depsgraph_get())
    return [m.matrix_world @ v.co for v in m.data.vertices]
source=coords(obj)
scene.render.resolution_x=scene.render.resolution_y=1440
scene.cycles.samples=16
scene.render.image_settings.file_format='PNG'
scene.render.filepath='//Falling.png'
obj.select_set(False)
rig.show_in_front=False
rig.data.display_type='STICK'
for area in b.context.screen.areas:
    if area.type=='VIEW_3D':
        area.spaces.active.region_3d.view_perspective='CAMERA'
        area.spaces.active.region_3d.view_camera_zoom=8
        area.spaces.active.overlay.show_overlays=False
        area.spaces.active.shading.color_type='TEXTURE'
b.ops.object.mode_set(mode='POSE')
b.ops.wm.save_as_mainfile(filepath=path('models/Falling.blend'),compress=True)
b.ops.object.mode_set(mode='OBJECT')
import numpy as np
np.save('work/expected.npy',np.array(source))
prior=set(scene.objects)
b.ops.import_scene.gltf(filepath=path('models/Falling.glb'),guess_original_bind_pose=True)
copy=next(o for o in scene.objects if o not in prior and o.type=='MESH')
b.context.view_layer.update()
from mathutils.kdtree import KDTree
tree=KDTree(len(source))
for i,v in enumerate(source):tree.insert(v,i)
tree.balance()
print('GLB check',len(source),len(coords(copy)),max(tree.find(v)[2] for v in coords(copy)))
for o in set(scene.objects)-prior:
    b.data.objects.remove(o,do_unlink=True)
scene.render.filepath=path('previews/Falling.png')
b.ops.render.render(write_still=True)

