"""Пробы голоса: python tools/proba.py ИМЯ МОДЕЛЬ ГОЛОС [стиль] → golosa/ИМЯ.wav. Модель с native-audio идёт через Live API."""
import asyncio, base64, io, json, os, sys, urllib.request, numpy as np, soundfile as sf
N, M, V = sys.argv[1:4]; ST = sys.argv[4] if len(sys.argv) > 4 else ''; K = os.environ.get('GEMINI_API_KEY', 'dummy'); TX = open('golosa/text.txt').read().strip(); H = 'generativelanguage.googleapis.com'
def save(x): sf.write(f'golosa/{N}.wav', x, 24000); print(N, M, V, round(len(x) / 24000, 1))
if 'native-audio' in M:
    import websockets
    async def go():
        async with websockets.connect(f'wss://{H}/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent', additional_headers={'x-goog-api-key': K}, max_size=None) as ws:
            await ws.send(json.dumps({'setup': {'model': f'models/{M}', 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': V}}}}, 'systemInstruction': {'parts': [{'text': 'Ты профессиональный актёр озвучки. Тебе присылают текст на русском. Прочитай его вслух ДОСЛОВНО, ни слова не добавляй и не меняй, ничего не отвечай от себя. ' + ST}]}}})); await ws.recv()
            await ws.send(json.dumps({'clientContent': {'turns': [{'role': 'user', 'parts': [{'text': TX}]}], 'turnComplete': True}})); pcm = bytearray()
            while True:
                sc = json.loads(await ws.recv()).get('serverContent', {})
                for p in sc.get('modelTurn', {}).get('parts', []):
                    if 'inlineData' in p: pcm += base64.b64decode(p['inlineData']['data'])
                if sc.get('turnComplete'): break
            save(np.frombuffer(bytes(pcm), '<i2') / 32768)
    asyncio.run(asyncio.wait_for(go(), 80))
else:
    b = {'contents': [{'parts': [{'text': (ST + '\n\n' if ST else '') + TX}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': V}}}}}
    r = urllib.request.Request(f'https://{H}/v1beta/models/{M}:generateContent', json.dumps(b).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': K})
    try: raw = base64.b64decode(json.load(urllib.request.urlopen(r, timeout=90))['candidates'][0]['content']['parts'][0]['inlineData']['data'])
    except urllib.error.HTTPError as e: print(N, M, V, 'ОШИБКА', e.code, e.read()[:160]); sys.exit()
    save(sf.read(io.BytesIO(raw))[0] if raw[:4] == b'RIFF' else np.frombuffer(raw, '<i2') / 32768)
