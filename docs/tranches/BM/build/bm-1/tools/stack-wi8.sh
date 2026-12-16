#!/usr/bin/env bash
# Stacks the cure on the dock redesign's tip inside the one tree and runs the witness and
# dock-host on it in both engines, then puts the tree back to v11.3.0 with the cure.
# The redesign is read with `git archive` from the main repository, never checked out there.
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui
L=$M/docs/tranches/BM/build/bm-1
T=$L/trees/t
REF=bl/dock/wi8
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree at $T"; exit 2; }
git -C "$T" diff base > "$L/work/tree-now.patch"
cmp "$L/work/tree-now.patch" "$L/cure.patch" || { echo "the tree is not the cure; cut the rows first"; exit 2; }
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
echo "stacking on $REF $(git -C "$M" rev-parse --short "$REF")"
git -C "$T" checkout -q -B wi8
git -C "$T" ls-files -z | (cd "$T" && xargs -0 rm -f)
git -C "$M" archive "$REF" -- . ':(exclude)docs' | tar -x -C "$T"
git -C "$T" add -A
git -C "$T" commit -q -m "$REF, without docs/"
# Everything but the one file both change, and the test that is not on the redesign's branch.
git -C "$T" apply --exclude='src/components/dark-mode-toggle/dark-mode-toggle.css' --exclude='tests/components/sheet/sheet-flip.browser.test.ts' "$L/cure.patch"
# The toggle's sheet is row 1's, its plate on the redesign's hover fill.
GIT_INDEX_FILE=$L/work/stack.index git -C "$T" read-tree base
GIT_INDEX_FILE=$L/work/stack.index git -C "$T" apply --cached --include='src/components/dark-mode-toggle/dark-mode-toggle.css' "$L/cure.patch"
GIT_INDEX_FILE=$L/work/stack.index git -C "$T" show :src/components/dark-mode-toggle/dark-mode-toggle.css > "$L/work/stacked.css"
rm -f "$L/work/stack.index"
grep -q 'background: var(--surface-tint-10);' "$L/work/stacked.css"
sed 's/background: var(--surface-tint-10);/background: var(--dock-control-hover-bg);/' "$L/work/stacked.css" > "$T/src/components/dark-mode-toggle/dark-mode-toggle.css"
for eng in chromium webkit; do
    echo "== on $REF, $eng"
    "$L/tools/witness.sh" cure "$eng" r2-wi8 tests/components/dark-mode-toggle/theme-turn.browser.test.ts tests/components/custom/dock/dock-host.browser.test.ts
    grep -hE "^ +×" "$(ls -t "$L"/readings/r2-wi8/cure/run-"$eng"-*.log | head -1)" || true
done
