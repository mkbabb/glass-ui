#!/usr/bin/env bash
# patches.sh: writes one patch per row per release from the lane trees' commits into
# patches/, then checks every order with `git apply --cached` on a scratch index seeded
# from each head (no working tree is touched). Writes record/landing-check.txt.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design/slider-1112
P=$GU/docs/tranches/BL/design/ports-1112/patches
T20=$D/trees/b20 T12=$D/trees/bare12
for t in "$T20" "$T12"; do [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ]; done
mkdir -p "$D/patches"
S=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad
OUT=$D/record/landing-check.txt
: > "$OUT"

rows="149:touch-intent 152:cross-axis-floor-and-chip 148:thumb-first-frame 150:held-fill-shape 219:no-carriers-disabled-press M-15:touch-target"
write() { # tree release head-note row slug
    local tree=$1 rel=$2 note=$3 row=$4 slug=$5
    local c; c=$(git -C "$tree" log --format=%H --grep="^$row:" -1)
    [ -n "$c" ] || return 0
    local f=$D/patches/$row-$slug.$rel.patch
    {
        echo "$(git -C "$tree" log --format=%s -1 "$c")"
        echo
        echo "$note"
        echo
        git -C "$tree" diff --binary "$c~1" "$c"
    } > "$f"
    echo "$f"
}
n20="For release/11.2.0 at d515ec44b (rc.3) with repin-leave/landing.patch and the ports lane's 11.2.0 order applied before it. Apply with git apply from the repo root."
n12="For release/11.1.2 at 7d760cd54. Apply with git apply from the repo root."
for r in $rows; do row=${r%%:*} slug=${r#*:}
    write "$T20" 1120 "$n20" "$row" "$slug" >/dev/null
    [ "$row" = M-15 ] || write "$T12" 1112 "$n12" "$row" "$slug" >/dev/null
done
# 11.1.2 over ports' 11.1.x order: 52a shares the chip rule, the release rule and its
# own test's count with 152 and 150, so those two have their own cut there.
T12P=$D/trees/b12
[ "$(git -C "$T12P" rev-parse --show-toplevel)" = "$T12P" ]
[ "$(git -C "$T12P" branch --show-current)" = cure12p ]
n12p="For release/11.1.2 at 7d760cd54 with the ports lane's 11.1.x order applied before it (its 52a shares this row's hunks). Apply with git apply from the repo root."
write "$T12P" 1112-over-ports "$n12p" 152 cross-axis-floor-and-chip >/dev/null
write "$T12P" 1112-over-ports "$n12p" 150 held-fill-shape >/dev/null
ls -1 "$D/patches" >> "$OUT"

order20="44-select-chevron-own-trigger 45-select-coarse-floor.over-rc3 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 52b-selected-chip-fill-and-rim 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer 146-range-end-and-command-field-rings.over-M-12"
order12="44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer"
mine20="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target"
mine12="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press"

# check <tree> <head> <label> <ports...> -- <mine-suffix> <mine...>
check() {
    local tree=$1 head=$2 label=$3 ports=$4 rel=$5 mine=$6
    export GIT_INDEX_FILE=$S/idx-$label
    git -C "$tree" read-tree "$head"
    echo "== $label: on $head, ports: ${ports:-none}" >> "$OUT"
    for p in $ports; do
        if git -C "$tree" apply --cached "$P/$p.patch" 2>>"$OUT"; then :; else echo "  ports $p: DOES NOT APPLY" >> "$OUT"; fi
    done
    for m in $mine; do
        if git -C "$tree" apply --cached "$D/patches/$m.$rel.patch" 2>/dev/null; then
            echo "  $m.$rel: applies" >> "$OUT"
        else
            echo "  $m.$rel: DOES NOT APPLY" >> "$OUT"
            git -C "$tree" apply --cached --check "$D/patches/$m.$rel.patch" 2>&1 | sed 's/^/      /' | head -4 >> "$OUT" || true
        fi
    done
    unset GIT_INDEX_FILE
}
# each alone on its head
alone() {
    local tree=$1 head=$2 label=$3 rel=$4 mine=$5
    export GIT_INDEX_FILE=$S/idx-$label
    echo "== $label: each alone on $head" >> "$OUT"
    for m in $mine; do
        git -C "$tree" read-tree "$head"
        if git -C "$tree" apply --cached --check "$D/patches/$m.$rel.patch" 2>/dev/null; then echo "  $m.$rel: applies alone" >> "$OUT"; else echo "  $m.$rel: needs an earlier row or a ports row" >> "$OUT"; fi
    done
    unset GIT_INDEX_FILE
}
check "$T20" ceef97d 1120-over-ports "$order20" 1120 "$mine20"
check "$T20" ceef97d 1120-bare "" 1120 "$mine20"
alone "$T20" 9bcc4e5 1120-alone-over-ports 1120 "$mine20"
check "$T12" 07e9585 1112-bare "" 1112 "$mine12"
check "$T12" 07e9585 1112-over-ports "$order12" 1112 "$mine12"
check12p() {
    export GIT_INDEX_FILE=$S/idx-1112p
    git -C "$T12" read-tree 07e9585
    echo "== 1112-over-ports, with the over-ports cuts of 152 and 150" >> "$OUT"
    for p in $order12; do git -C "$T12" apply --cached "$P/$p.patch"; done
    for m in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112; do
        if git -C "$T12" apply --cached "$D/patches/$m.patch" 2>/dev/null; then echo "  $m: applies" >> "$OUT"; else echo "  $m: DOES NOT APPLY" >> "$OUT"; fi
    done
    local tree; tree=$(git -C "$T12" write-tree)
    if git -C "$T12" diff --quiet "$tree" cure12p; then echo "  the result is the tree the over-ports units ran on (cure12p)" >> "$OUT"; else echo "  the result DIFFERS from cure12p" >> "$OUT"; fi
    unset GIT_INDEX_FILE
}
check12p
check "$T12" 07e9585 1112-over-ports-and-146 "$order12 146-range-end-and-command-field-rings" 1112 "$mine12"
alone "$T12" 07e9585 1112-alone 1112 "$mine12"
cat "$OUT"
