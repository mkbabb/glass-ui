#!/usr/bin/env bash
# chromium2.sh: in one guarded run, on dist-tip in Chromium: the dock's light-dark() forms
# (dockx.mjs), and the WCAG lane's mixed --foreground pill set (tools/wcag-cells.mjs, set mix).
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
B=$R/critic-r1; O=$B/logs
echo "$(date '+%F %T') chromium2: start" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- dockx.mjs chromium 4894 "$O/dockx.tip.chromium.json" > "$O/dockx.tip.chromium.txt" 2>&1 || echo "dockx chromium exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- "$R/tools/wcag-cells.mjs" chromium tip 4894 "$O/cells.mix.tip.chromium.json" mix > "$O/cells.mix.tip.chromium.txt" 2>&1 || echo "cells mix chromium exit $?" >> "$O/runs.log"
echo "$(date '+%F %T') chromium2: end" >> "$O/runs.log"
