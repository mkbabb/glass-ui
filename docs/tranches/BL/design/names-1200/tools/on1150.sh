#!/usr/bin/env bash
# on1150.sh: cure.patch carried onto the head of release/11.5.0 (read with git diff), its conflicts resolved by resolve1150.py.
# Writes cure-on-1150.patch and leaves trees/t on the branch m1150.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; T=$S/trees/t; G=/Users/mkbabb/Programming/glass-ui
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; H=$(git -C "$G" rev-parse --short release/11.5.0)
git -C "$T" checkout -q cure; D=$(git -C "$T" ls-files docs)
git -C "$G" diff --binary --full-index v11.4.0 release/11.5.0 -- . ':!docs' $D > "$S/readings/.r1150.patch"
git -C "$T" checkout -q -B m1150 281c294; git -C "$T" apply --index "$S/readings/.r1150.patch"; git -C "$T" commit -qm "release/11.5.0 at $H"; git -C "$T" tag -f base1150 >/dev/null
git -C "$T" apply --3way --exclude=src/components/handmark/HandMark.vue "$S/cure.patch" 2>&1 | grep "with conflicts" || true
git -C "$T" rm -q -f src/components/handmark/HandMark.vue
T=$T python3 "$S/tools/resolve1150.py"; ! git -C "$T" grep -n '<<<<<<< ours' -- src tests
git -C "$T" add -A; git -C "$T" commit -qm "names-1200 on release/11.5.0 at $H"; git -C "$T" diff --binary --full-index base1150 m1150 > "$S/cure-on-1150.patch"; rm "$S/readings/.r1150.patch"; echo "on release/11.5.0 at $H"
