#!/usr/bin/env bash
# compose.sh <mine.patch> — applies <mine.patch> to v11.1.1 alone, and beside each sibling
# patch in both orders, on the clean tree trees/compose; prints which files and hunks part.
set -uo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
BL="$HERE/.."
T="$HERE/trees/compose"
MINE="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
declare -a SIB=(
  "colour-mix|$BL/colormix-crash/cure.patch"
  "phone-scroll cure|$BL/../audit/phone-scroll/cure.patch"
  "phone-scroll scrim|$BL/../audit/phone-scroll/scrim.patch"
  "overflow v12|$BL/overflow/cure.patch"
  "dock-frames|$BL/dock-frames/cure-11.1.2.patch"
  "carousel|$BL/carousel/cure.patch"
  "atlas-rows|$BL/atlas-rows-1112/cure.patch"
  "repin-ink|$BL/repin-ink/cure.patch"
)
reset() { git -C "$T" reset -q --hard HEAD && git -C "$T" clean -qfd; }
try() { # try <label> <patch>
  local out; out="$(git -C "$T" apply --whitespace=nowarn "$2" 2>&1)"
  if [ $? -eq 0 ]; then echo "  $1: applies"; return 0; fi
  echo "  $1: does not apply"; echo "$out" | sed 's/^/      /' | head -12
  local rej; rej="$(cd "$T" && patch -p1 --dry-run -F0 < "$2" 2>&1 | grep -E "FAILED|checking file|offset|fuzz" | grep -B1 -E "FAILED" | head -20)"
  [ -n "$rej" ] && echo "$rej" | sed 's/^/      patch: /'
  return 1
}
reset; echo "alone"; try "mine" "$MINE"
for row in "${SIB[@]}"; do
  label="${row%%|*}"; p="${row#*|}"
  echo "beside $label"
  reset; try "$label first" "$p" && try "then mine" "$MINE"
  reset; try "mine first" "$MINE" && try "then $label" "$p"
done
reset
