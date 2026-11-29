#!/usr/bin/env bash
# chain.sh [chromium] [webkit]: the critic's browser runs one after another, each its own
# guarded call: the probes in Chromium, then in Playwright's WebKit under the WebKit lock, on
# trees/critic-sci-h's dist-base, dist-v11 and dist-v12 (run.sh). Logs go to this folder.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
G=~/.claude/guard/guarded
PROBES=(
  "$HERE/probe-crit8.mjs"
  "$OVF/record/inspect/critic-sci7/probe-crit7.mjs"
  "$OVF/tools/plans/v10/probe-n2.mjs"
  "$OVF/tools/plans/v10/probe-n2b.mjs"
  "$OVF/tools/plans/v11/probe-n2d.mjs"
  "$OVF/record/inspect/critic-sci7/probe-n2focus.mjs"
  "$OVF/record/inspect/critic-sci4/probe-sci4.mjs"
  "$OVF/tools/plans/v11/probe-v11.mjs"
  "$OVF/record/inspect/critic-sci6/probe-crit6.mjs"
  "$OVF/tools/plans/v9/probe-v9.mjs"
)
cd "$HERE"
for s in ${@:-chromium webkit}; do
  case "$s" in
    chromium) $G --timeout 40 -- "$HERE/run.sh" chromium "$HERE" "${PROBES[@]}" > "$HERE/run.chromium.guard.log" 2>&1; echo "chromium exit $?" ;;
    webkit) $G --exclusive webkit --timeout 60 -- "$HERE/run.sh" webkit "$HERE" "${PROBES[@]}" > "$HERE/run.webkit.guard.log" 2>&1; echo "webkit exit $?" ;;
  esac
done
