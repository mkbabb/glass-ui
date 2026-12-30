#!/bin/bash
# wk7.sh <n>: one hold of the WebKit lock over round 4's builds
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
R=../readings; T=$PWD/../trees/t
case $1 in
1) THEMES=light node buttons.mjs demo/r4 r4-light webkit > $R/buttons-r4-webkit-light.log 2>&1; a=$?; THEMES=dark node buttons.mjs demo/r4 r4-dark webkit > $R/buttons-r4-webkit-dark.log 2>&1; b=$?;;
2) node ha.mjs r4 new webkit > $R/ha-r4-webkit.log 2>&1; a=$?; node marks.mjs r4 webkit > $R/marks-r4-webkit.log 2>&1; b=$?; ONLY=page TAG=-page node masks.mjs r4 webkit > $R/masks-r4-page-webkit.log 2>&1; c=$?;;
3) MOTION=no-preference THEMES=light WIDTHS=1440 TAG=-1 node parts.mjs r4 webkit > $R/parts-r4-webkit-1.log 2>&1; a=$?; node rows.mjs r4 webkit > $R/rows-r4-webkit.log 2>&1; b=$?; (cd $T && GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts tests/styles/press-layer.browser.test.ts) > $R/press-layer-webkit.log 2>&1; c=$?;;
4) ONLY=sites TAG=-sites node masks.mjs r4 webkit > $R/masks-r4-sites-webkit.log 2>&1; a=$?;;
esac
echo "wk7 $1: $a $b $c $(date +%T)" >> $R/wkq4.log
