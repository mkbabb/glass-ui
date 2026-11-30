#!/usr/bin/env bash
# compose.sh <tree> <mine.patch>: on <tree> (a clean v11.1.1 git root), applies <mine.patch>
# alone, then beside each sibling lane's patch in both orders, with git apply (no fuzz);
# where a pair parts, names each file and hunk that does not apply (patch --dry-run -F0).
# The tree is reset to its commit after each try.
set -uo pipefail
HERE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$HERE/.."
T="$(cd "$1" && pwd)"
MINE="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"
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
  echo "  $1: does not apply"
  (cd "$T" && patch -p1 --dry-run -F0 --verbose < "$2" 2>&1) |
    awk '/^Patching file/{f=$3} /^Hunk #[0-9]+ failed/{print "      " f " " $1 " " $2 " " $4 " " $5}' | head -20
  return 1
}
for row in "${SIB[@]}"; do echo "${row%%|*}: $(shasum -a 256 "${row#*|}" | cut -c1-8) $(date -r "${row#*|}" '+%b %d %H:%M')"; done
reset; echo "alone"; try "mine" "$MINE"
for row in "${SIB[@]}"; do
  label="${row%%|*}"; p="${row#*|}"
  echo "beside $label"
  reset; try "$label first" "$p" && try "then mine" "$MINE"
  reset; try "mine first" "$MINE" && try "then $label" "$p"
done
reset
