#!/usr/bin/env bash
# engine.sh <chromium|webkit> [build 2370]: in one guarded run, the critic's probe on dist-rows
# and dist-tip, then (2311 and Chromium only) the build seat's press witness, tools/press.mjs,
# on the same two builds. Each server is stopped on exit by serve.sh.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
B=$R/critic-r1; O=$B/logs
engine=$1; build=${2:-}
tag=$engine${build:+-$build}
echo "$(date '+%F %T') $tag: start" >> "$O/runs.log"
bash "$B/serve.sh" 4893 rows -- probe.mjs "$engine" rows 4893 "$O/probe.rows.$tag.json" $build > "$O/probe.rows.$tag.txt" 2>&1 || echo "probe rows $tag exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- probe.mjs "$engine" tip 4894 "$O/probe.tip.$tag.json" $build > "$O/probe.tip.$tag.txt" 2>&1 || echo "probe tip $tag exit $?" >> "$O/runs.log"
if [ -z "$build" ] && [ "${PRESS:-1}" = 1 ]; then
  bash "$B/serve.sh" 4893 rows -- "$R/tools/press.mjs" "$engine" rows 4893 "$O/press.rows.$tag.json" > "$O/press.rows.$tag.txt" 2>&1 || echo "press rows $tag exit $?" >> "$O/runs.log"
  bash "$B/serve.sh" 4894 tip -- "$R/tools/press.mjs" "$engine" tip 4894 "$O/press.tip.$tag.json" > "$O/press.tip.$tag.txt" 2>&1 || echo "press tip $tag exit $?" >> "$O/runs.log"
fi
echo "$(date '+%F %T') $tag: end" >> "$O/runs.log"
