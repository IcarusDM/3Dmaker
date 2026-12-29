import bpy as b,os,math
from mathutils import Vector,Matrix
path=os.path.abspath
b.ops.wm.open_mainfile(filepath=path('work/SculptRound.blend'))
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
 ('Head',(.58,-.72,-.38),(.34,-.66,.8))]:
    setbone(name,frame(-Vector(across),up))
for side,clav,arm,fore,hand,back in [
 ('.L',(-.57,.57,.59),(-.45,.64,.63),(-.265,.83,.48),(-.46,.83,.245),(-.45,-.86,.74)),
 ('.R',(.64,-.58,-.48),(.76,.03,-.65),(.88,.11,-.465),(.99,.1,-.013),(0,-1,.05))]:
    aim('Shoulder'+side,clav,(.16,-.48,.87))
    aim('UpperArm'+side,arm,back)
    aim('Forearm'+side,fore,back)
    setbone('Hand'+side,frame(hand,back) @ frame((.194 if side=='.L' else -.194,-.006,-.007),(0,0,1)).transposed())
for side,thigh,shin,foot,front in [
 ('.L',(-.45,-.53,-.72),(-.52,-.36,-.81),(-.34,.36,-.87),(.6,.84,.02)),
 ('.R',(.69,.71,.06),(.043,-.67,-.74),(.49,.43,-.76),(-.65,.74,.88))]:
    aim('Thigh'+side,thigh,front,(0,-1,0))
    j=rig.pose.bones['Shin'+side]
    r=j.parent.matrix.to_3x3() @ j.parent.bone.matrix_local.to_3x3().inverted()
    swing=(r @ (j.bone.tail_local-j.bone.head_local)).rotation_difference(screen @ Vector(shin))
    setbone(j.name,screen @ swing.to_matrix() @ r)
    for part in ['Foot','Toes']:
        j=rig.pose.bones[part+side]
        j.rotation_quaternion=(j.bone.matrix_local.to_3x3().inverted() @ Matrix.Rotation(math.radians((47 if side=='.L' else 22) if part=='Foot' else -11),3,'X') @ j.bone.matrix_local.to_3x3()).to_quaternion()
        b.context.view_layer.update()
def roll(label,axis,degrees):
    j=rig.pose.bones[label]
    mat=j.bone.matrix_local.to_3x3()
    q=(mat.inverted() @ Matrix.Rotation(math.radians(degrees),3,axis) @ mat).to_quaternion()
    j.rotation_quaternion=j.rotation_quaternion @ q
for s,side in [(1,'.L'),(-1,'.R')]:
    angle=rig.pose.bones['Hand'+side].rotation_quaternion.to_swing_twist('Y')[1]
    rig.pose.bones['ForearmTwist'+side].rotation_quaternion=Matrix.Rotation(angle*.56,3,'Y').to_quaternion()
    for digit,spread,curl in [('Index',17,4),('Middle',5,7),('Ring',-5,10),('Little',-17,14)]:
        roll('Palm'+digit+side,'Z',-s*spread*.4)
        roll(digit+'1'+side,'Z',-s*spread*.6)
        for n,fraction in enumerate([.5,.4,.22],1):
            roll(digit+str(n)+side,'Y',s*curl*fraction*(1.58 if s==1 else .79))
    roll('Thumb1'+side,'Y',s*(3 if s==1 else 10))
    roll('Thumb1'+side,'Z',-s*(19 if s==1 else 12))
    roll('Thumb2'+side,'Z',-s*3)
    roll('Thumb3'+side,'Y',s*6)
    roll('Midfoot'+side,'X',3)
    roll('Foot'+side,'Y',-s*5)
    roll('Heel'+side,'X',2)
    for i,digit in enumerate(['BigToe','SecondToe','ThirdToe','FourthToe','LittleToe']):
        roll(digit+'1'+side,'Z',s*(2.5-1.25*i))
        roll(digit+'1'+side,'X',(-3 if s==1 else 1)+i*1.5)
        roll(digit+'2'+side,'X',-3+i*1.7)
b.context.view_layer.update()
target=Vector((-.142,.0,.975))
scene.world=b.data.worlds.new('Charcoal')
scene.world.color=(.049,.046,.052)
scene.render.engine='CYCLES'
scene.cycles.samples=6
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
cam.data.ortho_scale=1.93
for xyz,power,size in [((0,1,-1),3,2),((2,.65,3.4),203,1.05),((-2,1.6,2.5),61,1.35),((1,-2,2.6),115,1.4)]:
    b.ops.object.light_add(type='AREA',location=xyz)
    light=b.context.object
    light.data.energy=power
    light.data.color=(1,.905,.8)
    light.data.shape='DISK'
    light.data.size=size
    light.rotation_euler=(target-light.location).to_track_quat('-Z','Y').to_euler()
scene.render.image_settings.file_format='PNG'
b.ops.object.select_all(action='DESELECT')
rig.select_set(True)
b.context.view_layer.objects.active=rig
scene.frame_start=1
scene.frame_end=250
for j in rig.pose.bones:
    j.keyframe_insert(data_path='rotation_quaternion',frame=1,group=j.name)
action=rig.animation_data.action
action.name='Falling • Full Resolution'
action.asset_mark()
action.use_fake_user=True
scene.frame_set(1)
b.context.view_layer.update()
assert len(rig.pose.bones)==87
print('Rig bones',len(rig.pose.bones),len(obj.data.polygons))
assert len(obj.data.polygons)==670068
assert any(im.packed_file and im.size[0]==4096 for im in b.data.images)
for ob in scene.objects:
    if ob.type in ['LIGHT','CAMERA']: ob.hide_set(True)
rig.data.display_type='STICK'
rig.show_in_front=True
for area in b.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_perspective='CAMERA'
        v.region_3d.view_camera_zoom=10
        v.overlay.show_overlays=False
        v.shading.color_type='TEXTURE'
        v.shading.show_cavity=True
        v.shading.cavity_type='WORLD'
        v.shading.light='STUDIO'
scene.render.resolution_x=scene.render.resolution_y=2048
scene.cycles.samples=22
scene.render.filepath='//Falling-Full.png'
b.ops.object.mode_set(mode='POSE')
b.ops.pose.select_all(action='DESELECT')
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=path('models/Falling-Full.blend'),compress=True)
b.ops.object.mode_set(mode='OBJECT')
b.context.preferences.filepaths.save_version=0
import json,struct
with open('work/SculptRound.glb','rb') as src:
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
with open('models/Falling-Full.glb','wb') as out:
    out.write(struct.pack('<4sIIII',magic,version,20+len(doc)+len(buf),len(doc),kind))
    out.write(doc)
    out.write(buf)
from mathutils import Vector
def coords(o):
    m=o.evaluated_get(b.context.evaluated_depsgraph_get())
    return [m.matrix_world @ v.co for v in m.data.vertices]
source=coords(obj)
import numpy as np
np.save('work/posedcoords.npy',np.asarray(source))
scene.render.filepath=path('previews/Falling-Full.png')
b.ops.render.render(write_still=True)

