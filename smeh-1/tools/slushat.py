"""Gemini слушает готовую дорожку: python tools_slushat.py файл.mp3 МОДЕЛЬ…"""
import json,sys,base64,urllib.request
q='''Это звук короткого смешного мультика для детей и подростков (русский, 63 с): мальчик-рассказчик, капитан, весёлая музыка, эффекты. Город стоит на корабле и тонет, если кто-то грустит. Послушай строго, как придирчивый зритель, и ответь коротко:
1) запиши дословно всё, что говорит рассказчик, с секундами начала каждой фразы;
2) есть ли обрезанные слова, лишние слова, неверные ударения (выплюнула, щекотала, кастрюлю, клоуны)? с секундами;
3) живость голоса 1–10;
4) не мешает ли музыка или эффекты голосу, есть ли неприятные, слишком громкие или странные звуки? с секундами;
5) общая оценка 1–10 и две главные правки.'''
b=json.dumps({'contents':[{'parts':[{'inlineData':{'mimeType':'audio/mp3','data':base64.b64encode(open(sys.argv[1],'rb').read()).decode()}},{'text':q}]}]}).encode()
for m in sys.argv[2:]:
    try:
        r=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',b,{'Content-Type':'application/json','x-goog-api-key':'dummy'}),timeout=80)); print(m+'\n'+''.join(p.get('text','') for p in r['candidates'][0]['content']['parts'])); break
    except Exception as e: print(m,getattr(e,'code',type(e).__name__))
