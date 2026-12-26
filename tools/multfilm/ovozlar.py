"""Replikalar -> ovoz/<id>.wav (48k mono) + vaqtlar.json. Vaqtinchalik sun'iy ovoz (Microsoft edge-tts)."""
import asyncio,json,subprocess,os
from tts import say
D=os.path.abspath(os.environ.get('MULTFILM_DIR','.multfilm-work'));os.makedirs(D+'/ovoz',exist_ok=True);os.chdir(D)
O={'yusuf':('+18Hz','-25%',1.13),'maryam':('+30Hz','-25%',1.22),'ona':('-6Hz','-26%',1.0)}
R=[('y1','yusuf',"Hammasi bitta suv ichyapti!"),('y2','yusuf',"Nega anor qizil, o'rik sariq?"),('m1','maryam',"Balki, suvi ranglidir?"),('y3','yusuf',"Yo'q. Suvning rangi yo'q."),
('m2','maryam',"Unda nega har xil?"),('o1','ona',"Siri urug'ida."),('o2','ona',"Mana bu danak. O'rikning urug'i."),('o3','ona',"Ichida kichkina xat bor."),('o4','ona',"Unda: sen o'rik bo'lasan, deb yozilgan."),
('y4','yusuf',"Bu xatni kim yozgan?"),('m3','maryam',"Kelinglar, ekamiz!"),('o5','ona',"Mevasini biz ham, qushlar ham yeydi."),('o6','ona',"Suv bitta, urug'i har xil."),('m4','maryam',"Siz ham bitta urug' eking!")]
harf=lambda t:t.replace("'","\u02bb") # o' va g' uchun haqiqiy o'zbek belgisi: oddiy tirnoqda "urug'" "urug" bo'lib o'qiladi
async def one(i,k,t):
    p,r,f=O[k];w=await say(harf(t),f'ovoz/{i}.mp3','Madina',r,p)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'ovoz/{i}.mp3','-af',f'aresample=48000,asetrate={int(48000*f)},aresample=48000,atempo={1/f:.4f},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,highpass=f=90,loudnorm=I=-17:TP=-2','-ar','48000','-ac','1',f'ovoz/{i}.wav'],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'ovoz/{i}.wav']));return i,dict(kim=k,matn=t,d=round(d,3))
async def main():
    o={}
    for i,k,t in R: a,b=await one(i,k,t);o[a]=b;print(a,b['d'],t)
    json.dump(o,open('ovoz/vaqt.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
