#!/bin/bash
# vis.sh <label>: the visual specs this lane changed, in Chromium's headless shell, over the tree as it stands.
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/t; cd $T || exit 1
S="affordance-map button-glass forced-colors-skin motion-one-clock press-scale release-11-1-1-controls shadow-grammar"
F=(); for s in $S; do F+=("tests-visual/$s.spec.ts"); done
GLASS_UI_DEMO_PORT=5199 PI_REPORT=.cache/vis-$1.json ~/.claude/guard/guarded --timeout 40 -- npx playwright test -c tests-visual/playwright.config.ts --project=chromium-headless-new --workers=1 "${F[@]}" > ../../readings/visual-$1.log 2>&1
echo "visual $1 $?" >> ../../readings/r2-steps.log
