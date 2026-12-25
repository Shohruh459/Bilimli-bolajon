"""Predmetlar (3D): Ranglar, Sanash, Katta-kichik. python narsalar.py CHIQISH_PAPKA [px] [id ...]

Bu yerda rang o'rgatiladi: rang content/colors.ts dagiga yaqin chiqishi `rang.py` bilan tekshiriladi.
"""
import sys
import hayvonlar as HV, bogcha as B
from bogcha import *
R_,Y_,K_,G_,O_,P_,U_,J_='#D81F1B','#FFE000','#1478E0','#35A03A','#FF9000','#8420A8','#EC2F73','#75492F' # taniladigan ranglar
YB=['#3FA53F','#56BC4A'] # barg
def qalin(P,rad,m,col=None,k=26): # radiusi har nuqtada berilgan egri jism
    from scipy.interpolate import CubicSpline as CS
    P=np.array(P,float);t=np.linspace(0,1,len(P));T=np.linspace(0,1,70);X=CS(t,P)(T);r=np.array([rad(a) for a in T]);D=np.gradient(X,axis=0);D/=np.linalg.norm(D,axis=1)[:,None];up=np.array([0,1.,0]);A_=np.cross(D,up);A_/=np.linalg.norm(A_,axis=1)[:,None];b=np.cross(D,A_);a=np.linspace(0,2*np.pi,k,endpoint=False);v=(X[:,None]+r[:,None,None]*(np.cos(a)[None,:,None]*A_[:,None]+np.sin(a)[None,:,None]*b[:,None])).reshape(-1,3);v=np.r_[v,X[:1],X[-1:]];n=len(T);F=[[j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i] for j in range(n-1) for i in range(k)]+[[n*k,(i+1)%k,i] for i in range(k)]+[[n*k+1,(n-1)*k+i,(n-1)*k+(i+1)%k] for i in range(k)];tt=np.r_[np.repeat(T,k),0,1];return qur('qalin',v,F,m,col(v,tt) if col else None)
def yap(p,R,L,W,c=None,eg=.25,tomir=False,n=26): # barg: p — bandi, R — burilish, z bo'ylab o'sadi, yuzi -y
    p=np.array(p,float);m=C(c or YB[0],.5,.15);t=np.linspace(0,1,n);w=np.linspace(-1,1,13);f=lambda t:W*np.sin(np.pi*np.clip(t,0,1)**.8)**.85;g=lambda t,s:np.stack([s*f(t),-eg*L*(t*t)*.6-.18*np.abs(s)*f(t)+.02*np.cos(s*1.5),t*L],-1);S,T=np.meshgrid(w,t);v=g(T,S).reshape(-1,3)@R.T+p;i,j=np.meshgrid(np.arange(12),np.arange(n-1));q=(j*13+i).ravel();o=qur('yap',v,np.stack([q,q+1,q+14,q+13],1),m);d=o.modifiers.new('q','SOLIDIFY');d.thickness=.035*L**.5;d.offset=0;d=o.modifiers.new('s','SUBSURF');d.levels=d.render_levels=1
    if tomir:
        z=C(tomir,.5);h=lambda t,s:R@(g(np.array(t),np.array(s))-[0,.028*L**.5,0])+p;trubka([h(a,0) for a in np.linspace(-.10,.96,9)],(.030*L,.010*L),z)
        for a in(.2,.36,.52,.68):
            for s in(-1,1): trubka([h(a+.13*b,s*.80*b) for b in(0,.5,1)],(.016*L,.007*L),z,8)
def band(p,q,r=.035): trubka([p,(np.array(p)+q)/2+[.02,0,0],q],(r,r*1.25),C('#7A4C2E',.7))
def meva(prof,c,coat=.55,col=None): return aylan(prof,mat('m',None if col else c,.32,coat,sss=.05),(0,0,0),72,col)
def olma():
    t=np.linspace(0,np.pi,60);meva([(max(0,.70*math.sin(a)*(1-.17*math.cos(a))),.72-.72*math.cos(a)-(.27*math.exp(-((np.pi-a)/.42)**2))+.10*math.exp(-(a/.30)**2)) for a in t],R_);band((0,0,1.16),(.10,-.02,1.62));yap((.05,-.02,1.42),rot(0,62,0)@rot(0,0,-20),.62,.17,None,.1,'#2E8534')
