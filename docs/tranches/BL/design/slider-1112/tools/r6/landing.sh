#!/usr/bin/env bash
# landing.sh (round 6): checks every order LANDING.md names with `git apply --cached` on a scratch
# index seeded from each head's archive commit (`base` in trees/r6-20 is release/11.2.0 at
# f9115f69a, in trees/r2-12 release/11.1.2 at 7d760cd54; docs/ left out). An archive keeps
# each file's blob, so a `-3` finds the head's preimages. No working tree and no release
# checkout is touched. Writes record/r6/landing-check.txt.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design/slider-1112
DS=$GU/docs/tranches/BL/design
P=$DS/ports-1112/patches
T20=$D/trees/r6-20 T12=$D/trees/r2-12
for t in "$T20" "$T12"; do [ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ]; done
S=${SCRATCH:?set SCRATCH to a scratch folder}
OUT=$D/record/r6/landing-check.txt
: > "$OUT"
mine20="149-touch-intent 219-no-carriers-disabled-press M-15-touch-target"
mine12="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press"
over12="149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112"
order12="44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer"

seed() { export GIT_INDEX_FILE=$S/idx-$1; git -C "$2" read-tree "${3:-base}"; }
try() { # tree file label [3]
    if [ "${4:-}" = 3 ]; then
        if git -C "$1" apply --cached -3 "$2" >/dev/null 2>&1; then echo "  $3: applies with -3" >> "$OUT"; else echo "  $3: DOES NOT APPLY, even with -3" >> "$OUT"; return 1; fi
    elif git -C "$1" apply --cached "$2" 2>/dev/null; then echo "  $3: applies" >> "$OUT"
    else echo "  $3: DOES NOT APPLY" >> "$OUT"; git -C "$1" apply --cached --check "$2" 2>&1 | sed 's/^/      /' | head -3 >> "$OUT" || true; return 1; fi
}
same() { # tree branch
    if git -C "$1" diff --quiet "$(git -C "$1" write-tree)" "$2"; then echo "  the result is $2's tree, the tree the units and cells read" >> "$OUT"; else echo "  the result DIFFERS from $2" >> "$OUT"; fi
}
echo "release/11.2.0 at $(git -C /Users/mkbabb/Programming/.glass-release-1120 rev-parse --short release/11.2.0), release/11.1.2 at $(git -C /Users/mkbabb/Programming/.glass-release-1112 rev-parse --short release/11.1.2), read $(date '+%F %T')" >> "$OUT"

echo "== 11.2.0: 152, 148 and 150 as landed (each .1120 cut reverses clean on f9115f69a, in reverse order)" >> "$OUT"
seed l20 "$T20"
for m in 150-held-fill-shape 148-thumb-first-frame 152-cross-axis-floor-and-chip; do
    if git -C "$T20" apply --cached -R "$D/patches/$m.1120.patch" 2>/dev/null; then echo "  $m: reverses" >> "$OUT"; else echo "  $m: DOES NOT REVERSE" >> "$OUT"; fi
done
unset GIT_INDEX_FILE

echo "== 11.2.0, in order on release/11.2.0 at f9115f69a" >> "$OUT"
seed o20 "$T20"
for m in $mine20; do try "$T20" "$D/patches/$m.1120.patch" "$m" || true; done
same "$T20" rows6
unset GIT_INDEX_FILE
echo "== 11.2.0, each alone on f9115f69a" >> "$OUT"
for m in $mine20; do seed a20 "$T20"
    if git -C "$T20" apply --cached --check "$D/patches/$m.1120.patch" 2>/dev/null; then echo "  $m: applies alone" >> "$OUT"; else echo "  $m: needs an earlier row" >> "$OUT"; fi
    unset GIT_INDEX_FILE; done
echo "== 11.2.0, M-15 over 149 without 219" >> "$OUT"
seed m20 "$T20"
try "$T20" "$D/patches/149-touch-intent.1120.patch" 149 || true
try "$T20" "$D/patches/M-15-touch-target.1120.patch" M-15 || true
unset GIT_INDEX_FILE

echo "== 11.1.x, in order on release/11.1.2 at 7d760cd54" >> "$OUT"
seed o12 "$T12"
for m in $mine12; do try "$T12" "$D/patches/$m.1112.patch" "$m" || true; done
same "$T12" rows6
unset GIT_INDEX_FILE
echo "== 11.1.x, each alone on 7d760cd54; and 219 over 149 alone (its styles.css hunk sits on 150's lines)" >> "$OUT"
for m in $mine12; do seed a12 "$T12"
    if git -C "$T12" apply --cached --check "$D/patches/$m.1112.patch" 2>/dev/null; then echo "  $m: applies alone" >> "$OUT"; else echo "  $m: needs an earlier row" >> "$OUT"; fi
    unset GIT_INDEX_FILE; done
seed b12 "$T12"
try "$T12" "$D/patches/149-touch-intent.1112.patch" 149 || true
try "$T12" "$D/patches/219-no-carriers-disabled-press.1112.patch" "219 over 149 alone" || true
unset GIT_INDEX_FILE

