"""Yusuf portreti: bosh (do'ppi bilan yaxlit), ko'z yumish, matndan og'iz harakati.

python tools/multfilm/portret.py s   -> tekshiruv kadrlari (tekshiruv.png)
python tools/multfilm/portret.py     -> yusuf-sinovi.mp4
Rasmlar: .multfilm-work/{yusuf,kadr-1,2,3,4,8}.jpg. Koordinatalar shu portretga tegishli.
Qoidalar va o'rnatish: docs/MULTFILM.md
"""
import sys,os,math,subprocess
from pathlib import Path
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
from multiprocessing import Pool
ROOT=Path(__file__).resolve().parents[2]
D=os.environ.get('MULTFILM_DIR',str(ROOT/'.multfilm-work'))+'/'
from seg import seg
W,H,FPS,K=1280,720,24,1.5
im=cv2.imread(D+'yusuf.jpg')
a=seg(im,[(643,310,212,245)],[(648,720,215,160)],(436,55,870,756))
for x0,y0,x1,y1 in ((425,185,445,316),(505,550,590,597),(722,530,760,592)):
    r=im[y0:y1,x0:x1].astype(int);b,g,rr=r[...,0],r[...,1],r[...,2]
    a[y0:y1,x0:x1]&=(((b>168)&(rr-b<45))|((rr>170)&(rr-b>70)&(y0==498)&(np.mgrid[y0:y1,x0:x1][0]<512))|((y0==185)&(r.sum(2)<130))).astype(np.uint8)
a=cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
jaw=np.array([(848,440),(836,455),(824,470),(810,489),(795,504),(777,519),(757,532),(737,543),(722,549)])
cv2.fillPoly(a,[np.concatenate([jaw,[(700,540),(700,440)]]).astype(np.int32)],1);cv2.fillPoly(a,[np.concatenate([jaw+[1,1],[(735,560),(900,560),(900,462),(850,462)]]).astype(np.int32)],0)
hole=cv2.dilate(a,np.ones((7,7),np.uint8));small=cv2.erode(a,np.ones((61,61),np.uint8))
bg=cv2.inpaint(im,cv2.bitwise_and(hole,1-small),4,cv2.INPAINT_TELEA) # bosh ortidagi hovli
EX={1:[(462,255,632,715),(760,280,960,715),(685,160,838,285),(625,510,770,720)],2:[(565,268,692,425),(550,385,725,660),(512,350,562,414),(725,298,832,470),(690,430,882,640),(392,515,552,710)],
3:[(588,90,880,700),(468,262,692,715),(690,308,912,715),(345,510,515,720)],4:[(540,90,880,700),(525,262,692,715),(345,510,515,720)],8:[(372,310,526,720),(513,260,670,690),(672,183,990,700)]}
st=[];ref=cv2.GaussianBlur(im,(0,0),2).astype(np.float32);keep=cv2.dilate(a,np.ones((9,9),np.uint8))==0
for n,bs in EX.items():
    q=cv2.imread(D+f'kadr-{n}.jpg').astype(np.float32);e=np.abs(cv2.GaussianBlur(q,(0,0),2)-ref).mean(2);print('fon',n,'farq',round(float(np.median(e[60:560,300:1000][keep[60:560,300:1000]])),1)) if len(sys.argv)>1 else 0
    for x0,y0,x1,y1 in bs:q[y0:y1,x0:x1]=np.nan
    st.append(q)
import warnings;warnings.simplefilter('ignore')
md_=np.nanmedian(np.stack(st),0);okp=~np.isnan(md_[...,0]);fill=np.where(okp[...,None],md_,0).astype(np.uint8)
hh=cv2.dilate(a,np.ones((7,7),np.uint8))>0;b2=im.copy();b2[hh&okp]=fill[hh&okp]
miss=(hh&~okp);yy,xx=np.where(miss&(np.mgrid[0:756,0:1344][1]>735)&(np.mgrid[0:756,0:1344][0]>425)&(np.mgrid[0:756,0:1344][0]<570))
for sh in (45,70,95,120,150):
    ok=~hh[yy,xx+sh]&miss[yy,xx];b2[yy[ok],xx[ok]]=im[yy[ok],xx[ok]+sh];miss[yy[ok],xx[ok]]=False
