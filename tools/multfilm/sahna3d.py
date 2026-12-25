"""1-qism 3D sahnalari (Blender/bpy, Cycles). python sahna3d.py meva|danak|dnk|unish BOSH OXIR QADAM [masshtab] [spp] [oqim]

Fon — .multfilm-work/img/8.png (hovli), xira. Kadrlar: .multfilm-work/3d/<sahna>_<kadr>.png
"""
import math,os,sys
import bpy,cv2,numpy as np
D=os.path.abspath(os.environ.get('MULTFILM_DIR','.multfilm-work'))+'/';OUT=D+'3d/';os.makedirs(OUT,exist_ok=True)
LEN=dict(stakan=132,orik=1,meva=132,danak=120,dnk=250,unish=300);FPS=24
sm=lambda x:float(np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)))
def reset(spp,sc,thr):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.samples=spp;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=3;c.diffuse_bounces=1;c.glossy_bounces=2;c.transmission_bounces=2;c.transparent_max_bounces=4;c.use_adaptive_sampling=True;c.adaptive_threshold=.05;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=4
    r=s.render;r.resolution_x,r.resolution_y=1280,720;r.resolution_percentage=int(sc*100);r.fps=FPS;r.threads_mode='FIXED';r.threads=thr;r.use_persistent_data=True;r.image_settings.file_format='PNG';s.view_settings.view_transform='Khronos PBR Neutral'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;return s
def world(col,st): n=bpy.context.scene.world.node_tree.nodes['Background'];n.inputs[0].default_value=(*col,1);n.inputs[1].default_value=st
def mat(name,col,rough=.5,sss=0,noise=None,emit=None,coat=0,trans=0,bump=None):
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];I=b.inputs;I['Base Color'].default_value=(*col,1);I['Roughness'].default_value=rough
    if sss: I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.12,.04,.02);I['Subsurface Scale'].default_value=.6
    if coat: I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.12
    if trans: I['Transmission Weight'].default_value=trans;I['IOR'].default_value=1.33
    if emit: I['Emission Color'].default_value=(*emit[0],1);I['Emission Strength'].default_value=emit[1]
    if noise or bump: tc=t.nodes.new('ShaderNodeTexCoord')
    if noise:
        sc,c2,lo,hi=noise;n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=6;r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=lo;r.color_ramp.elements[1].position=hi;r.color_ramp.elements[0].color=(*col,1);r.color_ramp.elements[1].color=(*c2,1)
        t.links.new(tc.outputs['Object'],n.inputs['Vector']);t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],I['Base Color'])
    if bump:
        n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=bump[0];n.inputs['Detail'].default_value=8;q=t.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump[1];q.inputs['Distance'].default_value=bump[2];t.links.new(tc.outputs['Object'],n.inputs['Vector']);t.links.new(n.outputs[0],q.inputs['Height']);t.links.new(q.outputs[0],I['Normal'])
    return m
def mesh(name,V,F,m,smooth=True,old=None):
    me=bpy.data.meshes.new(name);me.from_pydata(np.asarray(V).tolist(),[],np.asarray(F).tolist() if not isinstance(F,list) else F);me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    me.update()
    if old: p=old.data;old.data=me;bpy.data.meshes.remove(p);return old
    o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);return o
def ball(fn,nu=96,nv=64): # fn(u 0..2pi, v 0..pi)->r, dz
    u,v=np.meshgrid(np.linspace(0,2*np.pi,nu,endpoint=False),np.linspace(.001,np.pi-.001,nv));P=fn(u,v).reshape(-1,3);i,j=np.meshgrid(np.arange(nu),np.arange(nv-1));a=j*nu+i;b=j*nu+(i+1)%nu;return P,np.stack([a,a+nu,b+nu,b],-1).reshape(-1,4)
def sph(u,v,r=1.): return np.stack([r*np.sin(v)*np.cos(u),r*np.sin(v)*np.sin(u),r*np.cos(v)],-1)
def tube(P,R,k=10):
    P=np.asarray(P,float);n=len(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]+1e-9;up=np.where(np.abs(T[:,2:3])>.95,[[1.,0,0]],[[0,0,1.]]);A=np.cross(T,up);A/=np.linalg.norm(A,axis=1)[:,None]+1e-9;B=np.cross(T,A);a=np.linspace(0,2*np.pi,k,endpoint=False)
    V=(P[:,None]+np.asarray(R)[:,None,None]*(np.cos(a)[None,:,None]*A[:,None]+np.sin(a)[None,:,None]*B[:,None])).reshape(-1,3);i,j=np.meshgrid(np.arange(k),np.arange(n-1));q=j*k+i;w=j*k+(i+1)%k;return V,np.stack([q,w,w+k,q+k],-1).reshape(-1,4)