def qulupnay():
    f=lambda t:.62*math.sin(np.pi*t**1.45)**.60 if 0<t<1 else 0;P=[(f(t),1.30*t) for t in np.linspace(0,1,60)];meva(P,R_);s=C('#FFD75A',.4,.3)
    for j,z in enumerate(np.linspace(.17,1.08,6)):
        r=f(z/1.3);n=max(5,int(r*17))
        for i in range(n): a=2*np.pi*(i+(j%2)*.5)/n;sl=(f(z/1.3+.02)-f(z/1.3-.02))/.052;N=np.array([math.cos(a),math.sin(a),-sl]);shar((r*math.cos(a),r*math.sin(a),z),(.024,.038,.014),s,yon(N),10)
    for i in range(7): a=i*.9;yap((0,0,1.33),rot(0,0,math.degrees(a))@rot(86+5*(i%2),0,0),.50,.14,YB[i%2],.30)
    trubka([(0,0,1.28),(.03,0,1.46),(.10,0,1.58)],(.045,.035),C(YB[0]))
def yuzli(h,ex,ez,er,cx,cz,kul,cr=.08): h.yuz(ex,ez,er,cx,cz,cr);h.kul(*kul)
def quyosh():
    h=HV.H();h.L.ell((0,0,.95),(.58,.50,.58),Y_);h.tayyor(None,130);yuzli(h,.19,1.04,.085,.35,.87,(.86,.15,.085,.022));m=mat('nr',Y_,.45,coat=.2)
    for i in range(12): a=i*np.pi/6;d=np.array([math.sin(a),0,math.cos(a)]);trubka([np.array([0,0,.95])+d*.72,np.array([0,0,.95])+d*(.92 if i%2 else 1.0)],(.075,.055),m,16)
def banan():
    P=[(-.80,0,1.18),(-.62,0,.66),(-.20,0,.32),(.34,0,.24),(.84,0,.48)];rad=lambda t:.225*min(1,(t/.16+.28))*min(1,((1-t)/.17+.26))
    def col(v,t): w=np.clip((.075-t)/.02,0,1)+np.clip((t-.965)/.015,0,1);g=np.clip((.16-t)/.10,0,1)*.35;c=lin(Y_)*(1-g[:,None])+lin('#B8C93A')*g[:,None];w=np.clip(w,0,1)[:,None];return c*(1-w)+lin('#6B4A2C')*w
    o=qalin(P,rad,mat('bn',None,.42,.25),col);trubka([(-.80,0,1.16),(-.86,0,1.36)],(.062,.075),C('#6B4A2C'))
    m=C('#E8AE12',.5);[trubka([(x,-r*.985,z) for x,z,r in((-.66,.86,.17),(-.40,.50,.222),(0,.30,.226),(.40,.29,.216),(.66,.40,.15))],(.010,.007),m,8)]
