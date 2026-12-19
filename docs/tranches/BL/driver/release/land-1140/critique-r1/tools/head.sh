#!/usr/bin/env bash
# head.sh <step>...: the reads of the landing's head, on the tree's `land` branch, each step
# its own guarded run, logs in readings/head-<step>.txt. Steps: build (the library, with the
# packages' types in the tsconfig overlay), typecheck (after the build), demo (the demo build,
# moved to trees/bm3w/builds/demo-cure), vitest (the whole suite, two workers), browser
# (test:browser in Chromium).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c-head; G=/Users/mkbabb/.claude/guard/guarded; R=$L/critique-r1/readings
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
cd "$T" || exit 2
for step in "$@"; do
  out=$R/head-$step.txt; echo "== $(date '+%H:%M:%S') $step at $(git -C "$T" rev-parse --short HEAD)" > "$out"
  case $step in
    build) "$L/critique-r1/tools/overlay.sh" on; $G --timeout 30 -- node node_modules/vite/bin/vite.js build >> "$out" 2>&1; rc=$?; "$L/critique-r1/tools/overlay.sh" off ;;
    typecheck) "$L/critique-r1/tools/overlay.sh" on; $G --light --timeout 20 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json' >> "$out" 2>&1; rc=$?; "$L/critique-r1/tools/overlay.sh" off ;;
    demo) $G --timeout 30 -- node node_modules/vite/bin/vite.js build --config "$L/critique-r1/tools/vite.demo.land.config.mts" >> "$out" 2>&1; rc=$?
          if [ $rc = 0 ]; then mkdir -p "$L/trees/bm3w/builds"; rm -rf "$L/trees/bm3w/builds/demo-cure"; mv "$T/dist-demo" "$L/trees/bm3w/builds/demo-cure"; fi ;;
    vitest) $G --timeout 60 -- node node_modules/vitest/vitest.mjs run --config "$L/critique-r1/tools/vitest.land.config.mts" --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$R/head-vitest.json" >> "$out" 2>&1; rc=$? ;;
    browser) $G --timeout 45 -- node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --no-file-parallelism >> "$out" 2>&1; rc=$? ;;
    *) echo "no step $step"; rc=2 ;;
  esac
  echo "rc=$rc" >> "$out"
  echo "$step rc=$rc: $(grep -E 'Test Files|Tests |error TS|built in|✓ built|REFUSED' "$out" | tail -3 | tr '\n' ' ')"
done
