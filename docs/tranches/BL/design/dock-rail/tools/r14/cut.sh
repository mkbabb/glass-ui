#!/usr/bin/env bash
# cut.sh (round 14, after round 12's): rows/GM-12.patch and cure.patch from trees/b14-cure, its diff
# against the tree's root commit (release/11.2.0 at b172fbfed, docs/ left out, which holds GM-4b, GM-8 and
# GM-5), by file. cure.patch is GM-12 alone. Checks that the row covers the tree's diff, each file once.
# rows/GM-4b.patch, rows/GM-8.patch and rows/GM-5.patch are as they landed, and the o29/ ports are round
# 7's (unchanged); none is cut here. Also this round's change against round 12's row (readings/r14/).
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
T="$LANE/trees/b14-cure"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 1; }
GM12=(src/components/dock/GlassDock.vue src/components/dock/README.md src/components/dock/composables/dockMorphMeasure.ts src/components/dock/composables/useDockMorph.ts src/components/dock/composables/useDockSpring.ts src/components/dock/styles/layers.css src/components/dock/styles/morph.css src/components/dock/styles/run.css src/components/scroll-progress-rim/ScrollProgressRim.vue src/composables/motion/core/ownAnimation.ts tests/components/custom/dock/dockMorphMeasure.fade.test.ts)
BASE="$(git -C "$T" rev-list --max-parents=0 HEAD)"
git -C "$T" diff "$BASE" -- "${GM12[@]}" > "$LANE/rows/GM-12.patch"
cp "$LANE/rows/GM-12.patch" "$LANE/cure.patch"
ALL="$(git -C "$T" diff --name-only "$BASE" | sort)"
ROWS="$(printf '%s\n' "${GM12[@]}" | sort)"
[ "$ALL" = "$ROWS" ] || { echo "the row does not cover the cure's diff"; diff <(echo "$ALL") <(echo "$ROWS"); exit 1; }
cd "$LANE"
shasum -a 256 cure.patch rows/*.patch o29/*.patch
for p in cure.patch rows/*.patch o29/*.patch; do printf "%s " "$p"; (cd / && git apply --numstat "$LANE/$p") | awk '{a+=$1; d+=$2; n++} END {print n" files +"a" -"d}'; done
echo "against round 12:"; for p in cure.patch rows/GM-5.patch rows/GM-12.patch rows/GM-4b.patch rows/GM-8.patch o29/GM-5.patch o29/GM-6.patch; do printf "%s " "$p"; cmp -s "$p" "r12/$p" && echo "unchanged" || echo "changed"; done
# From 15:28 the tree holds round 12's row, then this round's B1 and B2 as a commit (63dc15e), then the static
# veil's change (B3) in the work tree: the change against round 12's row, and the veil's change alone.
R12C="$(git -C "$T" log --format=%H --grep='^r14/r12-GM-12.patch' -1)"
X=(-- src tests)
git -C "$T" diff "$R12C" --stat "${X[@]}"
git -C "$T" diff "$R12C" "${X[@]}" > "$LANE/readings/r14/r14-change.diff"
git -C "$T" diff HEAD "${X[@]}" > "$LANE/readings/r14/r14-veil-change.diff"
git -C "$T" diff HEAD --stat "${X[@]}"
