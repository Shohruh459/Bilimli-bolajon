"""Rang tekshiruvi: har predmetning asosiy rangi o'z toifasiga eng yaqin bo'lishi shart. python rang.py PNG_PAPKA"""
import sys
import numpy as np
from PIL import Image
from skimage.color import rgb2lab
H=dict(qizil='#E53935',sariq='#FFD23F',kok='#1E88E5',yashil='#43A047',toqsariq='#FB8C00',binafsha='#8E24AA',pushti='#EC407A',jigarrang='#795548',oq='#FFFFFF',qora='#212121')
K=dict(olma='qizil',qulupnay='qizil',quyosh='sariq',banan='sariq',baliq='kok',shar='kok',barg='yashil',apelsin='toqsariq',sabzi='toqsariq',uzum='binafsha',baqlajon='binafsha',gul='pushti',muzqaymoq='pushti',ayiqcha='jigarrang',qoziqorin='jigarrang',qorodam='oq',bulut='oq',qarga='qora',qoramushuk='qora',yulduz='sariq')
L={k:rgb2lab(np.array([[[int(h[i:i+2],16)/255 for i in(1,3,5)]]]))[0,0] for k,h in H.items()};xato=0
for n,k in K.items():
    a=np.asarray(Image.open(f'{sys.argv[1]}/{n}.png').convert('RGBA'))/255;p=rgb2lab(a[a[...,3]>.98][None,:,:3])[0];N=list(L);d=np.stack([np.linalg.norm((p-L[q])*[.5,1,1],axis=1) for q in N],1);e=np.bincount(d.argmin(1),minlength=len(N))/len(p);t=np.argsort(-e);ok=N[t[0]]==k;xato+=not ok;print('OK ' if ok else 'XATO',n.ljust(11),k.ljust(10),' '.join(f'{N[i]} {e[i]:.0%}' for i in t[:3]))
sys.exit(xato>0)
