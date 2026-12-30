#!/bin/bash
# rows.sh: cuts cure.patch and rows/ from the tree, and proves the rows add up to the cure.
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; W=$S/trees/w; [ "$(git -C "$W" rev-parse --show-toplevel)" = "$W" ]
test -z "$(git -C "$W" status --porcelain)"
P=(src/components/sheet src/components/dialog src/components/_shared/overlay/presence.ts src/components/_shared/axes.ts tests/components/sheet tests/components/dialog tests/composables/motion scripts/data/surface.json)
X=(); for p in "${P[@]}"; do X+=(":(exclude)$p"); done
git -C "$W" diff --binary overlay master > "$S/cure.patch"
git -C "$W" diff --binary overlay row0 > "$S/rows/0-overlay-tree.patch"
git -C "$W" diff --binary row0 master -- "${P[@]}" > "$S/rows/1-scroller.patch"
git -C "$W" diff --binary row0 master -- . "${X[@]}" > "$S/rows/2-callers.patch"
git -C "$W" checkout -q -B rowcheck overlay; trap 'git -C "$W" checkout -q -f master; git -C "$W" branch -q -D rowcheck' EXIT
for r in 0-overlay-tree 1-scroller 2-callers; do echo "$r $(grep -c '^diff --git' "$S/rows/$r.patch") files"; git -C "$W" apply --index "$S/rows/$r.patch"; done
git -C "$W" diff --cached --quiet master && echo "the rows add up to the cure"
