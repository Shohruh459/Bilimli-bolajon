"""1-qism "Bitta suv, ming xil meva": montaj. python qism1.py            -> qism1.mp4
python qism1.py s 12.5 30 ...  -> shu soniyalarning tekshiruv kadrlari (tekshiruv.jpg)
Kerak: img/, 3d/ (render.sh), ovoz/ (ovozlar.py), baloo.ttf — hammasi MULTFILM_DIR ichida.
"""
import json,math,os,subprocess,sys,wave
from functools import lru_cache
from multiprocessing import Pool
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
from qahramon import *
V=json.load(open(D+'ovoz/vaqt.json'))
NOM=dict(yusuf='Yusuf',maryam='Maryam',ona='Ona',hammasi='Hammasi');RANG=dict(yusuf=(46,125,91),maryam=(214,84,132),ona=(126,87,194),hammasi=(201,130,20))
TXT={i:v['matn'].replace('Balki, ','Balki ') for i,v in V.items()}
# (nom, davomiyligi, [(boshlanishi, replika)], [(boshi, oxiri, kim, matn)] — faqat yozuv, o'tish soniyasi)
# 4-7 yosh uchun: gapli kadr >=5 s, gapdan oldin ~1 s, keyin 1-1.5 s tanaffus, bitta kadrda bitta fikr
S=[('sarlavha',6,[],[],0),('suv',9,[(4.6,'y1')],[],.7),('meva',8,[(2.4,'y2')],[],-.8),('stakan',11,[(1.6,'m1'),(5.6,'y3')],[],.7),('suhbat',10,[(1.3,'m2'),(5.7,'o1')],[],-.8),('danak',8,[(2.2,'o2')],[],-.8),
('dnk',12,[(1.4,'o3'),(5.0,'o4')],[],.8),('kim',6,[(1.5,'y4')],[],-.8),('jimlik',4.5,[],[],.7),('alloh',8,[],[(1.0,7.2,'ona',"Alloh taolo. Anorni ham, Momiqni ham, sizni ham U yaratgan.")],.7),
('unish',17,[(1.0,'m3'),(12.6,'o5')],[],-.8),('xayr',11,[(1.4,'o6'),(6.0,'m4')],[],-.8),('kattalar',10,[],[],.8)]
VAQT=dict(meva=([0,8.7],[0,131]),stakan=([0,11.7],[0,131]),danak=([0,8.8],[0,119]),dnk=([0,12.7],[0,249]),unish=([0,1.6,3.0,6.4,16.6],[0,2,24,82,299])) # sahna soniyasi -> 3D kadr
T0=[];t=0
for s in S: T0.append(t);t+=s[1]
DUR=t;N=int(DUR*FPS)
@lru_cache(None)
def env(i):
    w=wave.open(D+f'ovoz/{i}.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768;n=48000//FPS//2;a=a[:len(a)//n*n].reshape(-1,n);e=np.sqrt((a**2).mean(1));return np.convolve(e/np.percentile(e,95),[.25,.5,.25],'same')
KENG=dict(a=1.,o=.78,u=.66,i=1.04,e=1.05)
def gap(ls,t): # shu lahzadagi gapiruvchi: (kim, og'iz ochilishi, kengligi)
    for b,i in ls:
        x=t-b;d=V[i]['d']
        if -.06<x<d+.12:
            e=env(i);v=float(np.interp(x*FPS*2,np.arange(len(e)),e,left=0,right=0));q=[c for c in V[i]['matn'].lower() if c.isalpha()];j=int(np.clip(x/d,0,.999)*len(q));w=[KENG[c] for c in q[max(0,j-2):j+3] if c in KENG];return V[i]['kim'],float(np.clip(.06+1.02*max(0,v-.12)**.75,.06,1.1)),float(np.mean(w)) if w else 1.
    return None
def kip(t,k): # ko'z yumish: har qahramonda o'z vaqti
    k=sum(map(ord,k));p=0
    for j in range(60):
        s=.9+j*2.7+1.1*math.sin(j*2.3+k)+(k%7)*.25;x=t-s
        if 0<=x<.30:p=x/.08 if x<.08 else 1 if x<.14 else 1-(x-.14)/.16
    return p
def jon(names,t,g,tg,ko=.9): # hamma qahramonga tabiiy harakat; t — sahna, tg — umumiy vaqt
    A={}
    for n in names:
        k=sum(map(ord,n))%10;a=dict(p=kip(tg,n),ang=ko*1.0*math.sin(tg*1.15+k),dx=0,dy=ko*.8*math.sin(tg*1.9+k),o=.10 if n!='momiq' else .28,wd=.92,gz=(.05*math.sin(tg*.7+k),0))
        if g and g[0]==n: a.update(o=g[1],wd=g[2]);a['ang']+=ko*(1.5*math.sin(t*4.3)+1.2*g[1]);a['dy']+=ko*1.8*math.sin(t*5.1)*g[1]
        A[n]=a
    return A
R=lru_cache(2)(lambda n,dof=0,K=2:Rasm(n,dof=dof,K=K))
ez=lambda a,b,x:a+(b-a)*float(sm(x))
def cam(a,b,x): return tuple(ez(p,q,x) for p,q in zip(a,b))
@lru_cache(None)
def oqim():
    m=np.zeros((941,1672),np.float32);cv2.fillPoly(m,[np.array([(1262,660),(1312,676),(1296,800),(1160,800)])],1.);return cv2.GaussianBlur(m,(0,0),7)
BOR={n:sorted(int(f[len(n)+1:-4]) for f in os.listdir(D+'3d') if f.startswith(n+'_') and f.endswith('.png') and 'tmp' not in f) for n in VAQT}
@lru_cache(4)
def k3(n,j):
    o=cv2.resize(cv2.imread(D+f'3d/{n}_{j:04d}.png'),(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32);return np.clip(o+(o-cv2.GaussianBlur(o,(0,0),1.3))*.5,0,255)
@lru_cache(2)
def oq(n,a,b):
    g=[cv2.cvtColor(k3(n,j).astype(np.uint8),cv2.COLOR_BGR2GRAY) for j in (a,b)];F=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);return F.calc(g[0],g[1],None),F.calc(g[1],g[0],None)
def f3(n,t): # 3D kadr; oraliq vaqt optik oqim bilan
    i=float(np.interp(t,*VAQT[n]));B=BOR[n];a=max((j for j in B if j<=i),default=B[0]);b=min((j for j in B if j>=i),default=B[-1])
    if a==b or i-a<.02: return k3(n,a).copy()
    if b-i<.02: return k3(n,b).copy()
    x=(i-a)/(b-a);f,k=oq(n,a,b);X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));m=lambda I,f,q:cv2.remap(I,X-q*f[...,0],Y-q*f[...,1],1,borderMode=1);return m(k3(n,a),f,x)*(1-x)+m(k3(n,b),k,1-x)*x
