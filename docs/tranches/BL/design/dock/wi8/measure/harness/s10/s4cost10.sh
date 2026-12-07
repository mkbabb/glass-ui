#!/usr/bin/env bash
# s4cost10.sh: S4's reading (RU-128, RU-130, RU-123). On S4's build (5591): cells10 xfout, fit7, and cost10 on the GPU lane
# (`--cpu-cores 0`, ANGLE Metal, the renderer string in its log). Then RU-54's fit memory removed (m10/plant10.py
# fitmem-out) built to dist-plant (5592) and read the same way; hard7sum10 on both; dist-plant deleted after.
set -u; cd "$(dirname "$0")/.."; G=~/.claude/guard/guarded; L=../logs; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
export CLEAN_REF=468afd969
q() { echo "$(date '+%F %T') s4cost10 $1 load $(sysctl -n vm.loadavg)" >> $L/s10-q.log; }
[ "${SKIP_CELLS:-}" ] || bash s10/cells10s.sh s4 chromium cells:xfout fit || exit $?
q "cost tip start"; $G --cpu-cores 0 --timeout 30 -- node m10/cost10.mjs 5591 s10-s4 --cells w-pill,w-flow,w-ctl,w-seat > $L/s10-s4-cost.txt 2>&1; rc=$?; q "cost tip rc=$rc"; [ $rc = 75 ] && exit 75
bash m10/buildplant10.sh fitmem-out || { echo "buildplant rc=$?"; exit 2; }
bash m10/serve10.sh pprev start
q "cost fitmem-out start"; $G --cpu-cores 0 --timeout 30 -- node m10/cost10.mjs 5592 s10-s4-fitmem-out --cells w-pill,w-flow,w-ctl,w-seat > $L/s10-s4-fitmem-out-cost.txt 2>&1; rc=$?; q "cost fitmem-out rc=$rc"
q "fit7 fitmem-out start"; $G --timeout 20 -- node m7/fit7.mjs 5592 s10-s4-fitmem-out --engine chromium > $L/s10-s4-fitmem-out-fit.chromium.txt 2>&1; q "fit7 fitmem-out rc=$?"
bash m10/serve10.sh pprev stop
rm -rf "$T/dist-plant"; echo "$(date '+%F %T') s4cost10: removed dist-plant (fitmem-out) after its cells" >> $L/m10-disk.log
node m10/hard7sum10.mjs s10-s4 s10-s4-fitmem-out > $L/s10-s4-hard7.txt 2>&1
echo done
