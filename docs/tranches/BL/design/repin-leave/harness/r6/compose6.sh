#!/usr/bin/env bash
# compose6.sh <base-commit> <mine.patch>: round 5's compose5.sh (the round-4 critic's compose4.sh) with phone-scroll's
# round 7 (cure-round7.patch) and its patch of the moment (cure.patch) both listed. Applies
# <mine.patch> in a scratch git index of <base-commit> alone, then beside each lane's patch
# in both orders (git apply --cached, no fuzz), and names the files where a pair parts.
# Touches no working tree; the index lives in the session scratchpad and is removed.
set -uo pipefail
REPO=/Users/mkbabb/Programming/glass-ui
BL=$REPO/docs/tranches/BL
BASE="$1"; MINE="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"
IDX="${SCRATCH:?set SCRATCH to the session scratchpad}/r6-compose-index"
declare -a SIB=(
  "colour-mix|$BL/design/colormix-crash/cure.patch"
  "phone-scroll cure r7|$BL/audit/phone-scroll/cure-round7.patch"
  "phone-scroll cure now|$BL/audit/phone-scroll/cure.patch"
  "phone-scroll scrim|$BL/audit/phone-scroll/scrim.patch"
  "overflow v12|$BL/design/overflow/cure.patch"
  "dock-frames|$BL/design/dock-frames/cure-11.1.2.patch"
  "carousel|$BL/design/carousel/cure.patch"
  "atlas-rows|$BL/design/atlas-rows-1112/cure.patch"
  "repin-ink|$BL/design/repin-ink/cure.patch"
)
reset() { GIT_INDEX_FILE="$IDX" git -C "$REPO" read-tree "$BASE"; }
try() { local o; o="$(GIT_INDEX_FILE="$IDX" git -C "$REPO" apply --cached --whitespace=nowarn "$2" 2>&1)"; if [ $? -eq 0 ]; then echo "    $1: applies"; return 0; fi
  echo "    $1: does not apply: $(echo "$o" | grep -oE 'patch failed: [^:]+' | sort -u | sed 's/patch failed: //' | tr '\n' ' ')"; return 1; }
echo "base $BASE ($(git -C "$REPO" rev-parse --short "$BASE")), mine $(shasum -a 256 "$MINE" | cut -c1-8)"
for row in "${SIB[@]}"; do echo "  ${row%%|*}: $(shasum -a 256 "${row#*|}" | cut -c1-8) $(date -r "${row#*|}" '+%b %d %H:%M')"; done
reset; echo "alone"; try mine "$MINE"
for row in "${SIB[@]}"; do
  l="${row%%|*}"; p="${row#*|}"; echo "beside $l"
  reset; try "$l first" "$p" && try "then mine" "$MINE"
  reset; try "mine first" "$MINE" && try "then $l" "$p"
done
rm -f "$IDX"
