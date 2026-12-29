"""Bog' sahnasi va joylari (3D). python bogcha.py CHIQISH_PAPKA [nom ...]

Sahna koordinatasi ilovadagi bilan bir xil: 360x640, u — o'ngga, v — pastga. Yo'l va ariq ilovadagi egri
chiziqlardan olinadi, shuning uchun tugmalar joyi o'zgarmaydi.
"""
import sys,re
from loy import *
import hayvonlar as HV
import shakllar
A=math.radians(32);SA,CA=math.sin(A),math.cos(A);UP=np.array([0,SA,CA]);FW=np.array([0,CA,-SA])
_M={}
def C(h,r=.6,coat=0,sheen=.25,**k):
    q=(h,r,coat,sheen,str(k))
    if q not in _M: _M[q]=mat('c'+h,h,r,coat,sheen,bump=(30,.08,.01),**k)
    return _M[q]
def V(): return mat('loy',None,.7,sheen=.3,bump=(30,.12,.012))
def kub(c,s,m,b=.04,R=None):
    s=np.array(s,float)/2;b=min(b,s.min()*.95);me=[];v=np.array([[x,y,z] for x in(-1,1) for y in(-1,1) for z in(-1,1)])*s
    if R is not None:v=v@R.T
    o=qur('kub',v+np.array(c,float),[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],m);w=o.modifiers.new('b','BEVEL');w.width=b;w.segments=4;w.limit_method='NONE';return o
def aylan(pr,m,c=(0,0,0),n=48,col=None): # profil (r,z)
    P=np.array(pr,float);k=len(P);a=np.linspace(0,2*np.pi,n,endpoint=False);v=np.stack([P[:,None,0]*np.cos(a),P[:,None,0]*np.sin(a),np.repeat(P[:,1:],n,1)],-1).reshape(-1,3);i,j=np.meshgrid(np.arange(n),np.arange(k-1));q=j*n+i;w=j*n+(i+1)%n;return qur('ayl',v+np.array(c,float),np.stack([q,w,w+n,q+n],-1).reshape(-1,4),m,col(v) if col else None)
def sil(c,r,h,m,b=.03): return aylan([(0,0),(r-b,0),(r-b*.3,b*.3),(r,b),(r,h-b),(r-b*.3,h-b*.3),(r-b,h),(0,h)],m,c)
def plita(pts,y,t,m,b=.02,c=(0,0,0)): # xz tekislikdagi shaklni qalinlashtirish
    n=len(pts);v=[(x,y-t/2,z) for x,z in pts]+[(x,y+t/2,z) for x,z in pts];F=[list(range(n)),list(range(2*n-1,n-1,-1))]+[[i,i+n,(i+1)%n+n,(i+1)%n] for i in range(n)];o=qur('pl',np.array(v)+np.array(c,float),F,m);w=o.modifiers.new('b','BEVEL');w.width=b;w.segments=3;w.limit_method='ANGLE';w.angle_limit=.6;return o
def arka(w,h,z=0,x=0): # sharqona uchli ravoq
    k=h-w*.66;R=[(w/2*(1-a**1.9),k+w*.66*a**.92) for a in np.linspace(0,1,14)];P=[(w/2,0)]+R;return [(x+p,z+q) for p,q in P]+[(x-p,z+q) for p,q in P[::-1][1:]]
def kop(v,F,T,m,cols=None): # ko'p nusxa bitta setkada: T=[(joy,3x3)]
    v=np.array(v,float);F=np.array(F);n=len(v);W=np.concatenate([v@R.T+np.array(p) for p,R in T]);G=np.concatenate([F+i*n for i in range(len(T))]);return qur('kop_',W,G,m,None if cols is None else np.repeat(np.array(cols),n,0))
BARG=([(0,0,0),(.30,.06,.45),(0,.0,.55),(-.30,.06,.45),(0,.12,1)],[(0,1,2),(0,2,3),(1,4,2),(2,4,3)])
def yon(n): # z o'qi n ga qaragan burilish
    n=np.array(n,float);n/=np.linalg.norm(n);a=np.cross([0,0,1.] if abs(n[2])<.9 else [1.,0,0],n);a/=np.linalg.norm(a);return np.stack([a,np.cross(n,a),n],1)
class Guruh: # keyingi obyektlarni birga siljitish
    def __enter__(s): s.o=set(bpy.data.objects);return s
    def __exit__(s,*a): s.n=[o for o in bpy.data.objects if o not in s.o and o.parent is None];s.e=bpy.data.objects.new('g',None);bpy.context.collection.objects.link(s.e);[setattr(o,'parent',s.e) for o in s.n]
    def qoy(s,p,k=1,rz=0): s.e.location=p;s.e.scale=(k,)*3;s.e.rotation_euler=(0,0,math.radians(rz))
def orik(p,r,m,m2):
    shar(p,(r,r,r*.95),m,n=28);trubka([(p[0],p[1],p[2]+r*.85),(p[0]+r*.1,p[1],p[2]+r*1.2)],r*.09,m2)
def daraxt(meva=True,gul=False,seed=1,yalang=False,siyrak=False):
    rg=np.random.default_rng(seed);T=Loy();b='#8A5A3C';T.egri([(0,0,0),(.03,0,.35),(-.02,0,.75)],.13,.085,b)
    for x,y,z in((-.42,-.05,1.15),(.40,.05,1.2),(.02,.1,1.35),(-.15,-.2,1.1)): T.egri([(0,0,.62),(x*.5,y*.5,.62+(z-.62)*.6),(x,y,z)],.075,.035,b)
    for a in range(5): t=a*1.26;T.cap((.05*math.cos(t),.05*math.sin(t),.08),(.24*math.cos(t),.24*math.sin(t),.0),.06,.03,b)
    T.setka('tana',V(),90)
    B=[(-.42,0,1.18,.36),(.42,0,1.22,.36),(0,-.1,1.5,.44),(-.25,-.22,1.36,.34),(.26,-.22,1.34,.34),(0,.2,1.25,.40),(-.55,.1,1.4,.26),(.55,.1,1.45,.27),(0,-.25,1.12,.28)]
    if siyrak: B=[(x,y,z,r*.5) for x,y,z,r in B[:6]]
    L=Loy();[L.ell((x,y,z),(r,r,r*.9),['#4FA84A','#5CB653','#459B44'][i%3],.06) for i,(x,y,z,r) in enumerate(B)];o=L.setka('barg',V(),110);y=np.array([v.co for v in o.data.vertices]);N=np.array([v.normal for v in o.data.vertices]);i=rg.choice(len(y),520 if not siyrak else 260);R=[yon(N[k]*.55+[0,-.2,.15]+rg.normal(size=3)*.35)*rg.uniform(.11,.17) for k in i]
    kop(*BARG,[(y[k]-N[k]*.02,r) for k,r in zip(i,R)],V(),[lin(['#6CC45C','#57B04E','#7ACB62','#4AA048'][rg.integers(4)]) for _ in i])
    if meva or gul:
        k=0;P=[]
        for j in rg.permutation(len(y)):
            if N[j][1]<-.35 and N[j][2]>-.75 and all(np.linalg.norm(y[j]-q)>.27 for q in P): P.append(y[j]);k+=1
            if k==(11 if meva else 20): break
        for p in P:
            if meva: orik(p+[0,-.05,0],.088,C('#FF9A2E',.45,.2),C('#6B4A2C'))
            else: gulcha(p+[0,-.04,0],.075,'#FFF1F4','#F28AA8')
