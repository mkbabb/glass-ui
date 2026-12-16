#!/usr/bin/env bash
# builds.sh: build the critic page on the tree at base (v11.3.0 + mix-crash row) into
# dist-cbase and at the cure (+ cure.patch) into dist-ccure. The tree ends at the cure.
# Run INSIDE a guarded run.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; C=$D/critic-r1; L=$C/logs
[ -d "$T/.git" ] || exit 1
mkdir -p "$T/tests-visual/crit"
cp "$C/harness/crit-harness.html" "$C/harness/crit-harness.ts" "$T/tests-visual/crit/"
cp "$C/vite.crit.config.ts" "$T/crit.config.ts"
# the tree stands at the cure on entry
git -C "$T" apply --check -R "$D/cure.patch"
git -C "$T" apply -R "$D/cure.patch"; echo "$(date '+%F %T') state: v11.3.0 + mix-crash row" >> "$L/runs.log"
(cd "$T" && CRIT_OUT=dist-cbase node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn) > "$L/build.cbase.log" 2>&1
git -C "$T" apply "$D/cure.patch"; echo "$(date '+%F %T') state: v11.3.0 + mix-crash row + cure" >> "$L/runs.log"
(cd "$T" && CRIT_OUT=dist-ccure node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn) > "$L/build.ccure.log" 2>&1
echo "$(date '+%F %T') built dist-cbase and dist-ccure" | tee -a "$L/runs.log"
