"""A second pair of ears: a free listening model hears every clip and says how it sounds. python ear.py <shard> <of>"""
import base64, glob, io, json, os, re, subprocess, sys, time, urllib.request
import numpy as np, soundfile as sf
s, n = int(sys.argv[1]), int(sys.argv[2])
Q = ('Listen to this Thai voice clip. Judge only how it sounds, not the words. Reply with one JSON object and nothing else: '
     '{"gender":"male|female","age":"child|young adult|middle-aged|elderly","emotion":"one or two words","sounds":"laughing, crying, sobbing, panting, sighing, hiccup, shouting, or none",'
     '"delivery":"reading aloud|natural acting","acting":1-10 (1 = flat narrator reading a text, 10 = convincing human actor living the moment),"human":1-10 (1 = clearly a machine, 10 = clearly a real person),"flaw":"any noise, glitch or strange sound, or none"}')
def wav(p):
    w, sr = sf.read(p, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
    import scipy.signal as ss, math
    g = math.gcd(sr, 16000); w = ss.resample_poly(w, 16000 // g, sr // g)[:16000 * 28]; w = w / max(1e-6, np.abs(w).max()) * .9
    b = io.BytesIO(); sf.write(b, w, 16000, format='WAV', subtype='PCM_16'); return base64.b64encode(b.getvalue()).decode()
def ask(p, seed):
    d = dict(messages=[dict(role='user', content=[dict(type='input_audio', input_audio=dict(data=wav(p), format='wav')), dict(type='text', text=Q)])], temperature=.3, seed=seed, max_tokens=160)
    r = urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8080/v1/chat/completions', json.dumps(d).encode(), {'Content-Type': 'application/json'}), timeout=900)
    return json.loads(r.read())['choices'][0]['message']['content']
F = sorted(glob.glob('lab/ear/*')) + sorted(glob.glob('/tmp/real/*.flac'))
F = F[s::n]; os.makedirs('out', exist_ok=True)
for _ in range(240):
    try:
        urllib.request.urlopen('http://127.0.0.1:8080/health', timeout=5).read(); break
    except Exception:
        time.sleep(5)
with open(f'out/ear-{s}.jsonl', 'w', encoding='utf-8') as o:
    for p in F:
        for k in (1, 2):
            t = time.time()
            try:
                a = ask(p, k)
            except Exception as e:
                a = 'ERR ' + str(e)[:200]
            o.write(json.dumps(dict(f=os.path.basename(p), k=k, a=a, t=round(time.time() - t, 1)), ensure_ascii=False) + '\n'); o.flush(); print(os.path.basename(p), a.replace('\n', ' ')[:200], round(time.time() - t, 1), flush=True)
