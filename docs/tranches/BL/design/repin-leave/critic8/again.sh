#!/usr/bin/env bash
# again.sh (the round-8 critic) <tree> <project> <tag> <grep> [repeat]: one exits-gate test,
# repeated, on <tree>, through the guard, with its own demo server. Log:
# critic8/logs/again-<tag>-<project>.log
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)" || exit 2; PROJECT="$2"; TAG="$3"; GREP="$4"; N="${5:-5}"
port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
export GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
LOG="$HERE/logs/again-$TAG-$PROJECT.log"
case $PROJECT in webkit-*) g=("$HOME/.claude/guard/guarded" --exclusive webkit --timeout 30 --) ;; *) g=("$HOME/.claude/guard/guarded" --timeout 30 --) ;; esac
echo "== $(date +%T) $TAG $PROJECT x$N: $GREP" | tee "$LOG"
(cd "$TREE/tests-visual" && "${g[@]}" npx playwright test -c release-11-1-1.config.ts --project="$PROJECT" --workers=1 --repeat-each="$N" -g "$GREP") >> "$LOG" 2>&1
echo "$(date +%T) $TAG $PROJECT: $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$LOG" | tr -s ' ' | tr '\n' ';')"