LU,LV=np.meshgrid(np.linspace(0,1,9),np.linspace(-1,1,5))
def leaves(P,Dn,N,S,wid=.34,curl=.25): # ko'p barg — bitta setka
    P,Dn,N,S=map(np.asarray,(P,Dn,N,S));Dn=Dn/np.linalg.norm(Dn,axis=1)[:,None];X=np.cross(N,Dn);X/=np.linalg.norm(X,axis=1)[:,None]+1e-9;Z=np.cross(Dn,X);u,v=LU.ravel(),LV.ravel();w=wid*np.sin(np.pi*u**.8)*v;h=-curl*u*u+.22*np.abs(w)
    V=P[:,None]+S[:,None,None]*(u[None,:,None]*Dn[:,None]+w[None,:,None]*X[:,None]+h[None,:,None]*Z[:,None]);i,j=np.meshgrid(np.arange(8),np.arange(4));a=(j*9+i).ravel();F=np.stack([a,a+1,a+10,a+9],-1);return V.reshape(-1,3),(F[None]+45*np.arange(len(P))[:,None,None]).reshape(-1,4)
def leafmat(name,c1,c2,tr=.35):
    m=mat(name,c1,.42,noise=(1.5,c2,.35,.65));t=m.node_tree;b=t.nodes['Principled BSDF'];o=t.nodes['Material Output'];T=t.nodes.new('ShaderNodeBsdfTranslucent');T.inputs[0].default_value=(*[min(1,x*1.7) for x in c2],1);M=t.nodes.new('ShaderNodeMixShader');M.inputs[0].default_value=tr;t.links.new(b.outputs[0],M.inputs[1]);t.links.new(T.outputs[0],M.inputs[2]);t.links.new(M.outputs[0],o.inputs[0]);return m
def merge(L):
    V,F,n=[],[],0
    for v,f in L: V.append(v);F.append(np.asarray(f)+n);n+=len(v)
    return np.concatenate(V),np.concatenate(F)
def backdrop(blur,z,w,cx=672,cy=378,st=1.):
    im=cv2.GaussianBlur(cv2.imread(D+'img/8.png'),(0,0),blur);p=OUT+f'fon{blur}_{os.getpid()}.png';cv2.imwrite(p,im);h=w*756/1344
    o=mesh('fon',[(-1.5*w,z,-h/2),(1.5*w,z,-h/2),(1.5*w,z,h*1.5),(-1.5*w,z,h*1.5)],[[0,1,2,3]],bpy.data.materials.new('fon'));u=o.data.uv_layers.new();u.data.foreach_set('uv',[-1,0,2,0,2,2,-1,2]);m=o.data.materials[0];m.use_nodes=True;t=m.node_tree;t.nodes.clear();i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(p);i.extension='MIRROR';e=t.nodes.new('ShaderNodeEmission');e.inputs[1].default_value=st;q=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(i.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],q.inputs[0]);o.visible_shadow=False;return o
def light(kind,loc,rot,e,size,col=(1,1,1)):
    l=bpy.data.lights.new('l',kind);l.energy=e;l.color=col
    if kind=='SUN': l.angle=size
    else: l.size=size
    o=bpy.data.objects.new('l',l);o.location=loc;o.rotation_euler=[math.radians(a) for a in rot];bpy.context.collection.objects.link(o);return o
def camera(lens,f=None):
    c=bpy.data.cameras.new('c');c.lens=lens;c.clip_end=500
    if f: c.dof.use_dof=True;c.dof.aperture_fstop=f
    o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);bpy.context.scene.camera=o;return o
def look(o,loc,to,focus=None):
    from mathutils import Vector
    o.location=loc;d=Vector(to)-Vector(loc);o.rotation_euler=d.to_track_quat('-Z','Y').to_euler();o.data.dof.focus_distance=focus or d.length
def fruit_apricot(m,seed=0):
    def fn(u,v):
        g=np.exp(-((np.angle(np.exp(1j*(u-.0))))/.13)**2)*np.sin(v)*.07;r=1-g-.10*np.exp(-(v/.22)**2)-.05*np.exp(-((np.pi-v)/.25)**2);P=sph(u,v,r);P[...,2]*=.96;return P
    return mesh('orik',*ball(fn),m)