def gulcha(p,r,c,c2,n=(0,-1,.35)):
    R=yon(n)
    for a in range(5): t=a*1.2566;shar(np.array(p)+R@[r*.62*math.cos(t),r*.62*math.sin(t),0],(r*.46,r*.46,r*.2),C(c,.6),R,14)
    shar(np.array(p)+R@[0,0,r*.12],r*.3,C(c2,.6),None,12)
def lola(x,y,c,h=.42,s=1.):
    g=C('#3F9A48');trubka([(x,y,0),(x+.01,y,h)],.022*s,g,8)
    for k in(-1,1): shar((x+k*.07*s,y-.02,h*.42),(.035*s,.022*s,.17*s),g,rot(0,k*24,0),14)
    m=C(c,.45,.15)
    for a in range(5): t=a*1.2566+.3;shar((x+.045*s*math.cos(t),y+.045*s*math.sin(t),h+.09*s),(.062*s,.062*s,.115*s),m,rot(0,0,0),16)
def ustun(x,y,z,h,m): aylan([(0,0),(.055,0),(.055,.05),(.03,.08),(.042,h*.5),(.028,h-.1),(.055,h-.05),(.055,h),(0,h)],m,(x,y,z),20)
def uy():
    w=C('#F8E3BC',.75);br=C('#A06B42',.65);d=C('#7A4C2E',.7);kub((0,.05,.06),(2.0,1.15,.12),C('#D9BC90',.8),.04);kub((-.42,.12,.60),(1.05,.90,1.0),w,.05);kub((.50,.38,.60),(.85,.36,1.0),C('#EBCD9C',.75),.04);kub((0,.02,1.17),(2.16,1.20,.15),br,.05);kub((0,.02,1.28),(2.0,1.05,.09),d,.04)
    for x in(.16,.52,.90): ustun(x,-.36,.12,.98,br)
    kub((.52,-.36,.34),(.80,.04,.05),d,.015);[kub((x,-.36,.23),(.03,.03,.2),d,.01) for x in np.linspace(.24,.82,7)];kub((.52,.02,.22),(.70,.45,.16),C('#D8413C',.8),.05);kub((.52,-.20,.26),(.71,.03,.07),C('#FFD75A',.8),.01)
    b=C('#2F86C9',.45,.2);plita(arka(.36,.72,.12,-.62),-.345,.06,b);plita(arka(.24,.56,.16,-.62),-.385,.03,C('#4BA3E0',.45,.2));shar((-.53,-.41,.42),.025,C('#FFC928',.3));kub((-.18,-.33,.74),(.32,.06,.34),C('#FFFFFF'),.02);kub((-.18,-.355,.74),(.25,.05,.27),C('#7CC9EE',.2,.5),.01);kub((-.18,-.385,.74),(.025,.02,.27),C('#FFFFFF'),.005);kub((-.18,-.385,.74),(.25,.02,.025),C('#FFFFFF'),.005)
def j_hayvonlar():
    with Guruh() as g: uy()
    g.qoy((.05,.25,0),.88,0)
    with Guruh() as g: HV.sigir()
    g.qoy((-1.08,-.72,0),.70,24)
    with Guruh() as g: HV.tovuq()
    g.qoy((1.18,-.72,0),.50,-22)
    with Guruh() as g: HV.qoy()
    g.qoy((.18,-.86,0),.56,-24)
def j_ranglar():
    kub((0,0,.05),(1.62,1.0,.12),C('#8B5A3A',.8),.04);[kub((0,y,.08),(1.76,.08,.17),C('#C98F56',.7),.03) for y in(-.52,.52)];[kub((x,0,.08),(.08,1.06,.17),C('#C98F56',.7),.03) for x in(-.86,.86)]
    c=['#E53935','#FFD23F','#8E4EC6','#FF7DAE','#FF8A2B','#3E8BE0']
    for j in range(3):
        for i in range(5): lola(-.66+i*.33+(j%2)*.04,.32-j*.32,c[(i+j*2)%6],.40+.06*((i*7+j)%3)/2,1.45)
def j_shakllar():
    kub((-.30,.0,.45),(1.0,.9,.9),C('#FFC83A',.55,.1),.05);a=.66;qur('tom',[(-.30-a,-a,.9),(-.30+a,-a,.9),(-.30+a,a,.9),(-.30-a,a,.9),(-.30,0,1.62)],[[0,1,4],[1,2,4],[2,3,4],[3,0,4],[3,2,1,0]],C('#E4475A',.5,.1));bpy.context.collection.objects[-1].data.polygons.foreach_set('use_smooth',[False]*5);o=bpy.context.collection.objects[-1];w=o.modifiers.new('b','BEVEL');w.width=.05;w.segments=4
    R=rot(90,0,0);o=aylan([(0,0),(.25,0),(.27,.03),(.25,.07),(0,.07)],C('#FFFFFF',.5));o.rotation_euler=(math.radians(90),0,0);o.location=(-.30,-.44,.50);o=aylan([(0,0),(.20,0),(.20,.09),(0,.10)],C('#2A9DB5',.25,.4));o.rotation_euler=(math.radians(90),0,0);o.location=(-.30,-.44,.50)
    sil((.62,.0,0),.33,1.0,C('#8E5CC9',.55,.1),.04);shar((.62,0,1.0),(.36,.36,.34),C('#FF9A2E',.5,.1));plita(arka(.26,.46,0,.62),-.33,.06,C('#FFF6E0'))
    with Guruh() as g:
        P=[(.2*(1 if i%2==0 else .48)*math.sin(i*math.pi/5),.2+.2*(1 if i%2==0 else .48)*math.cos(i*math.pi/5)) for i in range(10)];plita(P,0,.10,C('#54B45A',.5,.1),.02)
    g.qoy((.12,-.78,0),1.1,0)
def tarvuz(x,y,r):
    def co(v): a=np.arctan2(v[:,1],v[:,0]);z=v[:,2]/r;w=np.cos(a*9+.55*np.sin(z*7+a*2))>.25;return np.where(w[:,None],lin('#2F7D3B'),lin('#9BD65A'))
    t=np.linspace(.001,np.pi-.001,60);o=aylan([(r*math.sin(a),r*.94-r*.94*math.cos(a)) for a in t],mat('tv',None,.35,.35),(x,y,0),220,co);trubka([(x,y,r*1.85),(x+r*.05,y,r*2.05),(x+r*.25,y-.02,r*2.15)],(r*.06,r*.045),C('#7E8F3A'))
def j_katta():
    tarvuz(-.32,.0,.66);tarvuz(.72,-.18,.29);g=C('#4FA84A')
    for x,y,k in((.28,-.50,1),(-.92,-.42,.8),(1.02,.18,.8)): [shar((x+.1*k*math.cos(a),y+.08*k*math.sin(a),.05),(.12*k,.09*k,.03),g,rot(0,0,math.degrees(a)),14) for a in(0,2.1,4.2)]
