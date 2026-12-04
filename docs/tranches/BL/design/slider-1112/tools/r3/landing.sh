#!/usr/bin/env bash
# landing.sh: checks every order LANDING.md names with `git apply --cached` on a scratch
# index seeded from each head's archive commit in the lane trees (round 3 reuses round 2's, whose heads have not moved) (`base` in
# trees/r2-20 is release/11.2.0 at 88bb811f3, in trees/r2-12 release/11.1.2 at 7d760cd54,
# docs/ left out). No working tree and no release checkout is touched. Writes
# record/r3/landing-check.txt.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design/slider-1112
DS=$GU/docs/tranches/BL/design
P=$DS/ports-1112/patches
T20=$D/trees/r2-20 T12=$D/trees/r2-12
for t in "$T20" "$T12"; do [ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ]; done
S=${SCRATCH:?set SCRATCH to a scratch folder}
OUT=$D/record/r3/landing-check.txt
: > "$OUT"
mine20="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target"
mine12="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press"
order12="44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer"

seed() { export GIT_INDEX_FILE=$S/idx-$1; git -C "$2" read-tree base; }
try() { # tree file label [3]
    if [ "${4:-}" = 3 ]; then
        if git -C "$1" apply --cached -3 "$2" >/dev/null 2>&1; then echo "  $3: applies with -3" >> "$OUT"; else echo "  $3: DOES NOT APPLY, even with -3" >> "$OUT"; return 1; fi
    elif git -C "$1" apply --cached "$2" 2>/dev/null; then echo "  $3: applies" >> "$OUT"
    else echo "  $3: DOES NOT APPLY" >> "$OUT"; git -C "$1" apply --cached --check "$2" 2>&1 | sed 's/^/      /' | head -3 >> "$OUT" || true; return 1; fi
}

echo "== 11.2.0, in order on release/11.2.0 at 88bb811f3" >> "$OUT"
seed o20 "$T20"
for m in $mine20; do try "$T20" "$D/patches/$m.1120.patch" "$m" || true; done
if git -C "$T20" diff --quiet "$(git -C "$T20" write-tree)" rows3; then echo "  the result is rows3's tree, the tree the units and cells read" >> "$OUT"; else echo "  the result DIFFERS from rows3" >> "$OUT"; fi
unset GIT_INDEX_FILE
echo "== 11.2.0, each alone on 88bb811f3" >> "$OUT"
for m in $mine20; do seed a20 "$T20"
    if git -C "$T20" apply --cached --check "$D/patches/$m.1120.patch" 2>/dev/null; then echo "  $m: applies alone" >> "$OUT"; else echo "  $m: needs an earlier row" >> "$OUT"; fi
    unset GIT_INDEX_FILE; done

echo "== 11.1.x, in order on release/11.1.2 at 7d760cd54" >> "$OUT"
seed o12 "$T12"
for m in $mine12; do try "$T12" "$D/patches/$m.1112.patch" "$m" || true; done
if git -C "$T12" diff --quiet "$(git -C "$T12" write-tree)" rows3; then echo "  the result is rows3's tree, the tree the units and cells read" >> "$OUT"; else echo "  the result DIFFERS from rows3" >> "$OUT"; fi
unset GIT_INDEX_FILE
echo "== 11.1.x, each alone on 7d760cd54" >> "$OUT"
for m in $mine12; do seed a12 "$T12"
    if git -C "$T12" apply --cached --check "$D/patches/$m.1112.patch" 2>/dev/null; then echo "  $m: applies alone" >> "$OUT"; else echo "  $m: needs an earlier row" >> "$OUT"; fi
    unset GIT_INDEX_FILE; done

echo "== 11.1.x over ports' 11.1.x order (44 to 64a), with the over-ports cuts of 152 and 150" >> "$OUT"
seed p12 "$T12"
for p in $order12; do try "$T12" "$P/$p.patch" "ports $p" >/dev/null || true; done
grep -c "ports .*DOES NOT" "$OUT" >/dev/null && true
for m in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112; do
    try "$T12" "$D/patches/$m.patch" "$m" || true; done
