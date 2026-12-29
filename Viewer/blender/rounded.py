import bpy as b, numpy as np, os, math
from mathutils import Vector,Matrix
path=os.path.abspath
b.ops.wm.open_mainfile(filepath=path('work/split.blend'))
obj=b.context.object
obj.name='Statue'
mesh=obj.data
mesh.name='Statue_Full'
print(obj.matrix_world)
coords=np.array([v.co[:] for v in mesh.vertices])
print(coords.min(0),coords.max(0))
ground=float(coords[:,2].min())
edges=np.array([e.vertices[:] for e in mesh.edges])
src,dst=np.concatenate([edges,edges[:,::-1]]).T
degree=np.bincount(src)
for s,cx,cy in [(1,.183,-.015),(-1,.178,-.019)]:
    radius=np.hypot(s*coords[:,0]-cx,coords[:,1]-cy)
    zone=(radius<.021)&(coords[:,2]<ground+.045)
    subset=zone[src]
    ids=np.flatnonzero(zone)
    verts,inv=np.unique(src[subset],return_inverse=True)
    assert np.array_equal(verts,ids)
    neighbors=dst[subset]
    for _ in range(450):
        for dim in range(3):
            avg=np.bincount(inv,coords[neighbors,dim])/degree[ids]
            coords[ids,dim]=.25*coords[ids,dim]+.75*avg
    amount=np.clip((.022-radius[ids])/.010,0,1)
    amount=amount*amount*(3-2*amount)
    coords[ids,2]=(1-amount)*coords[ids,2]+amount*(ground+.0046)
    for i in ids:mesh.vertices[int(i)].co=coords[i]
    print('Sole',len(ids),coords[ids,2].min()-ground,coords[ids,2].max()-ground)
# Round the new edges on the sides of the fingers.
cuts=np.minimum.reduce([abs(coords[:,1]-t) for t in (.016,.038,.0625)])
zone=(abs(coords[:,0])>.849)&(cuts<.005)&(coords[:,2]>.4)
subset=zone[src]
ids=np.flatnonzero(zone)
verts,inv=np.unique(src[subset],return_inverse=True)
neighbors=dst[subset]
for _ in range(6):
    for dim in range(3):
        avg=np.bincount(inv,coords[neighbors,dim])/degree[ids]
        coords[ids,dim]=.48*coords[ids,dim]+.52*avg
for i in ids:mesh.vertices[int(i)].co=coords[i]
mesh.update()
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
    bone('Hand'+side,'Forearm'+side,wrist,(s*.783,.495,-.037))
    bone('ForearmTwist'+side,'Forearm'+side,(s*.566,.498,-.053),wrist)
    def chain(label,parent,locations):
        for k,(h,t) in enumerate(zip(locations,locations[1:]),1):
            parent=bone(label+str(k)+side,parent,(s*h[0],h[1],h[2]),(s*t[0],t[1],t[2]))
    chain('Thumb','Hand'+side,[(.766,.491,-.01),(.804,.49,.015),(.839,.489,.029),(.869,.489,.039)])
    for label,length,d in [('Index',.944,-.004),('Middle',.951,-.026),('Ring',.945,-.049),('Little',.926,-.069)]:
        base=.823 if label!='Little' else .815
        bone('Palm'+label+side,'Hand'+side,(s*.764,.498,d*.72-.01),(s*base,.5,d))
        chain(label,'Palm'+label+side,[(base,.5,d),(base+.46*(length-base),.497,d-.001),(base+.765*(length-base),.495,d-.002),(length,.494,d-.002)])
    thigh=(s*.096,.001,-.033)
    knee=(s*.137,-.406,-.021)
    ankle=(s*.169,-.756,-.044)
    ball=(s*.18,-.851,.087)
    bone('Thigh'+side,'Hips',thigh,knee)
    bone('Shin'+side,'Thigh'+side,knee,ankle)
    mid=(s*.176,-.84,.018)
    bone('Foot'+side,'Shin'+side,ankle,mid)
    bone('Midfoot'+side,'Foot'+side,mid,ball)
    bone('Heel'+side,'Foot'+side,(s*.171,-.824,-.04),(s*.17,-.864,-.082))
    bone('Toes'+side,'Midfoot'+side,ball,(s*.185,-.859,.114))
    for label,a,length in [('BigToe',.153,.166),('SecondToe',.177,.158),('ThirdToe',.196,.146),('FourthToe',.212,.134),('LittleToe',.227,.12)]:
        start=.109-(a-.15)*.32
        chain(label,'Toes'+side,[(a,-.861,start),(a+.002,-.867,(start+length)/2),(a+.003,-.871,length)])
b.ops.object.mode_set(mode='OBJECT')
for label in ['Body','Arms','Legs','Hands','Feet']:
    arm.collections.new(label)