def j_sanash(): daraxt()
def gumbaz(c,r,m,k=1.15): t=np.linspace(0,1,26);return aylan([(r*(1+.10*math.sin(min(1,a*2.2)*np.pi))*math.cos(a*np.pi/2)**.85 if a<1 else 0,r*k*math.sin(a*np.pi/2)**.95+r*.12*a**6) for a in t],m,c,64)
def j_maktab():
    w=C('#F7DFB2',.75);w2=C('#EDCB93',.75);b=C('#1F6FB5',.4,.25);t=C('#2AA7BE',.35,.35);n=C('#214E8F',.45,.2);wh=C('#FFFFFF',.5)
    kub((0,.05,.05),(2.35,1.1,.10),C('#DDBF92',.8),.03);[kub((x*.80,.12,.48),(.72,.8,.80),w,.04) for x in(-1,1)];kub((0,.02,.66),(.94,.95,1.14),w2,.04);kub((0,.02,1.25),(1.02,1.0,.09),b,.03);[kub((x*.80,.12,.90),(.78,.86,.07),b,.025) for x in(-1,1)]
    plita(arka(.70,.96,.10),-.465,.05,b);plita(arka(.58,.84,.10),-.495,.04,wh);plita(arka(.50,.77,.10),-.52,.04,n);plita(arka(.40,.60,.10),-.545,.03,C('#B97B45',.6));kub((0,-.565,.36),(.02,.02,.5),C('#7A4C2E'),.005)
    for x in(-1,1): plita(arka(.40,.58,.16,x*.82),-.29,.05,wh);plita(arka(.31,.49,.16,x*.82),-.315,.04,t);kub((x*.43,-.475,.68),(.055,.03,1.06),t,.01)
    for i in range(9): kub((-.36+i*.09,-.50,1.14),(.05,.03,.05),t if i%2 else wh,.008,rot(0,45,0))
    sil((0,.05,1.28),.36,.22,wh,.02);sil((0,.05,1.31),.372,.10,b,.02);[shar((.375*math.cos(a),.05+.375*math.sin(a),1.36),.028,C('#FFD75A',.4),n=10) for a in np.linspace(0,2*np.pi,22)[:-1]];gumbaz((0,.05,1.48),.40,t,1.2);aylan([(0,0),(.03,0),(.02,.06),(.05,.10),(.05,.13),(0,.18)],C('#FFC928',.25,metal=.6),(0,.05,1.98),16)
def matn(s,p,h,m,yoz):
    c=bpy.data.curves.new('m','FONT');c.body=s;c.size=h;c.extrude=.02;c.bevel_depth=.008;c.align_x='CENTER';c.font=yoz;c.materials.append(m);o=bpy.data.objects.new('m',c);o.location=p;o.rotation_euler=(math.radians(90),0,0);bpy.context.collection.objects.link(o)
def j_raqamlar():
    wd=C('#C98F56',.65);d=C('#8E5B37',.7);[kub((x,y,.75),(.08,.08,1.5),d,.02) for x in(-.86,.86) for y in(-.32,.38)];kub((0,0,.30),(1.9,.85,.56),wd,.04);kub((0,-.02,.60),(2.0,.98,.08),d,.03)
    yoz=bpy.data.fonts.load(os.environ.get('SHRIFT') or '/tmp/baloo.ttf')
    for i,(q,c) in enumerate(zip('123',('#E53935','#2F86C9','#43A047'))): kub((-.58+i*.58,-.44,.31),(.42,.05,.42),C('#FFF9EA'),.03);matn(q,(-.58+i*.58,-.475,.19),.40,C(c,.4,.2),yoz)
    for i in range(7): x=-.86+i*.2867;m=C('#E8453C' if i%2==0 else '#FFFBEF',.6);o=kub((x,-.08,1.58),(.285,1.2,.05),m,.02,rot(16,0,0));R=.143;plita([(x-R,1.42),(x+R,1.42)]+[(x+R*math.cos(a),1.32-R*.8*math.sin(a)) for a in np.linspace(0,np.pi,9)],-.665,.04,m,.012)
    rg=np.random.default_rng(3)
    for k,(cx,c) in enumerate(((-.60,'#FF9A2E'),(0,'#E53935'),(.60,'#8CC94A'))):
        kub((cx,-.10,.70),(.52,.62,.12),C('#E3B77E',.7),.03)
        for a,b,z in[(i,j,0) for i in(-.15,0,.15) for j in(-.2,-.02,.16)]+[(i,j,1) for i in(-.075,.075) for j in(-.12,.06)]: shar((cx+a,-.10+b,.80+z*.12),.088,C(c,.35,.35),n=20)
def kapalak(c1,c2):
    k=C('#3A2924',.5);Loy().cap((0,0,.18),(0,0,.52),.045,.055,'#3A2924').ell((0,-.01,.62),(.085,.08,.085),'#3A2924',.03).setka('t',V(),50)
    for x in(-1,1):
        shar((x*.30,.03,.60),(.30,.03,.25),C(c1,.5,.15),rot(0,-x*24,-x*14),30);shar((x*.22,.03,.24),(.21,.03,.19),C(c2,.5,.15),rot(0,x*30,-x*14),30);shar((x*.34,-.01+.0,.63),(.12,.03,.10),C('#FFF3C9',.5),rot(0,-x*24,-x*14),24);shar((x*.23,-.0,.23),(.075,.03,.07),C('#FFF3C9',.5),rot(0,x*30,-x*14),20);trubka([(x*.03,-.03,.68),(x*.08,-.05,.80),(x*.16,-.05,.86)],.012,k,8);shar((x*.16,-.05,.865),.025,k,n=10);shar((x*.032,-.085,.63),.016,C('#FFFFFF'),n=10)
def butasi(p,s,seed=0,gul=None):
    rg=np.random.default_rng(seed);L=Loy();[L.ell(np.array([x,y,z])*s,(r*s,r*s,r*s*.9),c,.05*s) for x,y,z,r,c in((0,0,.2,.26,'#4FA84A'),(-.25,.02,.14,.19,'#5CB653'),(.26,.0,.15,.20,'#459B44'),(.08,-.12,.12,.17,'#5CB653'))];o=L.setka('but',V(),60);y=np.array([v.co for v in o.data.vertices]);N=np.array([v.normal for v in o.data.vertices]);k=[i for i in rg.choice(len(y),260) if N[i][2]>-.3];kop(*BARG,[(y[i]-N[i]*.01*s+np.array(p),yon(N[i]*.6+[0,-.1,.3]+rg.normal(size=3)*.35)*rg.uniform(.09,.14)*s) for i in k],V(),[lin(['#6CC45C','#57B04E','#7ACB62'][rg.integers(3)]) for _ in k]);o.location=p
    if gul:
        P=[]
        for i in rg.permutation(len(y)):
            if N[i][1]<-.1 and N[i][2]>.1 and all(np.linalg.norm(y[i]-q)>.17*s for q in P): P.append(y[i]);gulcha(y[i]+N[i]*.03*s+np.array(p),.065*s,gul,'#FFD23F',N[i])
            if len(P)==6: break
def j_juft():
    butasi((-.45,.1,0),1.5,1,'#FFFFFF');butasi((.55,.15,0),1.35,2,'#FF9EC1')
    for p,r,k in(((-.45,-.25,.62),-12,1.15),((.52,-.30,.42),10,1.15)):
        with Guruh() as g: kapalak('#FF9A2E','#EF4F6B')
        g.qoy(p,k,0);g.e.rotation_euler=(math.radians(-8),math.radians(r),0)
def j_ketma():
    d=C('#9A6640',.65);[(sil((x,0,0),.06,1.28,d,.02),shar((x,0,1.31),.095,C('#FFC83A',.4,.2),n=24)) for x in(-.98,.98)];F=lambda x:1.16-.24*(1-(x/.98)**2);trubka([(x,0,F(x)) for x in np.linspace(-.95,.95,9)],.018,C('#FFFBEF'))
    for i in range(5): x=-.74+i*.37;s=.15;z=F(x);plita([(x-s,z),(x+s,z),(x,z-.36)],-.0,.05,C(['#E8453C','#2F86C9'][i%2],.5,.1),.02)
    for i in range(5): x=-.66+i*.33;c=['#E8453C','#2F86C9'][i%2];shar((x,-.25,.12),.12,C(c,.35,.3)) if i%2==0 else kub((x,-.25,.11),(.21,.21,.21),C(c,.4,.2),.03)
