#!/usr/bin/env bash
# critic-r3-stack.sh: the round-3 critic's stacking reads. git apply --cached against the
# `base` commit of trees/critic-r3 (release/11.2.0 at 101d6f95a without docs/) in a scratch
# index, each chain applied in order, one line per patch (a patch that misses is skipped and
# the chain goes on). Touches no work tree and no branch.
set -euo pipefail
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-asks
T=$M/trees/critic-r3
test -d "$T/.git"
export GIT_INDEX_FILE=$M/trees/.idx-critic-r3
trap 'rm -f "${GIT_INDEX_FILE:?}"' EXIT
chain() {
  local q
  echo "chain:"
  git -C "$T" read-tree base
  for q in "$@"; do
    if git -C "$T" apply --cached "$q" 2>/dev/null; then
      echo "  ok   ${q#$BL/} ($(shasum -a 256 "$q" | cut -c1-8))"
    else
      echo "  MISS ${q#$BL/} ($(shasum -a 256 "$q" | cut -c1-8)): $(git -C "$T" apply --cached --check "$q" 2>&1 | grep -o 'patch failed: [^ ]*' | tr '\n' ' ')"
    fi
  done
}
P=$BL/design/m1-ports
B3=$BL/design/ports-1112/patches
AM=$BL/design/atlas-minor/rows
PH=$BL/audit/phone-scroll/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
DR=$BL/design/dock-rail/cure.patch
M13=$M/M-13.patch
M13O=$M/M-13.over-M-10.patch
M14=$M/M-14.patch
R64=$B3/64a-dock-holds-under-resting-pointer.patch
echo "git apply --cached on $(git -C "$T" log -1 --format=%s base), $(date '+%F %T')"
echo "-- the rows alone on the head"
chain "$M13" "$M14"
chain "$M14" "$M13"
chain "$M13O"
chain "$M14"
echo "-- over M-10 as cut for a tree with dock-frames (section 6.2: the M1 ports, then the asks)"
chain "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
chain "$P/M-10.over-dock-frames.patch" "$M13"
chain "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
chain "$P/M-10.over-dock-frames.patch" "$P/M-9.over-dock-frames.patch" "$M13O" "$M14"
echo "-- the landing stack: dock-and-rail (rc.1), M-9 and M-10 over dock-frames, the asks"
chain "$DR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
echo "-- the other order: M-13, then M-10.over-M-13"
chain "$M13" "$P/M-10.over-M-13.patch"
chain "$M13" "$M14" "$P/M-10.over-M-13.patch"
echo "-- B3's row 64 (64a, useDockState.ts scheduleCollapse), in rc.2 with the asks, both orders"
chain "$R64" "$M13" "$M14"
chain "$M13" "$R64"
chain "$P/M-10.over-dock-frames.patch" "$R64" "$M13O" "$M14"
chain "$P/M-10.over-dock-frames.patch" "$M13O" "$R64"
chain "$DR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$R64" "$M13O" "$M14"
chain "$DR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14" "$R64"
echo "-- section 6.2's order in full: the atlas minor's motion rows, the M1 ports, B3, then the asks;"
echo "   with rc.1's phone, repin-leave and dock-and-rail first, as LIVE gives"
chain "$PH" "$RL" "$DR" "$AM/4-M-5.patch" "$AM/5-M-4.over-phone.patch" \
  "$P/M-8.patch" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$P/M-11.patch" "$P/M-11-dialog.patch" "$P/M-12.patch" "$P/M-25.patch" \
  "$B3/44-select-chevron-own-trigger.patch" "$B3/45-select-command-coarse-floor.patch" "$B3/47-indicator-layout-pixels.patch" \
  "$B3/48-disclosure-armed.patch" "$B3/51-dock-cap-scroll-timeline.patch" "$B3/52a-no-overshoot-past-panel.patch" \
  "$B3/52b-selected-chip-fill-and-rim.patch" "$B3/53-static-dock-hairline.patch" "$B3/54-pager-never-run-destination.patch" \
  "$B3/57-pager-end-dot-whole.patch" "$B3/60-dock-compact-slop.patch" "$B3/61-aurora-fallback-ellipse.patch" \
  "$B3/62-paper-grid-knob.patch" "$R64" "$B3/146-range-end-and-command-field-rings.patch" \
  "$M13O" "$M14"
