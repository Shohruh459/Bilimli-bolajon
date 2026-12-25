"""Şakllar predmetlari (3D). python shakllar.py CHIQISH_PAPKA [px] [id ...]

Old tomondan, deyarli tekis chiziladi: siluet o'z shaklini aniq bildirishi shart — `shakl.py` o'lchaydi.
"""
import narsalar as N
from narsalar import *
def old(prof,m,p=(0,0,0),n=72,burchak=0,yassi=False): # y o'qi atrofida aylangan jism: profil (r, oldinga)
    o=aylan(prof,m,(0,0,0),n);o.rotation_euler=(math.radians(90),math.radians(burchak),0);o.location=p
    if yassi: o.data.polygons.foreach_set('use_smooth',[False]*len(o.data.polygons));w=o.modifiers.new('b','BEVEL');w.width=.035;w.segments=4;w.limit_method='ANGLE';w.angle_limit=.5
    return o
def disk(r,t,m,p,b=.03,**k): return old([(0,0),(r,0),(r,t-b),(r-b*.3,t-b*.3),(r-b,t),(0,t)],m,p,**k)
def halqa(a,b,t,m,p,e=.05,**k): return old([(a,0),(b,0),(b,t-e),(b-e*.3,t-e*.3),(b-e,t),(a+e,t),(a+e*.3,t-e*.3),(a,t-e),(a,0)],m,p,**k)
def gildirak():
    z=.80;c=(0,0,z);q=C('#363B47',.75);old([(.50,-.20)]+[(.655+.145*math.cos(a),.02+.24*math.sin(a)) for a in np.linspace(-1.9,1.9,20)]+[(.50,.18),(.50,-.20)],q,c)
    for i in range(20): a=i*np.pi/10;kub((.715*math.sin(a),-.225,z+.715*math.cos(a)),(.075,.07,.13),C('#4A505E',.75),.02,rot(0,math.degrees(a),0))
    m=mat('disk','#D3DAE2',.3,.4,metal=.25);halqa(.42,.53,.21,m,c);disk(.45,.05,C('#8C97A5',.5),c)
    for i in range(6): a=i*np.pi/3;kub((.27*math.sin(a),-.12,z+.27*math.cos(a)),(.12,.12,.40),m,.04,rot(0,math.degrees(a),0))
    disk(.17,.24,m,c,.05);disk(.08,.29,mat('g','#E8453C',.35,.4),c,.03)
def soat():
    c=(0,0,.80);halqa(.62,.80,.26,mat('k','#F0524F',.35,.4),c,.08);disk(.66,.10,C('#FFFFFF',.5),c);k=C('#24304F',.4,.2)
    for i in range(12): a=i*np.pi/6;r=.040 if i%3==0 else .022;shar((.51*math.sin(a),-.105,.80+.51*math.cos(a)),(r,.02,r),k,n=16)
    trubka([(0,-.15,.80),(0,-.15,1.20)],(.036,.026),k);trubka([(0,-.14,.80),(.25,-.14,.655)],(.042,.032),k);shar((0,-.17,.80),(.075,.045,.075),mat('m','#F0524F',.35,.4),n=24)
def sovga():
    kub((0,0,.66),(1.32,.85,1.32),C('#3FA4E8',.5,.15),.05);y=mat('l','#FFCF1F',.4,.35);kub((0,-.01,.665),(.20,.88,1.345),y,.02);kub((0,-.01,.66),(1.345,.868,.20),y,.02)
    for s in(-1,1): trubka([(0,-.12,1.36),(s*.17,-.16,1.50),(s*.35,-.14,1.49),(s*.31,-.12,1.38),(0,-.12,1.36)],.055,y);shar((s*.22,-.13,1.435),(.11,.03,.045),mat('l2','#E0AA00',.5),n=16)
    shar((0,-.16,1.40),(.085,.085,.08),y,n=24)
def deraza():
    w=C('#A9744A',.6);z=.72;[kub((x,0,z),(.17,.24,1.44),w,.035) for x in(-.635,.635)];[kub((0,0,z+q),(1.43,.225,.155),w,.035) for q in(-.635,.635)];kub((0,-.03,z),(.11,.18,1.2),w,.025);kub((0,-.03,z),(1.2,.165,.11),w,.025);kub((0,.04,z),(1.2,.04,1.2),mat('o','#8FD0F7',.15,.7),.005);g=mat('yal','#E8F7FF',.3)
    for x,q in((-.40,.24),(.20,-.34)): [kub((x+a,-.0,z+q+b),(.045,.02,l),g,.008,rot(0,40,0)) for a,b,l in((0,0,.26),(.11,-.02,.16))]
    kub((.08,-.14,z-.12),(.05,.07,.05),mat('db','#FFC928',.3,.4),.02)
