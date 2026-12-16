#!/usr/bin/env bash
# webkit.sh: in one guarded --exclusive webkit run, on this critic's dist-tip (and dist-rows for
# the press witness). Build 2311 (glass's Playwright 1.61.1): the round-1 critic's dockx.mjs,
# the build seat's dockx-r2.mjs, this round's dockx-r3.mjs, and the press witness
# (tools/press.mjs) on dist-rows and dist-tip. Build 2370 (playwright-core 1.64.1, by
# executablePath): the three dock sets. Each server is stopped on exit by serve.sh.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
B=$R/critic-r2; O=$B/logs
echo "$(date '+%F %T') webkit: start" >> "$O/runs.log"
for b in 2311 2370; do
  x=""; [ "$b" = 2370 ] && x=2370
  bash "$B/serve.sh" 4895 tip -- "$R/critic-r1/dockx.mjs" webkit 4895 "$O/dockx.tip.webkit-$b.json" $x > "$O/dockx.tip.webkit-$b.txt" 2>&1 || echo "dockx $b exit $?" >> "$O/runs.log"
  bash "$B/serve.sh" 4895 tip -- "$R/tools/dockx-r2.mjs" webkit 4895 "$O/dockx-r2.tip.webkit-$b.json" $x > "$O/dockx-r2.tip.webkit-$b.txt" 2>&1 || echo "dockx-r2 $b exit $?" >> "$O/runs.log"
  bash "$B/serve.sh" 4895 tip -- "$B/dockx-r3.mjs" webkit 4895 "$O/dockx-r3.tip.webkit-$b.json" $x > "$O/dockx-r3.tip.webkit-$b.txt" 2>&1 || echo "dockx-r3 $b exit $?" >> "$O/runs.log"
done
bash "$B/serve.sh" 4896 rows -- "$R/tools/press.mjs" webkit rows 4896 "$O/press.rows.webkit.json" > "$O/press.rows.webkit.txt" 2>&1 || echo "press rows webkit exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4895 tip -- "$R/tools/press.mjs" webkit tip 4895 "$O/press.tip.webkit.json" > "$O/press.tip.webkit.txt" 2>&1 || echo "press tip webkit exit $?" >> "$O/runs.log"
echo "$(date '+%F %T') webkit: end" >> "$O/runs.log"
