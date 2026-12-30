"""Ko'rinishlar: Koinot va O'rmon sahnalari, qahramonlari (fazogir, olmaxon).
python dunyolar.py NOM CHIQISH.png [foiz] [spp]   NOM: koinot|koinotnihol|koinotstart|koinotmaydon|fazogir|ormon|ormonnihol|ormonstart|ormonmaydon|olmaxon
Sahna 360x880: ilovadagi 360x640 + tepada 240 birlik (baland telefonlar uchun). Joylar `content/garden.ts` bilan mos."""
import sys,math,os
import numpy as np, bpy
from loy import *
import bogcha as B
W=sys.argv[1]; OUT=os.path.abspath(sys.argv[2]); PC=int(sys.argv[3]) if len(sys.argv)>3 else 50; SPP=int(sys.argv[4]) if len(sys.argv)>4 else 24
rg=np.random.default_rng(5); HZ=dict(c=(.75,.85,.95),a=30,b=200,m=.8)
T='koinot' if W[0] in 'kf' else 'ormon';QAH=W in('fazogir','olmaxon');MAY=W.endswith('maydon');sahna((344,424) if QAH else (720,1440) if MAY else (720,1760),SPP,int(os.environ.get('THR','4')),False); sc=bpy.context.scene; sc.render.film_transparent=QAH or MAY; sc.render.resolution_percentage=PC
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=dict(koinot=.55,ormon=.85)[T]; sc.cycles.max_bounces=6; sc.cycles.transparent_max_bounces=12; sc.cycles.adaptive_threshold=.03
def vn(x,y,s=0):
    T=np.random.default_rng(s).random((256,256)); xi,yi=np.floor(x).astype(int),np.floor(y).astype(int); fx,fy=x-xi,y-yi; fx,fy=fx*fx*(3-2*fx),fy*fy*(3-2*fy); g=lambda a,b:T[a%256,b%256]
    return (g(xi,yi)*(1-fx)+g(xi+1,yi)*fx)*(1-fy)+(g(xi,yi+1)*(1-fx)+g(xi+1,yi+1)*fx)*fy
def fbm(x,y,o=5,s=0,ridge=False):
    r=0;a=.5
    for i in range(o): n=vn(x*2**i,y*2**i,s+i); r=r+a*((1-abs(2*n-1))**2 if ridge else n); a*=.5
    return r
def M(name,col=None,rough=.6,var=.14,vs=3,bump=0,bs=20,bd=.02,emit=0,coat=0,metal=0,trans=0,tex=None,ts=1,haze=True,sheen=0,sss=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree;N=t.nodes;L=t.links;b=N['Principled BSDF'];o=N['Material Output'];I=b.inputs
    I['Roughness'].default_value=rough;I['Coat Weight'].default_value=coat;I['Metallic'].default_value=metal;I['Sheen Weight'].default_value=sheen
    if sss: I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.2,.1,.06)
    tc=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=vs;n.inputs['Detail'].default_value=6;L.new(tc.outputs['Object'],n.inputs['Vector'])
    if tex:
        s=N.new('ShaderNodeSeparateXYZ');c=N.new('ShaderNodeCombineXYZ');L.new(tc.outputs['Object'],s.inputs[0]);L.new(s.outputs[0],c.inputs[0]);L.new(s.outputs[2],c.inputs[1]);mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(ts,)*3;L.new(c.outputs[0],mp.inputs[0]);im=N.new('ShaderNodeTexImage');im.image=bpy.data.images.load(os.path.abspath(tex));L.new(mp.outputs[0],im.inputs[0]);src=im.outputs[0]
    elif col is None: a=N.new('ShaderNodeAttribute');a.attribute_name='col';src=a.outputs['Color']
    else: a=N.new('ShaderNodeRGB');a.outputs[0].default_value=(*lin(col),1);src=a.outputs[0]
    mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=.3;mr.inputs[2].default_value=.7;mr.inputs[3].default_value=1-var;mr.inputs[4].default_value=1+var;L.new(n.outputs[0],mr.inputs[0])
    vm=N.new('ShaderNodeVectorMath');vm.operation='SCALE';L.new(src,vm.inputs[0]);L.new(mr.outputs[0],vm.inputs['Scale']);L.new(vm.outputs[0],I['Base Color'])
    if emit: L.new(vm.outputs[0],I['Emission Color']);I['Emission Strength'].default_value=emit
    if bump:
        n2=N.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=bs;n2.inputs['Detail'].default_value=8;L.new(tc.outputs['Object'],n2.inputs['Vector']);q=N.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=bd;L.new(n2.outputs[0],q.inputs['Height']);L.new(q.outputs[0],I['Normal'])
    sh=b.outputs[0]
    if trans: tl=N.new('ShaderNodeBsdfTranslucent');L.new(vm.outputs[0],tl.inputs[0]);mx=N.new('ShaderNodeMixShader');mx.inputs[0].default_value=trans;L.new(sh,mx.inputs[1]);L.new(tl.outputs[0],mx.inputs[2]);sh=mx.outputs[0]
    if haze:
        cd=N.new('ShaderNodeCameraData');r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=HZ['a'];r.inputs[2].default_value=HZ['b'];r.inputs[4].default_value=HZ['m'];L.new(cd.outputs['View Distance'],r.inputs[0]);e=N.new('ShaderNodeEmission');e.inputs[0].default_value=(*HZ['c'],1);mx=N.new('ShaderNodeMixShader');L.new(r.outputs[0],mx.inputs[0]);L.new(sh,mx.inputs[1]);L.new(e.outputs[0],mx.inputs[2]);sh=mx.outputs[0]
    L.new(sh,o.inputs[0]);return m
