#!/usr/bin/env bash
# Lays the cure on what it stacks with, inside the one tree, runs the witness (and dock-host)
# there, and puts the tree back to v11.3.0 with the cure.
#   bm3: bm-3's cure (11.4.0's reduced-motion rule), applied on v11.3.0
#   wi8: the dock redesign's tip, read with `git archive` from the main repository
# Both change the toggle's sheet; there row 1's sheet is taken whole (on wi8 with its plate on
# the redesign's hover fill). On wi8 the colour form's cells run REPEAT more times in Chromium.
# Usage: stack-r3.sh bm3|wi8 ENGINE...
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui
L=$M/docs/tranches/BM/build/bm-1
T=$L/trees/t
on=$1; shift
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree at $T"; exit 2; }
git -C "$T" diff base > "$L/work/tree-now.patch"
cmp "$L/work/tree-now.patch" "$L/cure.patch" || { echo "the tree is not the cure; cut the rows first"; exit 2; }
SHEET=src/components/dark-mode-toggle/dark-mode-toggle.css
cp "$T/$SHEET" "$L/work/row1-sheet.css"
clean() { git -C "$T" clean -fdq -e node_modules -e dist; }
restore() {
    git -C "$T" reset -q --hard
    clean
    git -C "$T" checkout -q -f "$START"
    clean
    git -C "$T" apply "$L/cure.patch"
    git -C "$T" add -N tests/components/dark-mode-toggle
    git -C "$T" diff base | cmp - "$L/cure.patch" && echo "tree restored: v11.3.0 with the cure"
}
START=$(git -C "$T" rev-parse --abbrev-ref HEAD)
trap restore EXIT
git -C "$T" reset -q --hard base
clean
skip=(--exclude="$SHEET")
if [ "$on" = bm3 ]; then
    git -C "$T" checkout -q -B bm3
    git -C "$T" apply "$M/docs/tranches/BM/build/bm-3/cure.patch"
    git -C "$T" add -A
    git -C "$T" commit -q -m "bm-3's cure, on v11.3.0"
    echo "stacking on bm-3's cure"
else
    REF=bl/dock/wi8
    git -C "$T" checkout -q -B wi8
    git -C "$T" ls-files -z | (cd "$T" && xargs -0 rm -f)
    git -C "$M" archive "$REF" -- . ':(exclude)docs' | tar -x -C "$T"
    git -C "$T" add -A
    git -C "$T" commit -q -m "$REF, without docs/"
    echo "stacking on $REF $(git -C "$M" rev-parse --short "$REF")"
    # The sheet test is not on the redesign's branch.
    skip+=(--exclude='tests/components/sheet/sheet-flip.browser.test.ts')
fi
git -C "$T" apply "${skip[@]}" "$L/cure.patch"
if [ "$on" = bm3 ]; then
    cp "$L/work/row1-sheet.css" "$T/$SHEET"
else
    grep -q 'background: var(--surface-tint-10);' "$L/work/row1-sheet.css"
    sed 's/background: var(--surface-tint-10);/background: var(--dock-control-hover-bg);/' "$L/work/row1-sheet.css" > "$T/$SHEET"
fi
for eng in "$@"; do
    echo "== on $on, $eng"
    r=$("$L/tools/witness.sh" cure "$eng" "r3-$on" tests/components/dark-mode-toggle/theme-turn.browser.test.ts tests/components/custom/dock/dock-host.browser.test.ts)
    echo "$r"
    grep -q '\[guarded\] REFUSED:' <<<"$r" && { echo "refused"; exit 3; }
    grep -hE "^ +×" "$(ls -t "$L"/readings/r3-"$on"/cure/run-"$eng"-*.log | head -1)" || true
    if [ "$on" = wi8 ] && [ "$eng" = chromium ]; then
        for ((i = 1; i <= ${REPEAT:-0}; i++)); do
            r=$("$L/tools/witness.sh" cure chromium "r3-wi8-colour/$i" tests/components/dark-mode-toggle/theme-turn.browser.test.ts -t "no view transitions")
            echo "colour form, repeat $i: $r" | head -2
            grep -q '\[guarded\] REFUSED:' <<<"$r" && { echo "refused"; exit 3; }
        done
    fi
done
