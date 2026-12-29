"""Gemini смотрит публичный ролик YouTube по ссылке (штатная функция API) и расписывает его: python razbor.py ID…"""
import json,sys,urllib.request,concurrent.futures as cf
q='''Посмотри и послушай этот короткий ролик целиком. Ответь по-русски, точно, без общих слов:
1) ТЕКСТ: дословно всё, что говорят, с секундами; кто говорит (рассказчик или герой).
2) ГОЛОС: мужской/женский/детский, возраст, высота, темп (слов в минуту), интонация (спокойная, быстрая, удивлённая), паузы, похоже на живого человека или синтез, есть ли разные голоса у героев.
3) КАДРЫ: список склеек с секундами, что в кадре, крупность, движение камеры; сколько в среднем длится кадр.
4) ФИГУРКИ: форма головы и тела, пропорции, какие лица, как двигаются.
5) ЗВУК: музыка (какая, громкость), эффекты.
6) СЦЕНАРИЙ: крючок в первые 3 секунды, правило мира, проблема, повороты, конец; почему досматривают.'''
def f(v):
    b=json.dumps({'contents':[{'parts':[{'fileData':{'fileUri':f'https://www.youtube.com/watch?v={v}'}},{'text':q}]}]}).encode()
    for m in ('gemini-3-flash-preview','gemini-3.6-flash','gemini-3.7-flash'):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',b,{'Content-Type':'application/json','x-goog-api-key':'dummy'}),timeout=100)); t=''.join(p.get('text','') for p in r['candidates'][0]['content']['parts']); open(f'out/raz/{v}.txt','w').write(m+'\n'+t); return v,m,len(t)
        except urllib.error.HTTPError as e: err=(e.code,e.read()[:200].decode('utf8','ignore').replace('\n',' '))
        except Exception as e: err=str(e)[:100]
        print(v,m,err)
    return v,'нет',0
with cf.ThreadPoolExecutor(4) as p:
    for r in p.map(f,sys.argv[1:]): print(r)
