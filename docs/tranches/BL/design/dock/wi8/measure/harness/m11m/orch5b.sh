#!/usr/bin/env bash
# orch5b.sh <tip|noguard> <reps>: MEASURE-11 part M, ORCH line 5's WebKit leg as RU-197 as amended reads it: ro-loop.spec.ts's
# resize-mid-morph unfold (m10/ro/roattr10.mjs, webkit-touch) on a BUILD of the tree's ro-loop harness page, not the dev
# server. `tip` builds .m10-tip as it stands into dist-roloop; `noguard` applies RU-38's guard removal (m11m/plant11m.py
# noguard), builds into dist-roloop-noguard, reverts and checks the tree clean. The build is served by vite preview on
# 5597 inside one `guarded --exclusive webkit` run, read <reps> times, then the server stops and the build is deleted.
# Out: logs/m11m-roattr-<form>.json; log logs/m11m-orch5.log; disk lines in logs/m10-disk.log.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
F="$1"; REPS="${2:-12}"; G=~/.claude/guard/guarded
OUT=dist-roloop; [ "$F" = tip ] || OUT="dist-roloop-$F"
cp "$H/m11m/roloop/vite.roloop.config.ts" "$T/m11m-roloop.config.ts"
if [ "$F" != tip ]; then python3 "$H/m11m/plant11m.py" "$T" "$F" apply || exit 2; fi
(cd "$T" && $G --light --timeout 10 -- env ROLOOP_OUT="$OUT" node node_modules/vite/bin/vite.js build --config m11m-roloop.config.ts --logLevel warn) >> "$L/m11m-orch5.log" 2>&1; brc=$?
if [ "$F" != tip ]; then python3 "$H/m11m/plant11m.py" "$T" "$F" revert; fi
python3 "$H/pm/clean.py" "$T" >> "$L/m11m-orch5.log" 2>&1 || exit 3
echo "$(date '+%F %T') m11m: $T/$OUT built for ORCH line 5 ($F) rc=$brc" >> "$L/m10-disk.log"
[ $brc = 0 ] || { rm -rf "${T:?}/$OUT"; exit $brc; }
$G --exclusive webkit --timeout 45 -- bash "$H/m11m/roloop/read.sh" "$T" "$OUT" "$F" "$REPS"
rc=$?
rm -rf "${T:?}/$OUT" "$T/m11m-roloop.config.ts"
echo "$(date '+%F %T') m11m: removed $T/$OUT after ORCH line 5's $F reps" >> "$L/m10-disk.log"
exit $rc