def savat(x,y,r,h): # to'qilgan savat
    a=C('#C98F56',.7);b=C('#E0AE72',.7);aylan([(0,0),(r*.78,0),(r*.98,h),(r*.86,h),(r*.7,.05),(0,.05)],a,(x,y,0),40)
    for j in range(4):
        z=h*(j+.5)/4;q=r*(.80+.20*z/h);[shar((x+q*math.cos(t),y+q*math.sin(t),z),(.045,.075,h*.12),b if (i+j)%2 else a,rot(0,0,math.degrees(t)),12) for i,t in enumerate(np.linspace(0,2*np.pi,19)[:-1])]
    trubka([(x+r*.98*math.cos(t),y+r*.98*math.sin(t),h) for t in np.linspace(0,2*np.pi,41)],.045,b,10)
def olmacha(p,r,c):
    aylan([(0,.12*r),(.35*r,0),(.8*r,.35*r),(r,.95*r),(.8*r,1.6*r),(.4*r,1.78*r),(0,1.55*r)],C(c,.32,.5),p,32);p=np.array(p,float);trubka([p+[0,0,1.5*r],p+[.03,0,2.15*r]],.02,C('#7A4C2E'),8);shar(p+[.13*r+.04,-.02,2.0*r],(.42*r,.12*r,.2*r),C('#5CB653'),rot(0,-25,0),14)
def j_soat(): # soat minorasi
    w=C('#F7DFB2',.75);b=C('#1F6FB5',.4,.25);kub((0,.05,.07),(1.05,.80,.14),C('#DDBF92',.8),.03);kub((0,.05,.62),(.66,.52,1.0),w,.04);plita(arka(.44,.62,.10),-.225,.04,b);plita(arka(.32,.52,.10),-.25,.04,C('#B97B45',.6));shar((.09,-.285,.34),.028,C('#FFC83A',.3,.5),n=14)
    kub((0,.05,1.14),(.86,.66,.09),b,.03);kub((0,.05,1.62),(.98,.56,.90),w,.06);kub((0,.05,2.10),(1.12,.70,.09),b,.03)
    gumbaz((0,.05,2.14),.42,C('#2AA7BE',.35,.35));shar((0,.05,2.69),.055,C('#FFC83A',.3,.5),n=18)
    with Guruh() as g: shakllar.soat()
    g.qoy((0,-.30,1.62-.8*.52),.52,0)
def j_buta(): butasi((0,0,0),2.0,11,'#FFFFFF')
def j_somon(): # g'aram: bog'langan somon to'pi
    y=C('#F2C14E',.85);d=C('#D99A2B',.85);kub((0,0,.42),(1.7,.70,.84),y,.10);rg=np.random.default_rng(3)
    for i in range(230):
        x=rg.uniform(-.82,.82);z=rg.uniform(.05,.80);a=rg.uniform(-.25,.25);trubka([(x-.09,-.355,z),(x+.09,-.375,z+a*.2)],.012,d if i%3 else C('#FFE08A',.85),6)
    for x in(-.45,.45): trubka([(x,-.37,.01),(x,-.385,.42),(x,-.37,.84),(x,0,.87)],.028,C('#B5482F',.7),8)
def j_devor(): # yog'och to'siq
    w=C('#C98F56',.7);b=C('#A86F3D',.7)
    for i in range(6):
        x=-.80+i*.32;h=.86+.05*(i%2);kub((x,0,h/2),(.27,.09,h),w if i%2 else b,.03);plita([(x-.135,h-.03),(x+.135,h-.03),(x,h+.13)],0,.09,w if i%2 else b,.02)
    for z in(.24,.62): kub((0,-.075,z),(1.96,.06,.11),C('#8E5B37',.7),.02)
def j_tuproq(): shar((0,0,0),(.62,.40,.20),mat('tp','#7E5236',.9,bump=(9,.5,.05)));[shar((.45*math.cos(a),.30*math.sin(a)-.05,.10),(.07,.06,.05),C('#8F6244',.9),n=12) for a in np.linspace(3.3,6.1,7)]
def j_lola(rang): lola(0,0,rang)
def j_mantiq(): # topishmoq daraxti
    daraxt(meva=False,seed=6);shakllar.disk(.40,.10,C('#FFFBEF',.45),(0,-.74,1.32),.05);shakllar.halqa(.36,.47,.14,mat('mh','#FFC83A',.35,.45),(0,-.74,1.32),.05)
    c=mat('ms','#E5484D',.35,.45);trubka([(-.15,-.86,1.42),(-.12,-.86,1.52),(0,-.86,1.57),(.13,-.86,1.51),(.15,-.86,1.41),(.08,-.86,1.33),(0,-.86,1.27),(0,-.86,1.18)],.048,c);shar((0,-.86,1.06),.058,c,n=20)
def j_savat(): savat(0,0,.62,.52)
def j_kapalak():
    with Guruh() as g: kapalak('#FF9A2E','#EF4F6B')
    g.qoy((0,0,.5),1,0)
def j_qoshish(): # ikki savat olma va + − belgili taxtacha
    d=C('#8E5B37',.7);sil((0,.25,0),.055,1.0,d,.02);kub((0,.20,1.19),(1.08,.09,.62),C('#C98F56',.65),.05);kub((0,.145,1.19),(.96,.03,.50),C('#FFF9EA'),.03)
    g=C('#43A047',.4,.2);q=C('#E53935',.4,.2);kub((-.23,.11,1.19),(.36,.05,.115),g,.02);kub((-.23,.11,1.19),(.115,.06,.36),g,.02);kub((.23,.11,1.19),(.36,.05,.115),q,.02)
    savat(-.60,-.12,.44,.40);savat(.60,-.12,.44,.40);R='#E53935'
    for x,y,z in((-.79,-.18,.40),(-.42,-.18,.40)): olmacha((x,y,z),.185,R)
    for x,y,z in((.41,-.22,.38),(.79,-.22,.38),(.60,.06,.46)): olmacha((x,y,z),.185,'#FFB52E')
    olmacha((0,-.62,0),.17,R)
def j_oqish(): # tik turgan ochiq kitob va bo'g'in kubiklari
    q=C('#2A8FB8',.45,.25);o=C('#FFF8E6',.75);t=C('#B9A98C',.7);yoz=bpy.data.fonts.load(os.environ.get('SHRIFT') or '/tmp/baloo.ttf')
    for x in(-1,1):
        with Guruh() as g:
            kub((x*.52,.06,.62),(1.04,.07,1.18),q,.03);kub((x*.50,-.01,.63),(.97,.10,1.06),o,.03)
            if x<0: plita([(-.50+.27*math.sin(a),.66+.25*math.cos(a)) for a in np.linspace(0,2*np.pi,40)[:-1]],-.07,.04,C('#E53935',.4,.3),.012);kub((-.49,-.075,.96),(.03,.03,.14),C('#7A4C2E'),.01);shar((-.40,-.08,.97),(.10,.025,.05),C('#5CB653'),rot(0,-20,0),14)
            else: [kub((.50-(.66-w)/2,-.065,z),(w,.02,.05),t,.008) for z,w in((.98,.66),(.82,.60),(.66,.66),(.50,.40))]
        g.qoy((0,0,0),1,-x*15)
    sil((0,.09,.05),.05,1.18,q,.02)
    for x,m,c in((-.42,'ol','#E53935'),(.42,'ma','#2F86C9')): kub((x,-.62,.25),(.52,.46,.50),C(c,.45,.25),.06);kub((x,-.845,.25),(.42,.03,.40),C('#FFFDF5',.6),.02);matn(m,(x,-.865,.16),.28 if m=='ma' else .34,C(c,.4,.2),yoz)
