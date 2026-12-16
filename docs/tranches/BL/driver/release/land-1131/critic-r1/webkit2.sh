#!/usr/bin/env bash
# webkit2.sh: in one guarded --exclusive webkit run. Build 2311 (glass's Playwright 1.61.1): the
# critic's probe on dist-rows and dist-tip, the build seat's press witness (tools/press.mjs) on
# both, and the dock's light-dark() forms (dockx.mjs) on dist-tip. Build 2370 (playwright-core
# 1.64.1, by executablePath): the dock forms, and the probe on both builds, for the cells 2311
# aborts. Each server is stopped on exit by serve.sh.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
B=$R/critic-r1; O=$B/logs
echo "$(date '+%F %T') webkit2: start" >> "$O/runs.log"
bash "$B/serve.sh" 4893 rows -- probe.mjs webkit rows 4893 "$O/probe.rows.webkit.json" > "$O/probe.rows.webkit.txt" 2>&1 || echo "probe rows 2311 exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- probe.mjs webkit tip 4894 "$O/probe.tip.webkit.json" > "$O/probe.tip.webkit.txt" 2>&1 || echo "probe tip 2311 exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4893 rows -- "$R/tools/press.mjs" webkit rows 4893 "$O/press.rows.webkit.json" > "$O/press.rows.webkit.txt" 2>&1 || echo "press rows 2311 exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- "$R/tools/press.mjs" webkit tip 4894 "$O/press.tip.webkit.json" > "$O/press.tip.webkit.txt" 2>&1 || echo "press tip 2311 exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- dockx.mjs webkit 4894 "$O/dockx.tip.webkit.json" > "$O/dockx.tip.webkit.txt" 2>&1 || echo "dockx 2311 exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- dockx.mjs webkit 4894 "$O/dockx.tip.webkit-2370.json" 2370 > "$O/dockx.tip.webkit-2370.txt" 2>&1 || echo "dockx 2370 exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4893 rows -- probe.mjs webkit rows 4893 "$O/probe.rows.webkit-2370.json" 2370 > "$O/probe.rows.webkit-2370.txt" 2>&1 || echo "probe rows 2370 exit $?" >> "$O/runs.log"
bash "$B/serve.sh" 4894 tip -- probe.mjs webkit tip 4894 "$O/probe.tip.webkit-2370.json" 2370 > "$O/probe.tip.webkit-2370.txt" 2>&1 || echo "probe tip 2370 exit $?" >> "$O/runs.log"
echo "$(date '+%F %T') webkit2: end" >> "$O/runs.log"
bash "$B/serve.sh" 4893 rows -- probe.mjs webkit rows 4893 "$O/probe.rows.webkit.json" > "$O/probe.rows.webkit.r2.txt" 2>&1 || echo "probe rows 2311 (again, with the watchdog) exit $?" >> "$O/runs.log"
echo "$(date "+%F %T") webkit2: rows 2311 read again" >> "$O/runs.log"