def tint(c,k=.0,n=1): c=lin(c); return np.clip(c*(1+rg.normal(0,k,(n,1)))+rg.normal(0,k*.05,(n,3)),0,1)
def grid(fx,x0,x1,y0,y1,nx,ny,m,colf=None):
    X,Y=np.meshgrid(np.linspace(x0,x1,nx),np.linspace(y0,y1,ny));Z=fx(X,Y);i,j=np.meshgrid(np.arange(nx-1),np.arange(ny-1));a=(j*nx+i).ravel();F=np.stack([a,a+1,a+nx+1,a+nx],-1);V=np.stack([X,Y,Z],-1).reshape(-1,3);return qur('g',V,F,m,colf(X,Y,Z).reshape(-1,3) if colf else None)
def barglar(P,Nn,size,m,cols): # barglar buluti
    n=len(P);u=rg.normal(size=(n,3));Nn=Nn+rg.normal(0,.55,(n,3));Nn/=np.linalg.norm(Nn,axis=1)[:,None];u-=(u*Nn).sum(1)[:,None]*Nn;u/=np.linalg.norm(u,axis=1)[:,None];v=np.cross(Nn,u);s=(size*rg.uniform(.7,1.3,n))[:,None]
    V=np.stack([P-u*s,P+v*s*.45+Nn*s*.12,P+u*s*1.1-Nn*s*.15,P-v*s*.45+Nn*s*.12],1).reshape(-1,3);a=np.arange(n)*4;F=np.concatenate([np.stack([a,a+1,a+2],-1),np.stack([a,a+2,a+3],-1)]);return qur('b_',V,F,m,np.repeat(cols,4,0))
def toj(blobs,n,size,m,c1,c2): # daraxt toji
    P=[];Q=[]
    w=np.array([b[1]**2 for b in blobs]);w=w/w.sum()
    for (c,r),k in zip(blobs,(w*n).astype(int)): d=rg.normal(size=(k,3));d/=np.linalg.norm(d,axis=1)[:,None];P.append(np.array(c)+d*r*(rg.uniform(.55,1.05,(k,1)))*[1,1,.85]);Q.append(d)
    P=np.concatenate(P);Q=np.concatenate(Q);z=(P[:,2]-P[:,2].min())/np.ptp(P[:,2]);t=np.clip(z+rg.normal(0,.22,len(P)),0,1)[:,None];barglar(P,Q,size,m,lin(c1)*(1-t)+lin(c2)*t);return P,Q
def maysa(P,h,m,c1,c2): # P: ildiz nuqtalari
    n=len(P);a=rg.uniform(0,6.28,n);d=np.stack([np.cos(a),np.sin(a),0*a],-1);w=np.stack([-np.sin(a),np.cos(a),0*a],-1);H=(h*rg.uniform(.5,1.35,n))[:,None];z=np.array([0,0,1.]);l=d*H*rg.uniform(.15,.6,(n,1));b=.045*H+.004
    V=np.stack([P-w*b,P+w*b,P+z*H*.55+l*.3+w*b*.8,P+z*H*.55+l*.3-w*b*.8,P+z*H*.95+l],1).reshape(-1,3);k=np.arange(n)*5;F=np.concatenate([np.stack([k,k+1,k+2],-1),np.stack([k,k+2,k+3],-1),np.stack([k+3,k+2,k+4],-1)]);t=np.clip(rg.normal(.5,.25,n),0,1)[:,None];tip=lin(c1)*(1-t)+lin(c2)*t;C=np.stack([tip*.35,tip*.35,tip*.8,tip*.8,tip*1.15],1).reshape(-1,3);return qur('m_',V,F,m,np.clip(C,0,1))
def guruh(f,loc,s=1,yaw=0):
    old=set(bpy.data.objects);f();e=bpy.data.objects.new('r',None);bpy.context.collection.objects.link(e)
    for o in bpy.data.objects:
        if o not in old and o is not e and o.parent is None: o.parent=e
    e.location=loc;e.scale=(s,)*3;e.rotation_euler=(0,0,math.radians(yaw));return e
