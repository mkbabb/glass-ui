#!/usr/bin/env bash
# chainS6.sh: MEASURE-14 part S, S6's three restated tests and S7's README check, on the worktree as it stands (its own
# specs, its dev server on 5663 by s13/pw.sh, workers 1), one guarded run at a time: release-10-1-5's O-159 (:2615) in
# Chromium; release-11-0-1's o1 pair (:80, :92) in the four projects; release-11-0-2's radius test (:1405) in the four.
# Chromium's projects with software ANGLE (geometry and file reads, no ink judged); WebKit 2287 (Playwright's webkit-2311
# mapped to 2287 by a link directory) under --exclusive webkit. VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; L=$H/../logs/s14
PWB=/private/tmp/claude-504/s/988127592248/scratchpad/pwb
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
r s6-2615 chromium $W - 0 -- bash s13/pw.sh tests-visual/playwright.config.ts chromium-headless-new "O-159" $L/pw-2615.chromium.log tests-visual/release-10-1-5.spec.ts
r s6-o1 chromium $W - 0 -- bash s13/pw.sh tests-visual/release-11-0-1.config.ts chromium-headless-new,coarse-touch "o1 " $L/pw-o1.chromium.log tests-visual/release-11-0-1.spec.ts
r s6-o1 webkit $W - 0 -- env PLAYWRIGHT_BROWSERS_PATH=$PWB bash s13/pw.sh tests-visual/release-11-0-1.config.ts webkit,webkit-touch "o1 " $L/pw-o1.webkit.log tests-visual/release-11-0-1.spec.ts
r s6-1405 chromium $W - 0 -- bash s13/pw.sh tests-visual/release-11-0-2.config.ts chromium-headless-new,coarse-touch "every dock seat's corner" $L/pw-1405.chromium.log tests-visual/release-11-0-2.spec.ts
r s6-1405 webkit $W - 0 -- env PLAYWRIGHT_BROWSERS_PATH=$PWB bash s13/pw.sh tests-visual/release-11-0-2.config.ts webkit,webkit-touch "every dock seat's corner" $L/pw-1405.webkit.log tests-visual/release-11-0-2.spec.ts
echo done > $L/chainS6.done
