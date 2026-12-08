#!/usr/bin/env bash
# wkbatch11r2.sh: MEASURE-11 part H, the second resume: every WebKit leg of the eleven sub-cells in ONE
# `guarded --exclusive webkit` run (WebKit 2287, one lock for the batch). Needs the tip's preview (m10/serve10.sh prev,
# 5591) and the dev server (m10/serve10.sh plant, 5594) up before it starts; the plant builds are served on 5592 inside.
# Then the three plant builds are deleted (logs/m11-disk.log). Log: logs/m11-wkbatch-r2.txt.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; R="$H/../rows"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.m10-tip"; G=~/.claude/guard/guarded
log="$L/m11-wkbatch-r2.txt"; CAP="${G6CAP:-327}"
cat > "$L/.m11-wkbatch-r2.sh" <<INNER
set -u
cd "$H"
say() { echo "== \$* \$(date '+%T') (load \$(sysctl -n vm.loadavg))"; }
say "1 drawer and atlas's rail (tip)"
node m11/cells11.mjs 5591 r2-tip --engine webkit --only drawer,arail11 2>&1 | cut -c1-1300
node m11/cells11.mjs 5591 r2-tip-noride --engine webkit --only arail11 --q "&ride=0" 2>&1 | cut -c1-1300
node m11/cells11.mjs 5591 r2-tip-xlate --engine webkit --only arail11 --q "&xlate=1" 2>&1 | cut -c1-1300
say "3 the static paper dock in ink9"
node m9/ink9.mjs 5591 m11-r2-paper --engine webkit --pages paper --grounds field,flat 2>&1 | tail -3 | cut -c1-400
node m9/ink9.mjs 5591 m11-r2-paper-c8 --engine webkit --pages paper --grounds field,flat --cstep 8 2>&1 | tail -3 | cut -c1-400
python3 m11/paper11.py ../logs/m9-ink-m11-r2-paper.webkit.json ../logs/m9-ink-m11-r2-paper-c8.webkit.json
say "4 g6-overflow's press cell at cap $CAP (printed beside: G-6's press clause is Chromium's)"
mkdir -p ../rows/m11-r2-g6-tip ../rows/m11-plant-g6-overflow-cap
node probe.mjs "$W" dock-wi8 scenarios-m11/p11-press-cap$CAP.json --port 5591 --engine webkit --out ../rows/m11-r2-g6-tip --no-strip 2>&1 | cut -c1-160
node m9/g6d.mjs ../rows/m11-r2-g6-tip/*.webkit.*.rows.json 2>&1 | cut -c1-400
bash m11/serve11.sh dist-plant-g6-overflow 5592 -- sh -c "node probe.mjs '$W' dock-wi8 scenarios-m11/p11-press-cap$CAP.json --port 5592 --engine webkit --out ../rows/m11-plant-g6-overflow-cap --no-strip 2>&1 | cut -c1-160; node m9/g6d.mjs ../rows/m11-plant-g6-overflow-cap/*.webkit.*.rows.json 2>&1 | cut -c1-400"
mkdir -p ../rows/m11-r2-g6key-tip ../rows/m11-plant-g6-overflow-key
node probe.mjs "$W" dock-wi8 scenarios-m11/p11-key-cap$CAP.json --port 5591 --engine webkit --out ../rows/m11-r2-g6key-tip --no-strip 2>&1 | cut -c1-120
node m7/g6c.mjs ../rows/m11-r2-g6key-tip/*.webkit.*.rows.json 2>&1 | cut -c1-400
bash m11/serve11.sh dist-plant-g6-overflow 5592 -- sh -c "node probe.mjs '$W' dock-wi8 scenarios-m11/p11-key-cap$CAP.json --port 5592 --engine webkit --out ../rows/m11-plant-g6-overflow-key --no-strip 2>&1 | cut -c1-120; node m7/g6c.mjs ../rows/m11-plant-g6-overflow-key/*.webkit.*.rows.json 2>&1 | cut -c1-400"
say "5 the plants"
bash m11/serve11.sh dist-plant-films-held 5592 -- sh -c 'node m11/cells11.mjs 5592 m11-plant-films-held-exp --engine webkit --only films --q "&lift=expanded" 2>&1 | cut -c1-900; node m11/cells11.mjs 5592 m11-plant-films-held-full --engine webkit --only films 2>&1 | cut -c1-900'
bash m11/serve11.sh dist-plant-ind-flush 5592 -- sh -c 'node m11/cells11.mjs 5592 m11-plant-ind-flush-drawer --engine webkit --only drawer 2>&1 | cut -c1-600'
say "6 the invitation-form cells (tip and v11.2.2)"
node m11/inv11.mjs webkit "tip=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122" ../logs/m11-h-inv-r2.webkit.json --only pressglide,pressmenu,rmvar 2>&1 | cut -c1-1600
say "7 the ground under w-segpair (dev server and build)"
node m11/ground11.mjs 5594 r2-dev --engine webkit 2>&1 | cut -c1-300
node m11/ground11.mjs 5591 r2-build --engine webkit 2>&1 | cut -c1-300
say "done"
INNER
echo "== wkbatch11r2 $(date '+%F %T') (load $(sysctl -n vm.loadavg))" > "$log"
(cd "$H" && $G --exclusive webkit --timeout 90 -- bash "$L/.m11-wkbatch-r2.sh") >> "$log" 2>&1
echo "webkit rc=$? $(date '+%F %T')" >> "$log"
for P in films-held g6-overflow ind-flush; do
  gzip -f "$R/m11-plant-$P"*/*.rows.json 2>/dev/null; rm -rf "$T/dist-plant-$P"; echo "$(date '+%F %T') dist-plant-$P deleted after its WebKit leg (the second resume)" >> "$L/m11-disk.log"
done
gzip -f "$R/m11-r2-g6-tip"/*.rows.json "$R/m11-r2-g6key-tip"/*.rows.json 2>/dev/null
rm -f "$L/.m11-wkbatch-r2.sh"
