"""Gemini смотрит публичный ролик YouTube по ссылке (штатная функция API) и расписывает его: python razbor.py ID…"""
import json,sys,urllib.request,concurrent.futures as cf
q='''Это урок, как делать вирусные ролики в стиле Roblox «In this town». Посмотри целиком и выпиши на русском точно, с секундами:
1) какие программы ставят и в каком порядке (Blender какой версии, плагины, MCP, скилл: точное название, адрес сайта или репозитория GitHub, буква в букву, если видно на экране или сказано);
2) откуда берут фигурки, волосы, одежду, лица, дома (точные названия наборов и сайтов, лицензия, если говорят);
3) как устроены фигурка и лицо: форма, размеры, материал;
4) какой сервис и какой именно голос для озвучки, скорость, настройки;
5) как пишут сценарий: правила, промпт дословно, длина;
6) рендер: движок (Eevee/Cycles), разрешение, свет, кадров в секунду, сколько длится;
7) субтитры, музыка, эффекты;
8) платное и бесплатное. Чего не видно, так и напиши.'''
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
