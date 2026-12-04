#!/usr/bin/env bash
# run4.sh <engine> <out-name> <cells> [widths] [schemes]: one probe invocation under the guard (round 2's
# re-deployed critic seat). WebKit takes --exclusive webkit. One browser per run; the probe closes each
# page, context and the browser in finally. Readings in readings/critic-r2/.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/tools/critic-r2
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/readings/critic-r2
export TREE="${TREE:-critic-r2}" BASE="${BASE:-critic-r2b}"
ex=(); [ "$1" = webkit ] && ex=(--exclusive webkit)
echo "== $(date +%H:%M:%S) $1 $2 $3 TREE=$TREE BASE=$BASE IDENT_Q=${IDENT_Q:-} PHASES_EXTRA=${PHASES_EXTRA:-} RM_EXTRA=${RM_EXTRA:-}" >> "$R/run4.log"
set +e
~/.claude/guard/guarded --timeout "${MIN:-20}" ${ex[@]+"${ex[@]}"} -- node "$C/probe.mjs" "$1" "$R/$2" "$3" "${4:-390,1440}" "${5:-light,dark}" > "$R/${2%.json}.log" 2>&1
rc=$?
echo "   rc=$rc $(date +%H:%M:%S)" >> "$R/run4.log"
exit $rc