def j_koprik():
    d=C('#8E5B37',.7);w=C('#C98F56',.65);F=lambda x:.12+.62*math.cos(x/1.15*np.pi/2)**1.1 if abs(x)<1.15 else .12
    for i,x in enumerate(np.linspace(-1.1,1.1,19)): s=(F(x+.03)-F(x-.03))/.06;kub((x,0,F(x)),(.112,.86,.075),w if i%2 else C('#D9A066',.65),.018,rot(0,-math.degrees(math.atan(s)),0))
    for y in(-.40,.40):
        trubka([(x,y,F(x)-.09) for x in np.linspace(-1.14,1.14,11)],.06,d);trubka([(x,y,F(x)+.40) for x in np.linspace(-1.05,1.05,11)],.04,d);[trubka([(x,y,F(x)-.02),(x,y,F(x)+.42)],.036,d) for x in(-1.05,-.62,-.2,.2,.62,1.05)]
def qanot(L,x,a,W,K): # yoyilgan qanot: a — yelka burchagi (yuqoriga +), uchi biroz orqada qoladi
    p=np.array([x*.24,.30,1.24]);d=lambda q,k:np.array([x*math.cos(math.radians(q))*k,0,math.sin(math.radians(q))*k]);b=a*.55-6;t=p+d(a,.72);u=t+d(b,.62)
    L.ell((p+t)/2+[0,.04,0],(.50,.30,.075),W,.06,rot(0,-x*a,0)).ell((t+u)/2+[0,.08,0],(.44,.25,.06),W,.05,rot(0,-x*b,0))
    for i in range(5): f=i/4;L.ell(t*(1-f)+u*f+d(b,.12)+[0,.30-.10*f,-.01],(.10,.26-.03*i,.035),K,.015,rot(0,-x*b,-x*(14+f*52)))
    for i in range(4): f=i/3;L.ell(p*(1-f)+t*f+[0,.32,-.01],(.12,.20,.035),K,.015,rot(0,-x*a,-x*8))
def laylak(uch=None): # uch — uchayotgan holat: qanot burchagi
    W='#FFFDF6';K='#2B3247';O='#F4752B';L=Loy()
    if uch is not None:
        L.ell((0,.42,1.10),(.34,.66,.33),W,.1,rot(-6,0,0)).egri([(0,-.10,1.18),(0,-.24,1.44),(0,-.24,1.66)],.23,.17,W,.1).ell((0,-.27,1.86),(.29,.30,.29),W,.06).ell((0,1.12,1.06),(.20,.24,.06),W,.06);[qanot(L,x,uch,W,K) for x in(-1,1)]
    else: L.ell((0,.16,1.02),(.36,.52,.38),W,.1,rot(-24,0,0)).egri([(0,-.10,1.18),(0,-.24,1.44),(0,-.24,1.66)],.23,.17,W,.1).ell((0,-.27,1.86),(.29,.30,.29),W,.06)
    for x in(-1,1) if uch is None else (): L.ell((x*.33,.16,1.06),(.09,.40,.26),W,.015,rot(-26,0,0)).ell((x*.375,.40,.93),(.085,.46,.19),K,.012,rot(-32,0,0))
    if uch is None: L.ell((0,.70,.80),(.14,.24,.09),K,.05,rot(-30,0,0))
    o=L.setka('l',mat('loy',None,.62,sheen=.3,sss=.05,bump=(38,.08,.01)),190 if uch is None else 260);bpy.context.view_layer.update();y=Yuz(o);q=mat('k','#17100F',.12,coat=1);e=mat('oq','#FFFFFF',.2,emit=.9)
    [y.koz(x,1.90,.075,q,e) for x in(-.145,.145)]
    for x in(-.21,.21): p,n=y.n(x,1.77);shar(p-n*.01,(.06,.02,.043),C('#FF9FA6',.7),rot(0,0,math.degrees(math.atan2(n[0],-n[1]))),20)
    Loy().cap((0,-.52,1.80),(0,-1.02,1.74),.075,.018,O,.02).cap((0,-.52,1.765),(0,-.92,1.715),.055,.014,'#E0601E',.02).setka('t',mat('t',None,.35,coat=.4),80);m=C(O,.45)
    if uch is not None: [(trubka([(x,.80,.92),(x,1.25,.86),(x,1.72,.86)],(.042,.032),m),[trubka([(x,1.70,.86),(x+.10*k,1.90,.84)],(.030,.02),m) for k in(-1,0,1)]) for x in(-.10,.10)]
    for x in(-.13,.13) if uch is None else (): trubka([(x,.14,.72),(x,.16,.40),(x,.14,.05)],(.042,.034),m);shar((x,.16,.40),.048,m,n=14);[trubka([(x,.13,.04),(x+.17*math.sin(a),.13-.19*math.cos(a),.03)],(.034,.025),m) for a in(-.55,0,.55)]
    # do'ppi: to'rt qirrali, bodom naqshli
    with Guruh() as g:
        d=C('#1D2B52',.75);w=C('#FFFFFF',.6);kub((0,0,.05),(.46,.46,.13),d,.05);qur('do',[(-.21,-.21,.10),(.21,-.21,.10),(.21,.21,.10),(-.21,.21,.10),(0,0,.21)],[[0,1,4],[1,2,4],[2,3,4],[3,0,4]],d)
        for a in range(4): R=rot(0,0,a*90);[shar(R@[t,-.233,.05],(.013,.012,.022),w,R,10) for t in(-.17,-.085,0,.085,.17)];p=R@[0,-.135,.150];Q=R@rot(28,0,0);shar(p,(.05,.032,.012),w,Q,16);shar(p+R@[.045,.028,.014],(.022,.022,.010),w,Q,12);trubka([R@rot(0,0,45)@[0,-.29,.115],[0,0,.215]],.010,w,6)
    g.qoy((0,-.24,2.07),1.16,8);g.e.rotation_euler=(math.radians(4),0,math.radians(45*0+8))
def ochgul(c,c2): # ochiladigan gul (kirish sahnasi)
    trubka([(0,0,0),(.015,0,.2),(0,0,.42)],(.022,.018),C('#4FA84A'),8);[shar((x*.10,0,.12),(.11,.03,.05),C('#5CB653'),rot(0,-x*32,0),14) for x in(-1,1)];gulcha((0,-.03,.46),.17,c,c2,(0,-1,.55))
def suvdon():
    t=C('#2AA7BE',.35,.4);d=C('#1D7F98',.35,.4);sil((0,0,0),.40,.62,t,.05);aylan([(.37,0),(.42,.02),(.42,.05),(.37,.07)],d,(0,0,.56));trubka([(-.34,0,.18),(-.62,0,.40),(-.82,0,.72)],(.09,.055),t);aylan([(0,.0),(.06,.0),(.15,.10),(.15,.13),(0,.15)],d,(0,0,0)).matrix_world=__import__('mathutils').Matrix.Translation((-.82,0,.70))@__import__('mathutils').Matrix.Rotation(math.radians(-38),4,'Y');trubka([(.36,0,.55),(.70,0,.60),(.74,0,.26),(.38,0,.14)],.05,d);trubka([(-.30,0,.60),(-.16,0,.92),(.16,0,.92),(.30,0,.60)],.045,d)
def quyosh():
    m=mat('q','#FFC930',.5,emit=.55);shar((0,0,0),(.62,.62,.62),m);[aylan([(0,0),(.11,.0),(.10,.06),(.02,.32),(0,.34)],m,(0,0,0),20).__setattr__('matrix_world',__import__('mathutils').Matrix.Rotation(a,4,'Y')@__import__('mathutils').Matrix.Translation((0,0,.76))) for a in np.arange(12)*np.pi/6]
