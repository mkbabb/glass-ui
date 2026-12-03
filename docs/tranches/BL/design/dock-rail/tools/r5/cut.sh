#!/usr/bin/env bash
# cut.sh: rows/*.patch and cure.patch from trees/b5-cure, each its diff against the tree's
# root commit (rc.3, docs/ left out), by file; the two new GM-8 files are marked
# intent-to-add first. Checks that the rows cover the diff, each file once.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
T="$LANE/trees/b5-cure"
[ -d "$T/.git" ] || { echo "no tree: $T"; exit 1; }
BASE="$(git -C "$T" rev-list --max-parents=0 HEAD)"
GM5=(src/components/scroll-progress-rim/ScrollProgressRim.vue src/components/scroll-progress-rim/styles.css tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts)
GM12=(src/components/dock/GlassDock.vue src/components/dock/README.md src/components/dock/composables/dockMorphMeasure.ts src/components/dock/composables/useDockMorph.ts src/components/dock/composables/useDockSpring.ts src/components/dock/styles/layers.css src/components/dock/styles/morph.css src/components/dock/styles/run.css)
GM4B=(README.md scripts/regen-spring-tokens.mjs src/composables/motion/spring/springProjection.ts src/styles/tokens/scheme-spring.css tests/composables/motion/springTokenMirror.test.ts)
GM8=(src/components/_shared/overlay/anchor.ts src/components/_shared/overlay/index.ts src/components/dock/styles/controls/triggers.css src/components/menu/DropdownMenuContent.vue src/components/menu/context.ts src/components/popover/PopoverContent.vue src/components/select/SelectContent.vue tests/components/custom/overlay/restingAnchor.test.ts)
git -C "$T" add -N -- src/components/_shared/overlay/anchor.ts tests/components/custom/overlay/restingAnchor.test.ts
mkdir -p "$LANE/rows"
git -C "$T" diff "$BASE" -- "${GM5[@]}" > "$LANE/rows/GM-5.patch"
git -C "$T" diff "$BASE" -- "${GM12[@]}" > "$LANE/rows/GM-12.patch"
git -C "$T" diff "$BASE" -- "${GM4B[@]}" > "$LANE/rows/GM-4b.patch"
git -C "$T" diff "$BASE" -- "${GM8[@]}" > "$LANE/rows/GM-8.patch"
git -C "$T" diff "$BASE" -- "${GM5[@]}" "${GM12[@]}" "${GM4B[@]}" "${GM8[@]}" > "$LANE/cure.patch"
ALL="$(git -C "$T" diff --name-only "$BASE" -- . ':(exclude)slim' ':(exclude)slim-dist' ':(exclude)slim-c' ':(exclude)slim-dist-c' ':(exclude)slim-r5' ':(exclude)slim-dist-r5' ':(exclude).vite-slim' | sort)"
ROWS="$(printf '%s\n' "${GM5[@]}" "${GM12[@]}" "${GM4B[@]}" "${GM8[@]}" | sort)"
[ "$ALL" = "$ROWS" ] || { echo "the rows do not cover the tree's diff"; diff <(echo "$ALL") <(echo "$ROWS"); exit 1; }
[ "$(printf '%s\n' "${GM5[@]}" "${GM12[@]}" "${GM4B[@]}" "${GM8[@]}" | sort | uniq -d)" = "" ] || { echo "a file is in two rows"; exit 1; }
cd "$LANE" && shasum -a 256 cure.patch rows/*.patch
for p in cure.patch rows/*.patch; do printf "%s " "$p"; (cd / && git apply --numstat "$LANE/$p") | awk '{a+=$1; d+=$2; n++} END {print n" files +"a" -"d}'; done
