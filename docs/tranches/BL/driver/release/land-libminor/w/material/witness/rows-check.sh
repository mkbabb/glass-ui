# rows-check.sh: the three row patches stack on the tag to the tree's own files, and row 1 stands alone.
set -euo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material; T=$F/trees/mm; test -d "$T/.git"
B=$(git -C "$T" rev-parse --abbrev-ref HEAD); test -z "$(git -C "$T" status --porcelain)"; W=$(git -C "$T" rev-parse "HEAD^{tree}")
back() { git -C "$T" reset -q --hard base; git -C "$T" checkout -q "$B"; }
git -C "$T" checkout -q --detach base; trap back EXIT
git -C "$T" apply --index "$F/rows/1-material-values.patch"; (cd "$T"; npx vitest run --maxWorkers=2 tests/styles/material-bound.test.ts tests/styles/glass-subtlety.test.ts tests/styles/focus-veil.test.ts tests/styles/token-graph.test.ts tests/components/ui/toggle-group tests/components/button | grep -E "FAIL|Tests ")
git -C "$T" apply --index "$F/rows/2-toggle-tint.patch"; git -C "$T" apply --index "$F/rows/3-count-boot-power.patch"
test "$(git -C "$T" write-tree)" = "$W" && echo "rows stack to the tree"
git -C "$T" reset -q --hard base; git -C "$T" apply --index "$F/cure.patch"; test "$(git -C "$T" write-tree)" = "$W" && echo "cure.patch equals the tree"
