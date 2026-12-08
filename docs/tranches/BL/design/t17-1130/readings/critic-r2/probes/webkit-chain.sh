#!/bin/bash
# Runs the two remaining WebKit readings one after the other, once the queued depth run ends.
set -e
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/readings/critic-r2
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/trees/critic2
while pgrep -f "node depth.cjs webkit" >/dev/null || pgrep -f "guarded --exclusive webkit --timeout 25 -- node depth.cjs" >/dev/null; do sleep 20; done
cd "$P/probes" && ~/.claude/guard/guarded --exclusive webkit --timeout 15 -- node l1-scroller.cjs webkit "$T/dist" /Users/mkbabb/Programming/glass-ui/node_modules/vue/dist/vue.esm-browser.prod.js "$P/l1-scroller-webkit.json" > "$P/l1-scroller-webkit.log" 2>&1 || echo "l1 exit=$?" >> "$P/l1-scroller-webkit.log"
cd "$T" && GLASS_BROWSER=webkit ~/.claude/guard/guarded --exclusive webkit --timeout 10 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 tests/components/text-mark/text-mark-draw.browser.test.ts > "$P/textmark-browser-webkit.txt" 2>&1 || echo "textmark exit=$?" >> "$P/textmark-browser-webkit.txt"
echo chain-done
