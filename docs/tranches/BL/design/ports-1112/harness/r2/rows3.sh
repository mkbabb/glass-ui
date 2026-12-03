#!/usr/bin/env bash
# rows3.sh <h4|rc3>: rebuilds that tree's chain and only-<row> branches with the rows
# in landing order, each tree with its own cut of 45 and 146.
H="$(cd "$(dirname "$0")" && pwd)"
ROWS="44:44-select-chevron-own-trigger 45:45-select-command-coarse-floor 47:47-indicator-layout-pixels 48:48-disclosure-armed 51:51-dock-cap-scroll-timeline 52a:52a-no-overshoot-past-panel 52b:52b-selected-chip-fill-and-rim 53:53-static-dock-hairline 54:54-pager-never-run-destination 57:57-pager-end-dot-whole 60:60-dock-compact-slop 61:61-aurora-fallback-ellipse 62:62-paper-grid-knob 64a:64a-dock-holds-under-resting-pointer 146:146-range-end-and-command-field-rings"
if [ "$1" = rc3 ]; then
    ROWS=$(echo "$ROWS" | sed 's/45:45-select-command-coarse-floor/45:45-select-coarse-floor.over-rc3/; s/146:146-range-end-and-command-field-rings/&.over-M-12/')
fi
exec bash "$H/chain3.sh" "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/ports-1112/trees/$1" $ROWS
