#!/usr/bin/env bash
# stack.sh (critic round 2): in trees/c1, commits controls-1121's round-3 cure over the
# tag `reduced` (tag stack3) and this lane's round-2 cure.patch over it (tag cure2), then
# checks each row alone over base, fold, stack3; the rows in order against cure.patch's
# tree; and cure.patch with the fold, reduced and controls in section 2.3's orders.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
C=$D/trees/c1; L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
g() { git -C "$C" -c user.name=critic -c user.email=critic@local "$@"; }
R=$L/reduced-1121/cure.patch; K=$L/controls-1121/cure.patch; F=$L/dock-linger/cure.patch; P=$D/cure.patch
if ! g rev-parse -q --verify cure2 >/dev/null; then
  g checkout -q -B r2 reduced
  g apply "$K"; g add -A src tests; g commit -q -m "controls r3 $(shasum -a 256 "$K" | cut -c1-12)"; g tag stack3
  g apply "$P"; g add -A src tests; g commit -q -m "dock-1112 r2 cure $(shasum -a 256 "$P" | cut -c1-12)"; g tag cure2
fi
IDX=$D/trees/.idx-c1r2; trap 'rm -f "$IDX"' EXIT
chk() { local label="$1" b="$2"; shift 2; GIT_INDEX_FILE=$IDX g read-tree "$b"; local p
  for p in "$@"; do GIT_INDEX_FILE=$IDX g apply --cached "$p" 2>/dev/null || { echo "FAIL  $label at $(basename "$p" | cut -c1-30)"; return 0; }; done; echo "ok    $label"; }
for r in "$D"/rows/*.patch; do n=$(basename "$r" | cut -c1-2); for b in base fold reduced stack3; do chk "row $n alone over $b" "$b" "$r"; done; done
chk "row 12 on 01 over base" base "$D"/rows/01-*.patch "$D"/rows/12-*.patch
chk "row 12 on 01 over fold" fold "$D"/rows/01-*.patch "$D"/rows/12-*.patch
chk "row 12 on 01 over stack3" stack3 "$D"/rows/01-*.patch "$D"/rows/12-*.patch
chk "cure over base" base "$P"
chk "cure over fold" fold "$P"
chk "fold, cure, reduced, controls" base "$F" "$P" "$R" "$K"
chk "fold, reduced, controls, cure" base "$F" "$R" "$K" "$P"
chk "fold, controls, reduced, cure" base "$F" "$K" "$R" "$P"
chk "fold, cure, controls, reduced" base "$F" "$P" "$K" "$R"
chk "fold, reduced, cure, controls" base "$F" "$R" "$P" "$K"
chk "fold, controls, cure, reduced" base "$F" "$K" "$P" "$R"
GIT_INDEX_FILE=$IDX g read-tree stack3; for r in "$D"/rows/*.patch; do GIT_INDEX_FILE=$IDX g apply --cached "$r"; done; A=$(GIT_INDEX_FILE=$IDX g write-tree)
B=$(g rev-parse cure2^{tree})
[ "$A" = "$B" ] && echo "ok    rows in order over stack3 give cure2's tree ($A)" || echo "FAIL  rows in order differ from cure2 ($A vs $B)"
GIT_INDEX_FILE=$IDX g read-tree cure2; GIT_INDEX_FILE=$IDX g apply --cached -R "$P" && [ "$(GIT_INDEX_FILE=$IDX g write-tree)" = "$(g rev-parse stack3^{tree})" ] && echo "ok    cure.patch reverses on cure2 to stack3"
shasum -a 256 "$P" "$D"/rows/*.patch "$F" "$R" "$K" | sed "s#$L/##"
