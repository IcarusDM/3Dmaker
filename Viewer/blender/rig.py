import bpy as b, numpy as np, os, math
from mathutils import Vector,Matrix
path=os.path.abspath
b.ops.wm.open_mainfile(filepath=path('work/base.blend'))
obj=b.context.object
obj.name='Statue'
mesh=obj.data
mesh.name='Statue_48k'
print(obj.matrix_world)
coords=np.array([v.co[:] for v in mesh.vertices])
print(coords.min(0),coords.max(0))
ground=float(coords[:,2].min())
def point(x,y,z):
    return Vector((x,-z,y-ground))
for v in mesh.vertices:
    v.co.z-=ground
arm=b.data.armatures.new('Humanoid')
rig=b.data.objects.new('Humanoid',arm)
b.context.collection.objects.link(rig)
rig.show_in_front=True
arm.display_type='OCTAHEDRAL'
b.ops.object.select_all(action='DESELECT')
rig.select_set(True)
b.context.view_layer.objects.active=rig
b.ops.object.mode_set(mode='EDIT')
def bone(name,parent,h,t):
    j=arm.edit_bones.new(name)
    j.head=point(*h)
    j.tail=point(*t)
    if parent:
        j.parent=arm.edit_bones[parent]
        j.use_connect=(j.parent.tail-j.head).length<1e-5 and parent!='Root'
    return name
bone('Root',None,(0,ground,0),(0,ground+.12,0))
hip=(0,.005,-.03)
bone('Hips','Root',hip,(0,.112,-.028))
bone('Spine','Hips',(0,.112,-.028),(0,.276,-.026))
bone('Chest','Spine',(0,.276,-.026),(0,.42,-.034))
bone('UpperChest','Chest',(0,.42,-.034),(0,.56,-.044))
bone('Neck','UpperChest',(0,.56,-.044),(0,.65,-.04))
bone('Head','Neck',(0,.65,-.04),(0,.85,-.04))
for s,side in [(1,'.L'),(-1,'.R')]:
    shoulder=(s*.214,.504,-.046)
    elbow=(s*.45,.494,-.058)
    wrist=(s*.712,.502,-.046)
    bone('Shoulder'+side,'UpperChest',(s*.034,.519,-.026),shoulder)
    bone('UpperArm'+side,'Shoulder'+side,shoulder,elbow)
    bone('Forearm'+side,'UpperArm'+side,elbow,wrist)
    bone('Hand'+side,'Forearm'+side,wrist,(s*.906,.495,-.04))
    thigh=(s*.096,.001,-.033)
    knee=(s*.137,-.406,-.021)
    ankle=(s*.169,-.756,-.044)
    ball=(s*.18,-.851,.087)
    bone('Thigh'+side,'Hips',thigh,knee)
    bone('Shin'+side,'Thigh'+side,knee,ankle)
    bone('Foot'+side,'Shin'+side,ankle,ball)
    bone('Toes'+side,'Foot'+side,ball,(s*.185,-.859,.16))
b.ops.object.mode_set(mode='OBJECT')
names=[j.name for j in arm.bones]
weights=np.zeros((len(coords),len(names)))
x,depth,y=coords.T
z=-depth
u=abs(x)
def smooth(a,lo,hi):
    t=np.clip((a-lo)/(hi-lo),0,1)
    return t*t*(3-2*t)
def put(name,w):
    weights[:,names.index(name)]=w
leg=smooth(y-.30*(.11-u).clip(0),.09,-.127)
neck=smooth(y-.26*u,.517,.606)
head=smooth(y+.27*z,.58,.665)
shoulder_band=smooth(y,.346,.45)*smooth(y,.61,.549)
arms=smooth(u+.32*(y-.49)-.22*np.maximum(z+.004,0),.134,.278)*shoulder_band
collar=smooth(u,.026,.166)*smooth(y,.37,.56)*smooth(y,.619,.561)*(1-arms)
body=(1-arms-collar)*(1-neck)*(1-leg)
spine=smooth(y,.031,.176)
chest=smooth(y,.184,.35)
upper=smooth(y,.324,.49)
put('Hips',body*(1-spine))
put('Spine',body*spine*(1-chest))
put('Chest',body*chest*(1-upper))
put('UpperChest',body*chest*upper)
put('Neck',neck*(1-head))
put('Head',neck*head)
fore=smooth(u-.28*(z+.056),.386,.516)
hand=smooth(u,.667,.754)
shin=smooth(y-.29*(z+.02),-.322,-.49)
foot=smooth(y,-.696,-.807)
toe=smooth(z,.046,.13)
for s,side in [(1,'.L'),(-1,'.R')]:
    region=(x*s>0)
    put('Shoulder'+side,region*collar)
    put('UpperArm'+side,region*arms*(1-fore))
    put('Forearm'+side,region*arms*fore*(1-hand))
    put('Hand'+side,region*arms*hand)
    split=smooth(s*x,-.043,.043)
    split=np.where(y<-.12,region,split)
    put('Thigh'+side,split*leg*(1-shin))
    put('Shin'+side,split*leg*shin*(1-foot))
    put('Foot'+side,split*leg*foot*(1-toe))
    put('Toes'+side,split*leg*foot*toe)
edges=np.array([e.vertices[:] for e in mesh.edges])
src,dst=np.concatenate([edges,edges[:,::-1]]).T
degree=np.bincount(src)[:,None]
for _ in range(5):
    neighbors=np.zeros_like(weights)
    np.add.at(neighbors,src,weights[dst])
    weights=.55*weights+.45*neighbors/degree
idx=np.argsort(weights)[:,:-4]
np.put_along_axis(weights,idx,0,axis=1)
weights[weights<.001]=0
weights/=weights.sum(1,keepdims=True)
assert np.isfinite(weights).all()
for name,w in zip(names,weights.T):
    group=obj.vertex_groups.new(name=name)
    for i in np.flatnonzero(w):
        group.add([int(i)],float(w[i]),'REPLACE')
obj.parent=rig
obj.modifiers.new('Skin','ARMATURE').object=rig
os.makedirs('outputs',exist_ok=True)
b.context.scene.render.image_settings.file_format='JPEG'
b.context.scene.render.image_settings.quality=92
img=obj.active_material.node_tree.nodes.get('Image Texture')
if not img:
    img=next(n for n in obj.active_material.node_tree.nodes if n.type=='TEX_IMAGE')
tex=img.image
print(tex.size[:])
tex.scale(2048,2048)
tex.save_render(path('work/stone.jpg'),scene=b.context.scene)
img.image=b.data.images.load(path('work/stone.jpg'))
img.image.pack()
b.data.images.remove(tex)
obj.select_set(True)
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=path('models/Statue.blend'),compress=True)
b.ops.export_scene.gltf(filepath=path('models/Statue.glb'),export_format='GLB',export_animations=False,export_image_format='AUTO',export_def_bones=False,export_influence_nb=4)


