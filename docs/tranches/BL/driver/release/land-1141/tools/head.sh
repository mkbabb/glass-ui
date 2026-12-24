#!/usr/bin/env bash
# The 11.4.1 landing. head.sh <dir> <step>...: the release's readings of the committed
# head in the release worktree, each step its own guarded run (g.sh, which waits out a disk
# refusal) which gives way to the seat's WebKit run, logs in readings/<dir>/<step>.txt.
# Steps: build (the library), typecheck, pack (npm pack --dry-run after the build, set against
# the pack of v11.4.0), vitest (the whole
# unit suite, two workers), verify (verify:package), demo (the demo build), eager (the demo's
# eager boot graph, the boot-graph gate's build-arm measure), browser (test:browser, Chromium).
set -euo pipefail
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
W=/Users/mkbabb/Programming/.glass-release-1141
G=$L4/tools/yield.sh
R=$L4/readings/$1; shift; mkdir -p "$R"
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"
test "$(git -C "$W" branch --show-current)" = release/11.4.1
test -z "$(git -C "$W" status --porcelain --untracked-files=no)"
cd "$W"
for step in "$@"; do
    out=$R/$step.txt
    echo "== $(date '+%H:%M:%S') $step at $(git -C "$W" rev-parse --short HEAD)" > "$out"
    rc=0
    case $step in
        build) "$G" --timeout 20 -- npm run build >> "$out" 2>&1 || rc=$? ;;
        typecheck) "$G" --light --timeout 20 -- npm run typecheck >> "$out" 2>&1 || rc=$? ;;
        pack) { "$G" --light --timeout 10 -- npm pack --dry-run --json --ignore-scripts > "$R/pack.json" 2>> "$out" || rc=$?; }
              node "$L4/tools/pack-diff.mjs" /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/readings/head1/pack.json "$R/pack.json" > "$R/pack-diff.txt" || rc=$?
              cat "$R/pack-diff.txt" >> "$out" ;;
        vitest) "$G" --timeout 45 -- npx vitest run --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$R/vitest.json" >> "$out" 2>&1 || rc=$? ;;
        verify) "$G" --timeout 15 -- npm run verify:package >> "$out" 2>&1 || rc=$? ;;
        demo) "$G" --timeout 20 -- npm run demo:dist:build >> "$out" 2>&1 || rc=$? ;;
        eager) node "$L4/tools/eager.mjs" "$W/dist-demo" head > "$R/eager.jsonl" 2>> "$out" || rc=$?; cat "$R/eager.jsonl" >> "$out" ;;
        browser) "$G" --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 >> "$out" 2>&1 || rc=$? ;;
        *) echo "no step $step" >> "$out"; rc=2 ;;
    esac
    echo "rc=$rc" >> "$out"
    echo "$(date '+%H:%M:%S') $step rc=$rc: $(grep -E 'Test Files|Tests |error TS|built in|CLEAN|->|REFUSED|bytes' "$out" | tail -3 | tr '\n' ' ' | cut -c1-300)" | tee -a "$L4/readings/head.log"
    if [ "$rc" -eq 75 ]; then echo "REFUSED (zone): stop" | tee -a "$L4/readings/head.log"; exit 75; fi
done
