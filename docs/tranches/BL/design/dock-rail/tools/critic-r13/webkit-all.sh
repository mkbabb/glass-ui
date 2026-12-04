#!/usr/bin/env bash
# webkit-all.sh (the round-13 critic): every WebKit part left after the first chain, in one run so the machine's
# WebKit lock is taken once: engine.sh rest, then engine-alt.sh leak, fade and veil. Run under
# guarded --exclusive webkit.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r13
bash "$L/tools/critic-r13/engine.sh" webkit rest > "$R/webkit-rest.log" 2>&1
for p in leak fade veil; do bash "$L/tools/critic-r13/engine-alt.sh" webkit "$p" > "$R/alt/webkit-$p.log" 2>&1; done
