#!/usr/bin/env bash
# lead13.sh <engine> <port>: MEASURE-13 part H.3, RU-344 as amended M3: hard cell 5's retarget (p3-seat-long-coarse,
# m12/probe12.mjs, the scenario as the twelfth read it) six takes on diag13's build (served by m13/run13.sh). Rows with
# the carrier's log (`h12`: the retarget's trigger, `last`, the next frame's `dt`) in rows/m13-lead.<engine>/take<k>/.
H="$(cd "$(dirname "$0")/.." && pwd)"; E="$1"; PORT="$2"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
cd "$H"
for k in 1 2 3 4 5 6; do node m12/probe12.mjs "$W" dock-wi8 scenarios-m12/p3-seat-long-coarse.json --port "$PORT" --engine "$E" --out "../rows/m13-lead.$E/take$k" --no-strip 2>&1 | cut -c1-160; done
