"""12 hayvon (3D). python hayvonlar.py CHIQISH_PAPKA [px] [id ...]"""
import sys
from loy import *
NAVY='#241A1C'
def tana(L,c,c2=None,wid=.50,leg=.15,hoof=None,ly=(-.12,.62),hb=.78,lz=.62): # to'rt oyoqli tana, yuzi -y ga qaragan
    L.ell((0,.26,hb),(wid,.66,.46),c,.1)
    if c2: L.ell((0,-.12,hb-.10),(wid*.72,.36,.36),c2,.05)
    for x in (-1,1):
        for y in ly: L.cap((x*wid*.58,y,lz),(x*wid*.60,y,.17),leg*1.05,leg,c,.08);L.cap((x*wid*.60,y-.02,.15),(x*wid*.60,y-.03,.09),leg*1.04,leg*1.06,hoof or c,.02)
class H:
    def __init__(s):
        s.L=Loy();s.B=Loy();s.m=mat('loy',None,.62,sheen=.35,sss=.08,bump=(38,.10,.01));s.q=mat('koz','#17100F',.12,coat=1);s.oq=mat('oq','#FFFFFF',.2,emit=.9);s.kor=mat('kor','#FFFDF8',.25,coat=.6);s.og=mat('og','#5A3030',.6);s.pu=mat('pu','#FF9FA6',.7);s.bur=mat('bur','#2B1D1E',.25,coat=.8);s.bant=mat('bant','#E8453C',.5);s.til=mat('til','#F2788A',.45)
    def tayyor(s,bo=None,n=200): s.o=s.L.setka('jism',s.m,n,bo);bpy.context.view_layer.update();s.y=Yuz(s.o);return s.y
    def yuz(s,ex,ez,er,cx=None,cz=None,cr=.075): # ko'zlar va yonoqlar
        for x in (-ex,ex): s.y.koz(x,ez,er,s.q,s.oq)
        if cx:
            for x in (-cx,cx): p,n=s.y.n(x,cz);shar(p-n*.012,(cr,cr*.3,cr*.72),s.pu,rot(0,0,math.degrees(math.atan2(n[0],-n[1]))),24)
    def kul(s,z,w=.10,d=.045,r=.015): s.y.chiziq([(-w,z),(-w*.6,z-d*.78),(0,z-d*1.1),(w*.6,z-d*.78),(w,z)],r,s.og) # tabassum
    def qongiroq(s,z,y,r,bell=True):
        a=np.linspace(0,2*np.pi,60);s_=trubka([(r[0]*math.cos(t),y+r[1]*math.sin(t),z+.05*math.sin(t)) for t in np.linspace(0,2*np.pi,24)],.045,s.bant)
        if bell: shar((0,y-r[1]-.03,z-.13),.085,mat('oltin','#FFC928',.25,metal=.6,coat=.5))