def bulut(): L=Loy();[L.ell(p,(r,r*.8,r*.86),'#FFFFFF',.12) for p,r in(((-.62,0,.22),.30),((-.2,0,.42),.42),((.30,0,.36),.38),((.70,0,.20),.27),((0,0,.12),.34))];L.setka('b',mat('b',None,.9,sss=.3),110)
def bosqich(n):
    kub((0,0,-.02),(.01,.01,.01),C('#8A5A3C'));g=['#5CB653','#7ACB62']
    def bargi(p,dx,s,c): shar(np.array(p)+[dx*.42*s,-.03,.16*s],(.42*s,.06*s,.20*s),C(c,.5,.1),rot(0,-dx*24,0),30)
    if n==0: trubka([(0,0,0),(-.02,0,.25),(.02,0,.48)],(.05,.04),C(g[0]));bargi((0,0,.44),-1,.75,g[0]);bargi((.02,0,.44),1,.85,g[1])
    elif n==1: trubka([(0,0,0),(-.04,0,.4),(.02,0,.86)],(.075,.05),C('#8A5A3C'));bargi((0,0,.82),-1,.85,g[0]);bargi((.02,0,.82),1,.95,g[1]);bargi((-.02,0,.45),1,.55,g[0])
    elif n==2:
        trubka([(0,0,0),(-.05,0,.7),(.02,0,1.45)],(.085,.05),C('#8A5A3C'));[bargi((0,0,z),d,s,g[i%2]) for i,(z,d,s) in enumerate(((.42,1,.65),(.62,-1,.7),(.86,1,.72),(1.08,-1,.7),(1.38,1,.72),(1.38,-1,.62)))]
    else: daraxt(meva=n==5,gul=n==4,siyrak=n==3)
def bez(d): # 'M..C..S..' -> nuqtalar
    t=re.findall(r'[MCS]|-?\d+\.?\d*',d);P=[];i=0;cm='';cur=c2=None
    while i<len(t):
        if t[i].isalpha(): cm=t[i];i+=1
        f=lambda k:np.array([float(t[i+2*k]),float(t[i+2*k+1])])
        if cm=='M': cur=f(0);i+=2;continue
        if cm=='C': a,b,e=f(0),f(1),f(2);i+=6
        else: a,b,e=2*cur-c2,f(0),f(1);i+=4
        s=np.linspace(0,1,60)[:,None];P.append((1-s)**3*cur+3*(1-s)**2*s*a+3*(1-s)*s*s*b+s**3*e);cur,c2=e,b
    return np.concatenate(P)
LONG='M120 660C120 596 196 580 196 530 196 470 176 460 190 416 202 374 196 350 178 318 160 280 206 268 280 226';ARIQ='M-20 570C40 554 90 588 170 572S300 556 380 570'
class Yer:
    """Sahna yeri: har (u,v) nuqta ekranda aynan o'z joyida chiqadi."""
    def __init__(s,yol,ariq=False,tepa=182,yumsh=1.,ora=()):
        s.yol=bez(yol) if yol else None;s.ariq=bez(ARIQ)+[0,18] if ariq else None;s.tepa=tepa;s.k=yumsh;s.ora=ora
    def dist(s,P,L): from scipy.spatial import cKDTree as T;return T(L).query(P)[0]
    def z(s,u,v): return s.k*(.16*np.sin(u/62+v/70+.6)+.11*np.sin(u/38-v/46+1)+.05*np.sin(u/21+v/30))*np.clip((v-s.tepa)/60,0,1)*.9
    def top(s,u): return s.tepa+9*np.cos((u-190)/75)-5*np.sin(u/33)
    def nuq(s,u,v,h=0): u,v=np.broadcast_arrays(np.asarray(u,float),np.asarray(v,float));z=s.z(u,v)+h;return np.stack([(u-180)/100,((640-v)/100-z*CA)/SA,z],-1)
    def qur(s,far='#BFE08A',near='#5DB457'):
        nu,nv=560,820;U=np.linspace(-40,400,nu);t=np.linspace(0,1,nv);u=np.tile(U,(nv,1));v=s.top(u)+(690-s.top(u))*t[:,None];P=np.stack([u.ravel(),v.ravel()],1);g=np.clip((v-s.tepa)/430,0,1)[...,None];n=(np.sin(u/17+2*np.sin(v/29))*np.sin(v/13+u/41)+np.sin(u/7)*np.sin(v/6)*.4)[...,None];col=lin(far)*(1-g)+lin(near)*g;col=col*(1+.07*n);h=np.zeros_like(u)
        if s.yol is not None: d=s.dist(P,s.yol).reshape(u.shape)+1.2*np.sin(u/5)*np.sin(v/5);w=1/(1+np.exp((d-15)/.8));e=np.exp(-((d-18)/3.5)**2);h+=-.055*w+.035*e;sand=lin('#F6DCA6')*(1+.05*n);col=col*(1-w[...,None])+sand*w[...,None]
        if s.ariq is not None: d=s.dist(P,s.ariq).reshape(u.shape);w=1/(1+np.exp((d-19)/1.2));h=np.where(d<30,h*(1-w),h)-.16*w;q=np.exp(-((d-21)/4)**2);h+=.04*q;b=np.clip(np.exp(-((d-20)/3.2)**2)+w,0,1)[...,None];col=col*(1-b)+lin('#D9BC86')*b
        from scipy.ndimage import gaussian_filter as gf;tup=gf(np.random.default_rng(1).normal(size=u.shape),(3,5));tup/=tup.std()*1.6
        for cx,cy,rx,ry,c in s.ora: r=np.sqrt(((u-cx)/rx)**2+((v-cy)/ry)**2)+.02*np.sin(np.arctan2(v-cy,u-cx)*9);w=1/(1+np.exp((r-1)/.03));h+=.10*w*np.clip(1.4-r,0,1)+.05*w*tup;col=col*(1-w[...,None])+lin(c)*(1+.15*n)*w[...,None]
        V_=s.nuq(u,v,h).reshape(-1,3);i,j=np.meshgrid(np.arange(nu-1),np.arange(nv-1));q=(j*nu+i).ravel();qur('yer_',V_,np.stack([q,q+nu,q+nu+1,q+1],1),mat('yer',None,.85,sheen=.25,bump=(9,.25,.02)),col.reshape(-1,3))
        if s.ariq is not None: L=s.ariq[::4];V_=np.concatenate([s.nuq(L[:,0],L[:,1]+o*20,-.10-0*o) for o in(-1,1)]);k=len(L);qur('suv_',V_,[[i,i+k,i+1+k,i+1] for i in range(k-1)],mat('suv','#45B4EC',.06,1,bump=(7,.35,.03)))
    def bosh(s,rg,n,taqiq): # bo'sh joylar (yo'l, ariq va tugmalardan tashqari)
        P=[]
        while len(P)<n:
            u,v=rg.uniform(-10,370),rg.uniform(s.tepa+16,648);p=np.array([[u,v]])
            if any(x-3<u<x+w+3 and y+h*.45<v<y+h+10 for x,y,w,h in taqiq) or (s.yol is not None and s.dist(p,s.yol)[0]<25) or (s.ariq is not None and s.dist(p,s.ariq)[0]<27) or any(((u-c[0])/c[2])**2+((v-c[1])/c[3])**2<1.3 for c in s.ora): continue
            P.append((u,v))
        return P
    def bezak(s,taqiq,seed=1,n=520,gn=60):
        rg=np.random.default_rng(seed);m=V();B=([(-.10,0,0),(.10,0,0),(.0,.03,1)],[(0,1,2)]);T=[];c=[]
        for u,v in s.bosh(rg,n,taqiq):
            k=.5+.8*(v-s.tepa)/440
            for _ in range(4): p=s.nuq(u+rg.normal()*1.5,v+rg.normal());T.append((p,yon([rg.normal()*.35,rg.normal()*.3,1])*np.array([.09,.09,.13])*k*rg.uniform(.7,1.2)));c.append(lin(['#79C85C','#4FA84A','#8ED46A'][rg.integers(3)]))
        kop(*B,T,m,c)
        for u,v in s.bosh(rg,gn,taqiq): k=.5+.6*(v-s.tepa)/440;gulcha(s.nuq(u,v)+[0,0,.05*k],.055*k,['#FFFFFF','#FFE27A','#FF9EC1','#C9A6F2'][rg.integers(4)],'#FFC930',(0,-.55,1))
        for u,v in s.bosh(rg,14,taqiq): k=.5+.7*(v-s.tepa)/440;shar(s.nuq(u,v)+[0,0,.02],(.08*k,.06*k,.05*k),C(['#C9CDD2','#B5A996'][rg.integers(2)],.8),rot(0,0,rg.uniform(0,90)),16)
        if s.yol is not None:
            d=np.gradient(s.yol,axis=0);d/=np.linalg.norm(d,axis=1)[:,None]+1e-9
            for i in range(4,len(s.yol),7):
                for q in(-1,1):
                    if rg.random()<.62: u,v=s.yol[i]+np.array([-d[i][1],d[i][0]])*q*(18.5+rg.normal());k=.6+.5*(v-s.tepa)/440;(0<u<360) and (s.ariq is None or s.dist(np.array([[u,v]]),s.ariq)[0]>26) and shar(s.nuq(u,v)+[0,0,.02],np.array([.055,.045,.035])*k*rg.uniform(.8,1.25),C(['#E8DCC4','#CDBFA6','#D9D5CC'][rg.integers(3)],.8),rot(0,0,rg.uniform(0,90)),12)
    def terak(s,u,v,k):
        rg=np.random.default_rng(int(u*7+v));p=s.nuq(u,v);trubka([p,p+[0,0,.3*k]],.05*k,C('#8A5A3C'),8);L=Loy();L.ell((0,0,.95*k),(.24*k,.24*k,.80*k),'#4BA054',.1*k).ell((.05*k,-.05*k,.62*k),(.25*k,.25*k,.45*k),'#5CB05A',.1*k);o=L.setka('t',V(),70);y=np.array([x.co for x in o.data.vertices]);N=np.array([x.normal for x in o.data.vertices]);i=rg.choice(len(y),240);kop(*BARG,[(y[j]+p,yon(N[j]*.35+[0,-.05,.8]+rg.normal(size=3)*.18)*.13*k) for j in i],V(),[lin(['#5FB85A','#4BA054','#74C766'][rg.integers(3)]) for _ in i]);o.location=p
    def daraxt(s,u,v,k,**a):
        with Guruh() as g: daraxt(**a)
        g.qoy(tuple(s.nuq(u,v)),k)
