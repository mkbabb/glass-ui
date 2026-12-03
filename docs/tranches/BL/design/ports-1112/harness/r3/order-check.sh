#!/usr/bin/env bash
# order-check.sh: applies LANDING's two orders in sequence on a scratch branch of each
# head's tree (11.1.x on h4, 11.2.0 on rc3), then puts the tree back on `chain`. Prints
# one line per patch.
source "$(dirname "$0")/lib.sh"
D="$R2/patches"
check() {
    local tree="$1"; shift
    local P="$TREES/$tree"
    t "$P" checkout -q -f -B ordchk base
    for f in "$@"; do
        if t "$P" apply --index "$D/$f.patch" 2>/dev/null; then echo "$tree applies $f"; else echo "$tree FAILS $f"; fi
    done
    t "$P" commit -q -m "landing order check" || true
    t "$P" checkout -q -f chain
}
check h4 44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer
check rc3 44-select-chevron-own-trigger 45-select-coarse-floor.over-rc3 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 52b-selected-chip-fill-and-rim 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer 146-range-end-and-command-field-rings.over-M-12
