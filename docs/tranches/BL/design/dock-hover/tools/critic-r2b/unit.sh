#!/usr/bin/env bash
# unit.sh <tree name under trees/> <label> [vitest args...]: vitest on one tree, --maxWorkers=2, logged to
# readings/critic-r2b/unit-<label>.log with its exit. Call it under the guard.
set -uo pipefail
HERE="$(cd "$(dirname "$0")/../.." && pwd)"
NAME="$1"; LABEL="$2"; shift 2
TREE="$HERE/trees/$NAME"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
cd "$TREE" || exit 2
LOG="$HERE/readings/critic-r2b/unit-$LABEL.log"
echo "tree: $TREE ($(git -C "$TREE" log --oneline -1)); vitest $*" > "$LOG"
npx vitest run --maxWorkers=2 "$@" >> "$LOG" 2>&1
echo "exit $?" >> "$LOG"
tail -8 "$LOG"
