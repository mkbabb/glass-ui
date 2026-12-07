#!/bin/bash
# webkit.sh: the three item-70 browser tests in Playwright WebKit, on the cure and with the cure's
# test files over the base's source, in trees/c1. One guarded --exclusive webkit run each tree.
set -uo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/trees/c1
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/critic/r1
G=/Users/mkbabb/.claude/guard/guarded
test -d "$T/.git" || exit 1
cd "$T" || exit 1
log() { echo "$(date '+%H:%M:%S') $*" >> "$R/webkit.txt"; }
F="tests/styles/dock-static-nested.browser.test.ts tests/components/slider.touch-target.browser.test.ts tests/components/segmented-tabs.caption-floor.browser.test.ts"
git -C "$T" checkout -q cure || exit 1
log "queue cure"
GLASS_BROWSER=webkit $G --exclusive webkit --timeout 15 -- node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 $F > "$R/cure-btests-webkit.log" 2>&1; log "cure rc $?"
git -C "$T" checkout -q base || exit 1
for f in $F; do git -C "$T" show cure:$f > "$T/$f"; done
GLASS_BROWSER=webkit $G --exclusive webkit --timeout 15 -- node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 $F > "$R/base-btests-webkit.log" 2>&1; log "base rc $?"
for f in $F; do if git -C "$T" cat-file -e base:$f 2>/dev/null; then git -C "$T" show base:$f > "$T/$f"; else rm -f "$T/$f"; fi; done
git -C "$T" checkout -q cure
git -C "$T" status --short >> "$R/webkit.txt"
log done
