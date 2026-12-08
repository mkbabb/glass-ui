#!/usr/bin/env bash
# webkit2.sh: the critic's second WebKit batch, run as ONE `guarded --exclusive webkit` call:
# the no-current rests repeated and the fit resize, then the repo's browser test in WebKit on
# the cure and on the base's run.css. One browser at a time.
set -uo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/k1
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
[ -d "$T/.git" ] || exit 1
cd "$L" && SCENES=nocur3,fitresize node tools/critic-r1/critic.mjs webkit readings/critic-r1/webkit2.json light-390-coarse-full,light-1440-fine-reduce,dark-1440-fine-full > readings/critic-r1/webkit2.log 2>&1 || echo "probe exit $?"
cd "$T" && GLASS_BROWSER=webkit node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 tests/components/custom/dock/run-centre.browser.test.ts > "$L/readings/critic-r1/browser-webkit-cure.log" 2>&1
git -C "$T" show base-br:src/components/dock/styles/run.css > "$T/src/components/dock/styles/run.css"
cd "$T" && GLASS_BROWSER=webkit node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 tests/components/custom/dock/run-centre.browser.test.ts > "$L/readings/critic-r1/browser-webkit-base.log" 2>&1
git -C "$T" checkout -- src/components/dock/styles/run.css