def baliq():
    h=HV.H();L=h.L;c=K_;d='#0F5BB5';L.ell((-.10,0,.80),(.72,.40,.50),c,.08).egri([(.45,0,.80),(.66,0,.80)],.20,.13,c,.12)
    for s in(-1,1): L.egri([(.66,0,.80),(.84,0,.80+s*.17),(1.02,0,.80+s*.42)],.12,.085,d,.05)
    L.ell((-.02,0,1.30),(.30,.05,.17),d,.05,rot(0,16,0)).ell((-.02,0,.32),(.20,.05,.13),d,.05,rot(0,-20,0)).ell((.05,-.38,.72),(.19,.06,.11),d,.03,rot(0,28,-14));h.tayyor(None,150);kr=mat('kk','#FFFFFF',.2,coat=.8);h.y.koz(-.46,.90,.082,h.q,h.oq,kr,1.05);h.y.chiziq([(-.70,.72),(-.62,.665),(-.52,.66)],.018,h.og)
    p,n=h.y.n(-.33,.68);shar(p-n*.01,(.075,.02,.05),h.pu,rot(0,0,math.degrees(math.atan2(n[0],-n[1]))),20);t=C('#8FC8FF',.5)
    for x,z in((.20,.98),(.34,.86),(.22,.80),(.36,.72)): h.y.chiziq([(x-.05,z+.045),(x-.02,z),(x-.05,z-.045)],.010,t)
    [shar((-.98+.05*i,-.05,1.10+.19*i),.05+.018*i,mat('pf','#CFEBFF',.05,coat=1),n=20) for i in(0,1)]
def shar_():
    t=np.linspace(0,np.pi,60);meva([(.62*math.sin(a)*(1-.10*math.cos(a)**1 if a<np.pi/2 else 1),1.42-.74*math.cos(a)*(1.0 if a>np.pi/2 else 1.10)) for a in t],K_,1);aylan([(0,.12),(.03,.10),(.11,0),(.09,-.01),(0,.02)],C('#0F5BB5',.4,.4),(0,0,.55),20);trubka([(0,0,.56),(.07,0,.42),(-.07,0,.26),(.06,0,.12),(.0,0,.0)],.013,C('#8FA3B8'))
def barg(): yap((-.62,0,.16),rot(0,42,0),1.75,.52,G_,.10,'#23782B')
def apelsin():
    m=mat('ap',O_,.42,.3,bump=(34,.35,.02));t=np.linspace(0,np.pi,50);aylan([(.70*math.sin(a),.67-.67*math.cos(a)-.05*math.exp(-((np.pi-a)/.2)**2)) for a in t],m,(0,0,0),72);shar((0,0,1.31),(.085,.085,.03),C('#3B8A3A'),n=18);band((0,0,1.31),(.05,0,1.50),.03);yap((.03,-.02,1.40),rot(0,64,0)@rot(0,0,-20),.60,.17,None,.1,'#2E8534')
def sabzi():
    with Guruh() as g:
        rad=lambda t:.30*(1-t)**.55*(1+.03*math.sin(t*60))*min(1,t/.05+.55)+.012
        qalin([(0,0,1.30),(0,0,.86),(.01,0,.43),(0,0,0)],rad,C(O_,.45,.2))
        for z,a in((1.10,-.5),(.92,.3),(.74,-.35),(.56,.25),(.40,-.15)): r=rad(1-z/1.3)+.004;trubka([(r*math.sin(a+b),-r*math.cos(a+b),z) for b in(-.38,0,.38)],(.013,.008),C('#D95F00'),8)
        for i in range(9): a=i*.7;k=.12+.10*(i%3);yap((.05*math.sin(a),.05*math.cos(a),1.27),rot(0,0,math.degrees(a))@rot(8+k*110,0,0),.62+.08*(i%2),.085,YB[i%2],.25)
    g.qoy((.42,0,.10),1);g.e.rotation_euler=(0,math.radians(-34),0)
def uzum():
    m=mat('uz',P_,.22,.6,sss=.08);rg=np.random.default_rng(4)
    for z,n,r in((.20,1,0),(.44,3,.15),(.68,6,.28),(.92,8,.37),(1.14,8,.36)):
        for i in range(n): a=2*np.pi*i/n+z*5;shar((r*math.cos(a),r*.8*math.sin(a),z+rg.uniform(-.03,.03)),(.175,.175,.185),m,n=26)
    [shar((x,-.16,z),.175,m,n=26) for x,z in((0,.80),(-.16,1.02),(.17,1.03),(0,1.26))];band((0,0,1.24),(.04,0,1.62),.04);yap((.02,-.05,1.44),rot(0,68,0)@rot(0,0,-20),.66,.25,None,.12,'#2E8534');yap((0,-.05,1.44),rot(0,-72,0)@rot(0,0,20),.46,.18,YB[1],.12,'#2E8534')
