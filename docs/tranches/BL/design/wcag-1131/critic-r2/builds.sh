#!/usr/bin/env bash
# builds.sh: build the round-2 critic page on tree c1 at base (v11.3.0 + the mix-crash row)
# into dist-cbase and at the cure (+ cure.patch) into dist-ccure. The tree enters at
# v11.3.0 (working tree = its index) and leaves at base + cure. Run INSIDE a guarded run.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/rows/01-dock-edge-mix-warning.patch
T=$D/trees/c1; C=$D/critic-r2; L=$C/logs
[ -d "$T/.git" ] || exit 1
[ -z "$(git -C "$T" diff --name-only)" ] || { echo "tree not at v11.3.0"; exit 1; }
mkdir -p "$T/tests-visual/crit"
cp "$C/harness/c2-harness.html" "$C/harness/c2-harness.ts" "$T/tests-visual/crit/"
cp "$C/vite.c2.config.ts" "$T/crit.config.ts"
git -C "$T" apply "$M"; echo "$(date '+%F %T') state: v11.3.0 + mix-crash row (03:18:52, c99cdaeb)" >> "$L/runs.log"
(cd "$T" && CRIT_OUT=dist-cbase node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn) > "$L/build.cbase.log" 2>&1
git -C "$T" apply --check "$D/cure.patch"; git -C "$T" apply "$D/cure.patch"; echo "$(date '+%F %T') state: v11.3.0 + mix-crash row + cure.patch (9bb9dabe)" >> "$L/runs.log"
(cd "$T" && CRIT_OUT=dist-ccure node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn) > "$L/build.ccure.log" 2>&1
echo "$(date '+%F %T') built dist-cbase and dist-ccure ($(du -sk "$T/dist-cbase" | cut -f1) KB, $(du -sk "$T/dist-ccure" | cut -f1) KB)" | tee -a "$L/runs.log"