def mushuk(C='#F6A23C',W='#FFF0DC',D='#DB7A22',Q='#FFB1AC',koz=None):
    h=H();L=h.L;L.ell((0,.14,.56),(.42,.44,.54),C,.1).ell((0,-.18,.52),(.27,.18,.38),W,.06)
    for x in (-1,1): L.cap((x*.20,-.24,.50),(x*.20,-.34,.12),.125,.12,C,.07).ell((x*.20,-.40,.09),(.13,.16,.095),W,.04).ell((x*.38,.16,.22),(.19,.32,.21),C,.08).ell((x*.38,-.14,.09),(.13,.18,.09),W,.04)
    L.egri([(.25,.48,.20),(.62,.52,.20),(.78,.36,.50),(.68,.34,.85)],.095,.085,C,.08).ell((.68,.34,.88),(.092,.092,.12),W,.03)
    L.ell((0,-.10,1.36),(.56,.46,.46),C,.06)
    for x in (-1,1): L.cap((x*.36,-.06,1.66),(x*.47,-.04,1.98),.17,.035,C,.05).cap((x*.365,-.155,1.68),(x*.45,-.12,1.88),.09,.02,Q,.02).ell((x*.115,-.50,1.22),(.15,.11,.115),W,.05)
    def bo(V,c):
        x,y,z=V.T;d=lin(D);w=np.zeros(len(V))
        for x0 in(-.15,0,.15):w=np.maximum(w,np.exp(-((x-x0*(1.1+.5*(z-1.6)))/.036)**4)*(z>1.60)*(y<.08)*np.clip((z-1.60)/.03,0,1)*(np.abs(x)<.28))
        b=(np.sin(z*20)>.45)*(y>.16)*(z<1.05)*(z>.25);w=np.maximum(w,b*.85);t=(x>.55)*(np.sin(z*22+1)>.35)*(z<.82)*(z>.2);w=np.maximum(w,t*.85);return c*(1-w[:,None])+d*w[:,None]
    h.tayyor(bo);h.yuz(.215,1.40,.105,.36,1.22) if not koz else [h.y.koz(x,1.40,.085,h.q,h.oq,mat('kk',koz,.2,coat=.8)) for x in(-.215,.215)];p,_=h.y.n(0,1.285);shar(p,(.052,.035,.036),h.til,n=24);h.y.chiziq([(-.085,1.225),(-.045,1.185),(0,1.222),(.045,1.185),(.085,1.225)],.013,h.og)
    for x in(-1,1):
        for i in(-1,0,1): p,_=h.y.n(x*.27,1.22+i*.035);trubka([p,p+[x*.20,-.10,i*.045+.01],p+[x*.40,-.06,i*.09]],(.009,.004),h.kor)
    h.qongiroq(.98,-.04,(.33,.32))
def it():
    h=H();L=h.L;C='#D19350';W='#FFEFD8';D='#7A4728';L.ell((0,.14,.56),(.43,.44,.54),C,.1).ell((0,-.18,.54),(.28,.19,.40),W,.06)
    for x in (-1,1): L.cap((x*.21,-.24,.50),(x*.21,-.34,.12),.13,.125,C,.07).ell((x*.21,-.40,.095),(.135,.17,.10),W,.04).ell((x*.39,.16,.22),(.19,.32,.21),C,.08).ell((x*.39,-.14,.09),(.13,.18,.095),W,.04)
    L.egri([(.2,.50,.28),(.55,.62,.42),(.72,.56,.75)],.10,.05,C,.08).ell((0,-.08,1.36),(.50,.45,.46),C,.06).ell((0,-.47,1.20),(.25,.23,.175),W,.07)
    for x in(-1,1): L.egri([(x*.36,-.04,1.70),(x*.60,-.06,1.56),(x*.64,-.12,1.18)],.13,.155,D,.03)
    def bo(V,c): x,y,z=V.T;w=((x-.23)**2/.034+(z-1.46)**2/.040<1)*(y<-.15);w2=(np.abs(x)<.065+.03*(z-1.4))*(z>1.3)*(y<.05)*(z<1.95);c=np.where(w[:,None],lin(D),c);return np.where((w2&~w)[:,None],lin(W),c)
    h.tayyor(bo);h.yuz(.20,1.44,.10);p,_=h.y.n(0,1.29);shar(p+[0,-.01,0],(.092,.06,.065),h.bur,n=28);shar(p+[.025,-.062,.03],.014,h.oq,n=10);h.kul(1.17,.12,.052);q,_=h.y.n(0,1.11);shar(q+[0,-.012,-.015],(.062,.03,.085),h.til,n=24);h.qongiroq(.97,-.02,(.34,.33))
