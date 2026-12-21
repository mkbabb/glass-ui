#!/usr/bin/env bash
# chainS4.sh: MEASURE-14 part S, S4's cells, one guarded run at a time. On .s13-tree laid at S4's commit (dist-s13): the
# toggle's face at the build's own step on nav, chrome and rail, four grounds, both schemes (m9/ink9.mjs, Chromium with
# the flags; WebKit field and flat, printed); a site's own button with glass's class (m14/themebtn14.mjs, both engines);
# G-11's unfolds and folds at 4x on the GPU lane for w-seat, w-pill, w-ctl and w-flow (m14/cost14.mjs, twenty reps,
# m14/g11stacks14.mjs). In the worktree: BM-1's witness (theme-turn, held-press and dock-host browser files) by vitest's
# browser config, Chromium (the flags by m14/gpu.cjs) and WebKit 2287 (Playwright's webkit-2311 mapped to 2287 by a link
# directory). VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.s13-tree; L=../logs/s14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
r s4-tog chromium $T dist-s13 5650 -- node m9/ink9.mjs 5650 s14-tog --engine chromium --pages nav,chrome,rail --grounds field,flat,grid,daraksha --label s4tog > $L/tog.chromium.txt 2>&1
r s4-tog webkit $T dist-s13 5650 -- node m9/ink9.mjs 5650 s14-tog --engine webkit --pages nav,chrome,rail --grounds field,flat --label s4tog > $L/tog.webkit.txt 2>&1
for E in chromium webkit; do r s4-themebtn $E $T dist-s13 5650 -- node m14/themebtn14.mjs 5650 $L/themebtn.$E.json --engine $E > $L/themebtn.$E.txt 2>&1; done
for c in w-seat w-pill w-ctl w-flow; do
  r s4-g11-$c gpu $T dist-s13 5650 -- node m14/cost14.mjs 5650 s14-g11-$c --cells $c --reps 20 > $L/g11-$c.txt 2>&1
  ~/.claude/guard/guarded --light --timeout 10 -- node m14/g11stacks14.mjs s14-g11-$c $T/dist-s13 4x all > $L/g11stacks-$c-4x.txt 2>&1
done
BT="tests/components/dark-mode-toggle/theme-turn.browser.test.ts tests/components/dark-mode-toggle/held-press.browser.test.ts"
DH=tests/components/custom/dock/dock-host.browser.test.ts
r s4-bm1 chromium $W - 0 -- bash -c "cd $W && node /Users/mkbabb/Programming/glass-ui/node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts $BT $DH --maxWorkers=1" > $L/bm1-witness.chromium.log 2>&1
r s4-bm1 webkit $W - 0 -- bash -c "cd $W && GLASS_BROWSER=webkit PLAYWRIGHT_BROWSERS_PATH=/private/tmp/claude-504/s/988127592248/scratchpad/pwb node /Users/mkbabb/Programming/glass-ui/node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts $BT $DH --maxWorkers=1" > $L/bm1-witness.webkit.log 2>&1
echo done > $L/chainS4.done
