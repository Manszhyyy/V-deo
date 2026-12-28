"""Бесплатные серверы Hugging Face (gradio): call(host, endpoint, [данные]) → ответ; get(url, файл)"""
import json,urllib.request,urllib.error,uuid,os
UA={'User-Agent':'curl/8'}
def call(h,ep,data,tm=100):
    b=f'https://{h}.hf.space/gradio_api/call/{ep}'
    e=json.load(urllib.request.urlopen(urllib.request.Request(b,json.dumps({'data':data}).encode(),{**UA,'Content-Type':'application/json'}),timeout=30))['event_id']; ev=''
    for l in urllib.request.urlopen(urllib.request.Request(b+'/'+e,headers=UA),timeout=tm):
        l=l.decode().strip()
        if l.startswith('event:'): ev=l[6:].strip()
        if l.startswith('data:') and ev in('complete','error'): 
            if ev=='error': raise RuntimeError('сервер: '+l[:300])
            return json.loads(l[5:])
def up(h,f):
    B=uuid.uuid4().hex; d=(f'--{B}\r\nContent-Disposition: form-data; name="files"; filename="{os.path.basename(f)}"\r\nContent-Type: image/jpeg\r\n\r\n').encode()+open(f,'rb').read()+f'\r\n--{B}--\r\n'.encode()
    p=json.load(urllib.request.urlopen(urllib.request.Request(f'https://{h}.hf.space/gradio_api/upload',d,{**UA,'Content-Type':'multipart/form-data; boundary='+B}),timeout=40))[0]
    return {'path':p,'meta':{'_type':'gradio.FileData'}}
def find(o):
    if isinstance(o,dict):
        if o.get('url'): return o['url']
        for v in o.values():
            r=find(v)
            if r: return r
    if isinstance(o,list):
        for v in o:
            r=find(v)
            if r: return r
def get(u,f): open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()); return os.path.getsize(f)
