#!/usr/bin/env bash
# build.sh <tree tag> <label>: put the scratch tree at one of its tags and build the witness
# pages (tools/harness: h, wcag-harness, crit-harness) into dist-<label>. The harness and its config are copied in, untracked (excluded in
# the tree's git). Run INSIDE a guarded run.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
T=$R/trees/t; L=$R/logs
tag=$1; label=$2
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
git -C "$T" checkout -q "$tag"
mkdir -p "$T/tests-visual/h"
cp "$R"/tools/harness/{h.html,h.ts,wcag-harness.html,wcag-harness.ts,wedding-admin.css,atlas-sheet.css,crit-harness.html,crit-harness.ts} "$T/tests-visual/h/"
cp "$R/tools/harness/h.config.ts" "$T/h.config.ts"
(cd "$T" && H_OUT="dist-$label" node node_modules/vite/bin/vite.js build --config h.config.ts --logLevel warn) > "$L/build.$label.log" 2>&1
echo "$(date '+%F %T') built dist-$label at tree $tag ($(git -C "$T" rev-parse --short HEAD)), $(du -sk "$T/dist-$label" | cut -f1) KB" | tee -a "$L/runs.log"
