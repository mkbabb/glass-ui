#!/usr/bin/env bash
# Cuts the cure in the tree into one patch per row (rows/) and the combined cure.patch, then
# checks that the rows apply in order, and the cure whole, on v11.3.0 (the tree's base
# commit), through a temporary index: the tree's working copy and its own index are untouched.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
NEW=tests/components/dark-mode-toggle
cd "$T"
# New files enter the diff as intent-to-add entries in the tree's own index.
git -C "$T" add -N "$NEW"
row() { git -C "$T" diff base -- "$@"; }
mkdir -p "$L/rows"
row "$NEW" > "$L/rows/00-witness.patch"
row src/components/dark-mode-toggle tests/components/dark-mode-toggle.contract.test.ts tests-visual/atlas-flip.spec.ts > "$L/rows/01-the-toggles-face.patch"
row src/composables/dark src/styles/view-transition.css src/styles/utilities/a11y-overrides.css \
    tests/composables/dark/useGlobalDark.test.ts tests/components/sheet/sheet-flip.browser.test.ts > "$L/rows/02-the-themes-one-crossfade.patch"
row src/styles/accessibility.css > "$L/rows/03-no-second-mark.patch"
git -C "$T" diff base > "$L/cure.patch"
# Every changed path is in exactly one row.
cat "$L"/rows/*.patch | grep '^diff --git' | sort > "$L/work/rows.paths"
grep '^diff --git' "$L/cure.patch" | sort > "$L/work/cure.paths"
cmp -s "$L/work/rows.paths" "$L/work/cure.paths" || { echo "rows and cure differ"; diff "$L/work/rows.paths" "$L/work/cure.paths"; exit 1; }
idx=$L/work/check.index
rm -f "$idx"
GIT_INDEX_FILE=$idx git -C "$T" read-tree base
for p in "$L"/rows/*.patch; do
    GIT_INDEX_FILE=$idx git -C "$T" apply --cached --check "$p" && GIT_INDEX_FILE=$idx git -C "$T" apply --cached "$p" && echo "row applies: $(basename "$p")"
done
rm -f "$idx"
GIT_INDEX_FILE=$idx git -C "$T" read-tree base
GIT_INDEX_FILE=$idx git -C "$T" apply --cached --check "$L/cure.patch" && echo "cure.patch applies on v11.3.0"
rm -f "$idx"
wc -c "$L"/rows/*.patch "$L/cure.patch"
