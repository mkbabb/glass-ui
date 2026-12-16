#!/usr/bin/env bash
# Round 3 critic: the unit subset near the parts touched, on tree c1 as it stands (the
# mix-crash row with cure.patch). Run INSIDE a guarded run. Vitest's cache stays in the tree.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; L=$D/critic-r3/logs
test -d "$T/.git"
git -C "$T" apply --check -R "$D/cure.patch"
cat > "$T/c3-vitest.config.ts" <<'EOF'
// Round 3 critic: the tree's own vitest config, with its cache kept inside the tree.
import { resolve } from "node:path";
import { mergeConfig } from "vitest/config";
import base from "./vitest.config";
export default mergeConfig(base, { cacheDir: resolve(__dirname, ".cache/vitest-c3") });
EOF
LABEL=${1:-mixcure}
echo "$(date '+%F %T') vitest subset ($LABEL) start" >> "$L/runs.log"
(cd "$T" && node node_modules/vitest/vitest.mjs run --config c3-vitest.config.ts --maxWorkers=2 \
  tests/styles/ tests/components/button tests/components/command tests/components/dialog \
  tests/components/field tests/components/input tests/components/textarea \
  tests/components/number-field tests/components/labeled tests/components/data-table \
  tests/components/table tests/components/tabs tests/components/segmented \
  tests/components/badge tests/components/toast tests/components/alert tests/components/select \
  ) > "$L/unit.$LABEL.txt" 2>&1 || true
echo "$(date '+%F %T') vitest subset ($LABEL) done: $(grep -E '^ +(Test Files|Tests) ' "$L/unit.$LABEL.txt" | tr -s ' ' | tr '\n' ' ')" >> "$L/runs.log"
