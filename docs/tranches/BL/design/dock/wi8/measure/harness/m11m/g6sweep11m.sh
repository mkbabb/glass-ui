#!/usr/bin/env bash
# g6sweep11m.sh <port> <tag> <engine>: MEASURE-11 part M, G-6's press clause at a 1 to 8 px overflow (RU-218), r2chrome.sh's
# step 4 on the one build: the sweep on w-seat and w-fourier-app finds the widths where the run fits and overflows its port;
# the press cell (p9-press-fine with the cap) and the keyboard cell (p4-hover-key with the cap) are read there, rows to
# rows/m11m-g6/, judged by m9/g6d.mjs and m7/g6c.mjs; fourier's theme press at fourier's widths. Run inside a guarded run.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
PORT="$1"; TAG="$2"; E="$3"; cd "$H"
node m11/g6sweep11.mjs "$PORT" "$TAG-sweep-seat" --engine "$E" --cell w-seat 2>&1 | cut -c1-300
node m11/g6sweep11.mjs "$PORT" "$TAG-sweep-fourier" --engine "$E" --cell w-fourier-app 2>&1 | cut -c1-300
CAPS=$(python3 -c "import json; d=json.load(open('$L/m11-g6-$TAG-sweep-seat.$E.json')); print(' '.join(str(w['cap']) for w in d.get('widths',[])))")
FCAPS=$(python3 -c "import json; d=json.load(open('$L/m11-g6-$TAG-sweep-fourier.$E.json')); print(','.join(str(w['cap']) for w in d.get('widths',[])))")
echo "w-seat caps: $CAPS; fourier caps: $FCAPS"
mkdir -p scenarios-m11m "$R/m11m-g6"; rm -f "$R/m11m-g6"/*.$E.*
for c in $CAPS; do python3 -c "
import json
for src, nm in (('scenarios-m9/p9-press-fine.json', 'p11m-press-cap$c'), ('scenarios-m7/p4-hover-key.json', 'p11m-key-cap$c')):
    import os
    if not os.path.exists(src):
        for d in ('scenarios-m10','scenarios-m9','scenarios-m7','scenarios-m6','scenarios-m5','scenarios-m3'):
            if os.path.exists(d+'/'+os.path.basename(src)): src = d+'/'+os.path.basename(src); break
    s = json.load(open(src)); s['name'] = nm; s['url'] = s['url'] + '&stagecap=$c'
    json.dump(s, open('scenarios-m11m/' + nm + '.json', 'w'))"
  node probe.mjs "$W" dock-wi8 "scenarios-m11m/p11m-press-cap$c.json" --port "$PORT" --engine "$E" --out ../rows/m11m-g6 --no-strip 2>&1 | cut -c1-160
  node probe.mjs "$W" dock-wi8 "scenarios-m11m/p11m-key-cap$c.json" --port "$PORT" --engine "$E" --out ../rows/m11m-g6 --no-strip 2>&1 | cut -c1-160
done
ls "$R/m11m-g6"/p11m-press-*.$E.*.rows.json >/dev/null 2>&1 && { echo "== g6d (the press)"; node m9/g6d.mjs "$R/m11m-g6"/p11m-press-*.$E.*.rows.json 2>&1 | cut -c1-400; }
ls "$R/m11m-g6"/p11m-key-*.$E.*.rows.json >/dev/null 2>&1 && { echo "== g6c (the keyboard)"; node m7/g6c.mjs "$R/m11m-g6"/p11m-key-*.$E.*.rows.json 2>&1 | cut -c1-400; }
[ -n "$FCAPS" ] && node m11/g6sweep11.mjs "$PORT" "$TAG-theme" --engine "$E" --mode theme --caps "$FCAPS" 2>&1 | cut -c1-400
gzip -f "$R/m11m-g6"/*.$E.*.rows.json 2>/dev/null; true
