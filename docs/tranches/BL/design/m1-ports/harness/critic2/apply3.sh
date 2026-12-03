#!/usr/bin/env bash
# apply3.sh <tree>: critic round 2, resumed 2026-12-02 on release/11.2.0 at 2ffa97b9e
# (11.2.0-rc.2). Each chain applies its patches in turn into a scratch index over the
# tree's `base` branch, and says where each lands. Never touches the tree's worktree or
# HEAD; the scratch index is removed on exit. (apply2.sh is the stopped Dec 1 run's.)
set -euo pipefail
T="$1"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-ports
AM=$BL/design/atlas-minor/rows
P=$BL/design/ports-1112/patches
DR=$BL/design/dock-rail/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
A=$BL/design/m1-asks
H=$BL/design/dock-hover
IDX=$(mktemp "$M/harness/critic2/.idx.XXXXXX")
trap 'rm -f "$IDX"' EXIT
BASE=$(git -C "$T" rev-parse base)
echo "base $(git -C "$T" log -1 --format='%h %s' base)"
for f in "$M"/M-*.patch "$H/cure.patch" "$H/press-idle.patch" "$DR" "$RL" "$A/M-13.patch" "$A/M-13.over-M-10.patch" "$A/M-14.patch" "$AM/4-M-5.patch" "$AM/5-M-4.patch" "$AM/5-M-4.over-phone.patch" "$P"/45-*.patch "$P"/146-*.patch "$P"/51-*.patch "$P"/54-*.patch "$P"/57-*.patch "$P"/64a-*.patch; do
  printf '  %s %s %s\n' "$(shasum -a 256 "$f" | cut -c1-8)" "$(stat -f '%Sm' -t '%m-%d %H:%M' "$f")" "${f#$BL/}"
done
chain() {
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE"
  local line="[$label]"
  for s in "$@"; do
    local f="$s"; [ -f "$f" ] || f="$M/$s.patch"
    if out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$f" 2>&1); then line+=" $(basename "$f" .patch)=ok"
    else line+=" $(basename "$f" .patch)=NO($(echo "$out" | grep -m1 'error:' | sed 's/error: //'))"; echo "$line"; return 0; fi
  done
  echo "$line"
}
echo "-- each row alone on the head"
for r in M-8 M-9 M-9.over-dock-frames M-10 M-10.over-dock-frames M-10.over-M-13 M-11 M-11-dialog M-12 M-12.over-ports-45 M-25; do chain "alone" "$r"; done
echo "-- the six for rc.3 in LANDING's order, then the asks"
chain "six" M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25
chain "six, M-13 over M-10" M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25 "$A/M-13.over-M-10.patch"
chain "M-14 on the head (landed in rc.1?)" "$A/M-14.patch"
chain "M-13 alone" "$A/M-13.patch"
chain "M-13, then M-10 over M-13" "$A/M-13.patch" M-10.over-M-13
echo "-- the dock-hover lane (11.1.4) against M-9, M-10 and M-13"
chain "hover cure alone" "$H/cure.patch"
chain "hover cure, press-idle" "$H/cure.patch" "$H/press-idle.patch"
chain "press-idle alone" "$H/press-idle.patch"
chain "hover cure, then M-10 over df" "$H/cure.patch" M-10.over-dock-frames
chain "hover cure, press-idle, then M-9 over df" "$H/cure.patch" "$H/press-idle.patch" M-9.over-dock-frames
chain "M-10 over df, then hover cure" M-10.over-dock-frames "$H/cure.patch"
chain "M-10 over df, then press-idle" M-10.over-dock-frames "$H/press-idle.patch"
chain "M-9, M-10 over df, M-13 over M-10, then hover cure" M-9.over-dock-frames M-10.over-dock-frames "$A/M-13.over-M-10.patch" "$H/cure.patch"
chain "M-9, M-10 over df, M-13 over M-10, then press-idle" M-9.over-dock-frames M-10.over-dock-frames "$A/M-13.over-M-10.patch" "$H/press-idle.patch"
chain "hover cure, then M-13" "$H/cure.patch" "$A/M-13.patch"
echo "-- other lanes' pending rows over the six"
chain "dock-rail alone" "$DR"
chain "six, then dock-rail" M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25 "$DR"
chain "dock-rail, then M-9 and M-10 over df" "$DR" M-9.over-dock-frames M-10.over-dock-frames
chain "ports 51 then M-9 over df" "$P/51-dock-cap-scroll-timeline.patch" M-9.over-dock-frames
chain "M-9 over df then ports 51" M-9.over-dock-frames "$P/51-dock-cap-scroll-timeline.patch"
chain "M-10 over df then ports 64a" M-10.over-dock-frames "$P/64a-dock-holds-under-resting-pointer.patch"
chain "ports 64a then M-10 over df" "$P/64a-dock-holds-under-resting-pointer.patch" M-10.over-dock-frames
chain "M-12, 146 over M-12" M-12 "$P/146-range-end-and-command-field-rings.over-M-12.patch"
chain "146, then M-12" "$P/146-range-end-and-command-field-rings.patch" M-12
chain "ports 45, M-12 over 45" "$P/45-select-command-coarse-floor.patch" M-12.over-ports-45
chain "ports 54, 57, then M-25" "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch" M-25
chain "M-25, then ports 54, 57" M-25 "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch"
echo "-- atlas-minor's motion rows and repin-leave on the head (the phone landed in 11.1.2)"
chain "repin-leave alone" "$RL"
chain "M-5, M-4 over phone" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch"
chain "M-11, M-5, M-4 over phone, M-11-dialog" M-11 "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11-dialog
chain "M-5, M-4 over phone, M-11, M-11-dialog" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11 M-11-dialog