def sigir():
    h=H();L=h.L;W='#FFFBF2';P='#FFB9B4';tana(L,W,None,.52,.15,'#5B4138');L.ell((0,.30,.40),(.22,.24,.14),P,.05);L.egri([(.1,.90,.95),(.35,1.05,.85),(.42,1.02,.50)],.045,.04,W).ell((.43,1.02,.44),(.09,.09,.13),'#5B4138',.03)
    L.ell((0,-.42,1.40),(.44,.40,.43),W,.08).ell((0,-.74,1.18),(.34,.25,.22),P,.05)
    for x in(-1,1): L.ell((x*.58,-.36,1.50),(.24,.08,.13),'#3A2A2A' if x>0 else W,.05,rot(0,x*22,0)).ell((x*.58,-.43,1.495),(.15,.04,.075),P,.02,rot(0,x*22,0)).egri([(x*.24,-.36,1.74),(x*.36,-.36,1.88),(x*.30,-.38,2.02)],.075,.035,'#E8CFA0',.02)
    def bo(V,c):
        x,y,z=V.T;K=lin('#3A2A2A');w=np.zeros(len(V),bool)
        for a,b,e,r in((.50,.30,.95,.27),(-.5,.62,.85,.26),(-.42,.02,1.0,.20),(.1,.55,1.22,.24),(.45,.80,.62,.18)):w|=((x-a)**2+(y-b)**2+(z-e)**2)<(r*(1+.12*np.sin(9*z+7*y)))**2
        w&=(z>.36)&(y>-.2);w|=((x-.30)**2/.050+(z-1.68)**2/.040<1)&(y<.1);return np.where(w[:,None],K,c)
    h.tayyor(bo);h.yuz(.20,1.50,.092)
    for x in(-1,1): p,n=h.y.n(x*.125,1.23);shar(p,(.040,.02,.052),mat('nz','#B8595C',.7),n=20)
    h.kul(1.115,.14,.05);h.qongiroq(1.0,-.30,(.32,.26))
def qoy():
    h=H();L=h.L;W='#FFFAF0';F='#F0CDA8';rg=np.random.default_rng(2);L.ell((0,.24,.80),(.52,.64,.46),W,.05)
    for i in range(70): u=rg.normal(size=3);u/=np.linalg.norm(u);L.ell(np.array([0,.24,.80])+u*[.50,.62,.44],[.15]*3,W,.035)
    for x in(-1,1):
        for y in(-.12,.58): L.cap((x*.28,y,.5),(x*.28,y,.10),.10,.095,'#5D4740',.03)
    L.ell((0,-.50,1.28),(.33,.33,.36),F,.05).ell((0,-.74,1.14),(.20,.16,.15),'#F8DFC2',.05)
    for x in(-1,1): L.ell((x*.44,-.44,1.32),(.20,.07,.10),F,.04,rot(0,x*28,0)).ell((x*.45,-.50,1.315),(.12,.035,.055),'#FFB9B4',.02,rot(0,x*28,0))
    for i in range(26): a=rg.uniform(0,2*np.pi);r=rg.uniform(0,.30);L.ell((r*math.cos(a),-.38+r*.7*math.sin(a),1.62+.05*rg.random()-r*.25),[.125]*3,W,.03)
    h.tayyor(None,200);h.yuz(.155,1.34,.082,.24,1.19,.06);p,_=h.y.n(0,1.20);shar(p,(.045,.03,.03),h.pu,n=20);h.kul(1.135,.075,.04)