def tog():
    n=150;k=96;t=np.linspace(0,1,n);a=np.linspace(0,2*np.pi,k,endpoint=False);T,A_=np.meshgrid(t,a,indexing='ij');q=(.15*np.sin(A_*7+T*3)+.08*np.sin(A_*13-T*5))*np.sin(np.pi*T);Rr=.86*T*(1+q*np.abs(np.sin(A_)));Z=1.46*(1-T)*1.0;Z=np.where(T<.03,1.46*(1-T)-.02*(1-T/.03),Z);v=np.stack([Rr*np.cos(A_),.8*Rr*np.sin(A_),Z],-1).reshape(-1,3);w=np.clip((Z-(.97+.09*np.sin(A_*6)+.05*np.sin(A_*11+1)))/.02,0,1).reshape(-1,1);c=(lin('#6F92B5')*(1-T.reshape(-1,1)*.35))*(1-w)+lin('#FFFFFF')*w
    i,j=np.meshgrid(np.arange(k),np.arange(n-1));u=(j*k+i).ravel();b=(j*k+(i+1)%k).ravel();qur('tog',v,np.stack([u,u+k,b+k,b],1),mat('tg',None,.8,bump=(7,.3,.03)),c)
def chodir():
    a=.86;h=1.46;plita([(-a,0),(a,0),(0,h)],0,.70,C('#FF6A34',.6,.1),.045);plita([(-.38,.03),(.38,.03),(0,.92)],-.36,.03,C('#4A3028',.8),.01)
    for s in(-1,1): plita([(s*.40,.03),(s*.60,.03),(s*.015,.96),(0,.93)],-.375,.05,C('#FFB48F',.6),.015)
    for s in(-1,1): trubka([(0,-.36,h-.045),(s*(a-.03),-.36,.03)],.022,C('#FFD9A8',.6),8)
    shar((0,-.38,.93),.035,C('#FFD23F',.4,.3),n=14)
def dengizYulduzi():
    h=HV.H();L=h.L;c='#FF6B3D';L.ell((0,0,.86),(.38,.24,.38),c,.1)
    for i in range(5): a=i*1.2566;d=np.array([math.sin(a),0,math.cos(a)]);L.cap(np.array([0,0,.86])+d*.20,np.array([0,0,.86])+d*.74,.26,.105,c,.10)
    h.tayyor(None,150);yuzli(h,.14,.92,.070,.27,.78,(.78,.10,.06,.018),.06);s=C('#FFC9AE',.6)
    for i in range(5):
        a=i*1.2566
        for r,k in((.42,.042),(.56,.034),(.69,.026)): p,n=h.y.n(r*math.sin(a),.86+r*math.cos(a));shar(p,(k,k*.6,k),s,yon(n)@rot(90,0,0),12)
YUL=lambda R,r,z=.86:[((R if i%2==0 else r)*math.sin(i*np.pi/5),z+(R if i%2==0 else r)*math.cos(i*np.pi/5)) for i in range(10)]
def pechenye():
    plita(YUL(.90,.42),0,.24,mat('pk','#DE9A55',.75,bump=(16,.35,.03)),.09);P=YUL(.62,.29);o=C('#FFFFFF',.45,.2);[trubka([(P[i][0],-.14,P[i][1]),(P[(i+1)%10][0],-.14,P[(i+1)%10][1])],.032,o,10) for i in range(10)]
    for i,c in enumerate(('#EC407A','#2F9BE8','#FFCF1F','#4DB857','#EC407A')): a=i*1.2566;shar((.30*math.sin(a),-.15,.86+.30*math.cos(a)),(.065,.05,.065),C(c,.25,.5),n=20)
    shar((0,-.15,.86),(.075,.055,.075),C('#8E5CC9',.25,.5),n=20)
