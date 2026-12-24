# base-units.sh: the files that fail on the cure, run on the tag in the same tree.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material/trees/mm; test -d "$T/.git"
B=$(git -C "$T" rev-parse --abbrev-ref HEAD); test -z "$(git -C "$T" status --porcelain)"
trap 'git -C "$T" checkout -q "$B"' EXIT; git -C "$T" checkout -q --detach base
cd "$T"; npx vitest run --maxWorkers=2 tests/design/drive-tokens.test.ts tests/docs tests/components/easing.contract.test.ts tests/gates/gate-register.test.ts tests/gates/ci-sparse-checkout.test.ts tests/styles/dissolve.test.ts || true
