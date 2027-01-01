"""Make spoken lines for the game with VoxCPM2 / MaFaiTTS on a plain CPU runner: python run.py <shard> <of>"""
import inspect, json, os, random, sys, time, traceback
import numpy as np, soundfile as sf, torch
from voxcpm import VoxCPM
import voxcpm.model.voxcpm2 as v2

# bfloat16 is emulated (5x slower) on runners whose CPU has no bf16 instructions
fast = any(k in open('/proc/cpuinfo').read() for k in ('avx512_bf16', 'amx_bf16', 'avx_vnni_int8'))
if not fast:
    v2.pick_runtime_dtype = lambda device, dtype: 'float32'
print('cpu bf16:', fast, open('/proc/cpuinfo').read().split('model name')[1].split('\n')[0], flush=True)

s, n = int(sys.argv[1]), int(sys.argv[2])
torch.set_num_threads(os.cpu_count())
J = json.load(open('lab/jobs.json', encoding='utf-8'))
groups = {}
for j in J:
    groups.setdefault(j.get('group') or j['id'], []).append(j)
size = lambda g: sum(len(j['text']) + 25 for j in groups[g])
# each runner loads one model only: split the runners between models by amount of work
models = sorted({j['model'] for j in J})
work = {m: sum(size(g) for g in groups if groups[g][0]['model'] == m) for m in models}
left, seats = n, {}
for i, m in enumerate(models):
    k = left if i == len(models) - 1 else max(1, min(left - (len(models) - 1 - i), round(n * work[m] / sum(work.values()))))
    seats[m] = range(n - left, n - left + k); left -= k
load = [0] * n
own, others = [], []
for g in sorted(groups, key=lambda g: (-size(g), g)):
    k = min(seats[groups[g][0]['model']], key=lambda k: load[k]); load[k] += size(g)
    (own if k == s else others).append(g)
model = next(m for m in models if s in seats[m])
own.sort(key=lambda g: (groups[g][0].get('take', 0), g))
others = [g for g in others if groups[g][0]['model'] == model]; random.Random(s).shuffle(others)  # fast machines help the slow ones
mine = [j for g in own + others for j in sorted(groups[g], key=lambda j: j.get('order', 0))]
os.makedirs('out', exist_ok=True)
log = open(f'out/log-{s}.jsonl', 'w', encoding='utf-8')
cur, tts = None, None
T0, LIMIT = time.time(), float(os.environ.get('LIMIT', 1e9))  # slow machines stop early, other takes cover the line
for j in mine:
    if time.time() - T0 > LIMIT:
        print('time is up', flush=True); break
    f = f"out/{j['id']}.flac"
    if os.path.exists(f):
        continue
    if j['model'] != cur:
        tts = None
        t = time.time(); tts = VoxCPM.from_pretrained(j['model'], load_denoiser=False, optimize=False, device='cpu'); cur = j['model']
        print('loaded', cur, round(time.time() - t), 's', flush=True)
    try:
        t = time.time()
        text = f"({j['how']}){j['text']}" if j.get('how') else j['text']
        kw = dict(text=text, cfg_value=j.get('cfg', 2.0), inference_timesteps=j.get('steps', 10), seed=j.get('seed', 1), max_len=j.get('max_len', 400))
        if j.get('ref'):
            r = j['ref'] if os.path.exists(j['ref']) else f"out/{j['ref']}.flac"
            kw['reference_wav_path'] = r
        seed = kw['seed']; random.seed(seed); np.random.seed(seed); torch.manual_seed(seed)
        ok = set(inspect.signature(getattr(tts, '_generate', tts.generate)).parameters)
        kw = {k: v for k, v in kw.items() if k in ok}
        w = np.asarray(tts.generate(**kw), dtype=np.float32).reshape(-1); sr = tts.tts_model.sample_rate
        sf.write(f, w, sr, subtype='PCM_16')
        o = dict(id=j['id'], sec=round(len(w) / sr, 2), took=round(time.time() - t, 1), sr=sr)
    except Exception as e:
        traceback.print_exc(); o = dict(id=j['id'], err=str(e)[:300])
    print(o, flush=True); log.write(json.dumps(o, ensure_ascii=False) + '\n'); log.flush()
