"""Vaqtinchalik sun'iy ovoz (edge-tts). Oyat, hadis va duo uchun ISHLATILMAYDI."""
import os,sys,ssl,asyncio,edge_tts,edge_tts.communicate as c
c.SSL_CTX=ssl.create_default_context(cafile=os.environ.get('SSL_CERT_FILE'))
async def say(text,out,voice='Madina',rate='-5%',pitch='+0Hz'):
    k=edge_tts.Communicate(text,f'uz-UZ-{voice}Neural',rate=rate,pitch=pitch,boundary='WordBoundary');w=[]
    with open(out,'wb') as f:
        async for x in k.stream():
            if x['type']=='audio':f.write(x['data'])
            else:w.append((x['offset']/1e7,x['duration']/1e7,x['text']))
    return w
if __name__=='__main__':print(asyncio.run(say(sys.argv[1],sys.argv[2],pitch='+35Hz')))
