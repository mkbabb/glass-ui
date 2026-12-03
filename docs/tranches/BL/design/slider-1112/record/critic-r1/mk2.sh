#!/usr/bin/env bash
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
P=$DIR/patches
PP=$GU/docs/tranches/BL/design/ports-1112/patches
t=$T/crit-20
[ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ] || { echo "not the tree's root"; exit 1; }
commit() { git -C "$1" add -A >/dev/null; git -C "$1" -c user.name=critic -c user.email=critic@local commit -q -m "$2"; }
applyall() { local tree=$1; shift; for p in "$@"; do git -C "$tree" apply "$p" || { echo "FAILED $p on $tree"; exit 1; }; done; }
git -C "$t" status --short | head
git -C "$t" checkout -q base
git -C "$t" branch -D cure
git -C "$t" checkout -q -b leave
applyall "$t" $GU/docs/tranches/BL/design/repin-leave/landing.patch
commit "$t" "repin-leave landing.patch (11.1.4's leave, 11.2.0 cut)"
git -C "$t" checkout -q -b portsL
applyall "$t" $PP/44-select-chevron-own-trigger.patch $PP/45-select-coarse-floor.over-rc3.patch $PP/47-indicator-layout-pixels.patch $PP/48-disclosure-armed.patch $PP/51-dock-cap-scroll-timeline.patch $PP/52a-no-overshoot-past-panel.patch $PP/52b-selected-chip-fill-and-rim.patch $PP/53-static-dock-hairline.patch $PP/54-pager-never-run-destination.patch $PP/60-dock-compact-slop.patch $PP/61-aurora-fallback-ellipse.patch $PP/62-paper-grid-knob.patch $PP/64a-dock-holds-under-resting-pointer.patch $PP/146-range-end-and-command-field-rings.over-M-12.patch
commit "$t" "ports' 11.2.0 order as it stands"
git -C "$t" checkout -q -b cure
for r in 149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target; do applyall "$t" $P/$r.1120.patch; commit "$t" "$r"; done
git -C "$t" log --oneline | cat
# Without ports, without leave: each 1120 cut alone, and 149's src-only hunks
for r in 149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target; do
  for b in base leave ports; do
    if git -C "$t" apply --check --cached "$P/$r.1120.patch" 2>/dev/null; then :; fi
  done
done
t=$T/crit-12
git -C "$t" checkout -q base
git -C "$t" checkout -q -b ports
applyall "$t" $PP/44-select-chevron-own-trigger.patch $PP/45-select-command-coarse-floor.patch $PP/47-indicator-layout-pixels.patch $PP/48-disclosure-armed.patch $PP/51-dock-cap-scroll-timeline.patch $PP/52a-no-overshoot-past-panel.patch $PP/53-static-dock-hairline.patch $PP/54-pager-never-run-destination.patch $PP/60-dock-compact-slop.patch $PP/61-aurora-fallback-ellipse.patch $PP/62-paper-grid-knob.patch $PP/64a-dock-holds-under-resting-pointer.patch
commit "$t" "ports' 11.1.x order as it stands"
git -C "$t" checkout -q -b curep
for r in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112; do applyall "$t" $P/$r.patch; commit "$t" "$r"; done
git -C "$t" checkout -q base
git -C "$t" checkout -q -b cure
for r in 149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press; do applyall "$t" $P/$r.1112.patch; commit "$t" "$r"; done
git -C "$t" log --oneline --all --graph | cat