def baqlajon():
    L=Loy();L.ell((-.20,0,.46),(.45,.42,.46),P_,.05).cap((-.12,0,.62),(.12,0,1.02),.385,.29,P_,.22).cap((.12,0,1.02),(.27,0,1.36),.29,.215,P_,.12);L.setka('bq',mat('bq',None,.18,.9),150)
    g='#3F9A3C';c=np.array([.30,0,1.44]);d=yon((.40,0,1));shar(c,(.225,.225,.13),C(g,.55,.1),d,28)
    for i in range(6): a=i*60+20;R=d@rot(0,0,a);trubka([c+R@[0,-.10,.07],c+R@[0,-.225,-.02],c+R@[0,-.262,-.17],c+R@[0,-.285,-.30]],(.085,.022),C(g,.55,.1))
    trubka([c,(.40,0,1.64),(.53,0,1.80)],(.062,.078),C(g,.55,.1))
def gul():
    g=C(YB[0]);trubka([(0,.05,0),(.03,.05,.40),(0,.03,.86)],.045,g);yap((.02,.03,.18),rot(0,58,0),.62,.15,YB[1],.2,'#2E8534');yap((0,.03,.26),rot(0,-60,0),.56,.14,YB[0],.2,'#2E8534');m=C(U_,.5,.12)
    for i in range(6): a=i*np.pi/3+.26;shar((.37*math.sin(a),-.02+.04*(i%2),1.20+.37*math.cos(a)),(.225,.085,.285),m,rot(-8,math.degrees(a),0),30)
    shar((0,-.07,1.20),(.20,.13,.20),C(Y_,.6),n=30);[shar((.11*math.cos(a),-.185,1.20+.11*math.sin(a)),.026,C('#F0A010',.6),n=10) for a in np.arange(6)*1.047]
def muzqaymoq():
    def co(v): a=np.arctan2(v[:,1],v[:,0]);z=v[:,2];w=(np.abs(np.sin(a*4+z*9))<.17)|(np.abs(np.sin(a*4-z*9))<.17);return np.where(w[:,None],lin('#C67C35'),lin('#F0B469'))
    n=90;aylan([(.02+.37*t,.92*t) for t in np.linspace(0,1,n)]+[(.42,.93),(.42,.99),(.36,1.0),(0,1.0)],mat('vf',None,.7),(0,0,0),260,co);L=Loy();L.ell((0,0,1.30),(.50,.50,.46),U_,.06)
    for i in range(10): a=i*.6283;L.ell((.40*math.cos(a),.40*math.sin(a),1.03-.05*(i%3)),(.145,.145,.12),U_,.06)
    L.setka('mz',mat('mz',None,.5,.2,sss=.08,bump=(18,.25,.02)),130);shar((.04,-.03,1.80),.125,C(R_,.2,.9));trubka([(.05,-.03,1.90),(.10,-.02,2.06),(.20,-.02,2.13)],.014,C('#5C8A35'));rg=np.random.default_rng(1)
def ayiqcha():
    h=HV.H();L=h.L;c=J_;w='#C99A6C';L.ell((0,.14,.52),(.44,.40,.50),c,.1).ell((0,-.18,.50),(.29,.14,.33),w,.05).ell((0,-.04,1.30),(.52,.44,.46),c,.06).ell((0,-.43,1.17),(.20,.13,.15),w,.05)
    for x in(-1,1): L.ell((x*.40,.02,1.66),(.185,.12,.185),c,.05).ell((x*.40,-.085,1.66),(.11,.06,.11),w,.02).cap((x*.38,-.02,.80),(x*.52,-.26,.50),.135,.14,c,.05).cap((x*.27,-.10,.20),(x*.40,-.46,.17),.17,.17,c,.05).ell((x*.42,-.60,.18),(.105,.04,.11),w,.02)
    h.tayyor(None,190);h.yuz(.20,1.36,.082,.35,1.20,.07);p,_=h.y.n(0,1.24);shar(p,(.075,.05,.055),h.bur,n=24);h.kul(1.13,.075,.05,.015)
