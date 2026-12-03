"""Generate vertical (9:16) images with Gemini. Key from GEMINI_API_KEY.
Run: python tools/img_gemini.py MODEL shots.json [id ...]   → img/<id>.jpg   (shots.json: [{"id": ..., "prompt": ...}])"""
import base64, io, json, os, sys, urllib.request
from PIL import Image
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL, SHOTS = sys.argv[1], json.load(open(sys.argv[2], encoding='utf-8')); only = set(sys.argv[3:])
STYLE = ' Photorealistic commercial food/lifestyle photography, shot on a full-frame camera, shallow depth of field, warm cinematic light, rich contrast. Vertical 9:16. No text, no letters, no logos, no watermarks.'
for s in SHOTS:
    if only and s['id'] not in only: continue
    body = {'contents': [{'parts': [{'text': s['prompt'] + STYLE}]}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '9:16'}}}
    req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(body).encode(),
                                 headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ['GEMINI_API_KEY']})
    try: d = json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e: print(s['id'], 'HTTP', e.code, e.read()[:300]); continue
    parts = [p for p in d['candidates'][0]['content']['parts'] if 'inlineData' in p]
    if not parts: print(s['id'], 'no image', str(d)[:300]); continue
    im = Image.open(io.BytesIO(base64.b64decode(parts[0]['inlineData']['data']))).convert('RGB')
    im.save(os.path.join(HERE, 'img', s['id'] + '.jpg'), quality=92); print(s['id'], im.size)
