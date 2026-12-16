#!/usr/bin/env bash
# pages.sh: the build seat's witness pages (tools/harness, read-only, copied in untracked) built
# over this critic's tree at commit 10's twin (rows: the WCAG rows, no press step) into
# dist-rows and at the tip into dist-tip. Run INSIDE a guarded run.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
C=$R/trees/c2; L=$R/critic-r2/logs
test -d "$C/.git"
test "$(git -C "$C" rev-parse --show-toplevel)" = "$C"
mkdir -p "$C/tests-visual/h"
cp "$R"/tools/harness/{h.html,h.ts,wcag-harness.html,wcag-harness.ts,wedding-admin.css,atlas-sheet.css,crit-harness.html,crit-harness.ts} "$C/tests-visual/h/"
cp "$R/tools/harness/h.config.ts" "$C/h.config.ts"
for pair in rows:tip~5 tip:tip; do
  label=${pair%%:*}; ref=${pair#*:}
  test -z "$(git -C "$C" status --porcelain --untracked-files=no)"
  git -C "$C" checkout -q "$ref"
  (cd "$C" && H_OUT="dist-$label" node node_modules/vite/bin/vite.js build --config h.config.ts --logLevel warn) > "$L/build.$label.log" 2>&1
  echo "$(date '+%F %T') built dist-$label at $ref ($(git -C "$C" log -1 --format='%h %s' | cut -c1-90)), $(du -sk "$C/dist-$label" | cut -f1) KB" | tee -a "$L/runs.log"
done
git -C "$C" checkout -q tip
