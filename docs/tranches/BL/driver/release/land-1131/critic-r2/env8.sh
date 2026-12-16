#!/usr/bin/env bash
# env8.sh: the eight unit files that fail in this critic's tree (each reads docs/ or dist-demo/,
# which a git archive without docs/ and no demo build lack), run at v11.3.0 and at tip, to show
# they fail alike on the base. Run INSIDE a guarded run.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
C=$R/trees/c2; O=$R/critic-r2/logs
test -d "$C/.git"; test "$(git -C "$C" rev-parse --show-toplevel)" = "$C"
F="tests/components/easing.contract.test.ts tests/design/drive-tokens.test.ts tests/docs/consumer-paths-exist.test.ts tests/docs/consumer-prose.test.ts tests/gates/boot-graph.test.ts tests/gates/ci-sparse-checkout.test.ts tests/gates/gate-register.test.ts tests/styles/dissolve.test.ts"
for ref in v11.3.0 tip; do
  test -z "$(git -C "$C" status --porcelain --untracked-files=no)"
  git -C "$C" checkout -q "$ref"
  (cd "$C" && node node_modules/vitest/vitest.mjs run --no-cache --maxWorkers=2 $F) > "$O/env8.$ref.txt" 2>&1 || true
  echo "$(date '+%F %T') env8 at $ref: $(grep -E '^ +Tests ' "$O/env8.$ref.txt" | tr -s ' ')" >> "$O/runs.log"
done
git -C "$C" checkout -q tip