@lru_cache(None)
def orik(): o=cv2.imread(D+'3d/orik_0000.png',-1).astype(np.float32);o[...,:3]*=o[...,3:]/255;return o
def xat(I,t,a): # "xat": nurli doira ichida o'rik
    if a<=0: return I
    cx,cy=640,300+6*math.sin(t*1.6);Y,X=np.mgrid[0:H,0:W].astype(np.float32);r=np.hypot(X-cx,Y-cy);R0=172*(.7+.3*a);g=np.exp(-(r/(R0*1.25))**4)[...,None];I=I*(1-.45*a)+np.array([120,205,255])*.55*a*np.exp(-(r/300)**2)[...,None]
    d=np.clip(R0-r,0,1)[...,None]*a;I=I*(1-d)+np.array([226,248,255])*d;e=np.clip(4-np.abs(r-R0),0,1)[...,None]*a;I=I*(1-e)+np.array([39,162,230])*e
    o=orik();k=.80*(.7+.3*a);h,w=o.shape[:2];M=np.float32([[k,0,cx-k*w/2],[0,k,cy-k*h/2+2]]);q=cv2.warpAffine(o,M,(W,H),flags=cv2.INTER_AREA)*a;return I*(1-q[...,3:]/255)+q[...,:3]
@lru_cache(None)
def qush():
    s=cv2.imread(D+'img/mitti.png',-1).astype(np.float32);s[...,:3]*=s[...,3:]/255;m=np.zeros(s.shape[:2],np.uint8);cv2.fillPoly(m,[np.array([(400,262),(520,150),(650,90),(678,130),(660,220),(590,325),(500,352),(440,345)])],1);w=cv2.GaussianBlur(m.astype(np.float32),(0,0),2)[...,None];body=s*(1-w*(np.mgrid[0:600,0:720][1]>428)[...,None]);return s*w,body