def toglar(dv=0,qor=.62): # uzoqdagi qorli tog'lar
    Y=10.2;s=lambda v:((640-v)/100-Y*SA)/CA;n=300;x=np.linspace(-2.6,2.6,n);y=np.linspace(Y-1.6,Y+1.4,150);X,YY=np.meshgrid(x,y);H=np.full_like(X,-3.);pk=[(-1.75,.1,92),(-.42,.25,34),(.52,-.3,98),(1.25,.2,58),(2.35,0,96),(-2.6,.3,70)]
    for px,py,v in pk: th=np.arctan2(YY-Y-py,X-px);d=np.hypot(X-px,(YY-Y-py)*1.05);H=np.maximum(H,s(v+dv)-d*1.18*(1+.16*np.sin(th*5+px*3)+.08*np.sin(th*11+px)))
    H+=.03*np.sin(X*11+YY*7)*np.sin(YY*13);t=H-s(84+dv)+.09*np.sin(X*13)+.05*np.sin(X*29+YY*9);w=np.clip(t/.03,0,1)[...,None];g=np.clip((H+1.5)/2.5,0,1)[...,None];col=(lin('#86B3D6')*(1-g)+lin('#6E9CC8')*g)*(1-w)+lin('#FFFFFF')*w;i,j=np.meshgrid(np.arange(n-1),np.arange(149));q=(j*n+i).ravel();qur('tog_',np.stack([X,YY,H],-1).reshape(-1,3),np.stack([q,q+1,q+n+1,q+n],1),mat('tog',None,.85,bump=(5,.3,.04)),col.reshape(-1,3))
R34=[(6,194,130,120),(212,116,136,128),(4,346,154,124),(212,492,142,128),(222,268,134,148)]
R67=[(204,114,148,136),(18,350,156,128),(194,268,142,148),(212,492,142,128),(6,204,130,132)] # Husnixat, Qo'shish, O'qish, Soat, Topishmoqlar
def fon(nom,thr):
    sahna((720,1360),int(os.environ.get('SPP','40')),thr,False);shom=nom=='nihol'
    if nom=='fon34':
        y=Yer(LONG);y.qur();toglar();y.bezak(R34,3);[y.terak(*a) for a in((14,196,.75),(38,199,.95),(150,190,.6),(172,192,.72),(352,196,.8))];butasi(y.nuq(26,528),.95,4,'#FFFFFF');butasi(y.nuq(66,590),1.15,5,'#FF9EC1');butasi(y.nuq(346,470),.8,6,'#FFE27A');y.daraxt(24,632,.62,meva=False,seed=5)
    elif nom=='fon5':
        y=Yer(LONG,True);y.qur();toglar();y.bezak(R34,4);[y.terak(*a) for a in((14,196,.75),(38,199,.95),(150,190,.6),(172,192,.72),(352,196,.8))];butasi(y.nuq(30,530),1.0,4,'#FF9EC1');butasi(y.nuq(346,470),.8,6,'#FFFFFF')
        for i,(u,v) in enumerate(((183,561),(172,574),(158,587),(146,600),(136,613))): shar(y.nuq(u,v)+[0,0,-.045],(.145,.13,.06),C('#D3CCBE',.8),rot(0,0,i*40),24)
    elif nom=='fon67':
        y=Yer(LONG);y.qur();toglar();y.bezak(R67,5);[y.terak(*a) for a in((14,196,.75),(38,199,.95),(150,190,.6),(172,192,.72),(352,196,.8))];y.daraxt(24,634,.6,meva=False,seed=4);butasi(y.nuq(338,470),.9,4,'#FF9EC1');butasi(y.nuq(66,560),1.0,5,'#FFFFFF')
    elif nom=='maydon': # o'yin, daraja, yakun ekranlari foni: sokin tekislik (siq.py qirqadi)
        y=Yer(None,False,330);y.qur();toglar(150);y.bezak([],8,370,60);[y.terak(*a) for a in((0,346,1.0),(34,342,.62),(360,346,1.12),(330,342,.6))];butasi(y.nuq(306,396),.7,3,'#FFFFFF');butasi(y.nuq(48,404),.65,4,'#FF9EC1')
    elif nom=='start':
        y=Yer(None,False,330);y.qur();toglar(150);y.bezak([(36,520,288,120)],6,360,50);[y.terak(*a) for a in((12,342,1.05),(42,346,1.3),(346,342,1.0))];y.daraxt(66,470,1.32);butasi(y.nuq(330,498),1.0,3,'#FF9EC1');butasi(y.nuq(16,510),.9,4,'#FFFFFF')
        with Guruh() as g: uy()
        g.qoy(tuple(y.nuq(276,392)),.72,-14)
    else:
        y=Yer(None,False,326,.8,[(180,446,80,20,'#7E5236')]);y.qur('#D3DE86','#6DB257');toglar(170);y.bezak([(110,430,150,40)],7,360,46);[y.terak(*a) for a in((338,340,1.0),(312,338,.8))];butasi(y.nuq(344,470),.9,3,'#FFFFFF')
    nur('SUN',(46,0,-34),3.2 if not shom else 3.0,.25,(1,.94,.84) if not shom else (1,.80,.56));nur('SUN',(60,0,60),.7,.6,(.75,.87,1) if not shom else (1,.75,.72));kamera(tuple(UP*3.40-FW*30),tuple(UP*3.40),6.80)
