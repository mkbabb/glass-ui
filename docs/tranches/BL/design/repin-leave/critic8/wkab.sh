#!/usr/bin/env bash
# wkab.sh (the round-8 critic): the exits gate's popper turn cells in WebKit at 390, on the
# landing form, rc.3 and the landing form again (A B A), N repeats each, all inside one guarded
# --exclusive webkit run so the three share the lock and the load. Log: logs/wkab.log
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; T="$(cd "$HERE/../trees" && pwd)"
N="${N:-2}"; GREP='reverse · a (press on a leaving )?(Select|DropdownMenu)'
one() {
  local tree="$1" tag="$2" port
  port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
  export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
  echo "== $(date +%T) $tag"
  (cd "$T/$tree/tests-visual" && npx playwright test -c release-11-1-1.config.ts --project=webkit-phone --workers=1 --repeat-each="$N" -g "$GREP") > "$HERE/logs/wkab-$tag.log" 2>&1
  echo "$(date +%T) $tag: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$HERE/logs/wkab-$tag.log" | tr -s ' ' | tr '\n' ';')"
}
one c8-rc3 land1; one c8-rc3b base; one c8-rc3 land2
