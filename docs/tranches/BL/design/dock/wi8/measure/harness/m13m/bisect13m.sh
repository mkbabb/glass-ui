#!/usr/bin/env bash
# bisect13m.sh <ref> <label> [only10]: MEASURE-13 part M, a cause read for G-14's failures v11.3.1's snapshot lacks in the 11.1.1
# config and `release-10-1-1.spec.ts:51` (Sheet, Dialog, Toast, Select and disclosure films; no dock in them). v11.3.1's
# tree (.m13-1131), once its own reads are done, is laid at <ref> (`git archive`, docs/ left out, files written over;
# its src/ checked equal to <ref> by pm/clean.py) and the two configs' failing specs run there in Chromium's projects,
# as the tip's ran (m13m/pw13m.sh, PI_ANGLE=swiftshader): logs/m10-pw/m13m-bisect-<label>-*.tip.chromium.*. Run INSIDE
# one guarded run. The refs read: 5f4048f11 (M0, v11.3.1 merged) and 5b244aefb (M0c, BM-1's rows and fix), both
# before part S's first dock commit; with only10, release-10-1-1 alone, read at each of part S's commits.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.m13-1131"; REF="$1"; LAB="$2"
git -C "$W" archive "$REF" -- . ':(exclude)docs' | tar -x -C "$T"; git -C "$W" rev-parse --short "$REF" > "$T/.ref"
CLEAN_REF="$REF" python3 -I "$H/pm/clean.py" "$T" || echo "(files the ref lacks are listed above)"
export PW_TREE="$T" PI_ANGLE=swiftshader
bash "$H/m13m/pw13m.sh" "m13m-bisect-$LAB-10-1-1" tip chromium playwright.config.ts chromium-headless-new,coarse-touch release-10-1-1.spec.ts
[ "${3:-}" = only10 ] || bash "$H/m13m/pw13m.sh" "m13m-bisect-$LAB-11-1-1" tip chromium release-11-1-1.config.ts chromium-phone,chromium-desktop
