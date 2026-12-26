"""Interfeys belgilari (3D): yulduzcha, bo'sh yulduzcha, qulf. python belgilar.py CHIQISH_PAPKA [px] [id ...]"""
from narsalar import *
def yulduzcha(c):
    h=HV.H();L=h.L;L.ell((0,0,.86),(.42,.26,.42),c,.12)
    for i in range(5): a=i*1.2566;d=np.array([math.sin(a),0,math.cos(a)]);L.cap(np.array([0,0,.86])+d*.20,np.array([0,0,.86])+d*.74,.28,.12,c,.12)
    h.tayyor(None,150)
def qulf():
    m=C('#5B6B94',.5,.2);trubka([(-.34,0,.80)]+[(.34*math.cos(a),0,1.14+.34*math.sin(a)) for a in np.linspace(np.pi,0,11)]+[(.34,0,.80)],.085,mat('dasta','#B9C4D6',.3,.4,metal=.3),18)
    kub((0,0,.46),(1.10,.42,.86),m,.16);k=C('#26304F',.6);shar((0,-.21,.54),(.105,.04,.105),k,n=24);kub((0,-.215,.38),(.085,.05,.24),k,.03)
BL=dict(yulduz=(lambda:yulduzcha('#FFD426'),0),yulduzbosh=(lambda:yulduzcha('#C2CBB8'),0),qulf=(qulf,0))
if __name__=='__main__': yur(BL,4)