def fruit_pom(m,mc):
    def fn(u,v):
        r=1+.025*np.cos(6*u)*np.sin(v)+.02*np.cos(3*u+1)*np.sin(v);P=sph(u,v,r);P[...,2]*=.93;P[...,2]-=.12*np.exp(-((np.pi-v)/.3)**2);return P
    a=mesh('anor',*ball(fn),m);k=6;L=[] # pastdagi toj
    n=72;h=np.linspace(0,1,12);t=np.linspace(0,2*np.pi,n,endpoint=False);V=[]
    for x in h:
        pt=.5+.5*np.cos(k*t);R=.2+.05*x+.16*x*x;z=-.92-.36*x*(.45+.55*pt)*(1 if x>.4 else 1);V.append(np.stack([R*np.cos(t),R*np.sin(t),z],-1))
    i,j=np.meshgrid(np.arange(n),np.arange(11));q=j*n+i;w=j*n+(i+1)%n;c=mesh('toj',np.concatenate(V),np.stack([q,w,w+n,q+n],-1).reshape(-1,4),mc);s=c.modifiers.new('s','SOLIDIFY');s.thickness=.035;c.parent=a;return a
def M_ap(): return mat('orik',(.93,.30,.035),.48,sss=.25,noise=(1.1,(.86,.10,.03),.5,.78),bump=(90,.08,.01))
def M_pom(): return mat('anor',(.52,.012,.022),.28,sss=.12,noise=(1.4,(.80,.16,.05),.55,.85),coat=.5,bump=(26,.07,.02))
def twig(P,r0,r1,m): P=np.array(P,float);t=np.linspace(0,1,len(P));T=np.linspace(0,1,40);from scipy.interpolate import CubicSpline as C;Q=C(t,P)(T);return mesh('shox',*tube(Q,r0+(r1-r0)*T),m),Q
def bunch(Q,n,rg,s0,s1,m,skip=0,wid=.34):
    i=rg.integers(skip,len(Q)-1,n);P=Q[i];T=Q[np.minimum(i+1,len(Q)-1)]-P;T/=np.linalg.norm(T,axis=1)[:,None];d=T*.5+rg.normal(0,.7,(n,3))+[0,-.15,-.25];N=rg.normal(0,.35,(n,3))+[0,-.6,1];return mesh('barg',*leaves(P,d,N,rg.uniform(s0,s1,n),wid),m)
# ------------------------------------------------------------------ sahnalar
def meva():
    s=bpy.context.scene;world((.75,.87,1),.75);backdrop(26,30,52,st=1.05);light('SUN',(0,0,5),(48,-32,0),4.2,.05,(1,.93,.8));light('AREA',(6,-6,1),(70,0,48),160,5,(.8,.9,1));rg=np.random.default_rng(4)
    bark=mat('p',(.16,.09,.05),.85,noise=(9,(.30,.19,.11),.35,.7),bump=(22,.6,.05));lf=leafmat('b1',(.05,.17,.025),(.10,.30,.04));l2=leafmat('b2',(.07,.22,.03),(.16,.38,.05))
    _,A=twig([(-6.5,.8,3.3),(-4,.5,2.75),(-2,.1,2.45),(-.6,0,1.95)],.16,.05,bark);_,B=twig([(7,.9,3.5),(4.6,.4,2.9),(2.7,.1,2.5),(.9,-.1,2.2)],.17,.05,bark);bunch(A,110,rg,.7,1.15,lf,wid=.17);bunch(B,60,rg,.8,1.3,l2,wid=.36);G=[]
    p=fruit_pom(M_pom(),mat('toj',(.55,.05,.03),.5,noise=(4,(.75,.25,.08),.4,.8)));p.scale=[1.18]*3;G.append((p,(-2.35,-.1,.75),2.5,0));p2=fruit_pom(p.data.materials[0],bpy.data.materials['toj']);p2.scale=[.78]*3;G.append((p2,(-4.7,1.0,1.35),2.75,2))
    ap=M_ap()
    for i,(x,y,z,k,r) in enumerate([(2.0,-.25,.9,.82,-1.2),(3.45,.25,1.35,.76,-2.2),(3.0,-.55,-.15,.80,-1.75),(4.9,.9,1.5,.7,-1)]): o=fruit_apricot(ap);o.scale=[k]*3;o.rotation_euler=(.12,.1,r);G.append((o,(x,y,z),2.6,i+3))
    for o,(x,y,z),top,i in G:
        k=o.scale[0];q=np.concatenate([A,B]);q=q[np.argmin(np.abs(q[:,0]-x))];h=np.linspace(0,1,12)[:,None];mesh('band',*tube(np.array([x,y,z+.86*k])*(1-h)+q*h+[0,.12,0]*np.sin(np.pi*h),np.full(12,.035)),bark)
    c=camera(43,2.2);fr=[(o,l,i) for o,l,_,i in G]
    def at(f):
        t=f/FPS
        for o,l,i in fr:o.location=l;o.rotation_euler[1]=.035*math.sin(t*1.5+i)
        k=sm(t/5.5);look(c,(-.5+1.0*k,-11.2+1.0*k,.7),(-.05+.2*k,0,.85),10.6-k)
    return at