def osmon(z,cl=.0,st=1.,cs=2.2): # z: [(balandlik,rang)]
    w=sc.world.node_tree;N=w.nodes;L=w.links;b=N['Background'];tc=N.new('ShaderNodeTexCoord');s=N.new('ShaderNodeSeparateXYZ');L.new(tc.outputs['Generated'],s.inputs[0]);r=N.new('ShaderNodeValToRGB');E=r.color_ramp.elements;E[0].position,E[0].color=z[0][0],(*lin(z[0][1]),1);E[1].position,E[1].color=z[-1][0],(*lin(z[-1][1]),1)
    for p,c in z[1:-1]: x=E.new(p);x.color=(*lin(c),1)
    L.new(s.outputs[2],r.inputs[0]);o=r.outputs[0]
    if cl:
        mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,2.6);L.new(tc.outputs['Generated'],mp.inputs[0]);n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=cs;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.52;L.new(mp.outputs[0],n.inputs['Vector']);q=N.new('ShaderNodeMapRange');q.inputs[1].default_value=.50;q.inputs[2].default_value=.68;q.inputs[4].default_value=cl;q.interpolation_type='SMOOTHSTEP';L.new(n.outputs[0],q.inputs[0]);mx=N.new('ShaderNodeMix');mx.data_type='RGBA';L.new(q.outputs[0],mx.inputs[0]);L.new(o,mx.inputs[6]);mx.inputs[7].default_value=(1,.97,.92,1);o=mx.outputs[2]
    L.new(o,b.inputs[0]);b.inputs[1].default_value=st
def quyosh(el,az,e,c=(1,.84,.62),a=.03): # az: 0 = kameradan, + o'ngdan
    v=Vector((math.sin(math.radians(az))*math.cos(math.radians(el)),-math.cos(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(el))));l=bpy.data.lights.new('q','SUN');l.energy=e;l.color=c;l.angle=a;o=bpy.data.objects.new('q',l);o.rotation_euler=v.to_track_quat('Z','Y').to_euler();sc.collection.objects.link(o)
def chiroq(p,e,c=(1,.7,.35),r=.1): l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r;o=bpy.data.objects.new('p',l);o.location=p;sc.collection.objects.link(o)
def cam(p,t,lens,f=None,ap=2.8): o=kamera(p,t,lens=lens);d=o.data;d.sensor_fit='VERTICAL';d.sensor_height=36;d.dof.use_dof=bool(f);d.dof.focus_distance=f or 10;d.dof.aperture_fstop=ap
def revolve(pr,c,m,n=128,rf=None,cf=None):
    pr=np.array(pr,float);a=np.linspace(0,2*np.pi,n,endpoint=False);R=pr[:,0][:,None]*(rf(a,np.linspace(0,1,len(pr))[:,None]) if rf else np.ones((1,n)));V=np.stack([R*np.cos(a),R*np.sin(a),np.broadcast_to(pr[:,1][:,None],R.shape)],-1);i,j=np.meshgrid(np.arange(n),np.arange(len(pr)-1));F=np.stack([j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i],-1).reshape(-1,4);col=cf(np.broadcast_to(a,R.shape),V[...,2]).reshape(-1,3) if cf else None;return qur('v_',V.reshape(-1,3)+np.array(c,float),F,m,col)
def interp(p,n): from scipy.interpolate import PchipInterpolator as I; p=np.array(p,float);t=np.linspace(0,1,len(p));return I(t,p)(np.linspace(0,1,n))

# --- kamera: ilova koordinatasi (x 0..360, y -240..640) <-> 3D ---
F=782.;KH=5.;PCH=math.radians(15.7)
def nurlar(x,y,p): # piksel yo'nalishi (kamera (0,0,KH), oldinga +y, p — pastga qarash burchagi)
    a,b=(x-180)/F,(200-y)/F;return np.array([a,math.cos(p)+b*math.sin(p),-math.sin(p)+b*math.cos(p)])
def yerda(x,y,h=0.): d=nurlar(x,y,PCH);t=(KH-h)/-d[2];return np.array([0,0,KH])+d*t,t # yerdagi nuqta, chuqurlik
def fazoda(x,y,t): return np.array([0,0,0.])+nurlar(x,y,0)*t
def kam(h,p,f=None,ap=4): o=kamera((0,0,h),(0,math.cos(p),h-math.sin(p)),lens=32);d=o.data;d.sensor_fit='VERTICAL';d.sensor_height=36;d.dof.use_dof=bool(f);d.dof.focus_distance=f or 9;d.dof.aperture_fstop=ap
JOY=((280,216),(71,286),(289,388),(81,442),(283,592)) # joylarning oyog'i (yozuv lavhasi ustida)
def sayyora(c,r,cs,f=3,b=.6,halqa=None,cr=0,seed=0):
    d=np.array(c,float);u,v=np.meshgrid(np.linspace(0,2*np.pi,260,endpoint=False),np.linspace(.001,np.pi-.001,150));D=np.stack([np.cos(v),np.sin(v)*np.cos(u),np.sin(v)*np.sin(u)],-1);q=fbm(D[...,0]*f+D[...,2]*2+20,D[...,1]*f+D[...,2]*f*.8+20,6,seed);h=1+.05*b*(q-.5)*2
    if cr:
        for k in range(cr): e=rg.normal(size=3);e/=np.linalg.norm(e);w=rg.uniform(.12,.32);a=np.arccos(np.clip(D@e,-1,1))/w;h=h-.05*np.exp(-(a/.75)**4)*w*3+.03*np.exp(-((a-1)/.18)**2)*w*3
    t=np.clip((q-.28)/.42,0,1);K=np.array([lin(x) for x in cs]);p=t*(len(cs)-1);i0=np.minimum(p.astype(int),len(cs)-2);w=(p-i0)[...,None];col=K[i0]*(1-w)+K[i0+1]*w;V=(D*h[...,None]*r).reshape(-1,3)+d;i,j=np.meshgrid(np.arange(260),np.arange(149));a=j*260+i;bb=j*260+(i+1)%260;qur('s_',V,np.stack([a,a+260,bb+260,bb],-1).reshape(-1,4),M('s'+str(c),None,.5,.08,3,.25,16,.03,coat=.35),col.reshape(-1,3))
    if halqa:
        R=rot(24,-16,0);a=np.linspace(0,2*np.pi,240);rr=np.linspace(1.35,2.1,40);A,RR=np.meshgrid(a,rr);V=np.stack([RR*np.cos(A),RR*np.sin(A),0*A],-1)*r@R.T+d;cc=(lin(halqa)*(.55+.6*vn(RR*14,0*RR)[...,None]));k=np.arange(39*240).reshape(39,240)[:,:-1].ravel();qur('h_',V.reshape(-1,3),np.stack([k,k+1,k+241,k+240],-1),M('hal',None,.5,trans=.3),np.clip(cc.reshape(-1,3),0,1))
