"""Tabiiy fon tovushi (musiqasiz): shabada, qushlar, ixtiyoriy suv. Fayl yuklanmaydi, hammasi sintez.

python tools/multfilm/tovush.py CHIQISH.wav DAVOMIYLIK [SUV_BOSHI SUV_OXIRI]
"""
import random,sys,wave
import numpy as np
SR=44100
def tovush(sek,suv=None,seed=3):
    n=int(sek*SR);r=np.random.default_rng(seed);t=np.arange(n)/SR
    def band(lo,hi):
        s=np.fft.rfft(r.normal(size=n));f=np.fft.rfftfreq(n,1/SR);s[(f<lo)|(f>hi)]=0;s/=np.sqrt(np.maximum(f,lo));x=np.fft.irfft(s,n);return x/np.abs(x).max()
    a=.10*band(150,900)*(.6+.4*np.sin(t*.9))+.05*band(2500,7000)*(.5+.5*np.sin(t*1.7+1))**2
    if suv:a+=.13*np.interp(t,[suv[0],suv[0]+.5,suv[1]-.5,suv[1]],[0,1,1,0])*band(700,6000)*(.8+.2*np.sin(t*23))
    R=random.Random(seed+1);s=.5
    while s<sek-1:
        f0=R.uniform(2600,4200);v=R.uniform(.05,.11);up=R.choice([-1,1])
        for j in range(R.randint(2,6)):
            m=int(R.uniform(.05,.13)*SR);o=int((s+j*.15)*SR)
            if o+m<n:q=np.linspace(0,1,m);a[o:o+m]+=v*np.sin(np.pi*q)**2*np.sin(2*np.pi*np.cumsum(f0*(1+up*.25*q+.04*np.sin(q*25)))/SR)
        s+=R.uniform(.7,2)
    a*=np.minimum(1,np.minimum(t/.5,(sek-t)/.8));return np.clip(a*.85/np.abs(a).max(),-1,1)
if __name__=='__main__':
    v=[float(x) for x in sys.argv[2:]];a=tovush(v[0],v[1:3] if len(v)>2 else None)
    with wave.open(sys.argv[1],'wb') as w:w.setparams((1,2,SR,0,'NONE',''));w.writeframes((a*32767).astype('<i2').tobytes())
