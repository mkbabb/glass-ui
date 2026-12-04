#!/usr/bin/env bash
# order.sh (round 8): the "one order" line of stack.sh split by lane: which of the other lanes'
# forward-applying patches meet each other, and GM-5 and GM-12 over each lane's set.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"; BL="$(cd "$LANE/../.." && pwd)"; D="$BL/design"
BASE="$LANE/trees/b8-base"; [ -d "$BASE/.git" ] || exit 1
TMP="$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/b8ord.XXXX)"; IDX="$TMP/index"; trap 'rm -rf "$TMP"' EXIT
gi() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
S=("$D/surfaces-1112/r85.patch" "$D/surfaces-1112/r203.patch" "$D/surfaces-1112/r68.patch" "$D/surfaces-1112/r167.patch")
SH="$D/sheet-rows/cure.patch"
inturn() { gi read-tree HEAD; local s=""; for o in "$@"; do gi apply --cached "$o" 2>/dev/null || s="$s ${o#"$BL"/}"; done; echo "${s:- none}"; }
echo "== the order check, split by lane (round 8)"
echo "  the surfaces lane's four, then the sheet lane's cure, none of mine: fails at:$(inturn "${S[@]}" "$SH")"
echo "  the surfaces lane's four, then GM-5 and GM-12: fails at:$(inturn "${S[@]}" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch")"
echo "  the sheet lane's cure, then GM-5 and GM-12: fails at:$(inturn "$SH" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch")"
echo "  GM-5 and GM-12, then the surfaces lane's four: fails at:$(inturn "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "${S[@]}")"
for a in "${S[@]}"; do gi read-tree HEAD; gi apply --cached "$a"; if gi apply --cached --check "$SH" 2>/dev/null; then r=applies; else r="does not apply: $(gi apply --cached --check "$SH" 2>&1 | head -1)"; fi; echo "  the sheet lane's cure over ${a#"$BL"/}: $r"; done
