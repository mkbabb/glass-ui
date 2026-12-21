#!/usr/bin/env bash
# The 11.4.0 landing, part 4. queue2.sh <step>...: the seat's later runs one at a time (as
# queue.sh), each its own guarded call through g.sh, which waits out the disk flag. Steps:
# wk2 (WebKit's red reads and green cells again, after the cell's opaque-switch fix);
# head2 (the demo build and its boot graph, the unit suite, verify:package, test:browser on
# the committed head, after the ratchet commit); gate-wk (each WebKit project's four exits
# parts, one --exclusive webkit call a project); gate-cp (each Chromium project's four parts,
# one call a part). A zone refusal stops it.
set -euo pipefail
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
G=$L4/tools/g.sh; P=$L4/tools/seat.sh; Q=$L4/readings/queue.log
step() {
    local name=$1; shift
    echo "$(date '+%H:%M:%S') start $name" >> "$Q"
    if "$@"; then rc=0; else rc=$?; fi
    echo "$(date '+%H:%M:%S') end $name rc=$rc" >> "$Q"
    if [ "$rc" -eq 75 ]; then echo "REFUSED (zone): stop" >> "$Q"; exit 75; fi
}
for s in "$@"; do
    case $s in
        wk2) step wk2-reads "$G" --exclusive webkit --timeout 60 -- "$P" bash -c '
                L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
                g="glass · a phone|form · a (long )?dock Select|round · a (compact|wide) SegmentedTabs"
                bash "$L4/tools/read-inner.sh" red2 "$L4/trees/base" "$L4/trees/vite-cache-base" webkit webkit-phone,webkit-desktop "$g" probe
                bash "$L4/tools/read-inner.sh" green2 /Users/mkbabb/Programming/.glass-release-1140 "$L4/trees/vite-cache-head" webkit webkit-phone,webkit-desktop "$g"' ;;
        head2) step head2 bash "$L4/tools/head.sh" head2 demo eager vitest verify browser ;;
        gate-wk)
            for project in webkit-phone webkit-desktop; do
                step "gate-$project" "$G" --exclusive webkit --timeout 75 -- "$P" bash "$L4/tools/wk-batch.sh" "$project"
            done ;;
        gate-cp)
            for project in chromium-phone chromium-desktop; do
                for i in 1 2 3 4; do
                    step "gate-$project-$i" "$G" --timeout 60 -- "$P" bash "$L4/tools/x-project.sh" "$project" "$i"
                done
            done ;;
        *) echo "no step $s" >> "$Q" ;;
    esac
done
