#!/usr/bin/env bash
# restack.sh: in trees/d1, a branch r2 from the base with the fold and reduced-1121
# (9e816a4), then controls-1121's 07:23 patch (528fbe8a…, tag stack2), then rows 01 to 10
# of round 1 (row 11 withdrawn: controls' 0008 cures it at its root).
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gt() { git -C "$T" -c user.name=lane -c user.email=lane@local "$@"; }
[ -z "$(gt status --short --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
gt checkout -q -B r2 9e816a4
gt apply --index "$L/controls-1121/cure.patch"
gt commit -q -m "controls-1121 cure 528fbe8a9b50"
gt tag -f stack2 >/dev/null
for c in d88c613 33bed20 f438ee6 65dbfb0 e042914 9a1b5e0 8bb043a 0c53e7c cfdc6a3 ddfeae8; do
  gt cherry-pick "$c" >/dev/null || { echo "conflict at $c"; gt status --short; exit 1; }
done
gt log --oneline -12
