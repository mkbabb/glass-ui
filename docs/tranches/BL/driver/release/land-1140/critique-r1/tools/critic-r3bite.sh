#!/usr/bin/env bash
# critic-r3bite.sh: the harness rebuilt with the rows fixtures (head, trial), the readout rows in
# Chromium, BM-6's probe A on its cure and on the fix in Chromium, and the base's demo.
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; C=$L/critique-r1; T=$L/trees/c-head
"$C/tools/build-bm5.sh" land head; "$C/tools/build-bm5.sh" critic-trial trial
(cd $C/tools/bm5 && node critic-readout.mjs chromium head,trial rows > $C/readings/readout-rows-chromium.log 2>&1)
cd $T && git -C $T apply $L/../../../../BM/build/bm-6/critic-r3-probes.patch && git -C $T ls-files -o --exclude-standard >> $T/.git/info/exclude
"$C/tools/bm6-run.sh" bm6-cure chromium bm6-red tests/components/presentations/critic-r3.browser.test.ts -t 'A: '
"$C/tools/bm6-run.sh" bm6-fix chromium bm6-green tests/components/presentations/critic-r3.browser.test.ts tests/components/presentations/veil.browser.test.ts -t "A: |the window's height"
git -C $T checkout -q base && cd $T && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn; mv $T/dist-demo $L/trees/demo-base; git -C $T checkout -q land
