#!/usr/bin/env bash
# seed-r3.sh: build round 3. On trees/r3 (an archive of release/11.2.0 without docs/, its own
# git root, made by hand: see ROOT.md), one branch per row from round 2's patch, and `cure`
# with the six in landing order. Every git call names the tree by its absolute path.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports/trees/r3
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
g() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
for pair in m8:M-8 m9:M-9.over-dock-frames m10:M-10.over-dock-frames m11:M-11 m12:M-12 m25:M-25; do
  b=${pair%%:*}; p=${pair#*:}
  g checkout -q -b "$b" base
  g apply --index "$M/$p.patch"
  g commit -q -m "$p (round 2's patch)"
  echo "$b: $p applied"
done
g checkout -q -b cure base
for p in M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25; do
  g apply --index "$M/$p.patch"; g commit -q -m "$p (round 2's patch)"
done
g checkout -q base
g branch -v
