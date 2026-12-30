#!/usr/bin/env bash
# wk.sh: one WebKit hold in trees/c3: host3's cells on four sources, then the test's new cells on the tip.
C=$(cd "$(dirname "$0")" && pwd); cd "$C/../trees/c3" || exit 9
date; node host3.mjs webkit v11,base,tip,try title,class,banner,atlas > "$C/host3.webkit.txt" 2>&1
GLASS_BROWSER=webkit node_modules/.bin/vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism tests/components/custom/dock/dock-place.browser.test.ts -t "its host places|eases" > "$C/unit-tip.webkit.txt" 2>&1; date
