#!/usr/bin/env bash
# rows.sh: writes rows/*.patch and cure.patch from trees/t's branches, then rebuilds the cure from the base by both routes.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; mkdir -p "$S/rows"
N=(fourier-maths cartoon-punch loupe handmark focus-ring press-and-capsule liquid-reveal metric-stack z27)
[ "$(git -C "$T" rev-list --count base..cure)" = 9 ]
i=0; P=$(git -C "$T" rev-parse base)
for c in $(git -C "$T" rev-list --reverse base..cure); do git -C "$T" diff --binary --full-index "$P" "$c" > "$S/rows/$((i+1))-${N[$i]}.patch"; P=$c; i=$((i+1)); done
git -C "$T" diff --binary --full-index base cure > "$S/cure.patch"
export GIT_INDEX_FILE=$S/readings/.idx; want=$(git -C "$T" rev-parse "cure^{tree}")
git -C "$T" read-tree base; for p in "$S"/rows/[1-9]-*.patch; do git -C "$T" apply --cached "$p"; done; a=$(git -C "$T" write-tree)
git -C "$T" read-tree base; git -C "$T" apply --cached "$S/cure.patch"; b=$(git -C "$T" write-tree)
rm "$GIT_INDEX_FILE"; [ "$a" = "$want" ] && [ "$b" = "$want" ] && echo "both routes rebuild $want"; ls -la "$S/rows" "$S/cure.patch"
