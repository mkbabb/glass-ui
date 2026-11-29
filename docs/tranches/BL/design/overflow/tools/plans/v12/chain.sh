#!/usr/bin/env bash
# chain.sh [chromium] [webkit]: v12's browser runs one after another, each its own guarded call
# (one heavy run at a time): the probes in Chromium, then in Playwright's WebKit under the
# WebKit lock, on trees/v11's dist-base, dist-v11 and dist-v12 (run.sh). R7-N2's probes run
# first. Logs go to record/inspect/v12/.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
OUT="$OVF/record/inspect/v12"
G=~/.claude/guard/guarded
PROBES=(
  "$OVF/tools/plans/v11/probe-n2d.mjs"
  "$OVF/tools/plans/v11/probe-n2c.mjs"
  "$OVF/tools/plans/v10/probe-n2.mjs"
  "$OVF/tools/plans/v10/probe-n2b.mjs"
  "$OVF/record/inspect/critic-sci7/probe-n2focus.mjs"
  "$OVF/tools/plans/v11/probe-v11.mjs"
  "$OVF/record/inspect/critic-sci4/probe-sci4.mjs"
  "$OVF/tools/plans/v9/probe-v9.mjs"
  "$OVF/record/inspect/critic-sci5/probe-crit5.mjs"
  "$OVF/record/inspect/critic-sci6/probe-crit6.mjs"
  "$OVF/tools/plans/v8/probe.mjs"
)
mkdir -p "$OUT"
cd "$OVF"
for s in ${@:-chromium webkit}; do
  case "$s" in
    chromium) $G --timeout 60 -- "$HERE/run.sh" chromium "$OUT" "${PROBES[@]}" > "$OUT/run.chromium.guard.log" 2>&1; echo "chromium exit $?" ;;
    webkit) $G --exclusive webkit --timeout 80 -- "$HERE/run.sh" webkit "$OUT" "${PROBES[@]}" > "$OUT/run.webkit.guard.log" 2>&1; echo "webkit exit $?" ;;
  esac
done
