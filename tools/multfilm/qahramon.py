"""Tayyor rasmni jonlantirish: ko'z yumish, og'iz, bosh, qo'l, barglar, suv oqimi, kamera.

Qoidalar docs/MULTFILM.md da. Rasm: img/<n>.png, siluet: img/m<n>.png (tools/multfilm/siluet.py).
"""
import math,os
import cv2,numpy as np
D=os.environ.get('MULTFILM_DIR','.multfilm-work')+'/'
W,H,FPS=1280,720,24
def E(*a): return a
# bosh: (cx,cy,rx,ry) pivot; ko'z: (cx,cy,rx,ry,burchak); og'iz: chap, o'ng, yuqori o'rta, pastki o'rta
FACES={
 1:{'yusuf':dict(h=(645,300,225,262),p=(655,585),e=[(612,373,46,40,0),(774,372,38,39,0)],m=[(642,464),(751,464),(697,471),(697,507)])},
 11:{'yusuf':dict(h=(598,340,178,186),p=(563,535),e=[(571,398,34,31,18),(674,433,27,28,18)],m=[(571,462),(632,485),(602,477),(598,501)]),
     'maryam':dict(h=(880,427,130,150),p=(871,580),e=[(833,463,30,27,18),(930,489,27,26,18)],m=[(840,517),(894,534),(868,529),(864,550)]),
     'ona':dict(h=(1232,142,124,136),p=(1280,284),e=[(1182,193,23,21,-18),(1266,160,27,25,-18)],m=[(1219,235),(1268,215),(1246,230),(1243,245)]),
     'momiq':dict(h=(245,640,126,118),p=(226,745),e=[(248,656,30,26,0),(332,645,18,25,0)],m=[(283,703),(319,695),(303,700),(299,720)])},
 9:{'maryam':dict(h=(451,391,70,82),p=(452,465),e=[(471,394,15,13,0),(504,387,8,12,0)],m=[(482,419),(500,418),(492,420),(492,428)]),
    'yusuf':dict(h=(584,337,72,76),p=(587,412),e=[(605,359,16,13,0),(639,354,9,13,0)],m=[(611,383),(635,382),(623,385),(623,395)]),
    'ona':dict(h=(839,274,86,96),p=(861,358),e=[(781,287,12,13,-8),(822,281,17,13,-8)],m=[(796,320),(821,312),(810,319),(811,328)])},
 4:{'ona':dict(h=(738,169,72,82),p=(743,250),e=[(703,185,16,13,-6),(752,178,16,13,-6)],m=[(715,217),(747,211),(732,218),(732,226)]),
    'yusuf':dict(h=(603,346,76,84),p=(604,425),e=[(582,367,16,15,0),(633,367,15,15,0)],m=[(589,395),(625,395),(607,400),(607,410)]),
    'maryam':dict(h=(774,382,68,74),p=(772,456),e=[(743,394,15,14,0),(792,391,15,14,0)],m=[(756,422),(784,418),(770,423),(770,430)])},
 6:{'ona':dict(h=(746,268,84,92),p=(752,360),e=[(693,295,14,11,0),(748,288,17,12,-4)],m=[(711,326),(744,322),(728,331),(729,336)])},
}
sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
def nblur(im,m,s): # siluetsiz xiralash: odam rangi fonga oqmaydi
    k=1-m[...,None];a=cv2.GaussianBlur(im*k,(0,0),s);b=cv2.GaussianBlur(k,(0,0),s);return a/np.maximum(b if b.ndim==3 else b[...,None],1e-3)
