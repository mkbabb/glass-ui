#!/usr/bin/env bash
# apply-r3.sh <tree> <patch-dir>: build round 3. Each chain applies into a scratch index over
# the tree's `base` branch (release/11.2.0 at 2ffa97b9e); the worktree and HEAD are never
# touched. <patch-dir> holds this lane's patches as they are to be saved.
set -euo pipefail
T="$1"; R="$2"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
AM=$BL/design/atlas-minor/rows
P=$BL/design/ports-1112/patches
DR=$BL/design/dock-rail/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
A=$BL/design/m1-asks
H=$BL/design/dock-hover
ST=$BL/design/slider-tint/G-RC1-7.patch
IDX=$(mktemp "$BL/design/m1-ports/harness/r3/.idx.XXXXXX")
trap 'rm -f "$IDX"' EXIT
BASE=$(git -C "$T" rev-parse base)
echo "base $(git -C "$T" log -1 --format='%h %s' base)"
for f in "$R"/M-*.patch "$ST" "$H/cure.patch" "$H/press-idle.patch" "$DR" "$RL" "$A/M-13.over-M-10.patch" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" "$P"/45-*.patch "$P"/146-*.patch "$P"/54-*.patch "$P"/57-*.patch; do
  printf '  %s %s %s\n' "$(shasum -a 256 "$f" | cut -c1-8)" "$(stat -f '%Sm' -t '%m-%d %H:%M' "$f")" "$(basename "$(dirname "$f")")/$(basename "$f")"
done
chain() {
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE"
  local line="[$label]"
  for s in "$@"; do
    local f="$s"; [ -f "$f" ] || f="$R/$s.patch"
    if out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$f" 2>&1); then line+=" $(basename "$f" .patch)=ok"
    else line+=" $(basename "$f" .patch)=NO($(echo "$out" | grep -m1 'error:' | sed 's/error: //'))"; echo "$line"; return 0; fi
  done
  echo "$line"
}
SIX=(M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25)
echo "-- each row alone on release/11.2.0"
for r in "${SIX[@]}"; do chain "alone" "$r"; done
echo "-- rc.3"
chain "the six" "${SIX[@]}"
chain "the six, reversed" M-25 M-12 M-11 M-10.over-dock-frames M-9.over-dock-frames M-8
chain "rc.3: six, M-13 over M-10, slider tint" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST"
chain "slider tint, then the six" "$ST" "${SIX[@]}"
chain "rc.3, then dock-rail" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$DR"
chain "rc.3, then press-idle" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$H/press-idle.patch"
chain "rc.3, then the hover cure" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$H/cure.patch"
chain "rc.3, M-5, M-4 over phone, M-11-dialog" "${SIX[@]}" "$A/M-13.over-M-10.patch" "$ST" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11-dialog
echo "-- ports against the recut rows"
chain "M-12, 146 over M-12" M-12 "$P/146-range-end-and-command-field-rings.over-M-12.patch"
chain "146, then M-12" "$P/146-range-end-and-command-field-rings.patch" M-12
chain "ports 45, M-12 over 45" "$P/45-select-command-coarse-floor.patch" M-12.over-ports-45
chain "M-12, then ports 45" M-12 "$P/45-select-command-coarse-floor.patch"
chain "ports 45, M-12 over 45, 146 over M-12" "$P/45-select-command-coarse-floor.patch" M-12.over-ports-45 "$P/146-range-end-and-command-field-rings.over-M-12.patch"
chain "ports 54, 57, then M-25" "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch" M-25
chain "M-25, then ports 54, 57" M-25 "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch"
echo "-- repin-leave on the head"
chain "repin-leave alone" "$RL"
chain "M-12, then repin-leave" M-12 "$RL"