miss=miss.astype(np.uint8);bg=cv2.inpaint(b2,cv2.bitwise_and(miss,1-small),4,cv2.INPAINT_TELEA)
f_=cv2.GaussianBlur((cv2.dilate(a,np.ones((9,9),np.uint8))).astype(np.float32),(0,0),1.5)[...,None];bg=(im*(1-f_)+bg*f_).astype(np.uint8)
if len(sys.argv)>1:cv2.imwrite(D+'fon.png',bg)
up=lambda x,i=cv2.INTER_LANCZOS4:cv2.resize(x,None,fx=K,fy=K,interpolation=i)
IM=up(im);IM=cv2.addWeighted(IM,1.25,cv2.GaussianBlur(IM,(0,0),1.6),-.25,0).astype(np.float32);BG=up(bg).astype(np.float32)
A=np.clip((cv2.GaussianBlur(up(a.astype(np.float32),1),(0,0),1.5)-.45)/.4,0,1).astype(np.float32)
h,w=A.shape;X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32))
# --- og'iz
TX=np.array([642,670,697,724,751.])*K;TY=np.array([463.5,467.5,470.5,467.5,464])*K;co=np.polyfit(TX,TY,2);cx,hw=696.5*K,54.5*K;bot=508*K
xs=np.linspace(TX[0]-3,TX[-1]+3,60);u=(xs-cx)/(hw+3);t=np.polyval(co,xs);m=np.zeros((h,w),np.uint8)
cv2.fillPoly(m,[np.concatenate([np.stack([xs,t-3],1),np.stack([xs,t+(bot-np.polyval(co,cx)+3)*np.sqrt(np.clip(1-u*u,0,1))**1.0+2],1)[::-1]]).astype(np.int32)],255)
def fit(mask,ring,src): # atrofdagi toza teridan silliq rang
    yy,xx=np.where(ring);c=src[yy,xx];med=np.median(c,0);ok=np.abs(c-med).sum(1)<75;yy,xx,c=yy[ok],xx[ok],c[ok];ox,oy=xx.mean(),yy.mean()
    f=lambda x,y:np.stack([np.ones_like(x),x,y,x*x,y*y,x*y],-1);n=lambda x,y:f((x-ox)/60,(y-oy)/60);B=np.linalg.lstsq(n(xx.astype(float),yy.astype(float)),c,rcond=None)[0]
    return lambda sl:(n(X[sl].astype(float),Y[sl].astype(float))@B).astype(np.float32)
MB=(slice(int(425*K),int(552*K)),slice(int(600*K),int(794*K)))
md=cv2.dilate(m,np.ones((13,13),np.uint8));BASE=IM.copy()
BASE[MB]=cv2.GaussianBlur(cv2.inpaint(np.clip(IM[MB],0,255).astype(np.uint8),md[MB],12,cv2.INPAINT_TELEA).astype(np.float32),(0,0),6)
ma=cv2.GaussianBlur(md.astype(np.float32)/255,(0,0),4)[MB][...,None];BASE[MB]=IM[MB]*(1-ma)+BASE[MB]*ma
MA=cv2.GaussianBlur(cv2.dilate(m,np.ones((5,5),np.uint8)).astype(np.float32)/255,(0,0),1.8)
def mouth(o_img,o,wd):
    x,y=X[MB],Y[MB];sx=(cx+(x-cx)/wd).astype(np.float32);ts=np.polyval(co,sx);sy=np.where(y<ts,y,ts+(y-ts)/max(o,.1)).astype(np.float32)
    al=cv2.remap(MA,sx,sy,1)*np.clip((o-.1)/.2,0,1);r=BASE[MB]*(1-al[...,None])+cv2.remap(IM,sx,sy,1)*al[...,None]
    q=np.clip(1-((x-cx)/(hw*wd))**2,0,1);c=np.clip((.36-o)/.18,0,1);ty=ts+5*(1-q)*0+3*q
    ln=np.clip(1.6-np.abs(y-ty)/(.8+2.6*np.sqrt(q)),0,1)*np.clip(q*5,0,1)*c;lip=np.exp(-((y-ty-9)/6)**2)*q*c*.35
    r=r*(1-lip[...,None])+np.array([92,108,205],np.float32)*lip[...,None];o_img[MB]=r*(1-ln[...,None])+np.array([38,44,96],np.float32)*ln[...,None]
# --- ko'zlar: butun ko'z (kipriklari bilan) o'rniga atrof terisi rangi
EY=[]
for ex,ey,rx,ry in ((612,373,49,43),(774,372,41,42)):
    ex,ey,rx,ry=[v*K for v in(ex,ey,rx,ry)];uu,vv=(X-ex)/rx,(Y-ey)/ry;d=np.sqrt(uu**2+vv**2);sl=(slice(int(ey-ry*1.35),int(ey+ry*1.35)),slice(int(ex-rx*1.35),int(ex+rx*1.35)))
    EY.append((sl,uu[sl],vv[sl],d[sl],fit(None,(d>1.1)&(d<1.38),IM)(sl)))
def eyes(o,p):
    if p<=.01:return
    for sl,u,v,d,skin in EY:
        q=np.clip(1-u*u,0,1);sq=np.sqrt(q);end=.12+.44*q;hi=-.98*sq*(1-p)+end*p;lo=.92*sq*(1-p)+end*p
        cov=np.clip((1.12-d)*9,0,1);open_=np.clip((v-hi)*14,0,1)*np.clip((lo-v)*14,0,1)*(1-np.clip((p-.86)/.1,0,1))
        s=skin*(1+.035*np.exp(-((v+.25)/.3)**2)*p-.05*np.exp(-((v-hi+.1)/.09)**2))[...,None]
        cr=-.62*sq+.12;s=s*(1-(.11*p*np.exp(-((v-cr)/.045)**2)*np.clip(q*2,0,1)))[...,None] # qovoq burmasi
        r=o[sl];A_=(cov*(1-open_))[...,None];r=r*(1-A_)+s*A_
        th=.045+.05*sq;l=np.clip(1.5-np.abs(v-hi)/th,0,1)*np.clip((1.02-np.abs(u))*14,0,1)*np.clip(p*5,0,1)
        o[sl]=r*(1-l[...,None])+np.array([22,30,52],np.float32)*l[...,None]
