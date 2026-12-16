#!/usr/bin/env bash
# b4.sh <engine>: MEASURE-12 part S, S4's cells on S4's build (.s12-tree), run INSIDE one guarded run (WebKit:
# --exclusive webkit, 2287): cellsw12's edge (RU-254 with RU-311's forms) and asa (RU-307) on the invitation-form page;
# `release-11-1-1-reduce.spec.ts:443` on the tree's dev server (RU-283: chromium-phone and chromium-desktop, or
# webkit-desktop); corner12's cells on the measure page (the corners by VEHICLES §1.2). Logs logs/s12/<lab>-*.<engine>.*.
set -u
E="$1"; H="${S12_H:-}"; [ -n "$H" ] || H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/s12"
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="${S12_TREE:-$W/.s12-tree}"; LAB="${S12_LAB:-s4}"; cd "$H"
echo "== $(date '+%F %T') $LAB b4 $E load $(sysctl -n vm.loadavg)" | tee -a "$L/q.log"
node m12/cellsw12.mjs "$E" "$LAB=$T/wdist-tip" "$L/$LAB-cellsw.$E.json" --only edge,asa > "$L/$LAB-cellsw.$E.txt" 2>&1
PR=$([ "$E" = webkit ] && echo "--project=webkit-desktop" || echo "--project=chromium-phone --project=chromium-desktop")
S12_TREE="$T" bash s12/dserve.sh 5616 -- bash -c "cd $T && GLASS_UI_DEMO_URL=http://127.0.0.1:5616 node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-1-1.config.ts tests-visual/release-11-1-1-reduce.spec.ts:443 $PR --workers=1 --retries=0 --reporter=list --output=$T/.pw-out-s12; rm -rf $T/.pw-out-s12" > "$L/$LAB-443.$E.txt" 2>&1
bash m12/serve12.sh "$T" dist-tip 5592 -- node m12/corner12.mjs 5592 5592 $LAB --engine $E --only w-twoline,w-transport-coarse,w-speedtest,w-tallrow > "$L/$LAB-corner.$E.txt" 2>&1
echo "== $(date '+%F %T') $LAB b4 $E done" | tee -a "$L/q.log"
