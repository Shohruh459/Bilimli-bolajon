"""3D "loy" yordamchilari: shakllar (SDF) yumshoq qo'shiladi -> setka -> Blender (Cycles, CPU).

Tashqi model yoki rasm ishlatilmaydi: hammasi shu koddan yasaladi. O'q: x — o'ngga, y — ichkariga, z — tepaga.
"""
import math,os
import bpy,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from skimage.measure import marching_cubes
def lin(h): # '#RRGGBB' -> chiziqli rang
    c=np.array([int(h[i:i+2],16) for i in (1,3,5)])/255;return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def rot(rx=0,ry=0,rz=0):
    a,b,c=map(math.radians,(rx,ry,rz));X=np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]]);Y=np.array([[math.cos(b),0,math.sin(b)],[0,1,0],[-math.sin(b),0,math.cos(b)]]);Z=np.array([[math.cos(c),-math.sin(c),0],[math.sin(c),math.cos(c),0],[0,0,1]]);return Z@Y@X
class Loy:
    """Bir jism: qismlar ro'yxati. k — yonidagi qismga qo'shilish yumshoqligi."""
    def __init__(s): s.P=[]
    def ell(s,c,r,col,k=.08,R=None): s.P.append(('e',np.array(c,float),np.array(r,float),lin(col),k,R));return s
    def cap(s,a,b,r1,r2,col,k=.06): s.P.append(('c',np.array(a,float),np.array(b,float),lin(col),k,(r1,r2)));return s
    def egri(s,pts,r1,r2,col,k=.04): # egri chiziq bo'ylab silliq trubka
        P=np.array(pts,float);t=np.linspace(0,1,len(P));from scipy.interpolate import CubicSpline as C;T=np.linspace(0,1,14);Q=C(t,P)(T) if len(P)>2 else P[0]+(P[1]-P[0])*T[:,None];r=r1+(r2-r1)*T
        for i in range(13): s.cap(Q[i],Q[i+1],r[i],r[i+1],col,k if i in(0,) else .02)
        return s
    def oyna(s,f): # chap tomonga ko'chirish: f(Loy, belgi)
        f(s,1);f(s,-1);return s
    def d(s,p,q):
        t=q[0]
        if t=='e':
            v=p-q[1];v=v@q[5] if q[5] is not None else v;a=np.linalg.norm(v/q[2],axis=-1);b=np.linalg.norm(v/q[2]**2,axis=-1)+1e-9;return a*(a-1)/b
        a,b,(r1,r2)=q[1],q[2],q[5];ab=b-a;h=np.clip(((p-a)@ab)/(ab@ab+1e-12),0,1);return np.linalg.norm(p-a-h[...,None]*ab,axis=-1)-(r1+(r2-r1)*h)
    def box(s):
        lo,hi=[],[]
        for q in s.P:
            r=max(q[2]) if q[0]=='e' else max(q[5]);pts=[q[1]] if q[0]=='e' else [q[1],q[2]]
            for x in pts: lo.append(x-r);hi.append(x+r)
        return np.min(lo,0)-.08,np.max(hi,0)+.08
    def setka(s,name,m,n=150,bo=None): # bo(p,col)->col: naqsh
        lo,hi=s.box();h=(hi-lo).max()/n;N=np.ceil((hi-lo)/h).astype(int)+1;ax=[lo[i]+h*np.arange(N[i]) for i in range(3)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32);D=None
        for q in s.P:
            x=s.d(G,q)
            if D is None: D=x
            else: k=q[4];w=np.maximum(k-np.abs(D-x),0)/k;D=np.minimum(D,x)-w*w*k/4
        V,F,Nn,_=marching_cubes(D,0,spacing=(h,)*3);V=V+lo;W=np.stack([np.exp(-np.clip(s.d(V,q),-.4,2)/.016) for q in s.P],-1);C=np.array([q[3] for q in s.P]);col=(W@C)/(W.sum(-1,keepdims=True)+1e-30)
        if bo: col=bo(V,col)
        return qur(name,V,F,m,col)
def qur(name,V,F,m,col=None):
    me=bpy.data.meshes.new(name);me.from_pydata(np.asarray(V).tolist(),[],np.asarray(F).tolist() if len({len(f) for f in F})==1 else [[int(i) for i in f] for f in F]);me.materials.append(m);me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    if col is not None: a=me.color_attributes.new('col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype(np.float32).ravel())
    me.update();o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    if len(V)<4 or name.endswith('_') : return o
    if F is not None and col is not None: q=o.modifiers.new('s','SMOOTH');q.factor=.5;q.iterations=3
    return o
def mat(name,col=None,rough=.6,coat=0,sheen=.0,sss=.0,bump=None,emit=0,metal=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];I=b.inputs;I['Roughness'].default_value=rough;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.15;I['Sheen Weight'].default_value=sheen;I['Sheen Roughness'].default_value=.4;I['Metallic'].default_value=metal
    if sss: I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.10,.05,.03)
    if col is None: a=t.nodes.new('ShaderNodeAttribute');a.attribute_name='col';t.links.new(a.outputs['Color'],I['Base Color'])
    else:
        c=(*lin(col),1);I['Base Color'].default_value=c
        if emit: I['Emission Color'].default_value=c;I['Emission Strength'].default_value=emit
    if bump: n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=bump[0];n.inputs['Detail'].default_value=5;q=t.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump[1];q.inputs['Distance'].default_value=bump[2];tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],n.inputs['Vector']);t.links.new(n.outputs[0],q.inputs['Height']);t.links.new(q.outputs[0],I['Normal'])
    return m
