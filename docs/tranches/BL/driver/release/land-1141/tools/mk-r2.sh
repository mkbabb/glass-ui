#!/usr/bin/env bash
# Round 2's three branches in trees/base, each under the head's tests as they stand in the
# worktree: `r2base` (v11.4.0's src), `r2was` (316193347's src), `r2plant` (the critic's plant).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
W=/Users/mkbabb/Programming/.glass-release-1141; T=$D/trees/base
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
C=(git -C "$T" -c core.hooksPath=/dev/null)
"${C[@]}" checkout -q base
"${C[@]}" checkout -q -B r2base
for f in $(git -C "$W" diff --name-only v11.4.0 -- tests tests-visual); do mkdir -p "$(dirname "$T/$f")"; cp "$W/$f" "$T/$f"; done
"${C[@]}" add -A; "${C[@]}" commit -qm "r2base: v11.4.0's src, round 2's tests"
"${C[@]}" checkout -q -B r2was
for f in $(git -C "$W" diff --name-only v11.4.0 316193347 -- src); do git -C "$W" show "316193347:$f" > "$T/$f"; done
"${C[@]}" add -A; "${C[@]}" commit -qm "r2was: 316193347's src, round 2's tests"
"${C[@]}" checkout -q -B r2plant
"${C[@]}" apply "$D/critic1/plant-current-first.patch"
"${C[@]}" add -A; "${C[@]}" commit -qm "r2plant: the critic's plant, round 2's tests"
git -C "$T" log --oneline --all | head -8