def osm():
    HZ.update(m=0);osmon([(0,'#1a0f45'),(.3,'#241a63'),(.6,'#120b38'),(1,'#080520')],.0,.55)
    N=sc.world.node_tree.nodes;L=sc.world.node_tree.links;tc=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.7;n.inputs['Detail'].default_value=10;L.new(tc.outputs['Generated'],n.inputs['Vector']);r=N.new('ShaderNodeValToRGB');E=r.color_ramp.elements;E[0].position=.45;E[0].color=(.006,.005,.035,1);E[1].position=.75;E[1].color=(.55,.10,.42,1);x=E.new(.58);x.color=(.05,.03,.28,1);L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],N['Background'].inputs[0])
    quyosh(35,-60,5.5,(1,.86,.68),.05);quyosh(10,120,1.6,(.45,.55,1),.2)
    st=M('yul','#fff4d8',.5,emit=9)
    for i in range(520): p=fazoda(rg.uniform(-40,400),rg.uniform(-250,650),60);shar(p,.04+.13*rg.random()**5,st,n=6)
def rak(p,s,rz):
    oq=M('kor','#fbf6ee',.25,.03,coat=.8);qz=M('qiz','#ef3f3a',.3,.05,coat=.8);ko=M('oyn','#36b7e8',.08,.05,coat=1,emit=.5);ol=M('olt','#ffc53a',.25,metal=.8)
    def f():
        revolve(interp([(.30,-.95),(.52,-.5),(.60,.1),(.50,.8),(.28,1.25)],40),(0,0,0),oq,64);revolve(interp([(.285,1.24),(.18,1.5),(.06,1.72),(.001,1.80)],20),(0,0,0),qz,64);revolve([(.30,-.95),(.36,-1.15),(.22,-1.15),(.2,-.95)],(0,0,0),ol,40);revolve([(.605,-.02),(.62,.03),(.62,.12),(.602,.17)],(0,0,0),qz,64)
        shar((0,-.50,.60),(.24,.10,.24),ko,rot(-8,0,0));trubka([(.25*math.cos(a),-.545-.02*math.sin(a),.60+.25*math.sin(a)) for a in np.linspace(0,2*np.pi,24)],.035,ol)
        for a in(-90,30,150): c,s=math.cos(math.radians(a)),math.sin(math.radians(a));Lx=Loy().cap((c*.45,s*.45,-.45),(c*.85,s*.85,-1.05),.10,.07,'#ef3f3a',.1).cap((c*.85,s*.85,-1.0),(c*.85,s*.85,-1.35),.08,.05,'#ef3f3a',.05);Lx.setka('q',qz if 0 else M('qv',None,.3,coat=.8),70)
        ot=M('olov','#ff9a2a',.5,emit=14);o2=M('olov2','#fff0a0',.5,emit=22);revolve(interp([(.20,-1.1),(.26,-1.45),(.13,-1.95),(.001,-2.4)],24),(0,0,0),ot,32);revolve(interp([(.12,-1.12),(.15,-1.4),(.001,-1.85)],16),(0,-.1,0),o2,24)
    e=guruh(f,p,s,0);e.rotation_euler=[math.radians(a) for a in rz]
