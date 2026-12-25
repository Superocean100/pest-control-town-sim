#!/bin/sh
# Full bug hunt suite on the local beta. Needs: python3 -m http.server 8000 in the repo root, the local
# multiplayer server (cd server && npx wrangler dev --port 8787, with AUTH_SECRET=localtest in server/.dev.vars),
# and old versions served at localhost:8001/a/ and /b/ for the old-save test.
#   sh tools/tests/run_all.sh <outdir>
cd "$(dirname "$0")"; OUT=${1:-/tmp/bughunt}; mkdir -p "$OUT"; R=$(date +%s)
run(){ n=$1; shift; timeout 1500 node "$@" > "$OUT/$n.json" 2> "$OUT/$n.err"; echo "$n exit $?"; }
# two at a time: this machine has 4 cores and each browser renders in software
( run monkey-desk sp_monkey.js $((R%97+1)) desk 150; run monkey-se sp_monkey.js $((R%89+2)) se 150; run days days.js $((R%83+3)) phoneL 12 4; run stress stress.js 12 3 phoneL 1; run settings settings.js phoneL; run offline offline.js; run pad pad.js; run binds binds.js; run ideas ideas.js; run ideas2 ideas2.js; run coop_ideas coop_ideas.js; run car_ctl car_ctl.js; run wheel wheel.js; run newcars newcars.js; run truckjoin truckjoin.js; run trucklive trucklive.js ) &
( run monkey-phone sp_monkey.js $((R%79+4)) phone 150; run monkey-L sp_monkey.js $((R%73+5)) phoneL 150; run mp1 mp.js 1 coop; run mp2 mp.js 2 coop desk,se; run mp4 mp.js 4 coop desk,phoneL,phone,se; run vs2 mp.js 2 versus; run vs4 mp.js 4 versus; run saves saveload.js; run layout layout.js se "$OUT/lay"; run map map.js; run wide wide.js; run damaged damaged.js; run land2 land2.js seed$((R%50)); run landlong landlong.js seed$((R%47)) ) &
wait
# summary: anything a test noticed, and every page error
python3 - "$OUT" <<'EOF'
import json,sys,glob,os
bad=0
for f in sorted(glob.glob(sys.argv[1]+'/*.json')):
    t=open(f).read().strip().splitlines()
    try: d=json.loads('\n'.join(t)) if t and t[0].startswith('{') and not t[-1].startswith('{') else json.loads(t[-1])
    except Exception: print(os.path.basename(f),'NO RESULT',open(f.replace('.json','.err')).read()[-300:]); bad+=1; continue
    errs=d.get('errs',[]); notes=[n for n in d.get('notes',[]) if not n.startswith(('code ','tap fail','setup ','tabs:','settings pages','service worker','offline','reload ','old save /','old save http','corrupt ','title buttons')) and 'betaMoney(' not in n]
    if os.path.basename(f).startswith('layout'): notes=[]  # layout screenshots are looked at by eye
    print(os.path.basename(f), 'OK' if not errs and not notes else 'CHECK', (notes+errs)[:6]); bad+= bool(errs or notes)
print('problems:',bad)
EOF
