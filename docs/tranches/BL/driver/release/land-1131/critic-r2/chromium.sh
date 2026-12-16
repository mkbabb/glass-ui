#!/usr/bin/env bash
# chromium.sh: in one guarded browser run, Chromium on this critic's dist-tip (and dist-rows for
# the press witness): the three dock sets and the press witness. Servers stopped by serve.sh.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
B=$R/critic-r2; O=$B/logs
echo "$(date '+%F %T') chromium: start" >> "$O/runs.log"
bash "$B/serve.sh" 4897 tip -- "$R/critic-r1/dockx.mjs" chromium 4897 "$O/dockx.tip.chromium.json" > "$O/dockx.tip.chromium.txt" 2>&1 || echo "dockx chromium exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4897 tip -- "$R/tools/dockx-r2.mjs" chromium 4897 "$O/dockx-r2.tip.chromium.json" > "$O/dockx-r2.tip.chromium.txt" 2>&1 || echo "dockx-r2 chromium exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4897 tip -- "$B/dockx-r3.mjs" chromium 4897 "$O/dockx-r3.tip.chromium.json" > "$O/dockx-r3.tip.chromium.txt" 2>&1 || echo "dockx-r3 chromium exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4898 rows -- "$R/tools/press.mjs" chromium rows 4898 "$O/press.rows.chromium.json" > "$O/press.rows.chromium.txt" 2>&1 || echo "press rows chromium exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4897 tip -- "$R/tools/press.mjs" chromium tip 4897 "$O/press.tip.chromium.json" > "$O/press.tip.chromium.txt" 2>&1 || echo "press tip chromium exit $?" >> "$O/runs.log"
echo "$(date '+%F %T') chromium: end" >> "$O/runs.log"