def mitti(I,t,x,y,sz,rot=0,fl=False): # uchayotgan Mitti: tana + ikki qanot
    wg,bd=qush();k=sz/600;a=38*math.sin(t*2*math.pi*4.6);L=np.zeros((H,W,4),np.float32)
    def ql(img,ang,mir=False,sc=1.):
        r=math.radians(ang);c,s=math.cos(r),math.sin(r);A=np.float32([[c,-s,430-c*430+s*300],[s,c,300-s*430-c*300],[0,0,1]])
        if mir: A=np.float32([[-1,0,700],[0,1,-6],[0,0,1]])@A
        q=math.radians(rot);c,s=math.cos(q)*k,math.sin(q)*k;f=-1 if fl else 1;B=np.float32([[c*f,-s,x-c*f*360+s*300],[s*f,c,y-s*f*360-c*300],[0,0,1]]);im=cv2.warpAffine(img,(B@A)[:2],(W,H),flags=cv2.INTER_AREA)
        nonlocal L;L=L*(1-im[...,3:]/255)+im
    ql(wg,a+8,True);ql(bd,0);ql(wg,-a-8);return I*(1-L[...,3:]/255)+L[...,:3]
FNT=lru_cache(None)(lambda s,w=700:(lambda f:(f.set_variation_by_axes([w]),f)[1])(ImageFont.truetype(D+'baloo.ttf',s)))
def yoz(I,draw,a=1.):
    l=Image.new('RGBA',(W,H));draw(ImageDraw.Draw(l));q=np.asarray(l,np.float32);A=q[...,3:]/255*a;return I*(1-A)+q[...,2::-1]*A
def sub(I,who,text,a):
    def dr(d):
        f=FNT(36);w=d.textlength(text,font=f);L=[text]
        if w>1080: q=text.split(' ');j=min(range(1,len(q)),key=lambda j:abs(d.textlength(' '.join(q[:j]),font=f)-w/2));L=[' '.join(q[:j]),' '.join(q[j:])]
        w=max(d.textlength(x,font=f) for x in L);h=46*len(L)+18;y=692-h;x=(W-w)/2;d.rounded_rectangle((x-32,y,x+w+32,692),28,fill=(255,251,240,240))
        for j,z in enumerate(L):d.text((W/2,y+33+46*j),z,font=f,fill=(30,42,71,255),anchor='mm')
        g=FNT(24);n=d.textlength(NOM[who],font=g);d.rounded_rectangle((x-14,y-22,x+n+18,y+13),17,fill=(*RANG[who],255));d.text((x+2+n/2,y-4),NOM[who],font=g,fill='white',anchor='mm')
    return yoz(I,dr,a)