def danak_ob():
    def fn(u,v): # yassi, bir uchi o'tkir, old qirrasida uchta qovurg'a
        a=np.angle(np.exp(1j*(u+np.pi/2)));P=sph(u,v,1.);z=P[...,2].copy();tp=1-.30*np.clip(z,0,1)**2;P[...,0]*=.50*tp;P[...,1]*=.80*tp;P[...,2]=np.where(z>0,z*1.0+.20*np.clip(z,0,1)**6,z*.95)
        e=np.sin(v)**.6;ch=(.16*np.exp(-(a/.055)**2)+.075*np.exp(-((np.abs(a)-.34)/.07)**2)-.05*np.exp(-((np.abs(a)-.17)/.07)**2))*e;P[...,1]-=ch;tr=.012*np.sin(3*z+7*u+1.5*np.sin(5*z))*e*(np.abs(a)>.6);P[...,0]*=1+tr*2.2;return P
    return mesh('danak',*ball(fn,220,130),mat('danak',(.24,.095,.03),.5,noise=(2.6,(.40,.19,.07),.35,.7),bump=(24,.35,.02)))
def danak():
    world((.8,.87,1),.55);backdrop(30,24,44,st=.95).location.z=2.5;light('SUN',(0,0,5),(50,-42,0),4.5,.04,(1,.88,.68));light('AREA',(-5,-4,3),(60,0,-50),90,4,(.75,.87,1))
    w=mat('yog',(.20,.095,.04),.5,bump=(6,.35,.05));t=w.node_tree;n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Detail'].default_value=9;mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.35,7,1);tc=t.nodes.new('ShaderNodeTexCoord');r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.13,.055,.022,1);r.color_ramp.elements[1].color=(.42,.22,.10,1);r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.68;t.links.new(tc.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],n.inputs['Vector']);t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],t.nodes['Principled BSDF'].inputs['Base Color'])
    for i in range(4): mesh('taxta',[(-14,-5+i*3.0,0),(14,-5+i*3.0,0),(14,-2.06+i*3.0,0),(-14,-2.06+i*3.0,0),(-14,-5+i*3,-.5),(14,-5+i*3,-.5),(14,-2.06+i*3,-.5),(-14,-2.06+i*3,-.5)],[[0,1,2,3],[4,5,1,0],[3,2,6,7]],w,False)
    d=danak_ob();d.rotation_euler=(math.radians(-14),math.radians(90),math.radians(20));d.location=(0,0,.52);rg=np.random.default_rng(3);bunch(np.array([(-3.4,1.6,.12),(-2.2,2.0,.16),(3.0,1.7,.12),(3.9,1.2,.12)]),7,rg,1.0,1.4,leafmat('b',(.06,.2,.03),(.15,.36,.05)))
    a=fruit_apricot(M_ap());a.location=(2.7,2.7,1.15);a.scale=[1.2]*3;a.rotation_euler=(.3,.2,-1.1);c=camera(58,2.0)
    def at(f): k=sm(f/118);look(c,(-1.6+1.4*k,-8.6+5.6*k,3.2-1.2*k),(.35-.35*k,.1,.75-.22*k),None);c.data.dof.focus_distance=float(np.linalg.norm(np.array(c.location)-[0,-.3,.6]))
    return at
def lathe(P,k=160): # (r,z) profil -> aylanma sirt
    P=np.asarray(P,float);a=np.linspace(0,2*np.pi,k,endpoint=False);V=np.stack([P[:,:1]*np.cos(a),P[:,:1]*np.sin(a),np.repeat(P[:,1:],k,1)],-1).reshape(-1,3);i,j=np.meshgrid(np.arange(k),np.arange(len(P)-1));q=j*k+i;w=j*k+(i+1)%k;return V,np.stack([q,w,w+k,q+k],-1).reshape(-1,4)
