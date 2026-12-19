#!/usr/bin/env bash
# head-unit.sh: the docs files ci.yml checks out, the type check after the build, then the unit suite on trees/c-head.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui; L=$R/docs/tranches/BL/driver/release/land-1140; T=$L/trees/c-head; C=$L/critique-r1
git -C $R archive release/11.4.0 docs/audits/overfitting-audit.md docs/design/affordance-map.md docs/design/tunable-anim.md docs/tranches/BJ/addenda/2026-07-21-convergent-hardening/GATE-SEMANTIC-ROSTER-C20.json docs/tranches/BJ/addenda/2026-07-24-refinement/TERMINAL-ROSTER.md docs/tranches/BJ/coordination/glass-outbound-2026-08-08-easing-consumer-addenda.md docs/tranches/BJ/waves/BAND-FEEDBACK-MOTION.md docs/tranches/BK/execution/2026-08-03-row9-register/SEAT-BINDING.json | tar -x -C $T
cd $T
bash $C/tools/overlay.sh on 2>/dev/null || true
set +e
~/.claude/guard/guarded --light --timeout 20 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit; echo src=$?; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo tests=$?' > $C/readings/typecheck.txt 2>&1
git -C $T checkout -q -- tsconfig.json
~/.claude/guard/guarded --timeout 60 -- node node_modules/vitest/vitest.mjs run --config $C/tools/vitest.unit.config.mts --maxWorkers=2 --reporter=dot > $C/readings/unit.txt 2>&1; echo rc=$? >> $C/readings/unit.txt