def varrak():
    A_,B_,D,E=(0,1.62),(.56,.90),(0,.10),(-.56,.90);O=(0,.90);b=C('#2F9BE8',.5,.15);y=C('#FFD21F',.5,.15);[plita(list(p),0,.07,m,.02) for p,m in(((E,A_,O),b),((A_,B_,O),y),((B_,D,O),b),((D,E,O),y))]
    w=C('#7A4C2E',.6);trubka([(0,-.05,1.60),(0,-.05,.12)],.024,w,8);trubka([(-.54,-.05,.90),(.54,-.05,.90)],.024,w,8);e=C('#24304F',.5)
    for p,q in((A_,B_),(B_,D),(D,E),(E,A_)): trubka([(p[0],0,p[1]),(q[0],0,q[1])],.030,e,10)
    trubka([(0,0,.10),(.14,0,.03),(.30,0,.10),(.46,0,.05),(.58,0,.14)],.014,e,8)
    for x,z,c in((.20,.065,'#E8453C'),(.42,.065,'#4DB857')): [shar((x+s*.055,-.02,z),(.055,.02,.038),C(c,.5),rot(0,s*18,0),14) for s in(-1,1)]
def pahlava():
    R=lambda a,z=.86:[(0,z+a),(a*.72,z),(0,z-a),(-a*.72,z)];plita(R(.88),.10,.12,mat('p1','#B8701E',.45,.3),.03);plita(R(.86),.0,.10,mat('p2','#E0A04A',.45,.3),.03);plita(R(.84),-.10,.12,mat('p3','#CF842B',.35,.6),.04);plita(R(.68),-.17,.10,mat('p4','#EDB45A',.3,.8,bump=(14,.3,.02)),.05);l=mat('p5','#B8701E',.35,.6)
    for k in(-.30,0,.30):
        c=.86;trubka([(-.72*.34+k*.72*.5,-.225,c+.34+k*.5),(.72*.34+k*.72*.5,-.225,c-.34+k*.5)],.016,l,8);trubka([(-.72*.34+k*.72*.5,-.225,c-.34-k*.5),(.72*.34+k*.72*.5,-.225,c+.34-k*.5)],.016,l,8)
    shar((0,-.24,.86),(.115,.07,.085),C('#7DB53B',.5,.2),n=24);[shar((.05*s,-.285,.86+.02*s),(.03,.03,.025),C('#A5D160',.5),n=12) for s in(-1,1)]
def asalKatagi():
    c=(0,0,.80);halqa(.60,.90,.34,mat('mm','#F2A01E',.5,.2),c,.06,n=6,yassi=True);disk(.64,.20,mat('as','#FFC21A',.08,1,sss=.15),c,.08,n=6,yassi=True)
    m=mat('as2','#FFB000',.06,1,sss=.15);shar((-.12,-.20,.95),(.22,.04,.10),mat('yq','#FFE28A',.1,1),rot(0,-18,0),24);shar((.05,-.22,.66),(.115,.075,.13),m,n=26);trubka([(.05,-.22,.72),(.05,-.225,.90)],(.085,.012),m,14)
def qalam():
    c=(0,0,.80);disk(.90,.34,mat('qs','#FFD21F',.3,.6),c,.06,n=6,yassi=True);disk(.56,.37,mat('yo','#F0C68E',.75,bump=(12,.3,.015)),c,.03);d=C('#D9A566',.75);[halqa(r,r+.022,.385,d,c,.006) for r in(.28,.40)];disk(.17,.41,mat('gr','#3A414E',.35,.4),c,.03)
def eshik():
    w=C('#B0744A',.6);l=C('#C98A5B',.6);d=C('#8A5535',.65);kub((0,0,.80),(.86,.16,1.60),w,.03)
    for z,h in((1.14,.62),(.40,.56)): kub((0,-.075,z),(.60,.06,h),d,.02);kub((0,-.095,z),(.52,.07,h-.08),l,.035)
    g=mat('du','#FFC928',.25,.5,metal=.5);disk(.06,.03,g,(.335,-.08,.77),.01);shar((.335,-.16,.77),.055,g,n=22);[kub((-.42,-.075,z),(.05,.05,.13),g,.012) for z in(1.36,.24)]
def kitob():
    g=C('#35A24A',.55,.15);d=C('#237A35',.55,.15);kub((0,.0,.46),(1.62,.06,.92),g,.03);kub((.02,.14,.46),(1.54,.22,.84),C('#FFF8E6',.8),.02);kub((0,.27,.46),(1.62,.05,.92),g,.03);kub((-.755,.0,.46),(.15,.10,.93),d,.04)
    kub((.12,-.045,.60),(.98,.04,.26),C('#FFFFFF',.6),.03);[kub((.12,-.07,z),(w,.02,.035),d,.008) for z,w in((.64,.74),(.56,.50))];y=C('#FFD21F',.4,.3);kub((.02,-.04,.25),(.78,.03,.04),y,.01);plita([(.54+x*.1,.25+(z-.86)*.1) for x,z in YUL(.9,.42)],-.045,.04,y,.008)
