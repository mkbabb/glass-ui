#!/usr/bin/env bash
# stack.sh: commits the sibling stack in trees/c1 (base, fold, reduced, controls; tags
# base, fold, reduced, stack), then checks each row alone over base, fold and stack in a
# scratch index, and cure.patch in section 2.3's orders.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
C=$D/trees/c1; L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
g() { git -C "$C" -c user.name=critic -c user.email=critic@local "$@"; }
if ! g rev-parse -q --verify stack >/dev/null; then
  g apply "$L/dock-linger/cure.patch"; g add -A; g commit -q -m fold; g tag fold
  g apply "$L/reduced-1121/cure.patch"; g add -A; g commit -q -m reduced; g tag reduced
  g apply "$L/controls-1121/cure.patch"; g add -A; g commit -q -m controls; g tag stack
fi
IDX=$D/trees/.idx-c1; trap 'rm -f "$IDX"' EXIT
chk() { local label="$1" b="$2"; shift 2; GIT_INDEX_FILE=$IDX g read-tree "$b"; local p
  for p in "$@"; do GIT_INDEX_FILE=$IDX g apply --cached "$p" 2>/dev/null || { echo "FAIL  $label at $(basename "$p")"; return 0; }; done; echo "ok    $label"; }
for r in "$D"/rows/*.patch; do for b in base fold reduced stack; do chk "$(basename "$r" | cut -c1-44) over $b" "$b" "$r"; done; done
R=$L/reduced-1121/cure.patch; K=$L/controls-1121/cure.patch; F=$L/dock-linger/cure.patch; P=$D/cure.patch
chk "cure over base" base "$P"
chk "fold, cure, reduced, controls" base "$F" "$P" "$R" "$K"
chk "fold, reduced, controls, cure" base "$F" "$R" "$K" "$P"
chk "fold, controls, reduced, cure" base "$F" "$K" "$R" "$P"
chk "fold, cure, controls, reduced" base "$F" "$P" "$K" "$R"
# cure.patch equals the rows in order
GIT_INDEX_FILE=$IDX g read-tree fold; for r in "$D"/rows/*.patch; do GIT_INDEX_FILE=$IDX g apply --cached "$r"; done; A=$(GIT_INDEX_FILE=$IDX g write-tree)
GIT_INDEX_FILE=$IDX g read-tree fold; GIT_INDEX_FILE=$IDX g apply --cached "$P"; B=$(GIT_INDEX_FILE=$IDX g write-tree)
[ "$A" = "$B" ] && echo "ok    rows in order give cure.patch's tree over the fold ($A)" || echo "FAIL  rows in order differ from cure.patch ($A vs $B)"
shasum -a 256 "$P" "$D"/rows/*.patch | sed "s#$D/##"
