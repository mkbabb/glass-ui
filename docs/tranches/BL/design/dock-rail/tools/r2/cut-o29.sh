#!/usr/bin/env bash
# cut-o29.sh: writes o29/GM-5.patch and o29/GM-6.patch from trees/r2-o29 (an archive of
# atlas's line at c51ee18a6, its own git root), each its diff against the archive, by file.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
T="$LANE/trees/r2-o29"
BASE="$(git -C "$T" rev-list --max-parents=0 HEAD)"
GM5=(src/components/scroll-progress-rim/ScrollProgressRim.vue src/components/scroll-progress-rim/styles.css tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts)
GM6=(src/components/dock/composables/useDockRunMark.ts tests/components/custom/dock/GlassDock.run-mark.test.ts)
git -C "$T" diff "$BASE" -- "${GM5[@]}" > "$LANE/o29/GM-5.patch"
git -C "$T" diff "$BASE" -- "${GM6[@]}" > "$LANE/o29/GM-6.patch"
ALL="$(git -C "$T" diff --name-only "$BASE" | sort)"
ROWS="$(printf '%s\n' "${GM5[@]}" "${GM6[@]}" | sort)"
[ "$ALL" = "$ROWS" ] || { echo "the ports do not cover the tree's diff"; exit 1; }
cd "$LANE" && shasum -a 256 o29/*.patch
