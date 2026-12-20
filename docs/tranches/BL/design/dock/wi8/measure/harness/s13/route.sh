#!/usr/bin/env bash
# route.sh <engine> <port> <label>: MEASURE-13 part S. m13/route13.sh on this seat's build: the 184 px route (w-seatset184),
# fine and coarse, two takes each, rows in rows/s13-route-<label>.<engine>/take<k>/. Run inside s13/run.sh.
H="$(cd "$(dirname "$0")/.." && pwd)"; E="$1"; PORT="$2"; LAB="$3"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
cd "$H"
for k in 1 2; do for s in p10-seatset184-fine p10-seatset184-coarse; do node m12/probe12.mjs "$W" dock-wi8 "scenarios-m12/$s.json" --port "$PORT" --engine "$E" --out "../rows/s13-route-$LAB.$E/take$k" --no-strip 2>&1 | cut -c1-120; done; done