def zarra(I,tg,n=26): # havodagi gul changi
    rg=np.random.default_rng(5);L=np.zeros((H//2,W//2),np.float32)
    for i in range(n):
        x=(rg.uniform(0,W)+tg*rg.uniform(6,22)+14*math.sin(tg*.8+i))%W;y=(rg.uniform(0,H)-tg*rg.uniform(3,12))%H;r=rg.uniform(1.2,3.2);cv2.circle(L,(int(x/2*16),int(y/2*16)),int(r*8),float(rg.uniform(.25,.7)*(.6+.4*math.sin(tg*1.6+i*2))),-1,cv2.LINE_AA,4)
    L=cv2.GaussianBlur(L,(0,0),1.1);return I+cv2.resize(L,(W,H))[...,None]*np.array([150,215,255],np.float32)
def shot(k,t,tg):
    n,d,ls,cs,_=S[k];x=t/d;g=gap(ls,t);z=1
    if n=='sarlavha':
        I=R(8).frame(tg,cam((720,400,1300),(690,385,1130),x),sway=2.2);q=t/3.9
        if q<1.25: e=min(q,1.25);I=mitti(I,t,-90+1500*e,250+70*math.sin(e*5.2)-60*e,170-10*e,rot=6*math.sin(e*5.2+1.2),fl=True)
        a=float(sm((t-1.8)/.7)*sm((d-.1-t)/.5))
        def dr(dd):
            dd.rounded_rectangle((215,262,1065,478),46,fill=(255,251,240,235));dd.text((640,346),"Bitta suv, ming xil meva",font=FNT(72,800),fill=(46,125,91,255),anchor='mm');dd.text((640,428),"Kichkina musulmonlar  —  1-qism",font=FNT(34,600),fill=(30,42,71,255),anchor='mm')
        I=yoz(I,dr,a)
    elif n=='suv':
        fl=math.sin(tg*2*math.pi*4);P=[(190,128,36,52,212,165,16*fl,0,0),(332,186,40,26,300,190,-14*fl,0,0),(262,172,150,110,262,172,0,0,6*math.sin(tg*3.1)),(52,690,62,72,92,780,7*math.sin(tg*2.2),0,0)]
        I=R(11).frame(tg,cam((850,470,1640),(690,400,980),float(np.clip((t-1.2)/4.6,0,1))),jon(['yusuf','maryam','ona','momiq'],t,g,tg),P,(oqim(),(-10,44)))
    elif n in VAQT:
        I=f3(n,t);z=0
        if n=='dnk': I=xat(I,t,float(sm((t-5.9)/.7)*sm((11.4-t)/.6)))
    elif n=='suhbat': # bitta uzluksiz kadr: Maryamdan Onaga suriladi
        h=float(sm((t-5.2)/.6)*(1-.4*sm((t-8.4)/.6)));P=[(705,418,52,34,755,436,-4*h*math.sin(t*2.2)-2,0,-4*h),(800,448,62,28,858,455,3*h*math.sin(t*2.2+1),0,-2*h)]
        I=R(9,1.6,3).frame(tg,cam((505,412,600),(790,338,700),float(np.clip((t-3.0)/2.3,0,1))),jon(['ona','yusuf','maryam'],t,g,tg,.7),P)
    elif n=='kim': I=R(1,3).frame(tg,cam((655,370,1180),(655,345,850),x),jon(['yusuf'],t,g,tg,1.2))
    elif n=='jimlik':
        A=jon(['mitti'],t,None,tg,2.);A['mitti'].pop('o');A['mitti']['ang']+=6*float(sm((t-1.2)/.5)*sm((3.2-t)/.5));I=R(7).frame(tg,cam((672,378,1300),(690,350,1060),x),A,sway=2.4)
    elif n=='alloh': I=R(6,1.0).frame(tg,cam((672,400,1180),(735,370,860),x),{k:dict(v,o=.35) for k,v in jon(['ona'],t,None,tg,.8).items()},sway=2.2)
    elif n=='xayr':
        w=math.sin(t*2*math.pi*1.5);P=[(503,408,42,50,545,450,9*w,0,0),(884,425,30,38,864,476,9*math.sin(t*2*math.pi*1.6+1),0,0),(621,236,34,42,640,275,7*math.sin(t*2*math.pi*1.3+2),0,0)];I=R(4,1.0,3).frame(tg,cam((690,330,860),(700,395,1160),float(np.clip((t-3.4)/3.2,0,1))),jon(['ona','yusuf','maryam'],t,g,tg,.8),P)
    elif n=='kattalar':
        I=cv2.GaussianBlur(R(8).frame(tg,(720,400,1200),sway=2.),(0,0),9)*.62+40;a=float(sm(t/.6))
        def dr(dd):
            dd.rounded_rectangle((120,84,1160,636),44,fill=(255,251,240,242));dd.text((640,148),"Kattalar uchun",font=FNT(50,800),fill=(46,125,91,255),anchor='mm')
            for j,z in enumerate(["\"Kichkina xat\" — o'xshatish. Olimlar uni DNK deydi:","unda o'simlik qanday o'sishi haqidagi ma'lumot bor.","Anorga qizil rangni antotsian, o'rikka","sarg'ish rangni karotinoid beradi.","Bolangiz bilan bitta urug' eking va birga kuzating."]):dd.text((640,226+54*j+(14 if j>1 else 0)+(14 if j>3 else 0)),z,font=FNT(33,600),fill=(30,42,71,255),anchor='mm')
            dd.line((400,520,880,520),fill=(201,162,39,255),width=3);dd.text((640,566),"Qoralama: oyat va hadis ustoz tasdig'idan keyin qo'shiladi",font=FNT(27,600),fill=(120,100,60,255),anchor='mm')
        return yoz(I,dr,a)
    if z: I=zarra(I,tg)
    for b,i in ls:
        a=min((t-b+.12)/.18,(b+V[i]['d']+.35-t)/.2);I=sub(I,V[i]['kim'],TXT[i],min(a,1)) if a>0 else I
    for b,e,w,tx in cs:
        a=min((t-b)/.3,(e-t)/.3);I=sub(I,w,tx,min(a,1)) if a>0 else I
    return I
def frame(i):
    tg=i/FPS;k=max(j for j in range(len(S)) if T0[j]<=tg+1e-6);t=tg-T0[k];I=shot(k,t,tg);x=S[k][4]
    if k and x>0 and t<x: # oldingi sahna bilan qo'shilish
        a=float(sm(t/x));P=shot(k-1,min(S[k-1][1]-.001+t,S[k-1][1]+x),tg);I=P*(1-a)+I*a
    NUR=np.array([214,240,255],np.float32) # manfiy son: och nur orqali o'tish (yuz 3D sahna ustiga tushmasin)
    if k and x<0 and t<-x/2: a=float(sm(1+2*t/x));I=I*(1-a)+NUR*a
    if k+1<len(S) and S[k+1][4]<0 and (r:=S[k][1]-t)<-S[k+1][4]/2: a=float(sm(1+2*r/S[k+1][4]));I=I*(1-a)+NUR*a
    I=np.clip(I,0,255)/255;I=I*.93+.07*sm(I);b=cv2.GaussianBlur(cv2.resize(np.clip(I-.72,0,1),(W//4,H//4)),(0,0),7);I=I+cv2.resize(b,(W,H))*.22;I=I*min(1,tg/.5)*float(np.clip((DUR-tg)/.7,0,1));return np.clip(I*255+.5,0,255).astype(np.uint8)
def raw(i): return frame(i).tobytes()
if __name__=='__main__':
    cv2.setNumThreads(1)
    if sys.argv[1:2]==['s']:
        with Pool(3) as p: F=p.map(frame,[int(float(a)*FPS) for a in sys.argv[2:]])
        F=[cv2.resize(f,(800,450),interpolation=3) for f in F];F+=[F[0]*0]*(-len(F)%3);cv2.imwrite(D+'tekshiruv.jpg',np.vstack([np.hstack(F[i:i+3]) for i in range(0,len(F),3)]));print('uzunlik',round(DUR,1),[ (s[0],round(a,1)) for s,a in zip(S,T0)]);sys.exit()
    P=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',D+'aralash.wav','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',D+'qism1.mp4'],stdin=subprocess.PIPE)
    with Pool(3) as q:
        for f in q.imap(raw,range(N),chunksize=8):P.stdin.write(f)
    P.stdin.close();print(P.wait(),N)
