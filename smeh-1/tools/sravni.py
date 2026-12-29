"""Gemini слушает сырые голоса: python jm.py МОДЕЛЬ имя… → дословно с секундами"""
import json,sys,base64,subprocess,urllib.request
P=[]
for n in sys.argv[2:]:
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'vo/raw_{n}.wav','-b:a','96k',f'out/{n}.mp3']); P+=[{'text':f'Файл {n}:'},{'inlineData':{'mimeType':'audio/mp3','data':base64.b64encode(open(f'out/{n}.mp3','rb').read()).decode()}}]
q='Смешной короткий мультфильм на русском для детей и подростков. n1 и n2: два варианта мальчика-рассказчика 12 лет, h: он же (плачет, хохочет, чихает), k: капитан в панике. Для n1 и n2: с какой секунды кончается прочитанная вслух инструкция и начинается рассказ; живость 1–10; похож ли на ребёнка; акцент, неверные ударения, странные слова (с секундами). Кто лучше: n1 или n2? Затем h и k: что сказано, с секундами, живость, перезаписать ли. Коротко и строго.'
for m in sys.argv[1].split(','):
    try: r=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',json.dumps({'contents':[{'parts':P+[{'text':q}]}]}).encode(),{'Content-Type':'application/json','x-goog-api-key':'dummy'}),timeout=70)); print(m,'\n'.join(p.get('text','') for p in r['candidates'][0]['content']['parts'])); break
    except Exception as e: print(m,getattr(e,'code',e))