class Rasm:
    def __init__(s,n,dof=0.,K=2,faces=None):
        im=cv2.imread(D+f'img/{n}.png').astype(np.float32);s.h,s.w=im.shape[:2];s.K=K
        mp=D+f'img/m{n}.png';m=cv2.imread(mp,0).astype(np.float32)/255 if os.path.exists(mp) else np.zeros(im.shape[:2],np.float32)
        core=(cv2.dilate((m>.35).astype(np.uint8),np.ones((9,9),np.uint8))).astype(np.float32)
        # siluet ichi — atrof rangi bilan (bosh qimirlaganda "arvoh" qolmasin)
        fill=im.copy();
        for sg in (60,18,6):
            q=nblur(im,core,sg);w=cv2.GaussianBlur(1-core,(0,0),sg)[...,None];fill=np.where(core[...,None]>0,np.where(w>.12,q,fill),im)
        big=nblur(im,core,60);w=cv2.GaussianBlur(1-core,(0,0),18)[...,None];fill=np.where(core[...,None]>0,fill*np.clip(w*6,0,1)+big*(1-np.clip(w*6,0,1)),im).astype(np.float32)
        pl=cv2.GaussianBlur(fill,(0,0),dof) if dof else fill
        hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV);g=((hsv[...,0]>28)&(hsv[...,0]<88)&(hsv[...,1]>70)).astype(np.float32)
        s.green=cv2.GaussianBlur(g*(1-core),(0,0),7);s.green=np.clip(s.green*1.4,0,1)
        up=lambda x:cv2.resize(x,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
        I=up(im);s.fg=I+(I-cv2.GaussianBlur(I,(0,0),K*.9))*.45;s.pl=up(pl) if dof else up(pl)+(up(pl)-cv2.GaussianBlur(up(pl),(0,0),K*.9))*.4
        a=cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),np.uint8)),(0,0),.8);s.a=up(np.clip((a-.35)/.5,0,1));s.n=n
        s.F={k:s._face(v) for k,v in FACES.get(n,{}).items() if faces is None or k in faces}
    def _face(s,f):
        K=s.K;o=dict(f);o['h']=[v*K for v in f['h']];o['eyes']=[];
        for ey_ in f['e']:
            ex,ey,rx,ry=[v*K for v in ey_[:4]];rx,ry,an=rx*1.08,ry*1.1,ey_[4];R=int(max(rx,ry)*1.5);y0,x0=int(ey-R),int(ex-R);sl=(slice(max(y0,0),y0+2*R),slice(max(x0,0),x0+2*R));Y,X=np.mgrid[sl].astype(np.float32);c,q=math.cos(math.radians(an)),math.sin(math.radians(an))
            u=((X-ex)*c+(Y-ey)*q)/rx;v=(-(X-ex)*q+(Y-ey)*c)/ry;d=np.sqrt(u*u+v*v);src=s.fg[sl]
            # qovoq rangi: ko'z ostidagi va yonidagi toza teri (soch va qosh chiqarib tashlanadi)
            ring=(d>1.12)&(d<1.42)&(v>-.35);C=src[ring];med=np.median(C,0);ok=np.abs(C-med).sum(1)<70;U,V,C=u[ring][ok],v[ring][ok],C[ok];A=np.stack([np.ones_like(U),U,V],-1);B=np.linalg.lstsq(A,C,rcond=None)[0]
            skin=np.stack([np.ones_like(u),np.clip(u,-1,1),np.clip(v,-.6,1)],-1)@B
            o['eyes'].append((sl,u,v,d,skin.astype(np.float32),max(rx,ry),X,Y))
        L,Rr,T,Bm=[np.array(p,np.float32)*K for p in f['m']];c=(L+Rr)/2;ax=(Rr-L);hw=np.linalg.norm(ax)/2;ax/=2*hw;ay=np.array([-ax[1],ax[0]]);st=float((T-c)@ay);sb=float((Bm-c)@ay)
        R=int(hw*1.75);sl=(slice(int(c[1]-R),int(c[1]+R)),slice(int(c[0]-R),int(c[0]+R)));Y,X=np.mgrid[sl].astype(np.float32);A=(X-c[0])*ax[0]+(Y-c[1])*ax[1];b=(X-c[0])*ay[0]+(Y-c[1])*ay[1]
        u=A/hw;tp=st*(1-np.minimum(u*u,1.6));dep=sb-st;bt=tp+(dep+2)*np.sqrt(np.clip(1-u*u,0,1));lip=.16*hw
        M=((np.abs(u)<1.05)&(b>tp-.07*hw)&(b<bt+lip*np.sqrt(np.clip(1.1-u*u,0,1))+1)).astype(np.float32)
        big=cv2.dilate(M,np.ones((3,3),np.uint8),iterations=max(2,int(hw*.09)));src=s.fg[sl];sk=cv2.inpaint(np.clip(src,0,255).astype(np.uint8),(big>0).astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32);sk=cv2.GaussianBlur(sk,(0,0),hw*.12)
        ma=cv2.GaussianBlur(big,(0,0),max(1.2,hw*.05))[...,None];o['mouth']=(sl,A,b,X,Y,c,ax,ay,hw,st,dep,src*(1-ma)+sk*ma,cv2.GaussianBlur(cv2.dilate(M,np.ones((3,3),np.uint8)),(0,0),max(1.,hw*.03)))
        return o
    def _mouth(s,I,f,o,wd):
        sl,A,b,X,Y,c,ax,ay,hw,st,dep,base,MA=f['mouth'];a2=A/wd;tp=st*(1-np.minimum((a2/hw)**2,1.6));b2=np.where(b<tp,b,tp+(b-tp)/max(o,.12));mx=(c[0]+a2*ax[0]+b2*ay[0]-sl[1].start).astype(np.float32);my=(c[1]+a2*ax[1]+b2*ay[1]-sl[0].start).astype(np.float32)
        al=cv2.remap(MA,mx,my,1)*np.clip((o-.1)/.2,0,1);r=base*(1-al[...,None])+cv2.remap(s.fg[sl],mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)*al[...,None]
        q=np.clip(1-(A/(hw*wd*.96))**2,0,1);cl=np.clip((.38-o)/.2,0,1);w=max(1.1,hw*.035);yy=tp+dep*.12*q
        ln=np.clip(1.5-np.abs(b-yy)/(w*(.35+np.sqrt(q))),0,1)*np.clip(q*6,0,1)*cl;lp=np.exp(-((b-yy-hw*.13)/(hw*.09))**2)*q*cl*.3
        r=r*(1-lp[...,None])+np.array([95,110,205],np.float32)*lp[...,None];I[sl]=r*(1-ln[...,None])+np.array([40,46,98],np.float32)*ln[...,None]
    def _eyes(s,I,f,p,gz):
        for sl,u,v,d,skin,r,X,Y in f['eyes']:
            if abs(gz[0])+abs(gz[1])>.01:
                w=np.clip(1-(d/.92)**2,0,1)**1.0*np.clip((.95-d)*6,0,1);I[sl]=np.where((w>0)[...,None],cv2.remap(s.fg,X-(gz[0]*r*w).astype(np.float32),Y-(gz[1]*r*w).astype(np.float32),1),I[sl])
            if p<=.01: continue
            q=np.clip(1-u*u,0,1);sq=np.sqrt(q);end=.1+.46*q;hi=-1.02*sq*(1-p)+end*p;lo=.95*sq*(1-p)+end*p;k=r/16
            cov=np.clip((1.16-d)*7,0,1);op=np.clip((v-hi)*k*9,0,1)*np.clip((lo-v)*k*9,0,1)*(1-np.clip((p-.86)/.1,0,1));S=skin*(1+.03*np.exp(-((v+.25)/.3)**2)*p)[...,None]
            cr=-.62*sq+.1;S=S*(1-(.12*p*np.exp(-((v-cr)/.06)**2)*np.clip(q*2,0,1)))[...,None];a=(cov*(1-op))[...,None];R=I[sl]*(1-a)+S*a
            th=.05+.055*sq;l=np.clip(1.5-np.abs(v-hi)/th,0,1)*np.clip((1.02-np.abs(u))*12,0,1)*np.clip(p*5,0,1);I[sl]=R*(1-l[...,None])+np.array([22,30,52],np.float32)*l[...,None]
    def frame(s,t,cam,act={},parts=(),flow=None,sway=1.6,par=0.):
        """cam=(cx,cy,kenglik) asl rasm pikselida. act={ism:dict(o,wd,p,ang,dx,dy,gz)}. parts=[(cx,cy,rx,ry,px,py,burchak,dx,dy)]"""
        K=s.K;I=s.fg
        if act:
            I=s.fg.copy()
            for k,a in act.items():
                f=s.F[k];s._mouth(I,f,a.get('o',1),a.get('wd',1)) if 'o' in a else None;s._eyes(I,f,a.get('p',0),a.get('gz',(0,0))) # avval og'iz: uning maydoni ko'zga yetadi
        cx,cy,cw=cam;ch=cw*H/W;cx=min(max(cx,cw/2+4),s.w-cw/2-4);cy=min(max(cy,ch/2+4),s.h-ch/2-4)
        jx,jy=np.meshgrid((np.arange(W,dtype=np.float32)+.5)/W*cw+cx-cw/2,(np.arange(H,dtype=np.float32)+.5)/H*ch+cy-ch/2);x,y=jx.copy(),jy.copy()
        def rot(x,y,w,px,py,an,dx,dy):
            r=math.radians(an);c,q=math.cos(r),math.sin(r);X,Y=x-px-dx,y-py-dy;return x+w*(c*X+q*Y+px-x),y+w*(-q*X+c*Y+py-y)
        px_,py_=jx,jy
        for (ax,ay,rx,ry,pvx,pvy,an,dx,dy) in parts:
            d=np.sqrt(((jx-ax)/rx)**2+((jy-ay)/ry)**2);w=sm((1.45-d)/.5);x,y=rot(x,y,w,pvx,pvy,an,dx,dy);px_,py_=rot(px_,py_,w,pvx,pvy,an,dx,dy)
        for k,a in act.items():
            hx,hy,rx,ry=[v/K for v in s.F[k]['h']];d=np.sqrt(((jx-hx)/rx)**2+((jy-hy)/ry)**2);m=min(rx,ry);w=sm(1-(d-1)*m/(m*.42));pv=s.F[k]['p'];x,y=rot(x,y,w,*pv,a.get('ang',0),a.get('dx',0),a.get('dy',0))
        br=.7*math.sin(t*2.0)*np.clip((y-s.h*.45)/(s.h*.3),0,1)*(s.w/1344);y=y+br*0
        al=cv2.remap(s.a,((x+.5)*K-.5).astype(np.float32),((y+.5)*K-.5).astype(np.float32),1)[...,None]
        F=cv2.remap(I,((x+.5)*K-.5).astype(np.float32),((y+.5)*K-.5).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        if par: px_=px_+par*(px_-s.w/2)/s.w*0+par # fon parallaksi
        if sway:
            g=cv2.remap(s.green,px_.astype(np.float32),py_.astype(np.float32),1);z=s.w/1344;px_=px_+g*sway*z*(np.sin(t*1.7+jx/47/z+jy/63/z)+.5*np.sin(t*2.9+jx/19/z));py_=py_+g*sway*.5*z*np.sin(t*2.1+jx/33/z)
        def samp(X,Y): return cv2.remap(s.pl,((X+.5)*K-.5).astype(np.float32),((Y+.5)*K-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        P=samp(px_,py_);out=P*(1-al)+F*al
        if flow: # suv: ikki fazali oqim, sakrashsiz
            mk,(vx,vy)=flow;m=cv2.remap(mk,jx,jy,1)[...,None];acc=0
            for j in (0,.5):
                ph=(t*2.6+j)%1;w=1-abs(2*ph-1);acc=acc+w*cv2.remap(s.fg,((jx-vx*(ph-.5)+.5)*K-.5).astype(np.float32),((jy-vy*(ph-.5)+.5)*K-.5).astype(np.float32),1,borderMode=cv2.BORDER_REPLICATE)
            out=out*(1-m)+acc*m
        return np.clip(out,0,255)
FACES[7]={'mitti':dict(h=(690,270,135,150),p=(720,400),e=[(609,237,23,30,0),(708,250,36,33,0)],m=[(612,290),(670,292),(640,287),(636,330)])}
