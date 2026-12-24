#!/usr/bin/env bash
# Round 3's branches in trees/base, each under the head's tests as they stand in the worktree:
# `r3base` (v11.4.0's src) and `r3was` (f7bb67b9f's src).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
W=/Users/mkbabb/Programming/.glass-release-1141; T=$D/trees/base
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
C=(git -C "$T" -c core.hooksPath=/dev/null)
"${C[@]}" checkout -q base
"${C[@]}" checkout -q -B r3base
for f in $(git -C "$W" diff --name-only v11.4.0 -- tests tests-visual); do mkdir -p "$(dirname "$T/$f")"; cp "$W/$f" "$T/$f"; done
"${C[@]}" add -A; "${C[@]}" commit -qm "r3base: v11.4.0's src, round 3's tests"
"${C[@]}" checkout -q -B r3was
for f in $(git -C "$W" diff --name-only v11.4.0 f7bb67b9f -- src); do git -C "$W" show "f7bb67b9f:$f" > "$T/$f"; done
"${C[@]}" add -A; "${C[@]}" commit -qm "r3was: f7bb67b9f's src, round 3's tests"
git -C "$T" log --oneline --all | head -3
