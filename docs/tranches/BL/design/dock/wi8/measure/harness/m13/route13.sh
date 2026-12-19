#!/usr/bin/env bash
# route13.sh <engine> <port>: MEASURE-13 part H.3, RU-340: the 184 px route that removes buttons (w-seatset184), its fine
# and coarse scenarios (scenarios-m12, the twelfth's), two takes each, on the tip's build (dist-tip, served by
# m13/run13.sh). Rows in rows/m13-route.<engine>/take<k>/; m13/route13.py reads them per row.
H="$(cd "$(dirname "$0")/.." && pwd)"; E="$1"; PORT="$2"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
cd "$H"
for k in 1 2; do for s in p10-seatset184-fine p10-seatset184-coarse; do node m12/probe12.mjs "$W" dock-wi8 "scenarios-m12/$s.json" --port "$PORT" --engine "$E" --out "../rows/m13-route.$E/take$k" --no-strip 2>&1 | cut -c1-120; done; done
