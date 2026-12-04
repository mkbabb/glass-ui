#!/usr/bin/env bash
# cut.sh (round 8): rows/GM-5.patch, rows/GM-12.patch and cure.patch from trees/b8-cure, each its
# diff against the tree's root commit (release/11.2.0 at b3939cbb8, docs/ left out, which holds
# GM-4b and GM-8), by file. Checks that the rows cover the tree's diff, each file once.
# rows/GM-4b.patch and rows/GM-8.patch are as they landed, and the o29/ ports are round 7's
# (unchanged this round); neither is cut here.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
T="$LANE/trees/b8-cure"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
GM5=(src/components/scroll-progress-rim/ScrollProgressRim.vue src/components/scroll-progress-rim/styles.css tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts)
GM12=(src/components/dock/GlassDock.vue src/components/dock/README.md src/components/dock/composables/dockMorphMeasure.ts src/components/dock/composables/useDockMorph.ts src/components/dock/composables/useDockSpring.ts src/components/dock/styles/layers.css src/components/dock/styles/morph.css src/components/dock/styles/run.css)
BASE="$(git -C "$T" rev-list --max-parents=0 HEAD)"
git -C "$T" diff "$BASE" -- "${GM5[@]}" > "$LANE/rows/GM-5.patch"
git -C "$T" diff "$BASE" -- "${GM12[@]}" > "$LANE/rows/GM-12.patch"
git -C "$T" diff "$BASE" -- "${GM5[@]}" "${GM12[@]}" > "$LANE/cure.patch"
ALL="$(git -C "$T" diff --name-only "$BASE" | sort)"
ROWS="$(printf '%s\n' "${GM5[@]}" "${GM12[@]}" | sort)"
[ "$ALL" = "$ROWS" ] || { echo "the rows do not cover the cure's diff"; diff <(echo "$ALL") <(echo "$ROWS"); exit 1; }
cd "$LANE" && shasum -a 256 cure.patch rows/*.patch o29/*.patch
for p in cure.patch rows/*.patch o29/*.patch; do printf "%s " "$p"; (cd / && git apply --numstat "$LANE/$p") | awk '{a+=$1; d+=$2; n++} END {print n" files +"a" -"d}'; done
echo "against round 7:"; for p in cure.patch rows/GM-5.patch rows/GM-12.patch; do printf "%s " "$p"; cmp -s "$p" "r7/$p" && echo "unchanged" || echo "changed"; done
