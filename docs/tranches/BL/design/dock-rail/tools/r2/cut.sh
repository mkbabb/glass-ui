#!/usr/bin/env bash
# cut.sh: writes cure.patch and the four row patches from trees/r2-cure, as its diff
# against its base commit (release/11.2.0's archive), split by file.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
T="$LANE/trees/r2-cure"
BASE="$(git -C "$T" rev-list --max-parents=0 HEAD)"
GM5=(src/components/scroll-progress-rim/ScrollProgressRim.vue src/components/scroll-progress-rim/styles.css tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts)
GM12=(src/components/dock/README.md src/components/dock/composables/dockMorphMeasure.ts src/components/dock/composables/useDockMorph.ts src/components/dock/composables/useDockSpring.ts src/components/dock/styles/layers.css src/components/dock/styles/morph.css src/components/dock/styles/run.css)
GM4B=(README.md scripts/regen-spring-tokens.mjs src/composables/motion/spring/springProjection.ts src/styles/tokens/scheme-spring.css tests/composables/motion/springTokenMirror.test.ts)
GM8=(src/components/dock/DockTrigger.vue src/components/dock/styles/controls/triggers.css)
git -C "$T" diff "$BASE" -- . > "$LANE/cure.patch"
git -C "$T" diff "$BASE" -- "${GM5[@]}" > "$LANE/rows/GM-5.patch"
git -C "$T" diff "$BASE" -- "${GM12[@]}" > "$LANE/rows/GM-12.patch"
git -C "$T" diff "$BASE" -- "${GM4B[@]}" > "$LANE/rows/GM-4b.patch"
git -C "$T" diff "$BASE" -- "${GM8[@]}" > "$LANE/rows/GM-8.patch"
# every file of the cure is in exactly one row
ALL="$(git -C "$T" diff --name-only "$BASE" | sort)"
ROWS="$(printf '%s\n' "${GM5[@]}" "${GM12[@]}" "${GM4B[@]}" "${GM8[@]}" | sort)"
[ "$ALL" = "$ROWS" ] || { echo "the rows do not cover the cure:"; diff <(echo "$ALL") <(echo "$ROWS"); exit 1; }
cd "$LANE" && shasum -a 256 cure.patch rows/*.patch
for f in cure.patch rows/*.patch; do printf '%s ' "$f"; grep -c '^[+-][^+-]' "$f" || true; done
