#!/usr/bin/env bash
# apply-matrix.sh <tree>: critic round 1. For each stack (a list of sibling patches applied in
# order into a scratch index over the tree's base commit), runs `git apply --cached --check`
# for each row patch. Never touches the tree's worktree or HEAD; the scratch index is removed.
set -euo pipefail
T="$1"
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
M=$BL/design/m1-ports
AM=$BL/design/atlas-minor
P=$BL/design/ports-1112/patches
DF=$BL/design/dock-frames/cure-release-11.1.2.patch
DF0=$BL/design/dock-frames/cure-11.1.2.patch
PH=$BL/audit/phone-scroll/cure.patch
RL=$BL/design/repin-leave/cure-release-11.1.2.patch
M13=$BL/design/m1-asks/M-13.patch
M14=$BL/design/m1-asks/M-14.patch
IDX=$(mktemp "${TMPDIR:-/tmp}/crit-idx.XXXXXX")
trap 'rm -f "$IDX"' EXIT
BASE=$(git -C "$T" rev-parse HEAD)
ROWS=("$M/M-8.patch" "$M/M-9.patch" "$M/M-9.over-dock-frames.patch" "$M/M-10.patch" "$M/M-10.over-dock-frames.patch" "$M/M-10.over-M-13.patch" "$M/M-11.patch" "$M/M-12.patch" "$M/M-12.over-ports-45.patch" "$M/M-25.patch")
stack() {
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$BASE"
  local ok=1
  for s in "$@"; do
    if ! out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$s" 2>&1); then
      echo "[$label] sibling FAIL $(basename "$s"): $(echo "$out" | grep -m2 error | tr '\n' ' ')"; ok=0; break
    fi
  done
  [ $ok = 1 ] || return 0
  local line="[$label]"
  for r in "${ROWS[@]}"; do
    if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$r" >/dev/null 2>&1; then line+=" $(basename "$r" .patch)=ok"; else line+=" $(basename "$r" .patch)=FAIL"; fi
  done
  echo "$line"
}
stack base
stack am-rows-now "$AM/rows/1-M-6.patch" "$AM/rows/2-M-3.patch" "$AM/rows/3-M-1.patch"
stack am-cure "$AM/cure.patch"
stack am-motion "$AM/rows/1-M-6.patch" "$AM/rows/2-M-3.patch" "$AM/rows/3-M-1.patch" "$AM/rows/0-stand-in.patch" "$AM/rows/4-M-5.patch" "$AM/rows/5-M-4.patch"
stack df-release "$DF"
stack df-old "$DF0"
stack df-release+am-rows "$DF" "$AM/rows/1-M-6.patch" "$AM/rows/2-M-3.patch" "$AM/rows/3-M-1.patch"
stack df-release+am-motion "$DF" "$AM/rows/1-M-6.patch" "$AM/rows/2-M-3.patch" "$AM/rows/3-M-1.patch" "$AM/rows/4-M-5.patch" "$AM/rows/5-M-4.patch"
stack phone "$PH"
stack phone+am-motion-over-phone "$PH" "$AM/rows/1-M-6.patch" "$AM/rows/2-M-3.patch" "$AM/rows/3-M-1.patch" "$AM/rows/0-stand-in.patch" "$AM/rows/4-M-5.patch" "$AM/rows/5-M-4.over-phone.patch"
stack repin-leave "$RL"
stack m13 "$M13"
stack m13+m14 "$M13" "$M14"
stack ports-45 "$P/45-select-command-coarse-floor.patch"
stack ports-146 "$P/146-range-end-and-command-field-rings.patch"
stack ports-45+146 "$P/45-select-command-coarse-floor.patch" "$P/146-range-end-and-command-field-rings.patch"
stack ports-54+57 "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch"
stack ports-51+53+60 "$P/51-dock-cap-scroll-timeline.patch" "$P/53-static-dock-hairline.patch" "$P/60-dock-compact-slop.patch"
stack ports-rest "$P/44-select-chevron-own-trigger.patch" "$P/47-indicator-layout-pixels.patch" "$P/48-disclosure-armed.patch" "$P/51-dock-cap-scroll-timeline.patch" "$P/53-static-dock-hairline.patch" "$P/54-pager-never-run-destination.patch" "$P/57-pager-end-dot-whole.patch" "$P/60-dock-compact-slop.patch" "$P/61-aurora-fallback-ellipse.patch" "$P/62-paper-grid-knob.patch" "$P/45-select-command-coarse-floor.patch"
stack df+m13 "$DF" "$M13"
