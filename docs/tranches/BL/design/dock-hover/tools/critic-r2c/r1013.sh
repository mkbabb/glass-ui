#!/usr/bin/env bash
# r1013.sh <chromium|webkit> <tree name under trees/> [grep]: tests-visual/release-10-1-3.spec.ts on one tree through the
# build seat's tools/r1013.config.ts (the tree's own dev server on PORT, stopped by Playwright), one worker; report and
# log in readings/critic-r2c/r1013-<engine>-<tree><SUFFIX>.{json,log}. Call it under the guard (WebKit under
# --exclusive webkit).
set -euo pipefail
HERE="$(cd "$(dirname "$0")/../.." && pwd)"
ENGINE="$1"; NAME="$2"; GREP="${3:-}"
TREE="$HERE/trees/$NAME"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
export TREE PORT="${PORT:-5297}"
export OUT="$HERE/trees/r2c-pw/$ENGINE-$NAME${SUFFIX:-}"
export REPORT="$HERE/readings/critic-r2c/r1013-$ENGINE-$NAME${SUFFIX:-}.json"
echo "tree: $TREE ($(git -C "$TREE" log --oneline -1)); changed: $(git -C "$TREE" diff --name-only | tr '\n' ' ')"
node /Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js test -c "$HERE/tools/r1013.config.ts" \
    --project "$ENGINE" --workers=1 ${GREP:+-g "$GREP"}
