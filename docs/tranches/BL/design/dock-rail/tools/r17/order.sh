#!/usr/bin/env bash
# order.sh (round 17, a copy of round 16's): the release (trees/b17-cure's root commit), the slider press lane's cure.patch, the sheet lane's
# cure.patch (MB-08), then GM-12, in that order, in a scratch index; each step's result and the tree it gives.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
B=$L/trees/b17-cure
[ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ] || exit 1
T=$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/order.XXXX); trap 'rm -rf "$T"' EXIT
g() { GIT_INDEX_FILE=$T/index git -C "$B" "$@"; }
g read-tree "$(git -C "$B" rev-list --max-parents=0 HEAD)"
for step in "slider press:$D/slider-press/cure.patch" "then MB-08 (sheet lane cure.patch):$D/sheet-rows/cure.patch" "then GM-12:$L/rows/GM-12.patch"; do
  n=${step%%:*}; p=${step#*:}
  if g apply --cached "$p" 2>"$T/err"; then echo "$n ($(shasum -a 256 "$p" | cut -c1-8)): applies"; else echo "$n: FAILS $(head -1 "$T/err")"; fi
done
echo "tree $(g write-tree)"