def qoziqorin():
    aylan([(0,0),(.27,0),(.33,.06),(.30,.25),(.23,.45),(.22,.72),(0,.72)],C('#F6E4C4',.75),(0,0,0),48);t=np.linspace(0,1,26);f=lambda a:(.76*math.cos(a*np.pi/2)**.8 if a<1 else 0,.70+.60*math.sin(a*np.pi/2));aylan([(0,.62),(.55,.60),(.72,.62)]+[f(a) for a in t],C('#80491F',.38,.35),(0,0,0),72);s=C('#D9B28A',.5,.2)
    for a,e,r in((-1.9,.42,.12),(-1.15,.30,.10),(-1.5,.72,.09),(-.5,.62,.11),(-2.6,.60,.10),(-2.45,.20,.07),(-.75,.16,.07)): q,z=f(e);N=np.array([math.cos(a)*math.cos(e*1.3),math.sin(a)*math.cos(e*1.3),math.sin(e*1.45)]);shar((q*math.cos(a),q*math.sin(a),z),(r,r,.022),s,yon(N),22)
def qorodam():
    h=HV.H();h.m=mat('qr',None,.85,sss=.15,bump=(24,.25,.02));L=h.L;w='#FFFFFF';L.ell((0,0,.46),(.56,.54,.48),w,.04).ell((0,0,1.16),(.40,.39,.38),w,.04);h.tayyor(None,130);k=mat('km','#23252E',.5)
    [h.y.koz(x,1.25,.052,h.q,h.oq) for x in(-.135,.135)];p,_=h.y.n(0,1.15);Loy().cap(p,(.03,p[1]-.30,1.12),.058,.012,O_).setka('sz',mat('s',None,.5),50);h.kul(1.05,.13,.055,.017);[shar(h.y.n(0,z)[0],.045,k,n=14) for z in(.72,.54,.36)]
    b=C('#7A4C2E',.8)
    for x in(-1,1): trubka([(x*.42,0,.62),(x*.66,-.03,.80),(x*.84,-.03,1.02)],(.030,.022),b);trubka([(x*.70,-.03,.85),(x*.86,-.04,.86)],(.018,.014),b)
def bulut():
    h=HV.H();h.m=mat('bl',None,.9,sss=.25);L=h.L
    for p,r in(((-.66,0,.44),.34),((-.24,0,.70),.46),((.30,0,.64),.42),((.74,0,.42),.31),((0,-.02,.40),.42)): L.ell(p,(r,r*.72,r*.92),'#FFFFFF',.10)
    h.tayyor(None,150);yuzli(h,.17,.62,.066,.33,.47,(.47,.10,.055,.016))
def qarga():
    h=HV.H();L=h.L;c='#25262D';d='#3A3D4B';L.ell((.05,0,.72),(.52,.38,.36),c,.10,rot(0,18,0)).egri([(-.24,0,.92),(-.40,0,1.18)],.25,.22,c,.08).ell((-.42,0,1.26),(.31,.29,.29),c,.06)
    for a in(-.09,0,.09): L.egri([(.42,a,.56),(.72,a*1.6,.46),(1.0,a*2.2,.42+a)],.13,.06,c,.05)
    L.ell((.16,-.34,.74),(.38,.075,.20),d,.02,rot(0,24,0));h.tayyor(None,150);h.y.koz(-.50,1.33,.066,h.q,h.oq,mat('kk','#FFFFFF',.2,coat=.8),1.05);b=Loy();b.cap((-.66,-.02,1.24),(-1.02,-.02,1.16),.095,.018,'#8B8F9C',.02).setka('tm',mat('t',None,.35,.3),60)
    m=C('#8B8F9C',.5)
    for y in(-.13,.13): trubka([(.02,y,.44),(.0,y,.05)],.032,m);[trubka([(.0,y,.04),(-.19*math.cos(a),y+.19*math.sin(a),.03)],(.028,.02),m) for a in(-.5,0,.5)]
