#!/usr/bin/env bash
# ports.sh: on each base tree, a `ports` branch with the ports lane's patches applied
# in that lane's landing order for the head (LANDING.md as it stands), one commit each.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
P=$GU/docs/tranches/BL/design/ports-1112/patches
g() { local tree=$1; shift; [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused $tree"; exit 9; }; git -C "$tree" -c user.name=lane -c user.email=lane@local "$@"; }
order20="44-select-chevron-own-trigger 45-select-coarse-floor.over-rc3 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 52b-selected-chip-fill-and-rim 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer 146-range-end-and-command-field-rings.over-M-12"
order12="44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer"
run() {
  local tree=$1 order=$2
  g "$tree" branch -f ports HEAD
  g "$tree" switch -q ports
  for p in $order; do
    g "$tree" apply --index "$P/$p.patch"
    g "$tree" commit -q -m "ports: $p"
    echo "$(basename "$tree"): $p"
  done
  sha256sum "$P"/*.patch | sed "s|$P/||" > "$DIR/record/ports-patch-sums-$(basename "$tree").txt"
}
run $DIR/trees/b20 "$order20"
run $DIR/trees/b12 "$order12"