RANG=(['#f7a64a','#ffd98c','#e8693c','#fbe3b0'],['#2f9be8','#7fd0ff','#3fb04a','#a5e06a'],['#a83df0','#ff7ad1','#ffd0ef'],['#ff5f6d','#ff9a5a','#ffd36b'],['#22b8ae','#7ff0dc','#d8fff4'])
def koinot():
    osm();t=9.;P=[]
    for i,(x,y) in enumerate(JOY): r=60*t/F;c=fazoda(x,y+34,t);P.append(c);sayyora(tuple(c),r,RANG[i],(1.2,2.2,2.2,2,2)[i],.35,None,(0,0,7,9,0)[i],seed=3+i)
    yl=M('yl','#ffd75a',.5,emit=4);from scipy.interpolate import CubicSpline as C
    n=fazoda(180,690,t);Q=C(np.arange(6),np.array([n,P[4],P[3],P[2],P[1],P[0]])+[0,.9,0])(np.linspace(0,5,64))
    for q in Q: shar(q,.030,yl,n=10)
    sayyora(tuple(fazoda(74,-60,22)),58*22/F,['#ffb347','#ffe0a0','#f08a4b'],1.2,.12,'#ffd9a0',seed=2);sayyora(tuple(fazoda(312,-150,30)),30*30/F,['#4fd6c8','#b8fff2'],2,.4,seed=14);sayyora(tuple(fazoda(20,-200,30)),22*30/F,['#ff8fc0','#ffd0e6'],2,.4,seed=17)
    rak(fazoda(84,140,12),.5,(-14,34,8));kam(0,0)
def koinotnihol():
    osm();t=9.;r=430*t/F;sayyora(tuple(fazoda(180,770,t+1.5)),r,['#7d6bd6','#a996f2','#cbbcff','#8a78e0'],5,.05,cr=22,seed=21);c=fazoda(180,770,t+1.5);n=nurlar(180,452,0);b=n@c;d=n*(b-math.sqrt(b*b-n@n*(c@c-r*r)))/(n@n)
    u=(d-c)/r;e=guruh(lambda:shar((0,0,0),(.52,.52,.10),M('tuproq','#6b4630',.95,.3,6,.8,14,.05),n=40),tuple(d),1,0);e.rotation_euler=[math.atan2(-u[1],u[2]),0,0]
    sayyora(tuple(fazoda(300,40,22)),40*22/F,['#ffb347','#ffe0a0','#f08a4b'],1.2,.12,'#ffd9a0',seed=2);sayyora(tuple(fazoda(46,-110,30)),30*30/F,RANG[4],2,.4,seed=14);kam(0,0)
def koinotstart():
    osm();t=9.;sayyora(tuple(fazoda(180,930,t)),440*t/F,['#7d6bd6','#a996f2','#cbbcff','#8a78e0'],5,.05,cr=30,seed=21)
    sayyora(tuple(fazoda(86,190,20)),62*20/F,RANG[0],1.2,.12,'#ffd9a0',seed=2);sayyora(tuple(fazoda(300,330,16)),36*16/F,['#1b6fd0','#2f9be8','#3fb04a','#8bd05a','#ffffff'],2.4,.7,seed=5);sayyora(tuple(fazoda(46,392,14)),26*14/F,RANG[2],2.2,.6,cr=9,seed=9);sayyora(tuple(fazoda(330,-120,30)),30*30/F,RANG[4],2,.4,seed=14)
    rak(fazoda(262,196,12),1.0,(-14,28,8));kam(0,0)
def koinotmaydon():
    HZ.update(c=(.80,.76,1),a=12,b=60,m=.7);quyosh(35,-50,5,(1,.9,.78),.05)
    def h(X,Y):
        z=.5*(fbm(X*.22,Y*.22,4,3)-.5);r=np.random.default_rng(4)
        for _ in range(34): x,y,w=r.uniform(-9,9),r.uniform(6,24),r.uniform(.4,1.3);d=np.hypot(X-x,Y-y)/w;z=z-.24*w*np.exp(-(d/.75)**4)+.13*w*np.exp(-((d-1)/.2)**2)
        return z
    grid(h,-26,26,1,50,640,640,M('oy','#b7a6f5',.7,.1,3,.3,14,.03));osmon([(0,'#cfc6ff'),(1,'#a8b4ff')],0,.6);kam(KH,PCH)
def fazogir():
    HZ.update(m=0);studiya()
    ol=M('olt','#ffc53a',.25,metal=.8);qz=M('qiz','#ef3f3a',.3,.05,coat=.8)
    L=Loy();w='#fbfaf6';L.ell((0,0,.62),(.34,.28,.38),w,.08);[L.cap((x*.17,0,.36),(x*.19,-.04,.12),.13,.14,w,.05).ell((x*.19,-.10,.08),(.15,.2,.1),'#ff8a3c',.03) for x in(-1,1)];L.cap((-.28,0,.80),(-.55,-.12,.62),.115,.10,w,.05).ell((-.60,-.15,.58),(.12,.12,.12),'#ff8a3c',.03);L.cap((.28,0,.82),(.58,-.05,1.18),.115,.10,w,.05).ell((.62,-.06,1.26),(.12,.12,.13),'#ff8a3c',.03);L.ell((0,0,1.28),(.42,.40,.40),w,.04);L.ell((0,.27,.70),(.25,.14,.30),'#d8d6e2',.03)
    def faz():
        L.setka('f',M('fz',None,.45,.03,coat=.3),190);f=Loy().ell((0,-.13,1.27),(.34,.31,.30),'#f2b98d',.02).setka('yuz_b',M('ter',None,.5,sss=.2),90);bpy.context.view_layer.update();y=Yuz(f);q=mat('k','#17100F',.12,coat=1);o=mat('oq2','#fff',.2,emit=.9) if 0 else mat('oq2','#FFFFFF',.2,emit=.9);[y.koz(x,1.29,.058,q,o) for x in(-.12,.12)];y.chiziq([(-.07,1.16),(-.03,1.135),(.03,1.135),(.07,1.16)],.011,mat('og','#7a3028',.6));[shar(y.n(x,1.195)[0],(.05,.018,.035),mat('pu','#FF9FA6',.7)) for x in(-.19,.19)]
        trubka([(.36*math.cos(a),-.235+.06*abs(math.sin(a))*0,1.27+.33*math.sin(a)) for a in np.linspace(0,2*np.pi,30)],.045,ol);B.kub((0,-.29,.66),(.24,.05,.16),qz,.03);[shar((x,-.325,.66),.025,M('tg'+str(x),c,.3,emit=2)) for x,c in((-.06,'#ffe04d'),(0,'#5fe07a'),(.06,'#52c5ff'))]
    guruh(faz,(0,0,0),1,10);qahr()
