#!/usr/bin/env bash
# Round 3's copy of tools/r2/head.sh: the same steps, readings in readings/r3/, with the pack,
# verify:package and the demo's removal as steps of their own.
# head.sh <step>...: the reads of the landing's head, on the tree's `land` branch, each step its
# own guarded run, logs in readings/r3/head-<step>.txt. Steps: build (the library, with the
# packages' types in the tsconfig overlay), typecheck (after the build), demo (the demo build,
# kept in the tree for the unit suite's boot graph), eager (the demo's eager graph), vitest (the
# whole suite, two workers), pack (npm pack --dry-run, scripts off, after the build), verify
# (verify:package, pack and install), browser (test:browser in Chromium), dropdemo (the demo
# build removed, logged in DELETED.tsv).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/t; G=/Users/mkbabb/.claude/guard/guarded; R=$L/readings/r3
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
cd "$T" || exit 2
for step in "$@"; do
  out=$R/head-$step.txt; echo "== $(date '+%H:%M:%S') $step at $(git -C "$T" rev-parse --short HEAD)" > "$out"
  case $step in
    build) "$L/tools/overlay.sh" on; $G --timeout 30 -- node node_modules/vite/bin/vite.js build >> "$out" 2>&1; rc=$?; "$L/tools/overlay.sh" off ;;
    typecheck) "$L/tools/overlay.sh" on; $G --light --timeout 20 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json' >> "$out" 2>&1; rc=$?; "$L/tools/overlay.sh" off ;;
    demo) $G --timeout 30 -- node node_modules/vite/bin/vite.js build --config "$L/tools/vite.demo.land.config.mts" >> "$out" 2>&1; rc=$? ;;
    eager) node "$L/tools/eager.mjs" "$T/dist-demo" r3-head > "$R/eager-head.jsonl" 2>> "$out"; rc=$?; cat "$R/eager-head.jsonl" >> "$out" ;;
    vitest) $G --timeout 60 -- node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.land.config.mts" --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$R/head-vitest.json" >> "$out" 2>&1; rc=$? ;;
    pack) $G --light --timeout 10 -- npm pack --dry-run --json --ignore-scripts > "$R/head-pack.json" 2>> "$out"; rc=$?; node "$L/tools/pack-diff.mjs" "$L/readings/r2/head-pack.json" "$R/head-pack.json" > "$R/head-pack-diff.txt"; cat "$R/head-pack-diff.txt" >> "$out" ;;
    verify) $G --timeout 20 -- npm run verify:package >> "$out" 2>&1; rc=$? ;;
    browser) $G --timeout 45 -- node node_modules/vitest/vitest.mjs run --config "$L/tools/r2/vitest.browser.land.config.mts" --no-file-parallelism --exclude '**/presentations/**' --exclude '**/_shared/**' --exclude '**/sheet-flip*' >> "$out" 2>&1; rc=$? ;;
    dropdemo) "$L/tools/r3/drop.sh" "the demo build, read by the unit suite's boot graph" "$T/dist-demo" >> "$out" 2>&1; rc=$? ;;
    *) echo "no step $step"; rc=2 ;;
  esac
  echo "rc=$rc" >> "$out"
  echo "$step rc=$rc: $(grep -E 'Test Files|Tests |error TS|built in|✓ built|REFUSED|terminal|CLEAN|->' "$out" | tail -3 | tr '\n' ' ')"
done