def shar(c,r,m,R=None,n=40):
    r=np.broadcast_to(np.array(r,float),3);u,v=np.meshgrid(np.linspace(0,2*np.pi,n,endpoint=False),np.linspace(.001,np.pi-.001,n//2+2));P=np.stack([np.sin(v)*np.cos(u),np.sin(v)*np.sin(u),np.cos(v)],-1).reshape(-1,3)*r;P=P@(R.T if R is not None else np.eye(3))+np.array(c,float);k=n//2+2;i,j=np.meshgrid(np.arange(n),np.arange(k-1));a=j*n+i;b=j*n+(i+1)%n;return qur('shar',P,np.stack([a,a+n,b+n,b],-1).reshape(-1,4),m)
def trubka(P,r,m,k=10):
    P=np.array(P,float);from scipy.interpolate import CubicSpline as C;T=np.linspace(0,1,40);P=C(np.linspace(0,1,len(P)),P)(T) if len(P)>2 else P[0]+(P[1]-P[0])*T[:,None];n=len(P);R=np.broadcast_to(r,2);R=R[0]+(R[1]-R[0])*T;G=np.gradient(P,axis=0);G/=np.linalg.norm(G,axis=1)[:,None]+1e-9;up=np.eye(3)[[int(np.argmin(np.abs(G).max(0))) if np.abs(G[:,2]).max()>.9 else 2]];A=np.cross(G,up);A/=np.linalg.norm(A,axis=1)[:,None];B=np.cross(G,A);a=np.linspace(0,2*np.pi,k,endpoint=False)
    V=(P[:,None]+R[:,None,None]*(np.cos(a)[None,:,None]*A[:,None]+np.sin(a)[None,:,None]*B[:,None])).reshape(-1,3);i,j=np.meshgrid(np.arange(k),np.arange(n-1));q=j*k+i;w=j*k+(i+1)%k;o=qur('tr',V,np.stack([q,w,w+k,q+k],-1).reshape(-1,4),m);shar(P[0],R[0],m,n=14);shar(P[-1],R[-1],m,n=14);return o
class Yuz:
    """Yuz chizish: (x,z) nuqtani bosh oldidan (y=-inf dan) sirtga tushiradi."""
    def __init__(s,o): me=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();s.t=BVHTree.FromPolygons([v.co[:] for v in me.vertices],[p.vertices[:] for p in me.polygons])
    def n(s,x,z):
        h=s.t.ray_cast(Vector((x,-9,z)),Vector((0,1,0)));return (np.array(h[0]),np.array(h[1])) if h[0] else (np.array([x,0,z]),np.array([0,-1,0.]))
    def chiziq(s,pts,r,m): return trubka([s.n(x,z)[0]+s.n(x,z)[1]*r*.3 for x,z in pts],r,m)
    def koz(s,x,z,r,qora,oq,kor=None,cho=1.18):
        p,n=s.n(x,z);yaw=math.degrees(math.atan2(n[0],-n[1]));R=rot(0,0,yaw);q=p-np.array([0,0,0])
        if kor: shar(q,(r*1.22,r*.42,r*1.22*cho),kor,R) # oq qismi
        shar(q+n*r*(.24 if kor else .0),(r,r*.42,r*cho),qora,R);f=q+n*r*(.62 if kor else .38);shar(f+R@np.array([.30*r,0,.42*r*cho]),r*.27,oq,n=16);shar(f+R@np.array([-.34*r,.02*r,-.36*r*cho]),r*.13,oq,n=12)
def sahna(px,spp=48,thr=4,soya=True):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.samples=spp;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=4;c.diffuse_bounces=3;c.caustics_reflective=c.caustics_refractive=False;r=s.render;r.resolution_x,r.resolution_y=(px,px) if isinstance(px,int) else px;r.film_transparent=True;r.threads_mode='FIXED';r.threads=thr;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';s.view_settings.view_transform='Khronos PBR Neutral'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(.80,.90,1,1);b.inputs[1].default_value=.62
    if soya: g=qur('yer',[(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)],[[0,1,2,3]],mat('y','#FFFFFF'));g.is_shadow_catcher=True
    return s
def nur(kind,rotd,e,size,col=(1,1,1),loc=(0,0,5)):
    l=bpy.data.lights.new('l',kind);l.energy=e;l.color=col
    if kind=='SUN': l.angle=size
    else: l.size=size
    o=bpy.data.objects.new('l',l);o.rotation_euler=[math.radians(a) for a in rotd];o.location=loc;bpy.context.collection.objects.link(o);return o
def studiya(): nur('SUN',(46,0,-34),3.0,.35,(1,.94,.84));nur('SUN',(60,0,60),.7,.6,(.75,.87,1));nur('SUN',(-60,0,170),1.2,.4,(1,.95,.85))
def kamera(loc,to,orto=None,lens=60):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);bpy.context.scene.camera=o;o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();c.clip_end=1000
    if orto: c.type='ORTHO';c.ortho_scale=orto
    else: c.lens=lens
    return o
def chiz(p): s=bpy.context.scene;s.render.filepath=p;bpy.ops.render.render(write_still=True)
