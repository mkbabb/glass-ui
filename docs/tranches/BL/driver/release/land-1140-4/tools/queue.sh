#!/usr/bin/env bash
# The 11.4.0 landing, part 4. queue.sh: the seat's runs one at a time, so no more than one of
# them holds a guard slot. Each step is its own guarded call through g.sh, which waits out the
# disk flag; WebKit under --exclusive webkit. The witness reads first (WebKit queued first,
# its lock contended), then the head's build, typecheck and pack. A zone refusal stops it.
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
        wk) step wk-reads "$G" --exclusive webkit --timeout 75 -- "$P" bash "$L4/tools/reads3.sh" webkit ;;
        cp) step cp-reads "$G" --timeout 75 -- "$P" bash "$L4/tools/reads3.sh" chromium ;;
        head1) step head1 bash "$L4/tools/head.sh" head1 build typecheck pack ;;
        *) echo "no step $s" >> "$Q" ;;
    esac
done
