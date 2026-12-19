#!/usr/bin/env bash
# critic-builds.sh: the witness pages the critic reads, from trees/c-head's states: the head's
# demo, the rows harness, the settle player and the Slider page (head), and the player and the
# Slider page on their lanes' cures. Run under the guard.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; C=$L/critique-r1; T=$L/trees/c-head
cd "$T" || exit 2
node node_modules/vite/bin/vite.js build --config "$C/tools/vite.demo.land.config.mts" --logLevel warn && echo demo ok
node node_modules/vitest/vitest.mjs run --config "$C/tools/vitest.unit.config.mts" tests/gates/boot-graph.test.ts 2>&1 | grep -E "Tests|FAIL"
mkdir -p "$L/trees/bm3w/builds"; mv "$T/dist-demo" "$L/trees/bm3w/builds/demo-cure"
"$C/tools/build-rows.sh" land rows-head
"$C/tools/build-rows.sh" rows-cure rows-red
"$C/tools/build-player.sh" land head
"$C/tools/build-player.sh" bm3-cure bm3-red
"$C/tools/build-bm5.sh" land head
"$C/tools/build-bm5.sh" bm5-cure lane
git -C "$T" status --short | head -5; git -C "$T" branch --show-current
