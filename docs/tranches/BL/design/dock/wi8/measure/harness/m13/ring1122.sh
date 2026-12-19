#!/usr/bin/env bash
# ring1122.sh <chromium|webkit>: MEASURE-13 part H.3, RU-373. `release-10-1-5.spec.ts`'s e3 and e4 (the tip's :683 and
# :732), run on v11.2.2's own tree (.m11-1122, kept by RU-365) with its own spec and config, by its own dev server (the
# config's webServer, port 5596), in the project G-14 read them in (chromium-headless-new and coarse-touch by
# playwright.config.ts; webkit by release-11-0-1.config.ts, WebKit 2287), so the release that brought the end seat's ring
# clause v11.3.0 fails (a focused end seat's ring cut 4.1 to 4.2 px at the run's end) is named: if v11.2.2 passes the
# ring clause, 11.3.0 brought it. Runs inside the caller's guarded run. JSON and log to logs/m13-ring1122.<engine>.*.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; M=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m11-1122; E="$1"
[ -e "$M/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$M/node_modules"
case "$E" in webkit) CFG=release-11-0-1.config.ts; PR=(--project=webkit);; *) CFG=playwright.config.ts; PR=(--project=chromium-headless-new --project=coarse-touch);; esac
[ -e "$M/tests-visual/$CFG" ] || CFG=playwright.config.ts
cd "$M" && GLASS_UI_DEMO_PORT=5596 PLAYWRIGHT_JSON_OUTPUT_NAME="$L/m13-ring1122.$E.json" RO_LOOP_WEBKIT=1 node node_modules/@playwright/test/cli.js test -c "tests-visual/$CFG" release-10-1-5.spec.ts -g "e3 at|e4 at" "${PR[@]}" --workers=1 --retries=0 --reporter=list,json --output="$M/.pw-out-m13" > "$L/m13-ring1122.$E.log" 2>&1
echo "rc=$?"