F=lambda s:(lambda f:(f.set_variation_by_axes([800]),f)[1])(ImageFont.truetype(D+'baloo.ttf',s))
def subtitle(im,who,text,a):
    if a<=0: return im
    p=Image.fromarray(im[...,::-1]).convert('RGBA');l=Image.new('RGBA',p.size);d=ImageDraw.Draw(l);f=F(38);g=F(25)
    w=d.textlength(text,font=f);x=(W-w)/2;d.rounded_rectangle((x-30,612,x+w+30,686),30,fill=(255,251,239,238))
    d.text((W/2,649),text,font=f,fill=(23,50,74,255),anchor='mm')
    if who: 
        n=d.textlength(who,font=g);d.rounded_rectangle((x-12,590,x+n+16,626),18,fill=(46,125,91,255));d.text((x+2+n/2,608),who,font=g,fill='white',anchor='mm')
    l.putalpha(l.getchannel('A').point(lambda v:int(v*a)));return np.array(Image.alpha_composite(p,l).convert('RGB'))[...,::-1].copy()
def blink(t):
    for s in (1.15,3.55,5.6):
        x=t-s
        if 0<=x<.36: return x/.1 if x<.1 else 1 if x<.17 else 1-(x-.17)/.19
    return 0
V=dict(a=(1.1,1),o=(.92,.76),u=(.5,.62),i=(.46,1.03),e=(.6,1.04))
TXT='Voy, Maryam! Qarang, gullar qanday chiroyli ochilibdi!'
def track(s,t,rate=.165):
    k=[(t-.12,.08,1)];s=s.lower()
    for i,c in enumerate(s):
        if c in V:k.append((t+rate*.45,*V[c]));t+=rate
        elif c in 'mbp':k.append((t,.06,.95));t+=.05
        elif c in ',.!?—':k+=[(t+.06,.08,1),(t+.24,.08,1)];t+=.28
        elif c.isalpha() and i and s[i-1] in V:k.append((t,.24,.98))
    return np.array(k+[(t+.05,.08,1)]),t
TR,E=track(TXT,.7);DUR=E+1.2;N=int(DUR*FPS)
g=np.clip((612*K-Y)/(612*K-548*K),0,1);WT=g*g*(3-2*g) # do'ppidan iyakkacha 1 (yaxlit), yoqada 0
def pose(t):
    s=np.clip((t-.5)/.4,0,1)*np.clip((E+.3-t)/.4,0,1);return 1.7*math.sin(t*1.5)+s*1.5*math.sin(t*4.1),s*3*math.sin(t*5.3)+1.2*math.sin(t*2),3*math.sin(t*1.5)
def fr(t,force=None):
    o=IM.copy();O,wd=np.interp(t,TR[:,0],TR[:,1]),np.interp(t,TR[:,0],TR[:,2]);p=blink(t);ang,ty,tx=pose(t)
    if force:O,wd,p,ang=force
    mouth(o,O,wd);eyes(o,p);r=math.radians(ang);px,py=655*K,570*K;c,s=math.cos(r),math.sin(r);y=Y-ty*WT;x=X-tx*WT
    br=1.2*math.sin(t*2.1)*np.clip((Y-590*K)/200,0,1)
    mx=X+WT*(c*(x-px)+s*(y-py)+px-X);my=Y+WT*(-s*(x-px)+c*(y-py)+py-Y)+br
    al=cv2.remap(A,mx.astype(np.float32),my.astype(np.float32),1)[...,None];f=cv2.remap(o,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC);out=BG*(1-al)+f*al
    q=np.clip(t/DUR,0,1);z=(1250-130*q)*K/W;M=np.float32([[z,0,(672-20*q)*K-W/2*z],[0,z,(378-18*q)*K-H/2*z]])
    out=cv2.warpAffine(np.clip(out,0,255).astype(np.uint8),M,(W,H),flags=cv2.INTER_AREA|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REFLECT)
    return subtitle(out,'Yusuf',TXT,min(1,max(0,(t-.3)/.25)))
def one(n):return fr(n/FPS).tobytes()
if __name__=='__main__':
    if sys.argv[1:]==['s']:
        c=[fr(2,f)[20:620,330:930] for f in ((1.1,1,0,-4),(1.1,1,0,4),(.06,.95,.35,0),(.5,.62,.7,0),(.06,.95,1,-3),(1.1,1,1,3))]
        cv2.imwrite(D+'tekshiruv.png',np.vstack([np.hstack(c[:3]),np.hstack(c[3:])]));print(N);sys.exit()
    P=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','1280x720','-r','24','-i','-','-c:v','libx264','-crf','19','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart',D+'yusuf-sinovi.mp4'],stdin=subprocess.PIPE)
    with Pool(4) as q:
        for f in q.imap(one,range(N),chunksize=4):P.stdin.write(f)
    P.stdin.close();print(P.wait(),N)
