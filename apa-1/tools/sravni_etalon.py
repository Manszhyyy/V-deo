"""Сравнить свои пробы голоса с голосом эталонного ролика (ссылка YouTube): python sravni_etalon.py ID файл.wav…"""
import json,sys,base64,subprocess,urllib.request
P=[{'text':'ЭТАЛОН (ролик, который набрал миллионы):'},{'fileData':{'fileUri':f'https://www.youtube.com/watch?v={sys.argv[1]}'}}]
for i,f in enumerate(sys.argv[2:],1):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-b:a','96k','/tmp/p.mp3']); P+=[{'text':f'ПРОБА {i}:'},{'inlineData':{'mimeType':'audio/mp3','data':base64.b64encode(open('/tmp/p.mp3','rb').read()).decode()}}]
q='Сравни только ГОЛОС рассказчика. Опиши эталон: возраст, высота, темп, манера, громкость эмоций. Для каждой пробы: чем отличается от эталона (возраст, высота, темп, манера, фальшь, акцент, слышна ли синтетика), прочитана ли вслух инструкция и до какой секунды, сходство с эталоном 1–10. Будь очень строгим: подросток-зритель назвал прошлую озвучку ужасной. Назови лучшую и вторую. Что поменять в инструкции диктору, чтобы стало ближе к эталону?'
for m in ('gemini-3-flash-preview','gemini-3.6-flash','gemini-3.7-flash'):
    try: r=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',json.dumps({'contents':[{'parts':P+[{'text':q}]}]}).encode(),{'Content-Type':'application/json','x-goog-api-key':'dummy'}),timeout=100)); print(m,'\n'.join(p.get('text','') for p in r['candidates'][0]['content']['parts'])); break
    except Exception as e: print(m,getattr(e,'code',e))
