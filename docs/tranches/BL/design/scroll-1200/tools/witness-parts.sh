#!/usr/bin/env bash
# witness-parts.sh <engine> <label>: the whole witness in short runs, one browser each, joined into
# readings/<label>-<engine>.json and .log. WebKit runs take the machine's one WebKit lock run by run.
set -euo pipefail
cd "$(dirname "$0")/.."; E=$1; L=$2; X=(); [ "$E" = webkit ] && X=(--exclusive webkit)
: > "readings/$L-$E.log"
for c in sites,rules,bar fade,quiet strip; do
    ~/.claude/guard/guarded ${X[@]+"${X[@]}"} --timeout 10 -- node tools/witness.mjs --engine "$E" --dist "trees/dist-$L" --cells "$c" --label "$L" >> "readings/$L-$E.log" 2>&1 || true
    mv "readings/$L-$E.json" "readings/.$L-$E-${c%%,*}.json"
done
python3 - "$E" "$L" <<'PY'
import json,sys,os
e,l=sys.argv[1:]; o=None
for c in ("sites","fade","strip"):
    p=f"readings/.{l}-{e}-{c}.json"; d=json.load(open(p)); os.remove(p)
    if o: o["cells"].update(d["cells"])
    else: o=d
json.dump(o,open(f"readings/{l}-{e}.json","w"),indent=1)
r=[k for k,v in o["cells"].items() if not v["green"]]; print(l,e,o["version"],len(o["cells"])-len(r),"green",len(r),"red",r[:20])
PY
