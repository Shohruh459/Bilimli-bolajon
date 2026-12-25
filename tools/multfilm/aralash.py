"""1-qism tovushi: tabiat foni + suv + ovozlar + aksa + qanot -> aralash.wav (musiqasiz)."""
import json,os,wave
import numpy as np
from scipy.signal import resample_poly,butter,sosfilt
import qism1 as q
from tovush import tovush
D=q.D;SR=48000;n=int(q.DUR*SR);t=np.arange(n)/SR;tb={s[0]:a for s,a in zip(q.S,q.T0)};rg=np.random.default_rng(1)
bg=resample_poly(tovush(q.DUR,(tb['suv'],tb['meva'])),160,147)[:n];bg=np.pad(bg,(0,n-len(bg)))
vo=np.zeros(n)
for s,a in zip(q.S,q.T0):
    for b,i in s[2]:
        w=wave.open(D+f'ovoz/{i}.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;o=int((a+b)*SR);vo[o:o+len(x)]+=x[:n-o]
e=np.convolve(np.abs(vo),np.ones(9600)/9600,'same');g=1-.62*np.clip(e/.03,0,1) # nutq paytida fon pasayadi
fx=np.zeros(n)
def band(m,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),rg.normal(size=m))
o=int((tb['momiq']+2.08)*SR);m=int(.32*SR);u=np.arange(m)/SR # aksa: "ap-chi"
fx[o:o+m]+=band(m,1800,7000)*np.exp(-u*11)*np.minimum(1,u/.008)*.42+.16*np.sin(2*np.pi*np.cumsum(1150-900*u)/SR)*np.exp(-u*15)
o=int((tb['momiq']+1.35)*SR);m=int(.6*SR);u=np.arange(m)/m;fx[o:o+m]+=band(m,1200,4200)*u**2*(1-u**12)*.09 # nafas
m=int(4.1*SR);u=np.arange(m)/SR;x=-90+1500*u/3.3;fx[:m]+=band(m,300,1600)*(.5+.5*np.sin(2*np.pi*4.6*u))**3*np.exp(-((x-640)/420)**2)*.16 # qanot
y=bg*.30*g+vo*.95+fx;y*=np.minimum(1,np.minimum(t/.4,(q.DUR-t)/.8));y=np.tanh(y*1.05)/np.tanh(1.05);y*=.89/np.abs(y).max()
with wave.open(D+'aralash.wav','wb') as w:w.setparams((1,2,SR,0,'NONE',''));w.writeframes((y*32767).astype('<i2').tobytes())
r=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9);sp=e>.02;print('nutq dB',round(r(y[sp]),1),'fon dB',round(r(y[~sp]),1),'davomiylik',round(n/SR,1))