if git -C "$T12" diff --quiet "$(git -C "$T12" write-tree)" rows3p; then echo "  the result is rows3p's tree, the tree the over-ports units read" >> "$OUT"; else echo "  the result DIFFERS from rows3p" >> "$OUT"; fi
unset GIT_INDEX_FILE

echo "== 11.1.x over ports' order and ports' 146 cut, as LANDING's conditional line" >> "$OUT"
seed q12 "$T12"
for p in $order12; do try "$T12" "$P/$p.patch" "ports $p" >/dev/null || true; done
try "$T12" "$P/146-range-end-and-command-field-rings.patch" "ports 146" || try "$T12" "$P/146-range-end-and-command-field-rings.patch" "ports 146" 3 || true
for m in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112; do
    try "$T12" "$D/patches/$m.patch" "$m" || try "$T12" "$D/patches/$m.patch" "$m" 3 || true; done
unset GIT_INDEX_FILE

# Other lanes' pending patches on the same files, in both orders.
stack() { # label tree rel other
    local label=$1 tree=$2 rel=$3 other=$4 name; name=$(basename "$(dirname "$other")")/$(basename "$other")
    echo "== $label: $name and this lane's $rel cuts" >> "$OUT"
    seed s1 "$tree"
    echo " $name first:" >> "$OUT"
    try "$tree" "$other" "$name" || try "$tree" "$other" "$name" 3 || true
    for m in $([ "$rel" = 1120 ] && echo "$mine20" || echo "$mine12"); do try "$tree" "$D/patches/$m.$rel.patch" "$m" || try "$tree" "$D/patches/$m.$rel.patch" "$m" 3 || true; done
    unset GIT_INDEX_FILE
    seed s2 "$tree"
    echo " this lane first:" >> "$OUT"
    for m in $([ "$rel" = 1120 ] && echo "$mine20" || echo "$mine12"); do try "$tree" "$D/patches/$m.$rel.patch" "$m" >/dev/null || true; done
    try "$tree" "$other" "$name" || try "$tree" "$other" "$name" 3 || true
    unset GIT_INDEX_FILE
}
for o in "$DS/sheet-rows/cure.patch" "$DS/sheet-rows/rows/mb-08.patch" "$DS/surfaces-1112/r167.patch" "$DS/surfaces-1112/r203.patch" "$DS/phone-register/cure.patch"; do
    [ -f "$o" ] && stack "11.2.0" "$T20" 1120 "$o"
done
# sheet-rows' cure.patch, then surfaces' cuts made over it, with this lane's six before and after.
pile="$DS/sheet-rows/cure.patch $DS/surfaces-1112/r167.over-sheet-rows.patch $DS/surfaces-1112/r203.over-sheet-rows.patch"
echo "== 11.2.0: sheet-rows' cure.patch (its three rows, MB-08 among them), surfaces' r167 and r203 over-sheet-rows cuts, and this lane's 1120 cuts" >> "$OUT"
seed k1 "$T20"
echo " theirs first:" >> "$OUT"
for o in $pile; do n=$(basename "$(dirname "$o")")/$(basename "$o"); try "$T20" "$o" "$n" || try "$T20" "$o" "$n" 3 || true; done
for m in $mine20; do try "$T20" "$D/patches/$m.1120.patch" "$m" || try "$T20" "$D/patches/$m.1120.patch" "$m" 3 || true; done
unset GIT_INDEX_FILE
seed k2 "$T20"
echo " this lane first:" >> "$OUT"
for m in $mine20; do try "$T20" "$D/patches/$m.1120.patch" "$m" >/dev/null || true; done
for o in $pile; do n=$(basename "$(dirname "$o")")/$(basename "$o"); try "$T20" "$o" "$n" || try "$T20" "$o" "$n" 3 || true; done
unset GIT_INDEX_FILE
cat "$OUT"
