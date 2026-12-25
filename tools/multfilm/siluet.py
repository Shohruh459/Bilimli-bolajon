"""img/<n>.png -> img/m<n>.png: qahramonlar silueti (rembg, isnet-general-use)."""
import os,sys
from PIL import Image
from rembg import new_session,remove
D=os.environ.get('MULTFILM_DIR','.multfilm-work')+'/img/'
if __name__=='__main__':
    s=new_session('isnet-general-use')
    for n in sys.argv[1:]:remove(Image.open(D+n+'.png'),session=s,only_mask=True).save(D+f'm{n}.png')