echo "== 11.1.x over ports' 11.1.x order (44 to 64a, from ports-1112/patches as they stand), with the over-ports cuts of 152 and 150" >> "$OUT"
seed p12 "$T12"
for p in $order12; do try "$T12" "$P/$p.patch" "ports $p" || true; done
if git -C "$T12" diff --quiet "$(git -C "$T12" write-tree)" ports12; then echo "  ports' twelve give ports12's tree" >> "$OUT"; else echo "  ports' twelve DIFFER from ports12" >> "$OUT"; fi
for m in $over12; do try "$T12" "$D/patches/$m.patch" "$m" || true; done
same "$T12" rows6p
unset GIT_INDEX_FILE

# Other lanes' pending patches on the same files, in both orders. phone-register's cure is on
# release/11.2.0 already (a40a378e9 and 11c92fbc3), so it is checked on 11.1.x only.
stack() { # label tree rel other
    local label=$1 tree=$2 rel=$3 other=$4 name list; name=$(basename "$(dirname "$other")")/$(basename "$other")
    list=$([ "$rel" = 1120 ] && echo "$mine20" || echo "$mine12")
    echo "== $label: $name ($(stat -f '%Sm' -t '%m-%d %H:%M' "$other")) and this lane's $rel cuts" >> "$OUT"
    seed s1 "$tree"
    echo " $name first:" >> "$OUT"
    try "$tree" "$other" "$name" || try "$tree" "$other" "$name" 3 || true
    for m in $list; do try "$tree" "$D/patches/$m.$rel.patch" "$m" || try "$tree" "$D/patches/$m.$rel.patch" "$m" 3 || true; done
    unset GIT_INDEX_FILE
    seed s2 "$tree"
    echo " this lane first:" >> "$OUT"
    for m in $list; do try "$tree" "$D/patches/$m.$rel.patch" "$m" >/dev/null || true; done
    try "$tree" "$other" "$name" || try "$tree" "$other" "$name" 3 || true
    unset GIT_INDEX_FILE
}
for o in "$DS/sheet-rows/cure.patch" "$DS/sheet-rows/rows/mb-08.patch" \
         "$DS/surfaces-1112/r167.patch" "$DS/surfaces-1112/r203.patch" "$DS/surfaces-1112/lf2.patch" \
         "$DS/dock-rail/cure.patch"; do
    [ -f "$o" ] && stack "11.2.0" "$T20" 1120 "$o"
done
for o in "$DS/surfaces-1112/lf2.patch" "$DS/phone-register/cure.patch"; do
    [ -f "$o" ] && stack "11.1.x" "$T12" 1112 "$o"
done
# Two piles of other lanes' patches, each in the order its lane gives, then this lane's 1120
# cuts; and this lane's cuts first. A pile's own conflicts are its lanes' (they are named).
pile() { # label patches...
    local label=$1; shift
    echo "== 11.2.0: $label, and this lane's 1120 cuts" >> "$OUT"
    seed k1 "$T20"
    echo " theirs first:" >> "$OUT"
    for o in "$@"; do n=$(basename "$(dirname "$o")")/$(basename "$o"); try "$T20" "$o" "$n" || try "$T20" "$o" "$n" 3 || true; done
    for m in $mine20; do try "$T20" "$D/patches/$m.1120.patch" "$m" || try "$T20" "$D/patches/$m.1120.patch" "$m" 3 || true; done
    unset GIT_INDEX_FILE
    seed k2 "$T20"
    echo " this lane first:" >> "$OUT"
    for m in $mine20; do try "$T20" "$D/patches/$m.1120.patch" "$m" >/dev/null || true; done
    for o in "$@"; do n=$(basename "$(dirname "$o")")/$(basename "$o"); try "$T20" "$o" "$n" || try "$T20" "$o" "$n" 3 || true; done
    unset GIT_INDEX_FILE
}
SU=$DS/surfaces-1112
pile "surfaces' order (85, 67, 65, 71, 68, 203, 167, 218, 86)" $SU/r85.patch $SU/r67.patch $SU/r65.patch $SU/r71.patch $SU/r68.patch $SU/r203.patch $SU/r167.patch $SU/r218.patch $SU/r86.patch
pile "surfaces' r203, then sheet-rows' mb-08 over it" $SU/r203.patch "$DS/sheet-rows/rows/mb-08.over-r203.patch"
pile "sheet-rows' mb-08, then their r203 over it" "$DS/sheet-rows/rows/mb-08.patch" "$DS/sheet-rows/rows/r203.over-mb-08.patch"
for t in "$T20" "$T12"; do
    if [ -n "$(git -C "$t" status --porcelain)" ]; then echo "== $(basename "$t") working copy NOT clean after the checks:" >> "$OUT"; git -C "$t" status --porcelain >> "$OUT"; else echo "== $(basename "$t") left clean" >> "$OUT"; fi
done
