#!/usr/bin/env bash
# dialog-leave in Chromium, head then 11.4.1 then head, then the whole browser suite again.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142
while pgrep -f "$D/tools/cr-rest.sh" >/dev/null; do sleep 5; done
n=0; for l in head base head; do "$D/tools/wit.sh" $l chromium aba-dialog-$((++n))-$l tests/components/presentations/dialog-leave; done
"$D/tools/head.sh" head4 browser
