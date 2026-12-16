#!/usr/bin/env bash
# build.sh: run INSIDE one guarded run (no browser). On trees/c1:
#  1. the row checks against v11.3.0's files; the row's new unit test alone is put in
#     and run on v11.3.0's GlassDock (it must fail where it expects a warning);
#  2. the harness on v11.3.0, production, into dist-base;
#  3. the rest of the row applied; the harness again, development, into dist-rowdev;
#  4. the library build (dist) and the row's unit test with the dev-warnings gate.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/c1
C=$D/critic-r1
L=$C/logs
P=$D/rows/01-dock-edge-mix-warning.patch
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
mkdir -p "$T/tests-visual/crit" "$L"
cp "$C/harness/crit-harness.html" "$C/harness/crit-harness.ts" "$T/tests-visual/crit/"
cp "$C/crit.config.ts" "$T/crit.config.ts"
cat > "$T/crit.vitest.config.ts" <<'EOF'
import { resolve } from "node:path";
import { mergeConfig } from "vitest/config";
import base from "./vitest.config";
export default mergeConfig(base, { cacheDir: resolve(__dirname, ".cache/vitest") });
EOF
stamp() { echo "$(date '+%F %T') $*" | tee -a "$L/runs.log"; }

stamp "apply --check"
git -C "$T" apply --check -v "$P" > "$L/apply-check.txt" 2>&1 && stamp "apply --check rc=0" || { stamp "apply --check FAILED"; cat "$L/apply-check.txt"; exit 1; }

stamp "unit test alone on v11.3.0"
git -C "$T" apply --include='tests/components/*' "$P"
(cd "$T" && node node_modules/vitest/vitest.mjs run --config crit.vitest.config.ts --maxWorkers=2 \
  tests/components/custom/dock/GlassDock.edge-mix-warning.test.ts) > "$L/unit.base.txt" 2>&1 || true
stamp "unit base: $(grep -E 'Tests +[0-9]' "$L/unit.base.txt" | tr -s ' ')"

stamp "harness build base"
(cd "$T" && NODE_ENV=production CRIT_OUT=dist-base node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn) > "$L/build.base.txt" 2>&1
echo '<!doctype html><title>crit</title>' > "$T/dist-base/index.html"
stamp "dist-base $(du -sh "$T/dist-base" | cut -f1)"

stamp "apply the rest of the row"
git -C "$T" apply --exclude='tests/components/*' "$P"
git -C "$T" status --short | tee "$L/tree-status.txt"

stamp "harness build row, development"
(cd "$T" && NODE_ENV=development CRIT_OUT=dist-rowdev node node_modules/vite/bin/vite.js build --config crit.config.ts --mode development --logLevel warn) > "$L/build.rowdev.txt" 2>&1
echo '<!doctype html><title>crit</title>' > "$T/dist-rowdev/index.html"
grep -l "the edge mixes" "$T"/dist-rowdev/assets/*.js > /dev/null && stamp "dist-rowdev carries the warning" || stamp "dist-rowdev LACKS the warning"
stamp "dist-rowdev $(du -sh "$T/dist-rowdev" | cut -f1)"

stamp "library build (row)"
(cd "$T" && node node_modules/vite/bin/vite.js build) > "$L/build.lib.txt" 2>&1 && stamp "library build rc=0, dist $(du -sh "$T/dist" | cut -f1)" || stamp "library build FAILED"

stamp "unit on the row"
(cd "$T" && node node_modules/vitest/vitest.mjs run --config crit.vitest.config.ts --maxWorkers=2 \
  tests/components/custom/dock/GlassDock.edge-mix-warning.test.ts tests/gates/dev-warnings.test.ts tests/components/custom/dock) > "$L/unit.row.txt" 2>&1 || true
stamp "unit row: $(grep -E 'Test Files|Tests +[0-9]' "$L/unit.row.txt" | tr -s ' ' | tr '\n' ' ')"
