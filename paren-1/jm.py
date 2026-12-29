"""Gemini слушает сырые голоса: python jm.py МОДЕЛЬ имя… → дословно с секундами"""
import json,sys,base64,subprocess,urllib.request
P=[]
for n in sys.argv[2:]:
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'vo/raw_{n}.wav','-b:a','96k',f'out/{n}.mp3']); P+=[{'text':f'Файл {n}:'},{'inlineData':{'mimeType':'audio/mp3','data':base64.b64encode(open(f'out/{n}.mp3','rb').read()).decode()}}]
q='Это реплики героев весёлого мультфильма по-русски (dam: парень 20 лет, рассказчик; ali: девушка 20 лет; pap: строгий отец; bab: бабушка; byv: самоуверенный бывший). Для каждого файла: 1) дословно что сказано, с секундой начала каждой фразы, включая прочитанную вслух инструкцию, если есть; 2) живость 1–10, акцент, неверные ударения, странные места; 3) надо ли перезаписать. Коротко и строго.'
for m in sys.argv[1].split(','):
    try: r=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',json.dumps({'contents':[{'parts':P+[{'text':q}]}]}).encode(),{'Content-Type':'application/json','x-goog-api-key':'dummy'}),timeout=70)); print(m,'\n'.join(p.get('text','') for p in r['candidates'][0]['content']['parts'])); break
    except Exception as e: print(m,getattr(e,'code',e))