def ot():
    h=H();L=h.L;C='#B86B35';M='#4A2A1C';W='#FFF1DE';tana(L,C,None,.45,.135,'#3B2620',(-.10,.64),.98,.85);L.egri([(0,-.12,1.25),(0,-.36,1.55),(0,-.42,1.80)],.29,.25,C,.10).ell((0,-.50,1.86),(.29,.33,.30),C,.08).ell((0,-.80,1.64),(.215,.26,.20),W,.08)
    for x in(-1,1): L.cap((x*.17,-.36,2.08),(x*.23,-.36,2.33),.085,.025,C,.04).cap((x*.175,-.42,2.10),(x*.22,-.41,2.25),.045,.012,'#F3B79A',.01)
    for i in range(9): t=i/8;L.ell((.02*(-1)**i,-.34+.28*t+.12*math.sin(t*3),2.16-.95*t),(.12,.13,.15),M,.03)
    L.ell((0,-.66,2.07),(.12,.13,.12),M,.03).ell((.05,-.74,1.98),(.08,.08,.10),M,.03);L.egri([(0,.88,1.22),(.18,1.10,1.18),(.30,1.14,.62)],.10,.14,M,.05).ell((.32,1.13,.52),(.10,.10,.18),M,.04)
    def bo(V,c): x,y,z=V.T;w=(np.abs(x)<.06*np.clip((1.98-z)*4,0,1)+.0)*(y<-.55)*(z>1.68)*(z<1.96);s=(z<.36)&(z>.20);return np.where((w>0)[:,None]|s[:,None],lin(W),c)
    h.tayyor(bo);h.yuz(.175,1.88,.082)
    for x in(-1,1): p,n=h.y.n(x*.09,1.67);shar(p,(.026,.015,.034),mat('nz','#8A5A48',.7),n=18)
    h.kul(1.555,.11,.045)
def eshak():
    h=H();L=h.L;C='#9AA0AB';M='#4B4E59';W='#F6F3EE';tana(L,C,None,.45,.135,'#4B4E59',(-.10,.60),.84,.70);L.ell((0,.22,.62),(.34,.5,.28),W,.06);L.egri([(0,-.10,1.08),(0,-.36,1.38)],.27,.26,C,.10).ell((0,-.46,1.56),(.34,.34,.33),C,.08).ell((0,-.76,1.36),(.255,.25,.205),W,.07)
    for x in(-1,1): L.egri([(x*.17,-.36,1.80),(x*.27,-.34,2.10),(x*.36,-.36,2.42)],.105,.055,C,.05).ell((x*.27,-.345,2.13),(.115,.075,.27),C,.04,rot(0,x*17,0)).ell((x*.27,-.415,2.13),(.062,.03,.20),'#F3B8B4',.015,rot(0,x*17,0))
    for i in range(8): t=i/7;L.ell((0,-.36+.36*t,1.92-.62*t),(.085,.11,.12),M,.03)
    L.egri([(0,.86,1.0),(.20,1.02,.88),(.27,1.02,.52)],.045,.04,C).ell((.28,1.02,.44),(.08,.08,.14),M,.03)
    h.tayyor(None);h.yuz(.175,1.60,.095,.27,1.44,.06)
    for x in(-1,1): p,n=h.y.n(x*.10,1.41);shar(p,(.028,.015,.034),mat('nz','#8C8580',.7),n=18)
    h.kul(1.29,.12,.05)
def echki():
    h=H();L=h.L;C='#F3EBDD';M='#B98455';tana(L,C,None,.40,.115,'#54433A',(-.10,.58),.84,.70);L.egri([(0,-.10,1.05),(0,-.34,1.38)],.23,.22,C,.10).ell((0,-.44,1.52),(.30,.32,.31),C,.08).ell((0,-.72,1.34),(.195,.22,.165),'#FFF9EE',.07)
    for x in(-1,1): L.egri([(x*.13,-.36,1.77),(x*.22,-.26,2.06),(x*.32,-.02,2.18),(x*.38,.16,2.04)],.085,.03,'#8A6A4C',.02).ell((x*.43,-.38,1.50),(.21,.06,.095),M,.04,rot(0,x*30,0)).ell((x*.43,-.44,1.495),(.13,.03,.05),'#F7BDB2',.015,rot(0,x*30,0))
    L.egri([(0,-.76,1.21),(0,-.80,1.05),(0,-.76,.90)],.085,.02,'#FFFFFF',.03).cap((0,.88,1.02),(0,1.05,1.24),.09,.05,C,.05)
    def bo(V,c): x,y,z=V.T;w=((y>.34)&(y<.75+.05*np.sin(9*z))&(z>.52));e=((x+.16)**2/.022+(z-1.60)**2/.05<1)&(y<-.2)&(z>1.44)&(z<1.80);return np.where((w|e)[:,None],lin(M),c)
    h.tayyor(bo);h.yuz(.155,1.56,.080);p,_=h.y.n(0,1.42);shar(p,(.05,.03,.032),h.pu,n=20);h.kul(1.325,.09,.042)
