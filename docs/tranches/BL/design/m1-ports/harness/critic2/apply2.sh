#!/usr/bin/env bash
# apply2.sh <tree>: critic round 2. Each chain applies its patches in turn into a scratch
# index over the tree's `base` branch (release/11.2.0 as read), and says where each lands.
# Never touches the tree's worktree or HEAD; the scratch index is removed on exit.
set -euo pipefail
T="$1"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-ports
AM=$BL/design/atlas-minor/rows
P=$BL/design/ports-1112/patches
DR=$BL/design/dock-rail/cure.patch
PH=$BL/audit/phone-scroll/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
A=$BL/design/m1-asks
IDX=$(mktemp "$M/harness/critic2/.idx.XXXXXX")
trap 'rm -f "$IDX"' EXIT
BASE=$(git -C "$T" rev-parse base)
echo "base $(git -C "$T" log -1 --format='%h %s' base)"
for f in "$M"/M-*.patch "$DR" "$PH" "$RL" "$A/M-13.patch" "$A/M-13.over-M-10.patch" "$A/M-14.patch" "$AM/0-stand-in.patch" "$AM/4-M-5.patch" "$AM/4-M-5.over-repin.patch" "$AM/5-M-4.patch" "$AM/5-M-4.over-phone.patch" "$P"/45-*.patch "$P"/146-*.patch "$P"/51-*.patch "$P"/54-*.patch "$P"/57-*.patch "$P"/64a-*.patch; do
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
echo "-- each row alone on the base"
for r in M-8 M-9 M-9.over-dock-frames M-10 M-10.over-dock-frames M-10.over-M-13 M-11 M-11-dialog M-12 M-12.over-ports-45 M-25; do chain "alone" "$r"; done
echo "-- LANDING's order on the base as it stands (dock-frames merged forward)"
chain "landing 1+2" M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25
chain "landing 1+2, then the asks" M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25 "$A/M-13.over-M-10.patch" "$A/M-14.patch"
chain "dock-rail first" "$DR" M-9.over-dock-frames M-10.over-dock-frames
chain "over-cuts, then dock-rail" M-9.over-dock-frames M-10.over-dock-frames "$DR"
chain "ports 51 then M-9 over df" "$P/51-dock-cap-scroll-timeline.patch" M-9.over-dock-frames
chain "M-9 over df then ports 51" M-9.over-dock-frames "$P/51-dock-cap-scroll-timeline.patch"
chain "ports 64a then M-10 over df" "$P/64a-dock-holds-under-resting-pointer.patch" M-10.over-dock-frames
chain "M-10 over df then ports 64a" M-10.over-dock-frames "$P/64a-dock-holds-under-resting-pointer.patch"
chain "M-10 over df, M-13 over M-10, then ports 64a" M-10.over-dock-frames "$A/M-13.over-M-10.patch" "$P/64a-dock-holds-under-resting-pointer.patch"
chain "M-13 (alone on base)" "$A/M-13.patch"
chain "M-13, then M-10 over M-13" "$A/M-13.patch" M-10.over-M-13
chain "ports 45, M-12 over 45, 146 over M-12" "$P/45-select-command-coarse-floor.patch" M-12.over-ports-45 "$P/146-range-end-and-command-field-rings.over-M-12.patch"
chain "M-12, 146 over M-12" M-12 "$P/146-range-end-and-command-field-rings.over-M-12.patch"
chain "ports 54, 57, then M-25" "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch" M-25
chain "M-25, then ports 54, 57" M-25 "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch"
echo "-- atlas-minor's motion rows (land after phone and repin-leave are merged forward)"
chain "phone, repin-leave" "$PH" "$RL"
chain "repin-leave, phone" "$RL" "$PH"
chain "phone, M-5, M-4 over phone, M-11, M-11-dialog" "$PH" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11 M-11-dialog
chain "M-11, phone, M-5, M-4 over phone, M-11-dialog" M-11 "$PH" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" M-11-dialog
chain "repin-leave, M-5 over repin, M-4, M-11, M-11-dialog" "$RL" "$AM/4-M-5.over-repin.patch" "$AM/5-M-4.patch" M-11 M-11-dialog
chain "M-5, M-4, M-11, M-11-dialog (no stand-in)" "$AM/4-M-5.patch" "$AM/5-M-4.patch" M-11 M-11-dialog
chain "the stand-in on the base" "$AM/0-stand-in.patch"
echo "-- the full 11.2.0 stack, section 2.3 / 6.2 order: ports' in-review rows, M1 ports, asks"
chain "ports 44..64a order with M-12 over 45, 146 over M-12, then the rows" "$P/44-select-chevron-own-trigger.patch" "$P/47-indicator-layout-pixels.patch" "$P/48-disclosure-armed.patch" "$P/51-dock-cap-scroll-timeline.patch" "$P/53-static-dock-hairline.patch" "$P/54-pager-never-run-destination.patch" "$P/60-dock-compact-slop.patch" "$P/61-aurora-fallback-ellipse.patch" "$P/62-paper-grid-knob.patch" "$P/45-select-command-coarse-floor.patch" "$P/52a-no-overshoot-past-panel.patch" "$P/52b-selected-chip-fill-and-rim.patch" "$P/64a-dock-holds-under-resting-pointer.patch" M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12.over-ports-45 M-25