for j in arm.bones:
    part=j.name.split('.')[0]
    kind='Body'
    if '.' in j.name:
        kind='Hands'
        if part in ['Thigh','Shin']:kind='Legs'
        elif part in ['Shoulder','UpperArm','Forearm','ForearmTwist']:kind='Arms'
        elif part in ['Heel','Foot','Midfoot','Toes'] or 'Toe' in part:kind='Feet'
    arm.collections[kind].assign(j)
    j.color.palette=dict(Body='THEME04',Arms='THEME03',Legs='THEME03',Hands='THEME09',Feet='THEME09')[kind]
arm.display_type='STICK'
names=[j.name for j in arm.bones]
weights=np.zeros((len(coords),len(names)),dtype=np.float32)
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
    twist=smooth(u,.483,.709)
    put('Forearm'+side,region*arms*fore*(1-hand)*(1-twist))
    put('ForearmTwist'+side,region*arms*fore*(1-hand)*twist)
    def distribute(label,base,t,breaks):
        for k,(center,width) in enumerate(breaks,1):
            f=smooth(t,center-width,center+width)
            put(label+str(k)+side,base*(1-f))
            base=base*f
        put(label+str(len(breaks)+1)+side,base)
    palm=region*arms*hand
    thumb=smooth(z-.42*(u-.819),.002,.021)*smooth(u,.757,.822)
    distribute('Thumb',palm*thumb,u,[(.805,.016),(.839,.013)])
    mc=smooth(u,.743,.805)
    put('Hand'+side,palm*(1-thumb)*(1-mc))
    def bands(t,limits,width):
        prev=1
        for k in limits:
            nxt=smooth(t,k-width,k+width)
            yield prev-nxt
            prev=nxt
        yield prev
    for digitIndex,((digit,base,length),share) in enumerate(zip([('Index',.823,.944),('Middle',.823,.951),('Ring',.823,.945),('Little',.815,.926)],bands(-z,[.016,.038,.0625],.009))):
        separate=smooth(u,.836,.862)
        share=share*(1-separate)+separate*(np.searchsorted([.016,.038,.0625],-z)==digitIndex)
        finger=palm*(1-thumb)*mc*share
        f=smooth(u,base-.023,base+.022)
        put('Palm'+digit+side,finger*(1-f))
        distribute(digit,finger*f,u,[(base+.46*(length-base),.019),(base+.765*(length-base),.015)])
    split=smooth(s*x,-.043,.043)
    split=np.where(y<-.12,region,split)
    put('Thigh'+side,split*leg*(1-shin))
    put('Shin'+side,split*leg*shin*(1-foot))
    heel=smooth(y,-.801,-.869)*smooth(z,.0,-.065)
    midfoot=smooth(z,-.042,.055)
    toe=smooth(z,.05,.114)
    sole=split*leg*foot
    put('Heel'+side,sole*heel)
    put('Foot'+side,sole*(1-heel)*(1-midfoot))
    put('Midfoot'+side,sole*(1-heel)*midfoot*(1-toe))
    digits=smooth(z+.32*(u-.15),.091,.13)
    put('Toes'+side,sole*toe*(1-digits))
    for (digit,a,length),share in zip([('BigToe',.153,.166),('SecondToe',.177,.158),('ThirdToe',.196,.146),('FourthToe',.212,.134),('LittleToe',.227,.12)],bands(u,[.167,.187,.205,.22],.008)):
        start=.109-(a-.15)*.32
        distribute(digit,sole*toe*digits*share,z,[((start+length)/2,.012)])
edges=np.array([e.vertices[:] for e in mesh.edges])
src,dst=np.concatenate([edges,edges[:,::-1]]).T
degree=np.bincount(src)
assert degree.min()>0
for w in weights.T:
    active=np.flatnonzero(w)
    if not len(active):continue
    # Work on the region close to each bone.
    region=(w[src]>0)|(w[dst]>0)
    a,c=src[region],dst[region]
    for _ in range(4):
        neighbor=np.bincount(a,w[c],minlength=len(coords))
        w[:]=.54*w+.46*neighbor/degree
weights[weights<.001]=0
for start in range(0,len(weights),8192):
    part=weights[start:start+8192]
    idx=np.argpartition(part,-4,axis=1)[:,:-4]
    np.put_along_axis(part,idx,0,axis=1)
weights/=weights.sum(1,keepdims=True)
assert np.isfinite(weights).all()
for name,w in zip(names,weights.T):
    group=obj.vertex_groups.new(name=name)
    ids=np.flatnonzero(w)
    full=ids[w[ids]==1]
    if len(full):group.add(full.tolist(),1.,'REPLACE')
    for i in ids[w[ids]<1]:
        group.add([int(i)],float(w[i]),'REPLACE')
    print(name,len(ids),flush=True)
obj.parent=rig
obj.modifiers.new('Skin','ARMATURE').object=rig
obj.select_set(True)
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=path('work/SculptRound.blend'),compress=True)
b.ops.export_scene.gltf(filepath=path('work/SculptRound.glb'),export_format='GLB',export_animations=False,export_image_format='AUTO',export_def_bones=False,export_influence_nb=4)







