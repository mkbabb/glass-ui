#!/usr/bin/env bash
# matrix.sh: the round-6 critic's browser reads, one guarded run after another (never two at
# once): the base (k6b0) and the cure (k6) over the brief's witnesses, the build's B1 and B9
# cells, and the critic's cells for focus left on the dock (escpers, keypers, scrollkey,
# persseat, escsum, tabpers). WebKit light/full first (its lock is contended), then Chromium
# dark/reduce, WebKit dark/reduce, Chromium light/full. engine.sh logs a refused or stopped
# run; nothing retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E=$L/tools/critic-r6/engine.sh
C=sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave,menunohold,tipexit,infodone,ratepick,persface,tipstay,escpers,keypers,scrollkey,persseat,escsum,tabpers
$E webkit lf "k6b0,k6" "$C" light full
$E chromium dr "k6b0,k6" "$C" dark reduce
$E webkit dr "k6b0,k6" "$C" dark reduce
$E chromium lf "k6b0,k6" "$C" light full
echo MATRIXDONE $(date '+%H:%M:%S')
