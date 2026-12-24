#!/usr/bin/env bash
# The one scratch tree: release/11.4.1's archive without docs/, its own git root, with two
# branches: `base` (v11.4.0's src) and `row3` (row 4's commit's src), both under the head's
# tests as they stand in the worktree.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
M=/Users/mkbabb/Programming/glass-ui; W=/Users/mkbabb/Programming/.glass-release-1141; T=$D/trees/base
test ! -e "$T"; mkdir -p "$T"
git -C "$M" archive v11.4.0 -- . ':(exclude)docs' | tar -x -C "$T"
ln -s "$M/../.glass-release-1140/node_modules" "$T/node_modules"
git -C "$T" init -q -b v1140
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
printf '/node_modules\n/.rel-vite.config.ts\n/tests-visual/.rel-*\n/tests-visual/w.config.ts\n' >> "$T/.git/info/exclude"
git -C "$T" add -A; git -C "$T" -c core.hooksPath=/dev/null commit -qm v11.4.0
git -C "$T" checkout -q -b base
for f in $(git -C "$W" diff --name-only v11.4.0 -- tests tests-visual) tests/components/ui/slider/no-popover.test.ts; do mkdir -p "$(dirname "$T/$f")"; cp "$W/$f" "$T/$f"; done
git -C "$T" add -A; git -C "$T" -c core.hooksPath=/dev/null commit -qm "base: v11.4.0's src, the head's tests"
git -C "$T" checkout -q -b row3
for f in $(git -C "$W" diff --name-only v11.4.0 87ade0e80 -- src); do git -C "$W" show "87ade0e80:$f" > "$T/$f"; done
git -C "$T" add -A; git -C "$T" -c core.hooksPath=/dev/null commit -qm "row3: the four rows' src, the head's tests"
git -C "$T" log --oneline --all