def stakan(): # tiniq suvli stakan; suv rangsizligi ko'rinsin deb orqada mevalar turadi
    danak();[bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.name.startswith(('danak','orik','c','barg','fruit','ap')) or o.type=='CAMERA'];c=bpy.context.scene.cycles;c.max_bounces=10;c.transmission_bounces=10;c.transparent_max_bounces=8;c.glossy_bounces=4
    g=mat('shisha',(1,1,1),0,trans=1);g.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.45;w=mat('suv',(.96,.99,1),0,trans=1);w.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.09;cl=mat('mato',(.86,.85,.80),.9,bump=(60,.25,.02));mesh('mato',[(-16,-6,.012),(16,-6,.012),(16,7,.012),(-16,7,.012)],[[0,1,2,3]],cl)
    o=mesh('stk',*lathe([(.001,.0),(.80,.0),(.86,.05),(.95,2.6),(.97,2.66),(.93,2.66),(.90,2.6),(.80,.22),(.76,.18),(.001,.18)]),g);o.visible_shadow=False
    r=np.linspace(.001,1,26)
    a=fruit_apricot(M_ap());a.location=(2.35,1.7,1.0);a.scale=[1.05]*3;a.rotation_euler=(.3,.2,-1.1);p=fruit_pom(M_pom(),mat('toj',(.55,.05,.03),.5,noise=(4,(.75,.25,.08),.4,.8)));p.location=(-2.35,1.9,1.12);p.rotation_euler=(2.5,.5,.3);p.scale=[1.1]*3
    rg=np.random.default_rng(3);bunch(np.array([(-3.9,1.0,.12),(-3.2,.9,.16),(3.5,.7,.12),(4.2,.6,.12)]),6,rg,1.0,1.4,leafmat('b3',(.06,.2,.03),(.15,.36,.05)));nl=bpy.data.materials['b3'];nv=np.stack([np.linspace(-.75,.65,30),np.full(30,1.75),.10+1.55*np.linspace(0,1,30)**1.1],-1);mesh('shox',*tube(nv,np.linspace(.04,.015,30)),mat('nv',(.16,.12,.04),.8));q=np.arange(4,30,3);sg=np.where(np.arange(len(q))%2,1,-1);mesh('barg',*leaves(nv[q],np.stack([sg*.9,0*sg-.1,.45+0*sg],-1),np.tile([0,-1,.35],(len(q),1)),np.full(len(q),.62),.34),nl);cm=camera(50,3.2);st={}
    def at(f):
        t=f/FPS;R=.850;h=1.95+.014*np.sin(r*15-t*5)*(1-r)**.5;P=[(.001,.20),(.72,.20),(.77,.25)]+[(.77+(R-.77)*q,.25+1.70*q) for q in np.linspace(.1,1,8)]+[(max(.001,x*R),z) for x,z in zip(r[::-1][1:],h[::-1][1:])] # devorga tegmaydi: tegsa sinish kadrdan kadrga sakraydi
        st['w']=mesh('sv',*lathe(P),w,old=st.get('w'));st['w'].visible_shadow=False;k=sm(t/5.4);look(cm,(-.9+1.5*k,-9.2+1.8*k,2.3-.1*k),(0,0,1.32),9.2-1.8*k)
    return at
def orik(): # shaffof fonda bitta o'rik ("xat" ichidagi rasm)
    s=bpy.context.scene;s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA';world((.9,.9,1),.9);light('SUN',(0,0,5),(48,-32,0),3.6,.05,(1,.93,.8));o=fruit_apricot(M_ap());o.rotation_euler=(.12,.1,-1.2);bark=mat('p',(.16,.09,.05),.85);mesh('band',*tube([(0,0,.8),(.03,0,1.05),(.1,0,1.3)],[.05]*3),bark)
    mesh('barg',*leaves([(.06,0,1.15),(.05,0,1.1)],[(1,-.2,.25),(-1,-.25,.2)],[(0,-.6,1)]*2,[1.0,.8],.32),leafmat('b',(.06,.22,.03),(.15,.38,.05)));c=camera(50)
    return lambda f:look(c,(0,-9,.6),(0,0,.2),None)
def dnk_fon():
    n=np.mgrid[0:256,0:512].astype(np.float32);y,x=n;q=lambda cx,cy,r:np.exp(-(((x-cx)/r/1.4)**2+((y-cy)/r)**2))[...,None];I=np.array([.045,.016,.012])+q(128,120,46)*[.50,.17,.035]+q(80,160,30)*[.22,.05,.04]+q(185,90,34)*[.10,.13,.17]
    w=bpy.context.scene.world.node_tree;g=bpy.data.images.new('g',512,256,float_buffer=True);g.pixels.foreach_set(np.dstack([I,np.ones((256,512))]).astype(np.float32).ravel());e=w.nodes.new('ShaderNodeTexEnvironment');e.image=g;w.links.new(e.outputs[0],w.nodes['Background'].inputs[0]);w.nodes['Background'].inputs[1].default_value=.42
