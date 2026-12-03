#!/usr/bin/env bash
# Re-check at 13:10: ports' 146 was recut at 13:06 (its test's types). The six 11.2.0 cuts over ports' order as it stands.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
P=$DIR/patches
PP=$GU/docs/tranches/BL/design/ports-1112/patches
t=$DIR/trees/crit-20
[ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ] || { echo "not the tree's root"; exit 1; }
[ -z "$(git -C "$t" status --porcelain)" ] || { echo "tree not clean"; exit 1; }
commit() { git -C "$1" add -A >/dev/null; git -C "$1" -c user.name=critic -c user.email=critic@local commit -q -m "$2"; }
git -C "$t" checkout -q leave
git -C "$t" checkout -q -b ports3
for p in 44-select-chevron-own-trigger.patch 45-select-coarse-floor.over-rc3.patch 47-indicator-layout-pixels.patch 48-disclosure-armed.patch 51-dock-cap-scroll-timeline.patch 52a-no-overshoot-past-panel.patch 52b-selected-chip-fill-and-rim.patch 53-static-dock-hairline.patch 54-pager-never-run-destination.patch 60-dock-compact-slop.patch 61-aurora-fallback-ellipse.patch 62-paper-grid-knob.patch 64a-dock-holds-under-resting-pointer.patch 146-range-end-and-command-field-rings.over-M-12.patch; do
  git -C "$t" apply "$PP/$p" || { echo "ports FAILED $p"; exit 1; }
done
commit "$t" "ports' 11.2.0 order at 13:06"
git -C "$t" checkout -q -b cure3
for r in 149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target; do
  if git -C "$t" apply "$P/$r.1120.patch"; then echo "applies: $r.1120"; commit "$t" "$r"; else echo "FAILS: $r.1120"; exit 1; fi
done
echo "--- cure vs cure3 (files differing):"
git -C "$t" diff --stat cure cure3 | cat
git -C "$t" checkout -q base
