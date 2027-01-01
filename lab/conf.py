"""Thai lines with Confucius4-TTS on a CPU runner. The feeling comes from one clip (emo), the voice from another (ref).
python conf.py <shard> <of>   (run from the Confucius4-TTS folder, LAB=<path of the lab checkout>)"""
import json, os, random, sys, time, traceback
import numpy as np, soundfile as sf, torch
sys.path.insert(0, '.')
from confuciustts.cli.inference import ConfuciusTTS
from confuciustts.utils.audio_post import cross_fade_concat

s, n = int(sys.argv[1]), int(sys.argv[2])
L = os.environ['LAB']
torch.set_num_threads(os.cpu_count())
J = json.load(open(f'{L}/lab/conf_jobs.json', encoding='utf-8'))
J = sorted(J, key=lambda j: -len(j['text']))[s::n]
os.makedirs(f'{L}/out', exist_ok=True)
log = open(f'{L}/out/log-conf-{s}.jsonl', 'w', encoding='utf-8')
if not J:
    sys.exit()
t = time.time(); m = ConfuciusTTS(config_path='config/inference_config.yaml', device='cpu'); print('loaded', round(time.time() - t), 's', flush=True)
path = lambda r: f'{L}/{r}' if os.path.exists(f'{L}/{r}') else f'{L}/out/{r}.flac'

@torch.no_grad()
def speak(j):
    e16, _ = m._load_prompt(path(j.get('emo') or j['ref'])); r16, rt = m._load_prompt(path(j['ref']))
    sem = m._extract_semantic(e16); sty = m._extract_style(r16); mel = m._ref_mel(rt)
    seg = j.get('segs') or m.normalizer.segment_text(j['text'], tokenize_fn=m.tokenizer.tokenize, language=j.get('lang', 'th'), max_tokens=j.get('max_tokens', 80)) or [j['text']]
    out = []
    for q in seg:
        a = m._synth_segment(q, j.get('lang', 'th'), sem, sty, mel, j.get('temp', .8), j.get('top_p', .8), j.get('top_k', 30), j.get('beams', 3), 10.0, 1520, j.get('steps', 25), .7, False)
        out.append(a.unsqueeze(0) if a.dim() == 1 else a)
    return cross_fade_concat(out, m.sample_rate, silence_duration=j.get('gap', .3)).reshape(-1).numpy()

for j in J:
    f = f"{L}/out/{j['id']}.flac"
    try:
        sd = j.get('seed', 1); random.seed(sd); np.random.seed(sd); torch.manual_seed(sd); t = time.time()
        w = speak(j); sf.write(f, np.clip(w, -1, 1), m.sample_rate, subtype='PCM_16')
        o = dict(id=j['id'], sec=round(len(w) / m.sample_rate, 2), took=round(time.time() - t, 1), sr=m.sample_rate)
    except Exception as e:
        traceback.print_exc(); o = dict(id=j['id'], err=str(e)[:300])
    print(o, flush=True); log.write(json.dumps(o, ensure_ascii=False) + '\n'); log.flush()