def tuxum():
    t=np.linspace(0,np.pi,60);aylan([(abs(.56*math.sin(a)*(1+.10*math.cos(a))),.78-.78*math.cos(a)) for a in t],mat('tx','#FFDDB5',.35,.5,sss=.1),(0,0,0),72)
def qovun():
    def co(v):
        a=np.arctan2(v[:,1],v[:,0]);z=v[:,2];w=np.maximum((np.abs(np.sin(a*5))<.10)*1.,((np.abs(np.sin(a*7+z*11))<.085)|(np.abs(np.sin(a*7-z*11))<.085))*.55)[:,None];return lin('#FFD02B')*(1-w)+lin('#FFF0B0')*w
    t=np.linspace(0,np.pi,90)
    with Guruh() as g: aylan([(abs(.56*math.sin(a)),-.84*math.cos(a)) for a in t],mat('qv',None,.5,.2),(0,0,0),260,co);trubka([(0,0,.82),(.03,0,.94),(.10,0,1.0)],(.05,.035),C('#7E8F3A'))
    g.qoy((0,0,.56));g.e.rotation_euler=(0,math.radians(90),0)
def kamalak():
    for i,c in enumerate(('#E8342E','#FF8F1A','#FFD91F','#35A844','#2487E6','#8E3FC0')): r=.90-.145*i;a=np.linspace(0,np.pi,15);qalin([(r*math.cos(x),0,.075+r*math.sin(x)) for x in a],lambda t:.0775,mat('km'+c,c,.4,.3))
def soyabon():
    z=.62;m='#EE3F80';d='#C9205F'
    def co(v): a=np.arctan2(v[:,1],v[:,0]);k=np.floor((a+np.pi/2+np.pi/8)/(np.pi/4)).astype(int)%2;return np.where(k[:,None]==0,lin(m),lin('#FF86AE'))
    R=.90;aylan([(R*math.sin(a),R*math.cos(a)*1.0) for a in np.linspace(.0,np.pi/2,40)]+[(R*.97,-.035),(.86,.0),(0,.10)],mat('sy',None,.5,.2),(0,0,z),240,co)
    for i in range(8): b=-np.pi/2+np.pi/8+i*np.pi/4;trubka([((R+.004)*math.sin(a)*math.cos(b),(R+.004)*math.sin(a)*math.sin(b),z+(R+.004)*math.cos(a)) for a in np.linspace(.03,np.pi/2,7)],.013,C(d,.5),8)
    k=C('#2B3A63',.4,.3);trubka([(0,0,z+.1),(0,0,.12)],.030,k);trubka([(0,0,.14),(-.03,0,.04),(-.12,0,.0),(-.21,0,.05),(-.23,0,.14)],.040,k);trubka([(0,0,z+R-.02),(0,0,z+R+.10)],(.035,.018),k)
def tarvuz():
    Y=lambda r,z=0:[(r*math.cos(a),z+r*math.sin(a)) for a in np.linspace(0,np.pi,40)];plita(Y(.92),0,.36,C('#2F9A40',.35,.4),.04);plita(Y(.82,.0),-.06,.30,C('#DDF0B4',.5),.03);plita(Y(.75,.0),-.10,.30,mat('tr','#F0433F',.35,.4,bump=(20,.25,.015)),.04);k=C('#2A1D1D',.25,.6)
    for x,z,r in((-.44,.22,28),(-.24,.44,14),(0,.54,0),(.24,.44,-14),(.44,.22,-28),(-.16,.20,8),(.16,.20,-8)): shar((x,-.255,z),(.030,.022,.055),k,rot(0,r,0),16)
SH=dict(gildirak=(gildirak,0),soat=(soat,0),sovga=(sovga,0),deraza=(deraza,0),tog=(tog,0),chodir=(chodir,0),dengizYulduzi=(dengizYulduzi,0),pechenye=(pechenye,0),varrak=(varrak,0),pahlava=(pahlava,0),asalKatagi=(asalKatagi,0),qalam=(qalam,0),eshik=(eshik,0),kitob=(kitob,0),tuxum=(tuxum,0),qovun=(qovun,0),kamalak=(kamalak,0),soyabon=(soyabon,0),tarvuz=(tarvuz,0))
if __name__=='__main__': yur(SH,6)
