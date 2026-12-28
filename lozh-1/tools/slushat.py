import json,sys,base64,urllib.request,urllib.error
def ask(files,q,models):
    P=[]
    for l,f in files: P+= [{'text':f'Файл {l}:'},{'inlineData':{'mimeType':'audio/mp3','data':base64.b64encode(open(f,'rb').read()).decode()}}]
    b=json.dumps({'contents':[{'parts':P+[{'text':q}]}]}).encode()
    for m in models:
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',b,{'Content-Type':'application/json','x-goog-api-key':'dummy'}),timeout=70)); return m+'\n'+''.join(p.get('text','') for p in r['candidates'][0]['content']['parts'])
        except Exception as e: print(m,getattr(e,'code',type(e).__name__))
    return 'нет ответа'
M=['gemini-3.6-flash','gemini-3-flash-preview','gemini-3.8-flash','gemini-3.5-flash'] if sys.argv[2]=='1' else ['gemini-3-flash-preview','gemini-3.6-flash','gemini-3.7-flash']
if sys.argv[1]=='n': print(ask([('A','n1.mp3'),('Б','n2.mp3'),('В','n3.mp3')],'Это три пробы рассказчика для смешного короткого мультика (русский, подростки). Сравни строго: где речь самая живая и похожая на настоящего парня-блогера, а где слышен робот или диктор. Для каждого файла: оценка живости 1–10, есть ли акцент, неправильные ударения, лишние прочитанные слова инструкции (с секундами). В конце назови лучший файл одной буквой. Коротко.',M))
else: print(ask([('БОРЯ','bor.mp3'),('ЗОЯ','zoy.mp3'),('ДИРЕКТОР','dir.mp3'),('ТИМ','tim.mp3'),('МАМА','mam.mp3')],'Это реплики героев смешного мультика (русский): Боря хвастун 11 лет, Зоя озорная девочка 10 лет, старый директор, Тим честный мальчик 10 лет, мама. Для каждого: что говорит дословно, живость 1–10, подходит ли голос возрасту, акцент или неверные ударения. Кого обязательно перезаписать? Коротко и строго.',M))