def qahr():
    D=[o for o in bpy.data.objects if o.type=='MESH'];bpy.context.view_layer.update();V=np.concatenate([np.array([o.matrix_world@v.co for v in o.data.vertices]) for o in D]);x0,x1,z0,z1=V[:,0].min(),V[:,0].max(),V[:,2].min(),V[:,2].max();s=max((z1-z0)/200*212,(x1-x0)/166*212);kamera(((x0+x1)/2,-9,z0-.012*s+s/2),((x0+x1)/2,0,z0-.012*s+s/2),orto=s)
def YOL(y): return .10*y*np.sin(1.35*np.log(np.maximum(y,1))*2.2+.6)
def KENG(y): return .22+.030*y
def yer(kun=True):
    global lm,po,yg,tom,H,h,ulkan,uycha,px
    HZ.update(c=(.60,.80,.46),a=10,b=60,m=.62);osmon([(0,'#cfe8a8'),(.3,'#ffeeb0'),(.6,'#cfeee0'),(1,'#8fd0f0')],0,.85);quyosh(44,-48,6.5,(1,.86,.56),.05);quyosh(30,150,5,(1,.84,.5),.05)
    px=YOL;h=lambda X,Y:.22*(fbm(X*.3,Y*.3,4,9)-.5)-.06*np.exp(-((X-px(Y))/KENG(Y))**4)
    def cf(X,Y,Z): d=np.exp(-((X-px(Y))/KENG(Y))**4)[...,None];n=fbm(X*1.5,Y*1.5,4,8)[...,None];return (lin('#2f5a1c')*(1-n)+lin('#6d9a35')*n)*(1-d)+lin('#a87b4c')*(.7+.5*n)*d
    grid(h,-30,30,2,60,640,640,M('yer',None,.9,.25,5,.7,20,.04),cf);H=lambda x,y:float(h(np.array(float(x)),np.array(float(y))))
    n=210000;Y=3.6+26*rg.random(n)**1.7;X=rg.uniform(-1,1,n)*(.6+Y*.30);k=np.abs(X-px(Y))>KENG(Y)*(1+.3*rg.random(n));k&=vn(X*.9,Y*.9,2)>.22;X,Y=X[k],Y[k];maysa(np.stack([X,Y,h(X,Y)-.01],-1),.12+.006*Y,M('mm',None,.55,.05,trans=.45),'#3f8a24','#a8d648')
    lm=M('barg',None,.45,.05,trans=.5);po=M('post','#6e4b31',.95,.4,2.2,1.0,5,.14);yg=M('yog','#a8713d',.65,.35,6,.5,18,.02);tom=M('tom','#c9502f',.7,.3,5,.8,12,.05)
    def ulkan(x,y,R,ht=11):
        a=np.linspace(0,2*np.pi,90,endpoint=False);z=np.linspace(-.4,ht,120);A,Z=np.meshgrid(a,z);sd=int(abs(x)*10+y*3)%50;r=R*(1-.035*Z)+R*.9*np.exp(-np.clip(Z,0,99)/.55)*(.45+.55*np.cos(A*5+sd))*.8;r=r*(1+.09*np.sin(A*17+3*fbm(A*2+5,Z*.5+5,3,sd)*5)*.6+.05*(fbm(A*3+9,Z+9,4,sd)-.5));V=np.stack([x+r*np.cos(A)+.12*np.sin(Z*.5+sd),y+r*np.sin(A),H(x,y)+Z],-1);i,j=np.meshgrid(np.arange(90),np.arange(119));moss=np.clip(1.3-Z/2.2+.8*(fbm(A*2,Z*2,4,4)-.5)*3,0,1)[...,None]*.75;c=lin('#7a5638')*(1-moss)+lin('#5f8f2c')*moss;qur('t_',V.reshape(-1,3),np.stack([j*90+i,j*90+(i+1)%90,(j+1)*90+(i+1)%90,(j+1)*90+i],-1).reshape(-1,4),M('po'+str(x),None,.95,.35,2.2,1.,6,.12),c.reshape(-1,3))
    def uycha(r=.95):
        revolve([(.001,0),(r*1.45,0),(r*1.45,.1),(.001,.1)],(0,0,0),yg,48)
        for a in np.arange(16)*.3927: p=np.array([r*1.38*math.cos(a),r*1.38*math.sin(a),0]);trubka([p,p+[0,0,.48]],.03,yg)
        trubka([(r*1.38*math.cos(a),r*1.38*math.sin(a),.48) for a in np.linspace(0,2*np.pi,30)],.03,yg)
        revolve(np.array([(r*.86,.1),(r*.95,.7),(r*.9,1.45)]),(0,0,0),M('dev','#f0cf9a',.75,.15,4,.5,14,.03),64)
        revolve(interp([(r*1.38,1.28),(r*.95,1.7),(r*.45,2.2),(r*.12,2.75),(.001,2.95)],60),(0,0,0),tom,64,lambda a,t:1+.03*np.sin(a*22+np.floor(t*14)*1.6)+.03*(t*14%1<.25))
        B.kub((0,-r*.93,.62),(.44,.10,.95),M('esh','#2a8a8f',.5,.2,8),.05);shar((.14,-r*1.0,.62),.03,mat('ol','#FFC928',.25,metal=.7),n=10)
        for a in(-52,52): c,s=math.sin(math.radians(a)),-math.cos(math.radians(a));p=(c*r*.93,s*r*.93,.92);shar(p,(.21,.06,.21),M('oy','#ffcf70',.3,.05,emit=5,haze=False),rot(0,0,a));R_=rot(0,0,a);trubka([np.array(p)+R_@np.array([.22*math.cos(q),-.05,.22*math.sin(q)]) for q in np.linspace(0,2*np.pi,22)],.03,yg)
    global qoz,pap
    def qoz(x,y,s,c):
        z=H(x,y);revolve(interp([(s*.30,-.05),(s*.22,s*.5),(s*.26,s*1.0)],14),(x,y,z),M('oyoq','#f7ead2',.7,.08),24);revolve(interp([(s*.2,s*.95),(s*.85,s*.85),(s*.80,s*1.15),(s*.5,s*1.45),(.001,s*1.6)],26),(x,y,z),M('qal'+c,c,.35,.12,5,coat=.5,sss=.1),40)
        for k in range(9): q=k*2.4;f=.18+.55*(k/9);R=s*.80*math.sin(f*1.5);shar((x+R*math.cos(q),y+R*math.sin(q),z+s*(1.58-.62*f**1.8)),(s*.10,s*.10,s*.045),mat('oqn','#FFF8EA',.6),n=12)
    fr=M('pap',None,.5,.05,trans=.4)
    def pap(x,y,k=1.):
        for q in np.arange(9)*.7: t=np.linspace(0,1,24);l=k*rg.uniform(.6,.95);sp=np.stack([x+math.cos(q)*t*l,y+math.sin(q)*t*l,H(x,y)+l*(1.25*t-1.05*t**2.2)],-1);S=np.array([-math.sin(q),math.cos(q),.0]);PP=np.concatenate([sp+S*s*.11*(1-t)[:,None] for s in(-1,1)]);barglar(PP,np.tile([0,0,1.],(48,1)),.10,fr,tint('#5fae35',.18,48));trubka(sp[::5],.008,yg)