def dnk():
    bpy.context.scene.cycles.max_bounces=3
    dnk_fon();light('AREA',(5,-7,6),(50,0,35),420,5,(1,.72,.42));light('AREA',(-7,4,1),(90,0,-120),320,4,(.45,.8,1));rg=np.random.default_rng(1)
    g=mat('ip',(.95,.52,.12),.25,emit=((1,.42,.06),.4),coat=.6);C=[mat(f'z{i}',c,.3,emit=(c,1.0),coat=.4) for i,c in enumerate([(.95,.12,.10),(1,.62,.05),(.12,.75,.32),(.10,.45,.95)])]
    n=1000;h=np.linspace(-27,27,n);a=h*.62;R=1.75;S=[np.stack([R*np.cos(a+p),R*np.sin(a+p),h],-1) for p in (0,2.5)];e=[mesh('ip',*tube(s,np.full(n,.20),14),g) for s in S];par=bpy.data.objects.new('p',None);bpy.context.collection.objects.link(par);B=[[] for _ in C]
    for j,i in enumerate(range(6,n-6,9)):
        p,q=S[0][i],S[1][i];m=(p+q)/2;x=rg.integers(0,4);y=[1,0,3,2][x];B[x].append(tube(np.linspace(p,m-(m-p)*.03,3),np.full(3,.115),10));B[y].append(tube(np.linspace(m+(q-m)*.03,q,3),np.full(3,.115),10))
    e+=[mesh('b',*merge(b),c) for b,c in zip(B,C)]
    for o in e:o.parent=par
    par.rotation_euler=(0,math.radians(62),math.radians(14));L=[];P=rg.uniform([-13,-6,-7],[13,10,7],(260,3));sz=rg.uniform(.012,.045,260);bv,bf=ball(lambda u,v:sph(u,v),8,6)
    dust=mesh('chang',*merge([(bv*r+p,bf) for p,r in zip(P,sz)]),mat('ch',(1,.6,.2),.5,emit=((1,.55,.16),6)));dust.visible_shadow=False;c=camera(38,2.4)
    far=[]
    for x,y,z,r in ((-7,15,7,-35),(10,20,-8,50)):
        q=bpy.data.objects.new('f',None);bpy.context.collection.objects.link(q);far.append((q,x,y,z,r))
        for o in e: c2=o.copy();bpy.context.collection.objects.link(c2);c2.parent=q
    def at(f):
        t=f/FPS;k=sm(t/10.4);from mathutils import Matrix
        for q,x,y,z,r in far:q.matrix_world=Matrix.Translation((x,y,z))@Matrix.Rotation(math.radians(r),4,'Y')@Matrix.Rotation(-t*.3,4,'Z')
        par.matrix_world=Matrix.Rotation(math.radians(14),4,'Z')@Matrix.Rotation(math.radians(62),4,'Y')@Matrix.Rotation(t*.42,4,'Z');dust.location=(.25*t,0,.12*t);look(c,(-3.4+5.2*k,-12.5+4.0*k,-1.2+1.8*k),(-.8+1.4*k,0,-.2+.3*k),11-3.4*k)
    return at
def daraxt(seed=5): # shoxlar: (nuqtalar, radius, tug'ilish, tugash)
    rg=np.random.default_rng(seed);B=[]
    def grow(p,d,L,r,b,lv):
        n=14;Q=[np.array(p,float)];d=np.array(d,float)
        for i in range(n): d=d+rg.normal(0,.075+.02*lv,3)+[0,0,.05 if lv else .0];d/=np.linalg.norm(d);Q.append(Q[-1]+d*L/n)
        Q=np.array(Q);e=b+.30-.03*lv;B.append((Q,r,b,e,lv))
        if lv>=4: return
        k=[7,5,4,4][lv];az=rg.uniform(0,6.28)
        for i in range(k):
            t=(.42+.55*i/(k-1)) if lv==0 else .28+.70*i/(k-1);j=min(int(t*n),n);az+=2.4+rg.normal(0,.3);T=Q[min(j+1,n)]-Q[max(j-1,0)];T/=np.linalg.norm(T);X=np.cross(T,[.3,.2,1]);X/=np.linalg.norm(X);Y=np.cross(T,X);a=math.radians([52,44,42,42][lv]+rg.normal(0,6))*(1-.35*(t>.95));nd=T*math.cos(a)+(X*math.cos(az)+Y*math.sin(az))*math.sin(a);grow(Q[j],nd,L*rg.uniform(.56,.74)*(1.05-.25*t*(lv==0)),r*(1-.62*t)*.66,b+.04+.115*t+.03*lv,lv+1)
    grow((0,0,0),(0,0,1),3.0,.17,0,0);return B
