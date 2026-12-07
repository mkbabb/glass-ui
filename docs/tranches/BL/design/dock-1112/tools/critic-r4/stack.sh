#!/usr/bin/env bash
# stack.sh (critic round 4): in trees/c1, commits the lane's round-4 cure.patch over the
# tag c4-h1121 (branch r4c, tag c4-cure), then checks every claim in LANDING's "How they
# stack" in a scratch index kept in the session's scratch directory: each row alone over
# c4-h1121, c4-fold and c4-v1120; 12 on 01; cure.patch over each; the rows in order against
# cure.patch's tree; cure.patch reversed; rings-1121 before and after; capsule-fission with
# the cure, with each row, and with the cure less capsule.css.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
C=$D/trees/c1; L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=/private/tmp/claude-504/s/988127592248/scratchpad
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
g() { git -C "$C" -c user.name=critic -c user.email=critic@local "$@"; }
P=$D/cure.patch; RINGS=$L/rings-1121/cure.patch; CF=$L/capsule-fission/cure-over-1121.patch
if ! g rev-parse -q --verify c4-cure >/dev/null; then
  g checkout -q -B r4c c4-h1121
  g apply "$P"; g add -A src tests; g commit -q -m "dock-1112 r4 cure $(shasum -a 256 "$P" | cut -c1-12)"; g tag c4-cure
fi
IDX=$S/idx-c1r4
chk() { local label="$1" b="$2"; shift 2; GIT_INDEX_FILE=$IDX g read-tree "$b"; local p
  for p in "$@"; do GIT_INDEX_FILE=$IDX g apply --cached "$p" 2>/dev/null || { echo "FAIL  $label at $(basename "$p" | cut -c1-34)"; return 0; }; done; echo "ok    $label"; }
for r in "$D"/rows/*.patch; do n=$(basename "$r" | cut -c1-2); for b in c4-h1121 c4-fold c4-v1120; do chk "row $n alone over $b" "$b" "$r"; done; done
for b in c4-h1121 c4-fold c4-v1120; do chk "row 12 on 01 over $b" "$b" "$D"/rows/01-*.patch "$D"/rows/12-*.patch; done
for b in c4-h1121 c4-fold c4-v1120; do chk "cure over $b" "$b" "$P"; done
GIT_INDEX_FILE=$IDX g read-tree c4-h1121; for r in "$D"/rows/*.patch; do GIT_INDEX_FILE=$IDX g apply --cached "$r"; done; A=$(GIT_INDEX_FILE=$IDX g write-tree)
B=$(g rev-parse 'c4-cure^{tree}')
if [ "$A" = "$B" ]; then echo "ok    rows in order over c4-h1121 give c4-cure's tree ($A)"; else echo "FAIL  rows in order differ from c4-cure ($A vs $B)"; fi
GIT_INDEX_FILE=$IDX g read-tree c4-cure; GIT_INDEX_FILE=$IDX g apply --cached -R "$P"
if [ "$(GIT_INDEX_FILE=$IDX g write-tree)" = "$(g rev-parse 'c4-h1121^{tree}')" ]; then echo "ok    cure.patch reverses on c4-cure to c4-h1121"; else echo "FAIL  reverse"; fi
chk "rings, then cure, over c4-h1121" c4-h1121 "$RINGS" "$P"
chk "cure, then rings, over c4-h1121" c4-h1121 "$P" "$RINGS"
chk "capsule-fission, then cure, over c4-h1121" c4-h1121 "$CF" "$P"
chk "cure, then capsule-fission, over c4-h1121" c4-h1121 "$P" "$CF"
for r in "$D"/rows/*.patch; do n=$(basename "$r" | cut -c1-2); chk "row $n alone over capsule-fission" c4-h1121 "$CF" "$r"; done
X=$S/c4-nocap.patch
g diff c4-h1121 c4-cure -- . ':(exclude)src/components/dock/styles/capsule.css' > "$X"
chk "cure without capsule.css over capsule-fission" c4-h1121 "$CF" "$X"
echo "c4-cure tree $(g rev-parse 'c4-cure^{tree}'); d1 r4-d tree $(git -C "$D/trees/d1" rev-parse 'r4-d^{tree}')"
shasum -a 256 "$P" "$D"/rows/*.patch "$RINGS" "$CF" | sed "s#$L/##"
