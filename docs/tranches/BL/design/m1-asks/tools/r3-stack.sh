#!/usr/bin/env bash
# r3-stack.sh [tree]: round 3's stacking reads. git apply --cached against a tree's `base`
# commit in a scratch index (default trees/r3: release/11.2.0 at 27a8330cf without docs/;
# trees/r3-head: the branch at 101d6f95a, with dock-frames landed), each chain applied in
# order, one line per patch (a patch that misses is skipped and the chain goes on).
# Touches no work tree and no branch.
set -euo pipefail
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-asks
T=$M/trees/${1:-r3}
test -d "$T/.git"
export GIT_INDEX_FILE=$M/trees/.idx-${1:-r3}
trap 'rm -f "${GIT_INDEX_FILE:?}"' EXIT
chain() {
  local q
  echo "chain: $*" | sed "s#$BL/##g"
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
AMR=$BL/design/atlas-minor/rows
PH=$BL/audit/phone-scroll/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
DFR=$BL/design/dock-frames/cure-release-11.1.2.patch
DR=$BL/design/dock-rail/cure.patch
M13=$M/M-13.patch
M13O=$M/M-13.over-M-10.patch
M14=$M/M-14.patch
echo "git apply --cached on $(git -C "$T" log -1 --format=%s base), $(date '+%F %T')"
if [ "${1:-r3}" = r3-head ]; then
  echo "-- dock-frames is on this head (0f76cef5b, merged as 816751aab); the rows on it"
  chain "$M13" "$M14"
  chain "$M14" "$M13"
  chain "$M13O"
  echo "-- over M-10 as the M1 ports cut it for a tree with dock-frames, with and without M-9 and dock-and-rail"
  chain "$P/M-10.over-dock-frames.patch" "$M13" "$M14"
  chain "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
  chain "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
  chain "$DR" "$M13" "$M14"
  echo "-- the landing stack: dock-and-rail (rc.1), then B14's dock rows, then the asks"
  chain "$DR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
  echo "-- the rest of the train in LIVE's order (rc.1: the phone, repin-leave, dock-and-rail; rc.2: B14, B3, the asks)"
  chain "$PH" "$RL" "$DR" \
    "$P/M-8.patch" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$P/M-11.patch" "$P/M-12.patch" "$P/M-25.patch" \
    "$B3/44-select-chevron-own-trigger.patch" "$B3/45-select-command-coarse-floor.patch" "$B3/47-indicator-layout-pixels.patch" \
    "$B3/48-disclosure-armed.patch" "$B3/51-dock-cap-scroll-timeline.patch" "$B3/52a-no-overshoot-past-panel.patch" \
    "$B3/52b-selected-chip-fill-and-rim.patch" "$B3/53-static-dock-hairline.patch" "$B3/54-pager-never-run-destination.patch" \
    "$B3/57-pager-end-dot-whole.patch" "$B3/60-dock-compact-slop.patch" "$B3/61-aurora-fallback-ellipse.patch" \
    "$B3/62-paper-grid-knob.patch" "$B3/146-range-end-and-command-field-rings.patch" \
    "$M13O" "$M14"
  exit 0
fi
echo "-- the rows on the head"
chain "$M13" "$M14"
chain "$M14" "$M13"
chain "$M13O"
echo "-- over M-10 (the M1 ports land before the asks, section 6.2)"
chain "$P/M-10.patch" "$M13" "$M14"
chain "$P/M-10.patch" "$M13O" "$M14"
chain "$P/M-9.patch" "$P/M-10.patch" "$M13O" "$M14"
chain "$P/M-10.patch" "$P/M-9.patch" "$M13O" "$M14"
echo "-- over dock-frames' variant for the head, and the dock-and-rail lane built over it (rc.1)"
chain "$DFR" "$M13" "$M14"
chain "$DFR" "$DR" "$M13" "$M14"
chain "$DFR" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
chain "$DFR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
echo "-- the landing stack: rc.1's dock lanes, then B14's dock rows, then the asks"
chain "$DFR" "$DR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13O" "$M14"
chain "$DFR" "$DR" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$M13" "$M14"
echo "-- the other order, not taken: M-13 first, then the M1 ports' M-10.over-M-13.patch"
chain "$M13" "$P/M-10.over-M-13.patch"
chain "$DFR" "$M13" "$P/M-10.over-M-13.patch"
echo "-- the whole train in LIVE's order (rc.1: dock-frames, the phone, repin-leave, B13's M-2, dock-and-rail; rc.2: B14, B3, the asks)"
chain "$DFR" "$PH" "$RL" "$AMR/6-M-2.patch" "$DR" \
  "$P/M-8.patch" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$P/M-11.patch" "$P/M-12.patch" "$P/M-25.patch" \
  "$B3/44-select-chevron-own-trigger.patch" "$B3/45-select-command-coarse-floor.patch" "$B3/47-indicator-layout-pixels.patch" \
  "$B3/48-disclosure-armed.patch" "$B3/51-dock-cap-scroll-timeline.patch" "$B3/52a-no-overshoot-past-panel.patch" \
  "$B3/52b-selected-chip-fill-and-rim.patch" "$B3/53-static-dock-hairline.patch" "$B3/54-pager-never-run-destination.patch" \
  "$B3/57-pager-end-dot-whole.patch" "$B3/60-dock-compact-slop.patch" "$B3/61-aurora-fallback-ellipse.patch" \
  "$B3/62-paper-grid-knob.patch" "$B3/146-range-end-and-command-field-rings.patch" \
  "$M13O" "$M14"
echo "-- the rows first, then the same train after them"
chain "$P/M-10.patch" "$M13O" "$M14" "$PH" "$RL" "$AMR/6-M-2.patch" "$P/M-8.patch" "$P/M-12.patch" "$P/M-25.patch"