def orqa(): # uzoqdagi daraxtlar, uychalar
    for x,y,t in((-14,26,1.2),(-9,30,1.1),(-4.5,34,1.2),(1,37,1.2),(6,33,1.2),(11,28,1.2),(16,31,1.3),(-20,33,1.4),(21,36,1.4),(-7,42,1.3),(8,45,1.4),(-1.5,46,1.3)): ulkan(x,y,t,26)
    toj([((rg.uniform(-22,22),rg.uniform(20,44),rg.uniform(11,19)),3.2) for _ in range(46)],90000,.34,lm,'#3f8a2a','#c2e264')
def uylar():
    for x,y,r,s,yw in((-4.5,17.5,.9,1.35,18),(5.0,24.5,1.1,1.5,-16)): ulkan(x,y,r,26);guruh(uycha,(x*.96,y-.5,4.3 if x<0 else 4.6),s,yw)
def nurq(n=26):
    qz=M('nurq','#ffd23a',.5,emit=3.2,haze=False)
    for i in range(n): p=np.array([0,0,KH])+nurlar(rg.uniform(0,360),rg.uniform(-180,600),PCH)*rg.uniform(4.5,14);p[2]=max(p[2],.3);shar(p,.022+.02*rg.random(),qz,n=8)
def tonka(x,y,r): # yo'nilgan to'nka — o'yin joyi
    z=float(h(np.array(x),np.array(y)))-.05;q=M('pst'+str(x),'#7a5232',.95,.4,2.2,1.,5,.12);n=96
    revolve([(1.22*r,0),(1.06*r,.10*r),(1.0*r,.26*r),(1.0*r,.42*r),(.95*r,.45*r)],(x,y,z),q,n,lambda a,t:1+.045*np.sin(a*11+3)+.03*np.sin(a*23))
    R_=np.linspace(.001,1,60);revolve(np.stack([R_*.96*r,np.full(60,.45*r)],-1),(x,y,z),M('kes',None,.7,.06,8,.2,30,.01),n,lambda a,t:1+.045*np.sin(a*11+3)*t,lambda a,Z:np.repeat((lin('#e8bd80')*(1-.28*(np.sin(R_*46)>.35)[:,None]))[:,None],n,1))