def qush_oyoq(x,y,z,c,r=.035,s=1.):
    m=mat('oy',c,.5);trubka([(x,y,z),(x,y,.06)],r,m)
    for a in(-32,0,32): t=math.radians(a);trubka([(x,y,.05),(x+.20*s*math.sin(t),y-.20*s*math.cos(t),.035)],(r,r*.8),m)
def tumshuq(h,z,y,c,w=.10,l=.20,yassi=1.): m=mat('tm',c,.35,coat=.4);b=Loy();b.cap((0,y,z+.02),(0,y-l,z-.015),w,w*.22,c,.02).cap((0,y,z-.045),(0,y-l*.72,z-.07),w*.75,w*.18,c,.02);return b.setka('tum',mat('t',None,.35,coat=.4),70)
def xoroz():
    h=H();L=h.L;C='#D8552B';O='#F6A93A';G='#1F7F6B';B='#23406E';L.ell((0,.22,.86),(.42,.52,.42),C,.1).ell((0,-.12,.82),(.34,.30,.36),'#B23A22',.08).egri([(0,-.10,1.05),(0,-.24,1.40),(0,-.26,1.62)],.32,.24,O,.08).ell((0,-.28,1.68),(.285,.28,.285),O,.05)
    for i,(a,c) in enumerate([(0,G),(-.12,B),(.12,G),(-.2,G),(.2,B),(.05,B)]): t=1+.08*(i%3);L.egri([(a*.6,.58,1.0),(a*1.4,.95*t,1.42*t),(a*2.0,1.28,1.56*t),(a*2.3,1.45,1.05+.12*i)],.10,.05,c,.03)
    for x in(-1,1): L.ell((x*.36,.24,.92),(.11,.38,.24),G,.02,rot(-18,0,0)).ell((x*.385,.40,.84),(.095,.30,.13),B,.02,rot(-18,0,0)).ell((x*.17,.10,.50),(.15,.17,.20),C,.06)
    for i,(y,z,r) in enumerate([(-.42,1.95,.095),(-.29,2.03,.115),(-.14,2.02,.11),(-.01,1.92,.09)]): L.ell((0,y,z),(.055,r*.95,r*1.25),'#E32B2B',.03)
    for x in(-1,1): L.ell((x*.075,-.52,1.42),(.065,.06,.125),'#E32B2B',.03)
    h.tayyor();h.yuz(.150,1.75,.075);tumshuq(h,1.64,-.50,'#FFC42E',.082,.20);[qush_oyoq(x*.17,.08,.36,'#F0A020') for x in(-1,1)]
