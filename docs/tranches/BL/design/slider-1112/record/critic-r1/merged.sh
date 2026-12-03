#!/usr/bin/env bash
# merged.sh (13:16): release/11.2.0 moved locally (not yet on origin): 11.1.4 merged forward at
# 13:08 (8a6228b55), then ports' 11.2.0 order landed at 13:14. Rebuild that head in crit-20 from
# rc.3 plus its diff (docs/ excluded), then this lane's six 11.2.0 cuts.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
R=/Users/mkbabb/Programming/.glass-release-1112
DIR=$GU/docs/tranches/BL/design/slider-1112
CR=$DIR/record/critic-r1
P=$DIR/patches
t=$DIR/trees/crit-20
[ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ] || { echo "not the tree's root"; exit 1; }
[ -z "$(git -C "$t" status --porcelain)" ] || { echo "tree not clean"; exit 1; }
commit() { git -C "$1" add -A >/dev/null; git -C "$1" -c user.name=critic -c user.email=critic@local commit -q -m "$2"; }
H=$(git -C "$R" rev-parse --short=9 release/11.2.0)
echo "release/11.2.0 at $H"
git -C "$R" diff --binary d515ec44b "$H" -- . ':!docs' > "$CR/head-$H.diff"
git -C "$t" checkout -q base
git -C "$t" checkout -q -b "h-$H"
git -C "$t" apply "$CR/head-$H.diff"
commit "$t" "release/11.2.0 at $H (docs excluded)"
echo "--- this head vs ports3 (leave + ports' order at 13:06), files differing:"
git -C "$t" diff --stat ports3 "h-$H" | cat
git -C "$t" checkout -q -b "c-$H"
for r in 149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target; do
  if git -C "$t" apply "$P/$r.1120.patch"; then echo "applies: $r.1120"; commit "$t" "$r"; else echo "FAILS: $r.1120"; exit 1; fi
done
echo "--- c-$H vs cure3, files differing:"
git -C "$t" diff --stat cure3 "c-$H" | cat
git -C "$t" checkout -q base
