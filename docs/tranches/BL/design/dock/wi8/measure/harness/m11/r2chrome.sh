#!/usr/bin/env bash
# r2chrome.sh: MEASURE-11 part H, the second resume: every Chromium leg of the eleven sub-cells in ONE guarded run (one
# heavy run at a time). Run as `guarded --timeout 60 -- bash m11/r2chrome.sh`. The tip's build (dist-m10) is served on
# 5591 for the whole run; each plant build (.m10-tip/dist-plant-<plant>, kept for its WebKit leg) on 5592 for its cells;
# the invitation-form builds (wdist-tip, wdist-v1122) from disk through inv11's routes. Log: logs/m11-r2-chromium.txt
# (each reader also writes its own JSON). Steps:
#   1 RU-207 the drawer, RU-228/RU-241 atlas's rail (in place, ride out, host translate) on the tip
#   2 RU-201 the icon seat's band on the tip, and with the cure's form as a candidate (m11/cure-r201.css)
#   3 RU-227 the static paper dock in ink9, at the build's steps and at the current step set equal to hover (8 %)
#   4 RU-218 g6-overflow: the sweep on w-seat and w-fourier-app, the press cell at the widths it finds (tip rows), the
#     fourier theme press there
#   5 the plants: films-held (RU-193) on the films cell with the lift on [data-expanded] alone and with atlas's lift;
#     g6-overflow (RU-218) on the press cell and the theme press; ind-flush (RU-207) on the drawer
#   6 RU-211's pointer-press variant read for cause, RU-239's press-glide variant, RU-240's variants (tip and v11.2.2)
#   7 RU-202 the ground under w-segpair on the build
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.m10-tip"
cd "$H"
say() { echo "== $* $(date '+%T') (load $(sysctl -n vm.loadavg))"; }
(cd "$T" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir dist-m10 --host 127.0.0.1 --port 5591 --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:5591/" && break; sleep 0.5; done
STEPS="${R2_STEPS:-1 2 3 4 5 6 7}"
has() { case " $STEPS " in *" $1 "*) return 0;; esac; return 1; }
if has 1; then
  say "1 drawer and atlas's rail (tip)"
  node m11/cells11.mjs 5591 r2-tip --only drawer,arail11 2>&1 | cut -c1-1200
  node m11/cells11.mjs 5591 r2-tip-noride --only arail11 --q "&ride=0" 2>&1 | cut -c1-1200
  node m11/cells11.mjs 5591 r2-tip-xlate --only arail11 --q "&xlate=1" 2>&1 | cut -c1-1200
fi
if has 2; then
  say "2 the icon seat's band (tip; the cure's form as a candidate)"
  node m11/band11.mjs 5591 r2-tip 2>&1 | cut -c1-600
  node m11/band11.mjs 5591 r2-cand --css m11/cure-r201.css 2>&1 | cut -c1-600
fi
if has 3; then
  say "3 the static paper dock in ink9"
  node m9/ink9.mjs 5591 m11-r2-paper --engine chromium --pages paper --grounds field,flat 2>&1 | tail -4 | cut -c1-400
  node m9/ink9.mjs 5591 m11-r2-paper-c8 --engine chromium --pages paper --grounds field,flat --cstep 8 2>&1 | tail -4 | cut -c1-400
  python3 m11/paper11.py "$L/m9-ink-m11-r2-paper.chromium.json" "$L/m9-ink-m11-r2-paper-c8.chromium.json"
fi
if has 4 || has 5; then
  say "4 g6-overflow's sweep"
  node m11/g6sweep11.mjs 5591 r2-sweep-seat --cell w-seat 2>&1 | cut -c1-300
  node m11/g6sweep11.mjs 5591 r2-sweep-fourier --cell w-fourier-app 2>&1 | cut -c1-300
  CAPS=$(python3 -c "import json; d=json.load(open('$L/m11-g6-r2-sweep-seat.chromium.json')); print(' '.join(str(w['cap']) for w in d.get('widths',[])))")
  FCAPS=$(python3 -c "import json; d=json.load(open('$L/m11-g6-r2-sweep-fourier.chromium.json')); print(','.join(str(w['cap']) for w in d.get('widths',[])))")
  echo "w-seat caps: $CAPS; fourier caps: $FCAPS"
  for c in $CAPS; do python3 -c "
import json; s=json.load(open('scenarios-m9/p9-press-fine.json')); s['name']='p11-press-cap$c'; s['url']=s['url']+'&stagecap=$c'
json.dump(s, open('scenarios-m11/p11-press-cap$c.json','w'))"; done
fi
if has 4; then
  mkdir -p "$R/m11-r2-g6-tip"
  for c in $CAPS; do node probe.mjs "$W" dock-wi8 "scenarios-m11/p11-press-cap$c.json" --port 5591 --engine chromium --out ../rows/m11-r2-g6-tip --no-strip 2>&1 | cut -c1-160; done
  node m9/g6d.mjs ../rows/m11-r2-g6-tip/*.chromium.*.rows.json 2>&1 | cut -c1-400
  [ -n "$FCAPS" ] && node m11/g6sweep11.mjs 5591 r2-theme-tip --mode theme --caps "$FCAPS" 2>&1 | cut -c1-400
fi
if has 5; then
  say "5 the plants"
  bash m11/serve11.sh dist-plant-films-held 5592 -- sh -c 'node m11/cells11.mjs 5592 m11-plant-films-held-exp --only films --q "&lift=expanded" 2>&1 | cut -c1-900; node m11/cells11.mjs 5592 m11-plant-films-held-full --only films 2>&1 | cut -c1-900'
  mkdir -p "$R/m11-plant-g6-overflow-cap"
  bash m11/serve11.sh dist-plant-g6-overflow 5592 -- sh -c "for c in $CAPS; do node probe.mjs '$W' dock-wi8 scenarios-m11/p11-press-cap\$c.json --port 5592 --engine chromium --out ../rows/m11-plant-g6-overflow-cap --no-strip 2>&1 | cut -c1-160; done; node m9/g6d.mjs ../rows/m11-plant-g6-overflow-cap/*.chromium.*.rows.json 2>&1 | cut -c1-400; [ -n '$FCAPS' ] && node m11/g6sweep11.mjs 5592 m11-plant-g6-overflow-theme --mode theme --caps '$FCAPS' 2>&1 | cut -c1-400"
  bash m11/serve11.sh dist-plant-ind-flush 5592 -- sh -c 'node m11/cells11.mjs 5592 m11-plant-ind-flush-drawer --only drawer 2>&1 | cut -c1-600'
fi
if has 6; then
  say "6 the invitation-form cells (tip and v11.2.2)"
  node m11/inv11.mjs chromium "tip=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122" ../logs/m11-h-inv-r2.chromium.json --only pressglide,pressmenu,rmvar 2>&1 | cut -c1-1600
fi
if has 7; then
  say "7 the ground under w-segpair (build)"
  node m11/ground11.mjs 5591 r2-build --engine chromium 2>&1 | cut -c1-300
fi
say "done"
