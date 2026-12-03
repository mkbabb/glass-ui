#!/usr/bin/env bash
# stack-head.sh <commit>: the release's move from 8c2edbd54 to <commit>, applied in a scratch index
# over trees/b6-base, then this lane's rows in turn, then cure.patch and the phone-register cure.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
REL=/Users/mkbabb/Programming/.glass-release-1120
B=$L/trees/b6-base
H="$1"
[ -d "$B/.git" ] || { echo "no tree: $B"; exit 1; }
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
IDX=$TMP/index
gi() { GIT_INDEX_FILE="$IDX" git -C "$B" "$@"; }
git -C "$REL" diff 8c2edbd54 "$H" -- . ':(exclude)docs' > "$TMP/move.patch"
echo "release/11.2.0 at $H: $(git -C "$REL" log -1 --format='%ci %s' "$H" | cut -c1-120)"
echo "since 8c2edbd54: $(git -C "$REL" diff --stat 8c2edbd54 "$H" -- . ':(exclude)docs' | tail -1)"
gi read-tree HEAD
if [ -s "$TMP/move.patch" ]; then gi apply --cached "$TMP/move.patch" && echo "the move applies to b6-base's index"; fi
for p in rows/GM-5.patch rows/GM-12.patch rows/GM-4b.patch rows/GM-8.patch; do
    if gi apply --cached "$L/$p"; then echo "  $p, in turn: applies"; else echo "  $p: FAILS"; fi
done
gi read-tree HEAD
[ -s "$TMP/move.patch" ] && gi apply --cached "$TMP/move.patch"
if gi apply --cached "$L/cure.patch"; then echo "  cure.patch: applies"; else echo "  cure.patch: FAILS"; fi
if gi apply --cached "$L/../phone-register/cure.patch"; then echo "  then the phone-register cure: applies"; else echo "  then the phone-register cure: FAILS"; fi
