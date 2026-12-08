#!/usr/bin/env bash
# part4.sh <project>...: the 11.2.1 release's exits gate, part 4 (site, fade, fold, mark, press,
# still; release-11-1-1-reduce.spec.ts and its part's cells), on the release worktree's head,
# through the private-cache wrappers (driver/private-vite-cache/), each project its own
# Playwright process on a free port with its own server (GLASS_UI_DEMO_OWN=1), --workers=1;
# Chromium under `guarded --timeout 60`, WebKit under `guarded --exclusive webkit --timeout 60`.
# The two wrapper files are copied in untracked and removed at the end.
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1122
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
O=$HOME/.dev-logs/glass-1122/part4
GUARD="$HOME/.claude/guard/guarded"
mkdir -p "$O" "$O/vite-cache"
[ -d "$W/tests-visual" ] || exit 1
cp "$C/rel-vite.config.ts" "$W/.rel-vite.config.ts"
cp "$C/rel-exits.config.ts" "$W/tests-visual/.rel-exits.config.ts"
export GLASS_REL_VITE_CACHE="$O/vite-cache" GLASS_UI_DEMO_OWN=1
for project in "$@"; do
  port=$(node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });')
  export GLASS_UI_DEMO_PORT="$port" GLASS_UI_DEMO_URL="http://localhost:$port"
  run=(npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "(site|fade|fold|mark|press|still) · " --reporter=list,json)
  case $project in
    webkit-*) run=("$GUARD" --exclusive webkit --timeout 60 -- "${run[@]}") ;;
    *) run=("$GUARD" --timeout 60 -- "${run[@]}") ;;
  esac
  echo "$(date '+%H:%M:%S') part 4 · $project · port $port"
  (cd "$W/tests-visual" && PLAYWRIGHT_JSON_OUTPUT_NAME="$O/$project-4.json" "${run[@]}" > "$O/$project-4.log" 2>&1)
  echo "$(date '+%H:%M:%S') rc $? · $(grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky)' "$O/$project-4.log" | tr -s ' ' | tr '\n' ' ')"
done
rm -f "$W/.rel-vite.config.ts" "$W/tests-visual/.rel-exits.config.ts"