def qoramushuk(): HV.mushuk('#26272E','#4A4C58','#26272E','#7A6470','#A6E05A')
def koptok():
    def co(v): a=np.arctan2(v[:,0],-v[:,1]);k=np.floor((a/(2*np.pi)*6+.5)%6).astype(int)%6;return np.array([lin(q) for q in('#FFFFFF',R_,'#FFFFFF',Y_,'#FFFFFF',K_)])[k]
    t=np.linspace(0,np.pi,60)
    with Guruh() as g: aylan([(abs(.75*math.sin(a)),-.75*math.cos(a)) for a in t],mat('kp',None,.25,.7),(0,0,0),240,co);shar((0,0,.735),(.13,.13,.035),C('#FFFFFF',.3,.6))
    g.qoy((0,0,.75));g.e.rotation_euler=(math.radians(24),math.radians(20),math.radians(24))
def yulduz():
    h=HV.H();L=h.L;L.ell((0,0,.86),(.40,.24,.40),Y_,.1)
    for i in range(5): a=i*1.2566;d=np.array([math.sin(a),0,math.cos(a)]);L.cap(np.array([0,0,.86])+d*.20,np.array([0,0,.86])+d*.72,.27,.105,Y_,.10)
    h.tayyor(None,150);yuzli(h,.14,.94,.070,.27,.80,(.80,.10,.06,.018),.06)
ALL=dict(olma=(olma,0),qulupnay=(qulupnay,8),quyosh=(quyosh,0),banan=(banan,0),baliq=(baliq,8),shar=(shar_,0),barg=(barg,0),apelsin=(apelsin,0),sabzi=(sabzi,0),uzum=(uzum,0),baqlajon=(baqlajon,0),gul=(gul,0),muzqaymoq=(muzqaymoq,0),ayiqcha=(ayiqcha,14),qoziqorin=(qoziqorin,0),qorodam=(qorodam,-12),bulut=(bulut,0),qarga=(qarga,6),qoramushuk=(qoramushuk,-18),koptok=(koptok,0),yulduz=(yulduz,0))
def yur(ALL,burchak=11):
    out=sys.argv[1];px=int(sys.argv[2]) if len(sys.argv)>2 else 360;th=int(os.environ.get('THR','4'));os.makedirs(out,exist_ok=True)
    for i in sys.argv[3:] or ALL:
        B._M.clear();s=sahna(px,int(os.environ.get('SPP','40')),th);s.view_settings.exposure=-.42;f,yaw=ALL[i];e0=set(bpy.data.objects)
        with Guruh() as g: f()
        g.qoy((0,0,0),1,yaw);studiya();bpy.context.view_layer.update();pt=math.radians(burchak);cd=np.array([0,-math.cos(pt),math.sin(pt)]);up=np.array([0,math.sin(pt),math.cos(pt)]);dg=bpy.context.evaluated_depsgraph_get();P=[]
        for o in bpy.data.objects:
            if o.type=='MESH' and o not in e0 and o.name!='yer': m=o.evaluated_get(dg).to_mesh();a=np.empty(len(m.vertices)*3);m.vertices.foreach_get('co',a);M=np.array(o.matrix_world);P.append(a.reshape(-1,3)@M[:3,:3].T+M[:3,3])
        P=np.concatenate(P);u=P[:,0];v=P@up;w=max(np.ptp(u),np.ptp(v)*1.02)*1.09;c=np.array([(u.max()+u.min())/2,0,0])+up*(v.min()-.035*w+w/2);kamera(tuple(c+cd*12),tuple(c),w);chiz(f'{out}/{i}.png');print(i,flush=True)
if __name__=='__main__': yur(ALL)
