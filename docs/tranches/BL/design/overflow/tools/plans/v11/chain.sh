#!/usr/bin/env bash
# chain.sh [chromium] [check] [webkit]: the round's browser runs one after another, each its
# own guarded call (one heavy run at a time): the probes in Chromium, check-overflow.mjs, and
# the probes in Playwright's WebKit under the WebKit lock. Logs go to record/inspect/v11/.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
OUT="$OVF/record/inspect/v11"
G=~/.claude/guard/guarded
PROBES=(
  "$HERE/probe-n2c.mjs"
  "$HERE/probe-v11.mjs"
  "$OVF/record/inspect/critic-sci4/probe-sci4.mjs"
  "$OVF/tools/plans/v9/probe-v9.mjs"
  "$OVF/record/inspect/critic-sci5/probe-crit5.mjs"
  "$OVF/record/inspect/critic-sci6/probe-crit6.mjs"
  "$OVF/tools/plans/v10/probe-n2.mjs"
  "$OVF/tools/plans/v10/probe-n2b.mjs"
  "$OVF/tools/plans/v8/probe.mjs"
)
cd "$OVF"
for step in "${@:-chromium check webkit}"; do
  for s in $step; do
    case "$s" in
      chromium) $G --timeout 75 -- "$HERE/run.sh" chromium "$OUT" "${PROBES[@]}" > "$OUT/run.chromium.guard.log" 2>&1; echo "chromium exit $?" ;;
      check) $G --timeout 40 -- "$HERE/run-check.sh" "$OUT" chromium > "$OUT/run-check.guard.log" 2>&1; echo "check exit $?" ;;
      webkit) $G --exclusive webkit --timeout 75 -- "$HERE/run.sh" webkit "$OUT" "${PROBES[@]}" > "$OUT/run.webkit.guard.log" 2>&1; echo "webkit exit $?" ;;
    esac
  done
done
