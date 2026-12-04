#!/usr/bin/env bash
set -euo pipefail
S=/private/tmp/claude-504/s/988127592248/scratchpad
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
P=$D/slider-1112/patches; PP=$D/ports-1112/patches
T=$D/slider-1112/trees/crit2-12; test -d $T/.git
export GIT_INDEX_FILE=$S/idx-op; rm -f $GIT_INDEX_FILE; git -C $T read-tree base
out=""
for p in 44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer; do
  git -C $T apply --cached $PP/$p.patch 2>/dev/null && out="$out ok" || out="$out FAIL:$p"; done
echo "ports order:$out"; out=""
for m in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112; do
  git -C $T apply --cached $P/$m.patch 2>/dev/null && out="$out ok" || out="$out FAIL:$m"; done
echo "five over ports:$out"
echo "146 11.1.x cut, then 149, 152op, 148, 150op, 219:"
rm -f $GIT_INDEX_FILE; git -C $T read-tree base
for p in 44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer; do git -C $T apply --cached $PP/$p.patch; done
ls $PP | grep 146 | head
