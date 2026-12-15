#!/usr/bin/env bash
# h4diag.sh <engine>: MEASURE-12 part H.4, the probe cells read on the diag-carrier+diag-fit demo build (served by
# m12/serve12.sh on 5592 by m12/h4cause.sh): the swap cells five takes each (RU-314, RU-272, RU-270), the twelve
# reversal cells (RU-275), the long-seat retarget twice (RU-286), the reduced seat-set (RU-276), the line walk (RU-272)
# and w-pwords on the tip (RU-282). Rows: rows/m12-h4-{swap,rev,aim,dip}.<engine>/; logs: logs/m12-h4-*.<engine>.json.
H="$(cd "$(dirname "$0")/.." && pwd)"; E="$1"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
cd "$H"
SC() { for d in scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; }
P() { node m12/probe12.mjs "$W" dock-wi8 "$(SC "$1")" --port 5592 --engine "$E" --out "$2" --no-strip 2>&1 | cut -c1-160; }
for k in 1 2 3 4 5; do for s in p3-swap-xf-fine p3-swap-xf-coarse p3-swap-xf-dark; do P $s "../rows/m12-h4-swap.$E/take$k"; done; done
for s in p3-rev-fold-25-ptr p3-rev-fold-50-ptr p3-rev-fold-75-ptr p3-rev-fold-25-press p3-rev-fold-50-press p3-rev-fold-75-press p3-rev-unfold-25-out p3-rev-unfold-50-out p3-rev-unfold-75-out p3-rev-unfold-25-esc p3-rev-unfold-50-esc p3-rev-unfold-75-esc; do P $s "../rows/m12-h4-rev.$E"; done
for k in 1 2; do P p3-seat-long-coarse "../rows/m12-h4-aim.$E/take$k"; done
P p3-seatset-rm "../rows/m12-h4-dip.$E"
node m12/h4lines12.mjs 5592 "../logs/m12-h4-lines.$E.json" --engine "$E"
node m12/pwords12.mjs 5592 tip "../logs/m12-h4-pwords-tip.$E.json" --engine "$E"
