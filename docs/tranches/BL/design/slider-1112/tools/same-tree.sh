#!/usr/bin/env bash
# same-tree.sh: each release's patches, applied in order on a scratch index from its
# head, give the very tree the units and the browsers read. Appends to landing-check.txt.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design/slider-1112
P=$GU/docs/tranches/BL/design/ports-1112/patches
S=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad
OUT=$D/record/landing-check.txt
same() { # tree head want label patches...
    local tree=$1 head=$2 want=$3 label=$4; shift 4
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ]
    export GIT_INDEX_FILE=$S/idx-same
    git -C "$tree" read-tree "$head"
    for f in "$@"; do git -C "$tree" apply --cached "$f"; done
    local t; t=$(git -C "$tree" write-tree)
    unset GIT_INDEX_FILE
    if git -C "$tree" diff --quiet "$t" "$want"; then echo "== $label: the patches in order give the read tree ($want)" >> "$OUT"; else echo "== $label: DIFFERS from $want" >> "$OUT"; fi
}
o20="44-select-chevron-own-trigger 45-select-coarse-floor.over-rc3 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 52b-selected-chip-fill-and-rim 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer 146-range-end-and-command-field-rings.over-M-12"
mine20=(149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target)
mine12=(149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press)
files20=(); for p in $o20; do files20+=("$P/$p.patch"); done
for m in "${mine20[@]}"; do files20+=("$D/patches/$m.1120.patch"); done
files12=(); for m in "${mine12[@]}"; do files12+=("$D/patches/$m.1112.patch"); done
same "$D/trees/b20" ceef97d cure "11.2.0 (ports' order as it stands, then this lane's six)" "${files20[@]}"
same "$D/trees/bare12" 07e9585 bare12 "11.1.2 bare (this lane's five)" "${files12[@]}"
tail -2 "$OUT"