def tovuq():
    h=H();L=h.L;C='#FFF7EA';M='#E9C9A0';L.ell((0,.18,.70),(.50,.56,.46),C,.1).ell((0,-.18,1.02),(.33,.32,.42),C,.12).ell((0,-.24,1.34),(.29,.28,.28),C,.08)
    for a in(-.14,0,.14): L.egri([(a*.5,.55,.86),(a*1.5,.78,1.08),(a*2,.86,1.28)],.13,.07,M if a else C,.05)
    for x in(-1,1): L.ell((x*.47,.20,.74),(.11,.36,.25),M,.03,rot(-14,0,0)).ell((x*.17,.05,.34),(.15,.17,.16),C,.06)
    for y,z,r in[(-.36,1.61,.07),(-.25,1.66,.082),(-.13,1.63,.07)]: L.ell((0,y,z),(.045,r,r*1.15),'#E8453C',.03)
    for x in(-1,1): L.ell((x*.055,-.50,1.13),(.05,.045,.085),'#E8453C',.03)
    h.tayyor();h.yuz(.150,1.40,.078,.215,1.26,.05);tumshuq(h,1.31,-.49,'#FFB52E',.075,.16);[qush_oyoq(x*.17,.02,.24,'#F0A020') for x in(-1,1)]
    J=mat('jo','#FFD93B',.6,sheen=.4) # jo'jasi
    b=Loy();b.ell((.62,-.42,.22),(.17,.19,.17),'#FFD93B',.05).ell((.62,-.52,.43),(.135,.13,.13),'#FFD93B',.05);o=b.setka('jo',h.m,80);y=Yuz(o);[y.koz(.62+x*.062,.455,.030,h.q,h.oq) for x in(-1,1)];p,_=y.n(.62,.41);shar(p,(.03,.05,.022),mat('tj','#F28A2E',.4),n=14)
def ordak():
    h=H();L=h.L;C='#FFFDF6';G='#1F8A5B';O='#FF9A2E';L.ell((0,.22,.52),(.48,.66,.42),C,.1).egri([(0,.72,.62),(0,.96,.80),(0,.98,.98)],.20,.06,C,.1).ell((0,-.18,.62),(.36,.32,.36),'#A9683C',.08).egri([(0,-.20,.82),(0,-.28,1.10)],.21,.20,G,.08).ell((0,-.30,1.36),(.33,.32,.32),G,.06)
    for x in(-1,1): L.ell((x*.41,.26,.60),(.11,.46,.23),'#AEB6C2',.02,rot(-10,0,0)).ell((x*.435,.44,.53),(.095,.30,.11),'#2F6FB8',.02,rot(-10,0,0))
    def bo(V,c): x,y,z=V.T;return np.where(((z>.90)&(z<1.0)&(y<.2)&(np.abs(x)<.3))[:,None],lin('#FFFFFF'),c)
    h.tayyor(bo);h.yuz(.155,1.45,.084);b=Loy();b.ell((0,-.70,1.29),(.175,.21,.052),O,.03,rot(8,0,0)).ell((0,-.67,1.235),(.145,.17,.035),'#E87F1E',.02,rot(-4,0,0)).ell((0,-.56,1.31),(.12,.12,.08),O,.05);b.setka('tum',mat('t',None,.35,coat=.4),80)
    for x in(-1,1): f=Loy();f.cap((x*.2,.05,.2),(x*.22,.0,.07),.05,.05,O).ell((x*.23,-.14,.05),(.15,.18,.042),O,.05);f.setka('oy',mat('t',None,.45),60)
def qurbaqa():
    h=H();L=h.L;C='#69BE45';W='#E9F5B8';D='#3F9434';L.ell((0,.14,.50),(.52,.50,.44),C,.1).ell((0,-.20,.44),(.38,.26,.36),W,.08).ell((0,-.12,.94),(.58,.44,.35),C,.10).ell((0,-.28,.80),(.44,.29,.19),W,.06)
    for x in(-1,1): L.ell((x*.31,-.16,1.25),(.20,.19,.20),C,.06).ell((x*.52,.16,.27),(.24,.40,.25),C,.07).ell((x*.60,-.28,.07),(.21,.24,.07),D,.05).cap((x*.30,-.32,.42),(x*.33,-.48,.12),.095,.085,C,.06);[L.cap((x*.33,-.48,.08),(x*.33+a*.17,-.66,.055),.055,.055,D,.03) for a in(-1,0,1)]
    def bo(V,c):
        x,y,z=V.T;w=np.zeros(len(V),bool)
        for a,b,e,r in((-.3,.35,.80,.11),(.25,.45,.85,.13),(.0,.2,1.26,.10),(.55,.3,.48,.10),(-.6,.25,.45,.11),(-.12,-.1,1.27,.06)):w|=((x-a)**2+(y-b)**2+(z-e)**2)<r*r
        return np.where(w[:,None],lin(D),c)
    h.tayyor(bo);h.yuz(.31,1.29,.125,.44,.97,.075);h.y.chiziq([(-.33,.95),(-.18,.875),(0,.855),(.18,.875),(.33,.95)],.017,h.og);[shar(h.y.n(x*.06,1.04)[0],.013,h.og,n=10) for x in(-1,1)]
