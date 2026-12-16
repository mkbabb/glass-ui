#!/usr/bin/env bash
# build.sh: run INSIDE one guarded run (no browser). Builds round 1's critic page
# (critic-r1/harness and crit.config.ts, copied, not changed) over trees/c3's own src, which
# is v11.3.0's with the row applied (the row touches only CHANGELOG.md and the dock README,
# which no build reads), in production, into trees/c3/dist-c3.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/c3
L=$D/critic-r3/logs
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
stamp() { echo "$(date '+%F %T') $*" | tee -a "$L/runs.log"; }
mkdir -p "$T/tests-visual/crit"
cp "$D/critic-r1/harness/crit-harness.html" "$D/critic-r1/harness/crit-harness.ts" "$T/tests-visual/crit/"
cp "$D/critic-r1/crit.config.ts" "$T/crit.config.ts"
stamp "c3 build dist-c3 start"
(cd "$T" && NODE_ENV=production CRIT_OUT=dist-c3 node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn) \
  > "$L/build.log" 2>&1 || { stamp "c3 build FAILED"; tail -20 "$L/build.log"; exit 1; }
echo '<!doctype html><title>crit</title>' > "$T/dist-c3/index.html"
stamp "c3 build dist-c3 rc=0, $(du -sh "$T/dist-c3" | cut -f1)"
