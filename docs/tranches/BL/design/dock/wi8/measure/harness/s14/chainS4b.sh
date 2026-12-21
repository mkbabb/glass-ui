#!/usr/bin/env bash
# chainS4b.sh: MEASURE-14 part S, S4's BM-1 witness again after its token reads got their own raw swatch (theme-turn,
# held-press, dock-host by vitest's browser config; Chromium with the flags by m14/gpu.cjs; WebKit 2287 by a link
# directory), then S6's specs (s14/chainS6.sh). One guarded run at a time; VOID runs taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; L=../logs/s14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
BT="tests/components/dark-mode-toggle/theme-turn.browser.test.ts tests/components/dark-mode-toggle/held-press.browser.test.ts tests/components/custom/dock/dock-host.browser.test.ts"
r s4-bm1b chromium $W - 0 -- bash -c "cd $W && node /Users/mkbabb/Programming/glass-ui/node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts $BT --maxWorkers=1" > $L/bm1-witness2.chromium.log 2>&1
r s4-bm1b webkit $W - 0 -- bash -c "cd $W && GLASS_BROWSER=webkit PLAYWRIGHT_BROWSERS_PATH=/private/tmp/claude-504/s/988127592248/scratchpad/pwb node /Users/mkbabb/Programming/glass-ui/node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts $BT --maxWorkers=1" > $L/bm1-witness2.webkit.log 2>&1
echo done > $L/chainS4b.done
bash "$H/s14/chainS6.sh"
