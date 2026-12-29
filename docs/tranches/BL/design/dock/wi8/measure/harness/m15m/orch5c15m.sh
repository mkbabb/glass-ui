#!/usr/bin/env bash
# orch5c15m.sh: MEASURE-15 part M (m13m/orch5c13m.sh with m15m/plant15mm.py and its logs in logs/m15m). orch5c13m.sh <tip|noguard> <reps>: MEASURE-13 part M, m12m/orch5c.sh on the one tree (.s13-tree): ORCH line 5's WebKit leg,
# the resize-mid-morph unfold (m10/ro/roattr10.mjs, webkit-touch) on a BUILD of the tree's ro-loop harness page, read <reps>
# times on its preview (5597) inside one `guarded --exclusive webkit` run. `noguard` applies RU-38's guard removal
# (m15m/plant15mm.py) for the build and reverts it. The page builds into dist-roloop13 (one reused directory, emptied by its
# build); nothing is removed. Out: logs/m15m/roattr-<form>.json; log logs/m15m/orch5c.log.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree
F="$1"; REPS="${2:-12}"; G=~/.claude/guard/guarded; OUT=dist-roloop13; LG="$L/m15m/orch5c.log"
cp "$H/m12m/roloop/vite.roloop.config.ts" "$T/m12m-roloop.config.ts"
if [ "$F" != tip ]; then python3 -I "$H/m15m/plant15mm.py" "$T" "$F" apply >> "$LG" 2>&1 || exit 2; fi
(cd "$T" && $G --light --timeout 10 -- env ROLOOP_OUT="$OUT" node node_modules/vite/bin/vite.js build --config m12m-roloop.config.ts --emptyOutDir --logLevel warn) >> "$LG" 2>&1; brc=$?
if [ "$F" != tip ]; then python3 -I "$H/m15m/plant15mm.py" "$T" "$F" revert >> "$LG" 2>&1; fi
CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$LG" 2>&1 || exit 3
[ $brc = 0 ] || exit $brc
X=(--exclusive webkit); [ "${WK_HELD:-0}" = 1 ] && X=(--cpu-cores 0)
$G "${X[@]}" --timeout 45 -- bash -c '
  cd "$0" && (ROLOOP_OUT="$1" exec node node_modules/vite/bin/vite.js preview --config m12m-roloop.config.ts --host 127.0.0.1 --port 5597 --strictPort) > /dev/null 2>&1 &
  SP=$!; trap "kill $SP 2>/dev/null" EXIT
  for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 http://127.0.0.1:5597/tests-visual/ro-loop/ro-harness.html && break; sleep 0.5; done
  echo "$(date "+%F %T") roattr $2 reps $3 start load $(sysctl -n vm.loadavg)" >> "$4"
  cd "$5" && node m10/ro/roattr10.mjs http://127.0.0.1:5597 "$6" "$3" webkit-touch >> "$4" 2>&1' "$T" "$OUT" "$F" "$REPS" "$LG" "$H" "$L/m15m/roattr-$F.json"
exit $?
