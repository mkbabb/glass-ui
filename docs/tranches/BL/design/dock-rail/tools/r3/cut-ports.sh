#!/usr/bin/env bash
# cut-ports.sh: rows/GM-8.over-leave.patch from trees/r4-leave (rc.3 with repin-leave's
# landing.patch committed), its diff against that commit; o29/GM-5.patch and
# o29/GM-6.patch from trees/r3-o29 (atlas's line at c51ee18a6), each its diff against the
# archive, by file. Checks that each cut covers its tree's diff.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
L="$LANE/trees/r4-leave"; O="$LANE/trees/r3-o29"
[ -d "$L/.git" ] && [ -d "$O/.git" ] || { echo "no tree"; exit 1; }
git -C "$L" add -N -- src/components/_shared/overlay/anchor.ts tests/components/custom/overlay/restingAnchor.test.ts
git -C "$L" diff HEAD -- . ':(exclude)slim' ':(exclude)slim-dist' > "$LANE/rows/GM-8.over-leave.patch"
GM5=(src/components/scroll-progress-rim/ScrollProgressRim.vue src/components/scroll-progress-rim/styles.css tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts)
GM6=(src/components/dock/composables/useDockRunMark.ts tests/components/custom/dock/GlassDock.run-mark.test.ts)
BASE="$(git -C "$O" rev-list --max-parents=0 HEAD)"
git -C "$O" diff "$BASE" -- "${GM5[@]}" > "$LANE/o29/GM-5.patch"
git -C "$O" diff "$BASE" -- "${GM6[@]}" > "$LANE/o29/GM-6.patch"
ALL="$(git -C "$O" diff --name-only "$BASE" | sort)"
ROWS="$(printf '%s\n' "${GM5[@]}" "${GM6[@]}" | sort)"
[ "$ALL" = "$ROWS" ] || { echo "the ports do not cover the line's diff"; exit 1; }
cd "$LANE" && shasum -a 256 rows/GM-8.over-leave.patch o29/*.patch
for p in rows/GM-8.over-leave.patch o29/GM-5.patch o29/GM-6.patch; do printf "%s " "$p"; (cd / && git apply --numstat "$LANE/$p") | awk '{a+=$1; d+=$2; n++} END {print n" files +"a" -"d}'; done
