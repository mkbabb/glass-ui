#!/usr/bin/env bash
# chain12.sh: MEASURE-12 part H, the seat's remaining heavy runs one after another (never two at once): waits for the
# running b3 batch to end, then b5 (Chromium) and the owner12w tool tried once on the current build (frames into the
# session's scratch space, not kept), then every WebKit leg in one `guarded --exclusive webkit` run (b4w).
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; G=~/.claude/guard/guarded; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
cd "$H"
while pgrep -f "bash m12/b3.sh chromium" >/dev/null; do sleep 5; done
echo "$(date '+%F %T') b5 chromium start load $(sysctl -n vm.loadavg)" >> "$L/m12-q.log"
$G --timeout 45 --cpu-cores 0 -- bash m12/b5.sh chromium > "$L/m12-b5.chromium.txt" 2>&1
echo "$(date '+%F %T') b5 chromium end rc=$?" >> "$L/m12-q.log"
$G --timeout 15 -- node m12/owner12w.mjs chromium "$W/.m10-tip/wdist-tip" "${OWNER12W_OUT:?}" > "$L/m12-h5-owner12w-try.chromium.txt" 2>&1
echo "$(date '+%F %T') owner12w try rc=$? ; b4w webkit queued load $(sysctl -n vm.loadavg)" >> "$L/m12-q.log"
$G --exclusive webkit --timeout 90 -- bash m12/b4w.sh > "$L/m12-b4w.webkit.txt" 2>&1
echo "$(date '+%F %T') b4w webkit end rc=$?" >> "$L/m12-q.log"
