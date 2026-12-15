#!/usr/bin/env bash
# h4shed.sh <engine>: MEASURE-12 part H.4 (RU-281 form (i), RU-280, RU-310, M18): one guarded run per engine. The
# invitation-form phone and desktop cells (m12/ends12.mjs) on the tip, the prototype and v11.2.2; the pointer cell
# (m12/leftover12.mjs) on the same three; `:1319` and ro-loop (m12/h4spec.sh) on the tip, RU-280 alone and the prototype.
# Logs: logs/m12-ends-h4.<engine>.{json,txt}, logs/m12-leftover.<engine>.{json,txt}, logs/m12-h4spec.<engine>.txt.
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; E="$1"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
LB="tip=$W/.m10-tip/wdist-tip,proto=$W/.m10-tip/wdist-proto-shed_ru310-odd,v1122=$W/.m11-1122/wdist-v1122"
CELLS="form=phone,capn=2,scheme=light,dpr=1|form=phone,capn=4,scheme=light,dpr=1|form=phone,capn=2,scheme=dark,dpr=2|form=long,scheme=light,dpr=1,width=1000|form=long,scheme=light,dpr=1,width=1024|form=site,scheme=light,dpr=1,width=390|form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440"
cd "$H"
node m12/ends12.mjs "$E" "$LB" "$L/m12-ends-h4.$E.json" "$CELLS" > "$L/m12-ends-h4.$E.txt" 2>&1
node m12/leftover12.mjs "$E" "$LB" "$L/m12-leftover.$E.json" > "$L/m12-leftover.$E.txt" 2>&1
RO_LOOP_WEBKIT=1 bash m12/h4spec.sh "$E" > "$L/m12-h4spec.$E.txt" 2>&1
