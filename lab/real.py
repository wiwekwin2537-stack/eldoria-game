"""Nine clips of real Thai actors (THAI-SER corpus, VISTEC/AIResearch, CC BY-SA 4.0) only to calibrate the listening model; they are not kept."""
import json, os, sys
sys.path.insert(0, 'lab')
from rzip import openzip
os.makedirs('/tmp/real', exist_ok=True)
z = openzip('https://github.com/vistec-AI/dataset-releases/releases/download/v1/studio1-10.zip'); N = {os.path.basename(x): x for x in z.namelist()}
for i, k in enumerate(json.load(open('lab/real.json'))):
    open(f'/tmp/real/REAL{i}.flac', 'wb').write(z.read(N[k]))
print(len(os.listdir('/tmp/real')))
