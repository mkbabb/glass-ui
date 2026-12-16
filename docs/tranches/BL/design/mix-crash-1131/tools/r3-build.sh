#!/usr/bin/env bash
# r3-build.sh: run INSIDE one guarded run (no browser). Builds round 1's critic page
# (critic-r1/harness, critic-r1/crit.config.ts, read and copied, not changed) over trees/t's
# own src, which is v11.3.0's (the row touches only CHANGELOG.md and the dock README), in
# production, into trees/t/dist-r3. The dock README in src is the row's and no build reads it.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/t
L=$D/logs
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
stamp() { echo "$(date '+%F %T') $*" | tee -a "$L/runs.log"; }
for d in src tests-visual; do
  [ -z "$(git -C "$T" status --porcelain -- "$d" | grep -v -e '^?? tests-visual/\(mix-crash\|crit\)/' -e '^ M src/components/dock/README.md$' || true)" ] \
    && stamp "r3 tree $d: v11.3.0's, unchanged" || { stamp "r3 tree $d CHANGED"; exit 1; }
done
mkdir -p "$T/tests-visual/crit"
cp "$D/critic-r1/harness/crit-harness.html" "$D/critic-r1/harness/crit-harness.ts" "$T/tests-visual/crit/"
cp "$D/critic-r1/crit.config.ts" "$T/crit.config.ts"
stamp "r3 build dist-r3 start"
(cd "$T" && NODE_ENV=production CRIT_OUT=dist-r3 node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn) \
  > "$L/r3-build.log" 2>&1 || { stamp "r3 build FAILED"; tail -20 "$L/r3-build.log"; exit 1; }
echo '<!doctype html><title>crit</title>' > "$T/dist-r3/index.html"
stamp "r3 build dist-r3 rc=0, $(du -sh "$T/dist-r3" | cut -f1)"
