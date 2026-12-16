#!/usr/bin/env bash
# build.sh <ref in trees/c1> <label>: the critic's tree at one ref, the build seat's witness
# pages (tools/harness, read-only) copied in untracked, built into dist-<label>. Run INSIDE a
# guarded run.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
C=$R/trees/c1
L=$R/critic-r1/logs
ref=$1; label=$2
test -d "$C/.git"
test "$(git -C "$C" rev-parse --show-toplevel)" = "$C"
test -z "$(git -C "$C" status --porcelain --untracked-files=no)"
git -C "$C" checkout -q "$ref"
mkdir -p "$C/tests-visual/h"
cp "$R"/tools/harness/{h.html,h.ts,wcag-harness.html,wcag-harness.ts,wedding-admin.css,atlas-sheet.css,crit-harness.html,crit-harness.ts} "$C/tests-visual/h/"
cp "$R/tools/harness/h.config.ts" "$C/h.config.ts"
(cd "$C" && H_OUT="dist-$label" node node_modules/vite/bin/vite.js build --config h.config.ts --logLevel warn) > "$L/build.$label.log" 2>&1
echo "$(date '+%F %T') built dist-$label at $ref ($(git -C "$C" rev-parse --short HEAD)), $(du -sk "$C/dist-$label" | cut -f1) KB" | tee -a "$L/runs.log"
