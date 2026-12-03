#!/usr/bin/env bash
# gate.sh (the round-8 critic) <tree> <project> <tag> <part>...: glass's exits gate
# (tests-visual/release-11-1-1/gate.sh) for one project and the named parts (1 to 4, the
# gate's own -g filters), on <tree>, each part its own guarded Playwright process with its own
# demo server on a free port (GLASS_UI_DEMO_OWN). Logs: critic8/logs/gate-<tag>-<project>-<part>.log
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)" || exit 2; PROJECT="$2"; TAG="$3"; shift 3
[ -f "$TREE/tests-visual/release-11-1-1.config.ts" ] || { echo "no gate in $TREE" >&2; exit 2; }
parts=("" "(form|glass|exit|routes|round|weight|lift|sheet) · " "(reverse|tooltip|expand|leave) · " "standing · " "(site|fade|fold|mark|press|still) · ")
GUARD="$HOME/.claude/guard/guarded"
export GLASS_UI_DEMO_OWN=1
STATUS=0
for n in "$@"; do
  port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
  export GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
  LOG="$HERE/logs/gate-$TAG-$PROJECT-$n.log"
  run=(npx playwright test -c release-11-1-1.config.ts --project="$PROJECT" --workers=1 -g "${parts[$n]}")
  case $PROJECT in
    webkit-*) g=("$GUARD" --exclusive webkit --timeout 60 --) ;;
    *) g=("$GUARD" --timeout 60 --) ;;
  esac
  echo "== $(date +%T) $TAG $PROJECT part $n: ${parts[$n]}" | tee "$LOG"
  (cd "$TREE/tests-visual" && "${g[@]}" "${run[@]}") >> "$LOG" 2>&1 || STATUS=$?
  echo "$(date +%T) $TAG $PROJECT part $n: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$LOG" | tr -s ' ' | tr '\n' ';')"
done
exit $STATUS
