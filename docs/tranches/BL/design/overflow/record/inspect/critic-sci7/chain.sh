#!/usr/bin/env bash
# chain.sh [chromium] [webkit]: this critic's browser runs one after another, each its own
# guarded call: the probes in Chromium, then in Playwright's WebKit under the WebKit lock.
# Logs go next to this file.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
G=~/.claude/guard/guarded
CHROMIUM=(
  "$HERE/probe-n2focus.mjs"
  "$OVF/tools/plans/v11/probe-v11.mjs"
  "$OVF/record/inspect/critic-sci6/probe-crit6.mjs"
  "$OVF/record/inspect/critic-sci4/probe-sci4.mjs"
  "$OVF/tools/plans/v9/probe-v9.mjs"
)
WEBKIT=(
  "$HERE/probe-crit7.mjs"
  "$HERE/probe-n2focus.mjs"
  "$OVF/tools/plans/v11/probe-v11.mjs"
  "$OVF/record/inspect/critic-sci4/probe-sci4.mjs"
  "$OVF/tools/plans/v9/probe-v9.mjs"
  "$OVF/record/inspect/critic-sci6/probe-crit6.mjs"
  "$OVF/tools/plans/v11/probe-n2c.mjs"
  "$OVF/tools/plans/v10/probe-n2.mjs"
  "$OVF/tools/plans/v10/probe-n2b.mjs"
  "$OVF/record/inspect/critic-sci5/probe-crit5.mjs"
)
cd "$OVF"
for s in "${@:-chromium webkit}"; do
  for t in $s; do
    case "$t" in
      chromium) $G --timeout 40 -- "$HERE/run.sh" chromium "$HERE" "${CHROMIUM[@]}" > "$HERE/run.chromium.guard.log" 2>&1; echo "chromium exit $?" ;;
      webkit) $G --exclusive webkit --timeout 80 -- "$HERE/run.sh" webkit "$HERE" "${WEBKIT[@]}" > "$HERE/run.webkit.guard.log" 2>&1; echo "webkit exit $?" ;;
    esac
  done
done
