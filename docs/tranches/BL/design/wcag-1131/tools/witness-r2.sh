#!/usr/bin/env bash
# witness-r2.sh: round 2's witness, one engine at a time. Chromium (browser pool) reads base,
# cure and the mix cells, then WebKit (--exclusive webkit) the same. Each guarded call starts
# only after the one before it has ended. Run from a shell, not inside guarded.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
G=~/.claude/guard/guarded
echo "$(date '+%F %T') witness r2: Chromium chain queued" >> $D/logs/runs.log
$G --timeout 60 -- bash -c "set -e; bash $D/tools/cells.sh base 4651 all chromium; bash $D/tools/cells.sh cure 4652 all chromium; bash $D/tools/cells.sh mix 4653 mix chromium" > $D/logs/guard.chromium.r2.txt 2>&1 || echo "$(date '+%F %T') witness r2: Chromium chain rc=$?" >> $D/logs/runs.log
echo "$(date '+%F %T') witness r2: Chromium chain ended; WebKit chain queued on the exclusive lock" >> $D/logs/runs.log
$G --timeout 60 --exclusive webkit -- bash -c "set -e; bash $D/tools/cells.sh base 4661 all webkit; bash $D/tools/cells.sh cure 4662 all webkit; bash $D/tools/cells.sh mix 4663 mix webkit" > $D/logs/guard.webkit.r2.txt 2>&1 || echo "$(date '+%F %T') witness r2: WebKit chain rc=$?" >> $D/logs/runs.log
echo "$(date '+%F %T') witness r2: WebKit chain ended (R2-WITNESS-END)" >> $D/logs/runs.log