JOY=dict(ranglar=(j_ranglar,0),shakllar=(j_shakllar,-14),hayvonlar=(j_hayvonlar,0),kattakichik=(j_katta,0),sanash=(j_sanash,0),maktab=(j_maktab,0),raqamlar=(j_raqamlar,-12),juftini=(j_juft,0),ketma=(j_ketma,0),koprik=(j_koprik,8),qoshish=(j_qoshish,0),oqish=(j_oqish,0),soat=(j_soat,-12),mantiq=(j_mantiq,0))
KEN=dict(ranglar=(420,300),shakllar=(420,330),hayvonlar=(480,310),kattakichik=(420,310),sanash=(400,400),maktab=(520,440),raqamlar=(420,360),juftini=(440,300),ketma=(420,300),koprik=(440,300),qoshish=(440,330),oqish=(440,380),soat=(400,460),mantiq=(400,400))
YASHIR=dict(buta=j_buta,somon=j_somon,devor=j_devor);LOLA=dict(qizil='#E53935',sariq='#FFD23F',kok='#1E88E5',toqsariq='#FB8C00',binafsha='#8E24AA',pushti='#F06CA5',oq='#FFFFFF')
UCH=3.0 # uchayotgan laylakcha kadrining kengligi
def bitta(nom,thr):
    spp=int(os.environ.get('SPP','48'));e=None;pitch=A;soya=True;keng=1.10;px=None
    if nom in JOY: px=KEN[nom];sahna(px,spp,thr,nom!='koprik');f,yaw=JOY[nom]
    elif nom=='laylak': px=(516,636);sahna(px,spp,thr);f,yaw=laylak,52;pitch=math.radians(10);keng=1.04
    elif nom.startswith('uchish'): # kamera hamma kadrda bir xil
        a=dict(uchish0=52,uchish1=14,uchish2=-28)[nom];sahna((600,600),spp,thr,False)
        with Guruh() as g: laylak(a)
        g.qoy((0,0,0),1,58);studiya();p=math.radians(10);cd=np.array([0,-math.cos(p),math.sin(p)]);c=np.array([-.47,0,1.30]);kamera(tuple(c+cd*20),tuple(c),UCH);return
    elif nom.startswith('ochgul'): px=(160,160);sahna(px,spp,thr,False);f,yaw=(lambda:ochgul(*(('#FF9EC1','#FFD23F'),('#FFFFFF','#FFC930'),('#FFB52E','#FF7A3C'))[int(nom[-1])])),0;keng=1.06
    elif nom=='kapalak': px=(180,160);sahna(px,spp,thr,False);f,yaw=j_kapalak,0;pitch=0;keng=1.04
    elif nom=='orikdaraxt': px=(760,760);sahna(px,spp,thr);f,yaw=(lambda:daraxt(meva=False)),0;keng=1.04
    elif nom in YASHIR: px=(420,250);sahna(px,spp,thr);f,yaw=YASHIR[nom],0;pitch=math.radians(12);keng=1.05
    elif nom=='tuproq': px=(240,120);sahna(px,spp,thr);f,yaw=j_tuproq,0;pitch=math.radians(24);keng=1.06
    elif nom.startswith('lola_'): px=(140,220);sahna(px,spp,thr,False);f,yaw=(lambda:j_lola(LOLA[nom[5:]])),0;pitch=math.radians(8);keng=1.05
    elif nom=='savat': px=(400,260);sahna(px,spp,thr);f,yaw=j_savat,0;pitch=math.radians(24);keng=1.06
    elif nom in('orik','orikxom'): px=(150,170);sahna(px,spp,thr,False);f,yaw=(lambda:orik((0,0,0),.5,C('#FF9A2E',.4,.3) if nom=='orik' else C('#8CC63F',.45,.2),C('#6B4A2C'))),0;pitch=0;keng=1.08
    elif nom=='suvdon': px=(300,240);sahna(px,spp,thr,False);f,yaw=suvdon,14;pitch=math.radians(16);keng=1.03
    elif nom=='quyosh': px=(240,240);sahna(px,spp,thr,False);f,yaw=quyosh,0;pitch=0;keng=1.02
    elif nom=='bulut': px=(300,170);sahna(px,spp,thr,False);f,yaw=bulut,0;pitch=0;keng=1.03
    else: px=(720,720);sahna(px,spp,thr,nom[-1] in'');f,yaw=(lambda:bosqich(int(nom[-1]))),0
    e0=set(bpy.data.objects)
    with Guruh() as g: f()
    g.qoy((0,0,0),1,yaw);studiya();bpy.context.view_layer.update();up=np.array([0,math.sin(pitch),math.cos(pitch)]);cd=np.array([0,-math.cos(pitch),math.sin(pitch)])
    if nom.startswith('nihol') : k=[1.85,1.85,2.15,2.15,2.15,2.15][int(nom[-1])];kamera(tuple(up*(k/2-.06)+cd*20),tuple(up*(k/2-.06)),k);return # asosi pastda, o'rtada
    dg=bpy.context.evaluated_depsgraph_get();P=[]
    for o in bpy.data.objects:
        if o.type in('MESH','FONT') and o.name!='yer' and o not in e0: q=o.evaluated_get(dg);m=q.to_mesh();a=np.empty(len(m.vertices)*3);m.vertices.foreach_get('co',a);M=np.array(o.matrix_world);P.append(a.reshape(-1,3)@M[:3,:3].T+M[:3,3])
    P=np.concatenate(P);u=P[:,0];v=P@up;as_=px[0]/px[1];W=max(np.ptp(u),np.ptp(v)*as_)*keng;H=W/as_;os.environ.get('OLCHAM') and print('OLCHAM',nom,W,H);b=v.min()-(keng-1)*.32*H;c=np.array([(u.max()+u.min())/2,0,0])+up*(b+H/2);kamera(tuple(c+cd*20),tuple(c),max(W,H))
FON=['fon34','fon5','fon67','start','nihol','maydon'];BOR=list(JOY)+['laylak','uchish0','uchish1','uchish2','ochgul0','ochgul1','ochgul2','suvdon','quyosh','bulut','kapalak','orikdaraxt','savat','orik','orikxom','tuproq']+list(YASHIR)+['lola_'+k for k in LOLA]+[f'nihol{i}' for i in range(6)]
if __name__=='__main__':
    out=sys.argv[1];thr=int(os.environ.get('THR','4'));os.makedirs(out,exist_ok=True)
    for n in sys.argv[2:] or FON+BOR:
        _M.clear();(fon if n in FON else bitta)(n,thr)
        if os.environ.get('YARIM'): bpy.context.scene.render.resolution_percentage=50
        chiz(f'{out}/{n}.png');print(n,flush=True)
