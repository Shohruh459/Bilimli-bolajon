"""PNG -> WebP: yerdagi soya chetlarda so'nadi, rasm kichrayadi. python siq.py PNG_PAPKA CHIQISH_PAPKA"""
import sys,glob,os
import numpy as np
from PIL import Image
TEPA={f'nihol{i}':t for i,t in enumerate((420,290,215,175,100,100))}
src,out=sys.argv[1:3];os.makedirs(out,exist_ok=True);jami=0
for p in sorted(glob.glob(src+'/*.png')):
    n=os.path.basename(p)[:-4];a=np.asarray(Image.open(p).convert('RGBA')).astype(float);fon=n.startswith('fon') or n in('start','nihol')
    if not fon:
        h,w=a.shape[:2];al=a[...,3]/255;soya=(a[...,:3].max(-1)<14)&(al<.93);x=np.minimum(np.arange(w),np.arange(w)[::-1])/(w*.16);y=np.minimum(np.arange(h)/(h*.10),1);f=np.clip(x,0,1)[None]*y[:,None];f=f*f*(3-2*f);b=np.clip((al-.05)/.95,0,1)*.62*f;al=np.where(soya,b,al);a[...,3]=al*255
        a[...,:3]=np.where(soya[...,None],(24,44,40),a[...,:3])
    if n in TEPA: a=a[TEPA[n]:] # tepadagi bo'sh joy (garden-art.ts → PLANT_TOP bilan bir xil)
    im=Image.fromarray(a.round().astype(np.uint8));q=f'{out}/{n}.webp';im.save(q,quality=82 if fon else 82,alpha_quality=80,method=6);k=os.path.getsize(q);jami+=k;print(f'{n:12s} {im.size} {k/1024:.1f} KB')
print(f'jami {jami/1024:.0f} KB')
