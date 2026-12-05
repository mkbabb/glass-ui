#!/usr/bin/env bash
# cut.sh (round 16, after round 15's): rows/GM-12.patch and cure.patch from trees/b16-cure (or $CUT_TREE), its diff
# against the tree's root commit (release/11.2.0 at b172fbfed, or the head named in the tree's root, docs/ left out,
# which holds GM-4b, GM-8 and GM-5), by file. cure.patch is GM-12 alone. Checks that the row covers the tree's diff,
# each file once. Also this round's change against round 15's row (readings/r16/r16-change.diff).
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
T="$LANE/trees/${CUT_TREE:-b16-cure}"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not a tree: $T"; exit 1; }
[ -z "$(git -C "$T" status --porcelain -- src tests)" ] || { echo "uncommitted src or tests in $T"; exit 1; }
GM12=(src/components/dock/GlassDock.vue src/components/dock/README.md src/components/dock/composables/dockMorphMeasure.ts src/components/dock/composables/useDockMorph.ts src/components/dock/composables/useDockSpring.ts src/components/dock/styles/layers.css src/components/dock/styles/morph.css src/components/dock/styles/run.css src/components/scroll-progress-rim/ScrollProgressRim.vue src/composables/motion/core/ownAnimation.ts tests/components/custom/dock/dockMorphMeasure.fade.test.ts)
BASE="$(git -C "$T" rev-list --max-parents=0 HEAD)"
git -C "$T" diff "$BASE" HEAD -- "${GM12[@]}" > "$LANE/rows/GM-12.patch"
cp "$LANE/rows/GM-12.patch" "$LANE/cure.patch"
ALL="$(git -C "$T" diff --name-only "$BASE" HEAD | sort)"
ROWS="$(printf '%s\n' "${GM12[@]}" | sort)"
[ "$ALL" = "$ROWS" ] || { echo "the row does not cover the cure's diff"; diff <(echo "$ALL") <(echo "$ROWS"); exit 1; }
echo "tree $T: $(git -C "$T" log --oneline | tr '\n' ' ')"
cd "$LANE"
shasum -a 256 cure.patch rows/*.patch o29/*.patch
for p in cure.patch rows/*.patch o29/*.patch; do printf "%s " "$p"; (cd / && git apply --numstat "$LANE/$p") | awk '{a+=$1; d+=$2; n++} END {print n" files +"a" -"d}'; done
echo "against round 15:"; for p in cure.patch rows/GM-5.patch rows/GM-12.patch rows/GM-4b.patch rows/GM-8.patch o29/GM-5.patch o29/GM-6.patch; do printf "%s " "$p"; cmp -s "$p" "r15/$p" && echo "unchanged" || echo "changed"; done
R15C="$(git -C "$T" log --format=%H --grep='^r15-cure.patch (1275225c)' -1)"
git -C "$T" diff "$R15C" HEAD --stat -- src tests
git -C "$T" diff "$R15C" HEAD -- src tests > "$LANE/readings/r16/r16-change.diff"