def unish():
    world((.70,.84,1),.8);bd=backdrop(5,46,84,st=1.);bd.location=(-6,0,11.6);sun=light('SUN',(0,0,5),(50,-40,0),4.6,.05,(1,.9,.72));rg=np.random.default_rng(2);from scipy.ndimage import gaussian_filter as gf
    n=260;X,Y=np.meshgrid(np.linspace(-9,9,n),np.linspace(-5,22,n));N=gf(rg.normal(size=(n,n)),2)*.55+gf(rg.normal(size=(n,n)),7)*1.6;rr=np.hypot(X,Y);Z=N*.32+.20*np.exp(-(rr/1.1)**2);i,j=np.meshgrid(np.arange(n-1),np.arange(n-1));a=(j*n+i).ravel();F=np.stack([a,a+1,a+n+1,a+n],-1)
    soil=mat('tup',(.075,.036,.018),.95,noise=(3,(.18,.095,.05),.35,.7),bump=(14,.9,.07));dry=soil.node_tree.nodes['Principled BSDF'];yer=mesh('yer',np.stack([X,Y,Z],-1).reshape(-1,3),F,soil)
    P=rg.uniform([-8.5,-4,0],[8.5,18,0],(9000,3));k=np.hypot(P[:,0],P[:,1])>2.1+.35*np.sin(np.arctan2(P[:,1],P[:,0])*5);P=P[k];w=rg.normal(0,.3,(len(P),3))+[0,0,1];gm=leafmat('ot',(.07,.22,.025),(.17,.42,.05));mesh('ot',*leaves(P,w,rg.normal(0,1,(len(P),3))+[0,-.5,0],rg.uniform(.25,.62,len(P)),.07,.5),gm)
    st=rg.uniform([-2.2,-2.6,0],[2.2,2,0],(90,3));bv,bf=ball(lambda u,v:sph(u,v),12,8);mesh('tosh',*merge([(bv*rg.uniform(.02,.07)*[1,1.2,.7]+[p[0],p[1],.06],bf) for p in st]),mat('ts',(.22,.13,.08),.9))
    T=daraxt();bark=mat('pst',(.20,.12,.075),.85,noise=(5,(.33,.22,.14),.3,.7),bump=(16,.6,.05));lm=leafmat('bg',(.055,.20,.025),(.15,.36,.045));L=[];G=[];O=[]
    for Q,r,b,e,lv in T:
        if lv<2: continue
        for _ in range(9 if lv>=3 else 4): t=rg.uniform(.2,1);L.append((Q,t,b,e,rg.normal(0,1,3),rg.normal(0,.4,3)+[0,0,1],rg.uniform(.26,.44),rg.uniform(0,.06)))
        if lv>=3:
            for _ in range(5): G.append((Q,rg.uniform(.25,1),b,e,rg.normal(0,1,3),rg.uniform(.13,.19),rg.uniform(0,.05)))
            if rg.random()<.36: O.append((Q,rg.uniform(.5,1),b,e,rg.uniform(.17,.225),rg.uniform(0,.06)))
    flw=mat('gul',(.98,.80,.84),.5,sss=.2,emit=((1,.7,.75),.12));ap=M_ap();av,af=ball(lambda u,v:sph(u,v,1-.06*np.exp(-(np.angle(np.exp(1j*u))/.16)**2)*np.sin(v)),24,16);ob={}
    dk=danak_ob();dk.scale=[.30]*3;drop=mesh('dr',*ball(lambda u,v:sph(u,v),16,10),mat('sv',(.62,.84,.97),.08,emit=((.6,.85,1),.45),coat=1));drops=[]
    for q in range(26): o=bpy.data.objects.new('dr',drop.data);bpy.context.collection.objects.link(o);drops.append((o,rg.uniform(-.75,.75),rg.uniform(-.7,.5),rg.uniform(2.0,3.4),rg.uniform(.035,.06)))
    drop.hide_render=True;c=camera(35,5.6);z0=.2
    def pos(Q,t,g): # g — shoxning o'sgan qismi
        x=t*g*(len(Q)-1);i=np.minimum(x.astype(int),len(Q)-2) if hasattr(x,'astype') else min(int(x),len(Q)-2);return Q[i]*(1-(x-i))+Q[i+1]*(x-i)
    def put(k,VF,m):
        if VF is None:
            if k in ob: ob[k].hide_render=True
            return
        ob[k]=mesh(k,*VF,m,old=ob.get(k));ob[k].hide_render=False
    def at(f):
        t=f/FPS;fall=np.clip((t-.25)/.55,0,1);dk.location=(0,0,2.3-(2.3-.18)*fall**2-.55*sm((t-.95)/.5));dk.rotation_euler=(.4+2*(1-fall),1.4,.4+3*(1-fall));dk.hide_render=t>1.6
        for o,x,y,s,r in drops: q=(t-s)/.42;o.hide_render=not 0<q<1;o.location=(x*(1-.2*q),y,4.6-4.4*q*q);o.scale=(r*.6,r*.6,r*1.9)
        dry.inputs['Roughness'].default_value=.95-.4*sm((t-2.2)/1);g=0
        if t>3.5: g=.115*sm((t-3.5)/1.6)+.985*sm((t-4.9)/5.0)
        sc=.34+.66*sm((g-.05)/.7);V=[];LL=[];wind=lambda p:np.array([.05*math.sin(t*2+p[2]*.7),.02*math.sin(t*2.7+p[0]),0])*min(1,p[2]*sc/3)
        if g>0:
            for Q,r,b,e,lv in T:
                k=np.clip((g-b)/(e-b),0,1)
                if k<=.02: continue
                x=np.linspace(0,1,8 if lv>2 else 15);q=np.array([pos(Q,u,k) for u in x])*sc;q=q+np.array([wind(p) for p in q]);q[:,2]+=z0-.12;V.append(tube(q,np.maximum(r*sc*(.32+.68*k)*(1-.72*x)*(1.5-.5*np.clip(x*6,0,1) if lv==0 else 1),.004+.010*(1-min(1,g*4))),12 if lv<2 else 6))
            H=T[0][0];k0=np.clip(g/.30,0,1);tip=pos(H,1.,k0)*sc+[0,0,z0-.12];y=1-sm((g-.30)/.12) # birinchi nihol barglari
            if y>0:
                n8=8;i=np.arange(n8);on=np.clip((g*70-.6-i*.75),0,1);hh=np.maximum(0,1-(i//2)*.23);PP=np.array([pos(H,h,k0)*sc+[0,0,z0-.12] for h in hh]);az=i*np.pi+(i//2)*1.45+.25;lf=on*(.42 if g<.2 else .42)*y*(1+.3*(i<2));LL.append((PP,np.stack([np.cos(az),np.sin(az)*.9,.75-.30*sm(g*8)+0*az],-1),np.stack([-np.cos(az)*.3,-np.sin(az)*.3-.2,1+0*az],-1),lf))
        put('shox',merge(V) if V else None,bark)
        def grp(A,t0,dur,fn):
            R=[]
            for it in A:
                Q,u,b,e=it[:4];k=np.clip((g-b)/(e-b),0,1)
                if k<.35: continue
                s=fn(it,k)
                if s<=.02: continue
                p=pos(Q,u,k)*sc;R.append((p+wind(p)+[0,0,z0-.12],s,it))
            return R
        bl=lambda z:sm((t-7.6-z*8)/.8)*(1-sm((t-9.7-z*8)/.8));R=grp(L,0,0,lambda it,k:it[6]*k*sm((g-it[2]-.05-it[7])/.14)*(.55+.45*sm((t-9.6)/1.)));
        if R: LL.append((np.array([r[0] for r in R]),np.array([r[2][4] for r in R])*[1,1,.6]+[0,0,-.15],np.array([r[2][5] for r in R]),np.array([r[1] for r in R])))
        put('barg',leaves(*[np.concatenate(z) for z in zip(*LL)]) if LL else None,lm)
        R=grp(G,0,0,lambda it,k:it[5]*bl(it[6]))
        if R:
            pp=np.array([r[0] for r in R]);d=np.array([r[2][4] for r in R]);d/=np.linalg.norm(d,axis=1)[:,None];s=np.array([r[1] for r in R]);A=np.cross(d,[.31,.5,.8]);A/=np.linalg.norm(A,axis=1)[:,None];Bv=np.cross(d,A);w=[]
            for q in range(5): an=q*2*np.pi/5;e_=A*math.cos(an)+Bv*math.sin(an);w.append((pp+d*.05,e_+d*.35,d,s))
            put('gul',leaves(*[np.concatenate(z) for z in zip(*w)],.42,-.25),flw)
        else: put('gul',None,flw)
        R=grp(O,0,0,lambda it,k:it[4]*sm((t-10.2-it[5]*10)/1.0));put('orik',merge([(av*r[1]+r[0]-[0,0,r[1]*1.1],af) for r in R]) if R else None,ap)
        k=sm((t-4.6)/5.2);k2=sm((t-1.0)/3.2);sun.rotation_euler=(math.radians(50),math.radians(-40+(12*math.sin((t-4.6)*2.2) if 4.6<t<9.9 else 0)),0)
        look(c,(1.2-1.2*k,-3.9+.9*k2*(1-k)-7.9*k,1.35-.35*k2*(1-k)+1.0*k),(0,0,.42+.12*k2+2.35*k),None);c.data.dof.aperture_fstop=2.2+6*k
    return at
if __name__=='__main__':
    a=sys.argv;nm=a[1];f0,f1,st=map(int,a[2:5]);sc=float(a[5]) if len(a)>5 else 1;spp=int(a[6]) if len(a)>6 else 20;th=int(a[7]) if len(a)>7 else 1;pre=a[8] if len(a)>8 else ''
    s=reset(spp,sc,th);at=globals()[nm]()
    for f in range(f0,min(f1,LEN[nm]),st):
        p=f'{OUT}{pre}{nm}_{f:04d}.png'
        if os.path.exists(p): continue
        at(f);s.cycles.seed=f;s.render.filepath=p[:-4]+'.tmp.png';bpy.ops.render.render(write_still=True);os.replace(p[:-4]+'.tmp.png',p)
