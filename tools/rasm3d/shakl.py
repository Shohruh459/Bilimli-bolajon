"""Shakl tekshiruvi: predmet silueti o'z shakliga eng o'xshash bo'lishi shart. python shakl.py PNG_PAPKA"""
import sys
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import binary_fill_holes,binary_opening,label
S=lambda R,r:[((R if i%2==0 else r)*np.sin(i*np.pi/5),-(R if i%2==0 else r)*np.cos(i*np.pi/5)) for i in range(10)]
O=lambda a,b,t0=0,t1=2*np.pi:[(a*np.cos(t),-b*np.sin(t)) for t in np.linspace(t0,t1,90)]
T=lambda w,h:[(-w,-h),(w,-h),(w,h),(-w,h)]
ID={'doira':[O(1,1)],'kvadrat':[T(1,1)],'uchburchak':[[(0,-1.7),(1,0),(-1,0)]],'yulduz':[S(1,.46)],'romb':[[(0,-1),(.72,0),(0,1),(-.72,0)]],'olti-burchak':[[(np.cos(i*np.pi/3),np.sin(i*np.pi/3)) for i in range(6)]],'togri-tortburchak':[T(1,.56),T(.54,1)],'oval':[O(1,.67),O(.72,1)],'yarim-doira':[O(1,1,0,np.pi)]}
K=dict(gildirak='doira',soat='doira',sovga='kvadrat',deraza='kvadrat',tog='uchburchak',chodir='uchburchak',dengizYulduzi='yulduz',pechenye='yulduz',varrak='romb',pahlava='romb',asalKatagi='olti-burchak',qalam='olti-burchak',eshik='togri-tortburchak',kitob='togri-tortburchak',tuxum='oval',qovun='oval',kamalak='yarim-doira',soyabon='yarim-doira',tarvuz='yarim-doira')
def tayyor(m): # markazi va yuzasi bir xil qilingan 200x200 niqob
    y,x=np.nonzero(m);k=np.sqrt(9000/len(x));g=np.arange(200)-100;Y,X=np.meshgrid(g/k+y.mean(),g/k+x.mean(),indexing='ij');Yi,Xi=Y.round().astype(int),X.round().astype(int);ok=(Yi>=0)&(Xi>=0)&(Yi<m.shape[0])&(Xi<m.shape[1]);r=np.zeros((200,200),bool);r[ok]=m[Yi[ok],Xi[ok]];return r
def ideal(p): im=Image.new('1',(700,700));ImageDraw.Draw(im).polygon([(350+a*170,350+b*170) for a,b in p],fill=1);return tayyor(np.array(im))
Q=[(k,ideal(p)) for k,v in ID.items() for p in v];xato=0
for n,k in K.items():
    a=np.asarray(Image.open(f'{sys.argv[1]}/{n}.png').convert('RGBA')).astype(int);m=(a[...,3]>200)&(a[...,:3].max(-1)>16);r=max(2,int(m.shape[0]*.030));g=np.hypot(*np.mgrid[-r:r+1,-r:r+1])<=r;m=binary_fill_holes(binary_opening(m,g));l,c=label(m);m=l==1+np.argmax(np.bincount(l.ravel())[1:]);m=tayyor(m);R={}
    for q,i in Q: R[q]=max(R.get(q,0),(m&i).sum()/(m|i).sum())
    s=sorted(R.items(),key=lambda t:-t[1]);ok=s[0][0]==k and s[0][1]>.85;xato+=not ok;print('OK ' if ok else 'XATO',n.ljust(14),k.ljust(18),' '.join(f'{a} {b:.0%}' for a,b in s[:3]))
sys.exit(xato>0)
