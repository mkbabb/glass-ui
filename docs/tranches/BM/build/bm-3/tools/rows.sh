#!/usr/bin/env bash
# rows.sh: the cure as one commit per row on the tree's `rows` branch (from `base`, the
# v11.3.0 archive), each row cherry-picked from its build commits on `cure`; then each row's
# patch in rows/, the combined cure.patch, and a check that `rows` and `cure` agree.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
test -d "$T/.git"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
g() { git -C "$T" -c user.name=builder -c user.email=builder@local "$@"; }
pick() { local msg="$1"; shift; for c in "$@"; do g cherry-pick --no-commit "$c" >/dev/null; done; g commit -qm "$msg"; }
g checkout -q -B rows base
pick "row 1: each --spring-* token is one cubic-bezier over its row's band settle" 107caf1 946468d ce11eca
pick "row 2: every entrance rides bloom" 87bf04e cee8d40 be3fd61 790890c 1ba43c9 e7c7b44
pick "row 3: the punch readers ride present" c42a9b8
pick "row 4: a canvas's first appearance is a fade alone" 829beac
pick "row 5: the settle player on keyframes.js 6.6.1's spring sampler" 09e1efa 49bddfe 9382c29 782e81d a51c087
pick "row 6: the reduced-motion rule on the clocks" 7424d67 1599f4d 0812f90 1a400fc 89ad0a5 71639f9 cd5afdf 72f3a10 f1a22d6 108dca0
test -z "$(git -C "$T" diff rows cure)" || { echo "rows and cure differ"; exit 1; }
names=(x 1-spring-curves 2-entrances-on-bloom 3-punch-readers-on-present 4-canvas-fade 5-settle-player 6-reduced-motion-rule)
for n in 1 2 3 4 5 6; do
  git -C "$T" diff --binary "rows~$((6 - n + 1))" "rows~$((6 - n))" > "$L/rows/row-${names[$n]}.patch"
done
git -C "$T" diff --binary base rows > "$L/cure.patch"
git -C "$T" log --oneline base..rows
wc -c "$L"/rows/*.patch "$L/cure.patch"
