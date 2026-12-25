"""Odamni (bosh kiyimi bilan) fondan ajratish: ellips belgilar -> GrabCut silueti."""
import cv2,numpy as np
def seg(im,heads,bodies,box): # bosh/tana ellipslari -> odam silueti
    h,w=im.shape[:2];g=np.full((h,w),cv2.GC_BGD,np.uint8);x0,y0,x1,y1=box
    pr=np.zeros((h,w),np.uint8);sure=pr.copy()
    for (cx,cy,rx,ry) in heads+bodies:
        cv2.ellipse(pr,(cx,cy),(int(rx*1.12),int(ry*1.12)),0,0,360,1,-1);cv2.ellipse(sure,(cx,cy),(int(rx*.86),int(ry*.86)),0,0,360,1,-1)
    g[pr>0]=cv2.GC_PR_FGD;g[sure>0]=cv2.GC_FGD;m=np.zeros_like(g);m[y0:y1,x0:x1]=1;g[m==0]=cv2.GC_BGD
    cv2.grabCut(im,g,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    a=((g==1)|(g==3)).astype(np.uint8);a=cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(a);a=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
    inv,l,st,_=cv2.connectedComponentsWithStats(1-a)
    for i in range(1,inv):
        if st[i,4]<400: a[l==i]=1
    return a
