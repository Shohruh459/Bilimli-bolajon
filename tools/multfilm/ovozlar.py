"""Replikalar -> ovoz/<id>.wav (48k mono) + vaqtlar.json. Vaqtinchalik sun'iy ovoz (Microsoft edge-tts)."""
import asyncio,json,subprocess,os
from tts import say
D=os.path.abspath(os.environ.get('MULTFILM_DIR','.multfilm-work'));os.makedirs(D+'/ovoz',exist_ok=True);os.chdir(D)
O={'yusuf':('+18Hz','-7%',1.13),'maryam':('+30Hz','-10%',1.22),'ona':('-6Hz','-14%',1.0)}
R=[('y1','yusuf',"To'xtang! Hammasi bitta suv ichdi-ku!"),('y2','yusuf',"Nega anor qizil, o'rik sariq?"),('m1','maryam',"Balki, suv ranglidir?"),('y3','yusuf',"Yo'q! Suv tiniq ekan!"),
('m2','maryam',"Balki, tuprog'i boshqadir?"),('o1','ona',"Tuproq ham bitta, quyosh ham bitta."),('o2','ona',"Sir... mana bu yerda."),('y4','yusuf',"Shu kichkina narsadami?!"),
('o3','ona',"Har urug' ichida ko'zga ko'rinmas yo'riqnoma bor."),('o4','ona',"Olimlar uni de-en-ka deydi. Unda yozilgan: sen o'rik bo'lasan."),('m3','maryam',"Shuning uchun o'rikdan anor chiqmas ekan-da!"),
('y5','yusuf',"Unda bu yo'riqnomani kim yaratgan?"),('y6','yusuf',"Bu daraxtning mevasini kim yeydi?"),('o5','ona',"Biz ham, qo'shnilar ham, qushlar ham."),('m4','maryam',"Siz ham bitta urug' eking. Nima chiqarkin?")]
async def one(i,k,t):
    p,r,f=O[k];w=await say(t,f'ovoz/{i}.mp3','Madina',r,p)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'ovoz/{i}.mp3','-af',f'aresample=48000,asetrate={int(48000*f)},aresample=48000,atempo={1/f:.4f},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,highpass=f=90,loudnorm=I=-17:TP=-2','-ar','48000','-ac','1',f'ovoz/{i}.wav'],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'ovoz/{i}.wav']));return i,dict(kim=k,matn=t,d=round(d,3))
async def main():
    o={}
    for i,k,t in R: a,b=await one(i,k,t);o[a]=b;print(a,b['d'],t)
    json.dump(o,open('ovoz/vaqt.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