def ormon():
    yer();orqa();uylar()
    for x,y in JOY: p,t=yerda(x,y+4,.3);tonka(p[0],p[1],62*t/F)
    for x,y,s,c in((150,262,.30,'#e23b2e'),(166,268,.2,'#e23b2e'),(196,420,.2,'#f0932b'),(24,520,.22,'#e23b2e'),(40,528,.15,'#e23b2e'),(346,470,.2,'#e23b2e'),(180,604,.13,'#f0932b')): p,t=yerda(x,y);qoz(p[0],p[1],s,c)
    for x,y in((8,350),(356,300),(352,486),(6,560),(168,190),(12,220)): p,t=yerda(x,y);pap(p[0],p[1],1.1)
    nurq();kam(KH,PCH)
def ormonnihol():
    yer();orqa();uylar();p,t=yerda(180,452);z=.0
    shar((p[0],p[1],-.10),(1.25,1.0,.22),M('dog','#6d9a35',.95,.3,4,.8,12,.06),n=60);shar((p[0],p[1],.07),(.62,.5,.08),M('tuproq','#5a3a22',.95,.3,6,.8,14,.05),n=40)
    for x,y,s,c in((310,500,.20,'#e23b2e'),(330,512,.14,'#e23b2e'),(250,330,.2,'#f0932b')): p,t=yerda(x,y);qoz(p[0],p[1],s,c)
    for x,y in((8,400),(352,380),(350,590)): p,t=yerda(x,y);pap(p[0],p[1],1.1)
    nurq(18);kam(KH,PCH)
def ormonstart():
    yer();orqa();uylar()
    for x,y,s,c in((60,470,.24,'#e23b2e'),(82,482,.15,'#e23b2e'),(312,452,.26,'#e23b2e'),(44,330,.2,'#f0932b')): p,t=yerda(x,y);qoz(p[0],p[1],s,c)
    for x,y in((8,440),(354,400),(20,270),(348,580),(10,600)): p,t=yerda(x,y);pap(p[0],p[1],1.1)
    nurq(30);kam(KH,PCH)
def ormonmaydon(): # osmonsiz: maysa va uzoq daraxtlar
    global YOL;YOL=lambda y:0*y+99.;yer();toj([((x,30+rg.normal(0,1.5),rg.uniform(.6,1.6)),1.8) for x in np.linspace(-24,24,26)],60000,.26,lm,'#4c9a33','#c2e264');kam(KH,PCH)
def olmaxon():
    HZ.update(m=0);studiya()
    def olm():
        C='#d9702a';Wt='#ffe9cc';L=Loy();L.ell((0,.06,.50),(.30,.29,.42),C,.08).ell((0,-.16,.48),(.20,.15,.32),Wt,.05).ell((0,-.05,1.10),(.40,.35,.35),C,.06).ell((0,-.36,1.0),(.17,.12,.12),Wt,.05)
        for s in(-1,1): L.ell((s*.26,.0,.16),(.15,.24,.15),C,.06).ell((s*.22,-.24,.06),(.10,.17,.06),C,.04).cap((s*.25,-.10,.66),(s*.12,-.36,.56),.085,.075,C,.05).cap((s*.27,-.02,1.36),(s*.33,0,1.58),.10,.02,C,.04).ell((s*.26,-.27,1.03),(.12,.10,.10),Wt,.05)
        L.egri([(.05,.30,.18),(.42,.62,.35),(.55,.60,.95),(.38,.42,1.40),(.66,.36,1.55)],.15,.24,'#c65f1e',.1).ell((.62,.35,1.50),(.17,.17,.17),'#ffcf94',.10);o=L.setka('ol',M('mx',None,.75,.12,8,.5,60,.012,sheen=.6),190);bpy.context.view_layer.update();y=Yuz(o);q=mat('k','#17100F',.12,coat=1);e=mat('oq','#FFFFFF',.2,emit=.9);[y.koz(x,1.15,.085,q,e) for x in(-.17,.17)];p,_=y.n(0,1.06);shar(p,(.045,.035,.032),q,n=16);y.chiziq([(-.06,.975),(-.03,.955),(0,.975),(.03,.955),(.06,.975)],.010,mat('og','#5A3030',.6));shar((0,-.42,.56),(.10,.10,.12),M('yong','#b87a35',.5,.2,9,coat=.3),n=22);shar((0,-.42,.655),(.115,.115,.05),M('yq','#6e4423',.8),n=22)
    guruh(olm,(0,0,0),1,-12);qahr()
if __name__=='__main__':
    globals()[W]();chiz(OUT);print(W,'tayyor',flush=True)
