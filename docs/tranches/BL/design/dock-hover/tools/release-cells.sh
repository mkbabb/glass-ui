#!/usr/bin/env bash
# release-cells.sh <chromium|webkit> <base|cure>
# The release cells (tests-visual/release-10-1-2.spec.ts) on one tree, run by dock-safari's
# tools/critic-r1/o101.config.ts against the tree's own dev server (port 5199, started and stopped by
# Playwright), one worker. Call it under the guard; WebKit under --exclusive webkit.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
ENGINE="$1"; TREE_NAME="$2"
TREE="$HERE/trees/$TREE_NAME"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
export TREE
export OUT="$HERE/trees/pw-out/$ENGINE-$TREE_NAME"
export REPORT="$HERE/readings/release-$ENGINE-$TREE_NAME.json"
CONFIG=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-safari/tools/critic-r1/o101.config.ts
node /Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js test -c "$CONFIG" --project "$ENGINE" --workers=1