def asalari():
    h=H();L=h.L;C='#FFC72E';K='#3A2924';L.ell((0,.32,.95),(.46,.62,.44),C,.1,rot(-14,0,0)).cap((0,.86,.72),(0,1.06,.62),.10,.02,K,.05).ell((0,-.34,1.16),(.44,.40,.42),C,.06)
    for x in(-1,1): L.egri([(x*.15,-.36,1.52),(x*.22,-.42,1.76),(x*.34,-.52,1.86)],.030,.028,K,.03).ell((x*.35,-.53,1.88),(.068,.068,.068),K,.02);[L.cap((x*.24,y,.66),(x*.30,y-.05,.44),.055,.06,K,.03) for y in(-.02,.24,.48)]
    def bo(V,c): x,y,z=V.T;v=(y-.32)*math.cos(math.radians(14))+(z-.95)*-math.sin(math.radians(14));w=(y>-.02)&(((v>-.06)&(v<.13))|((v>.32)&(v<.50)))&(z>.42);return np.where(w[:,None],lin(K),c)
    h.tayyor(bo);h.yuz(.175,1.22,.098,.29,1.06,.07);h.kul(1.05,.10,.06);q=mat('qanot','#DDF3FF',.15,coat=.6,sss=.2);b=q.node_tree.nodes['Principled BSDF'];b.inputs['Alpha'].default_value=.72
    for x in(-1,1): shar((x*.40,.30,1.62),(.21,.05,.42),q,rot(-22,x*38,x*-18));shar((x*.42,.55,1.38),(.15,.04,.28),q,rot(-22,x*58,x*-18))
# id: (yasovchi, burilish°, chiqish masshtabi)
ALL=dict(mushuk=(mushuk,20),it=(it,-20),sigir=(sigir,30),xoroz=(xoroz,42),qoy=(qoy,-28),ot=(ot,34),ordak=(ordak,-36),qurbaqa=(qurbaqa,16),echki=(echki,-32),eshak=(eshak,-32),tovuq=(tovuq,30),asalari=(asalari,34))
if __name__=='__main__':
    out=sys.argv[1];px=int(sys.argv[2]) if len(sys.argv)>2 else 360;th=int(os.environ.get('THR','4'));spp=int(os.environ.get('SPP','48'));os.makedirs(out,exist_ok=True)
    for i in sys.argv[3:] or ALL:
        s=sahna(px,spp,th);f,yaw=ALL[i];f();O=[o for o in bpy.data.objects if o.type=='MESH' and o.name!='yer'];e=bpy.data.objects.new('ildiz',None);bpy.context.collection.objects.link(e)
        for o in O:o.parent=e
        e.rotation_euler=(0,0,math.radians(yaw));studiya();bpy.context.view_layer.update();cd=np.array([0,-math.cos(math.radians(11)),math.sin(math.radians(11))]);P=np.concatenate([np.array([e.matrix_world@v.co for v in o.data.vertices]) for o in O]);up=np.array([0,math.sin(math.radians(11)),math.cos(math.radians(11))]);u=P[:,0];v=P@up;w=max(np.ptp(u),np.ptp(v)*1.02)*1.09;c=np.array([(u.max()+u.min())/2,0,0])+up*((v.max()+v.min())/2-.01);kamera(tuple(c+cd*12),tuple(c),w);chiz(f'{out}/{i}.png');print(i,flush=True)
