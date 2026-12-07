#!/usr/bin/env bash
# red.sh <out.log> <src-file>... -- <test-file>...: runs the tests with each named source
# file taken back to the stack's (tag `stack` in trees/d1: the base with the three
# sibling cures), then puts the cure's file back. The RED half of a unit witness.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
OUT="$1"; shift; SRC=(); while [ "$1" != "--" ]; do SRC+=("$1"); shift; done; shift
KEEP=$(mktemp -d "${TMPDIR:-/tmp}/red.XXXXXX")
for f in "${SRC[@]}"; do mkdir -p "$KEEP/$(dirname "$f")"; cp "$T/$f" "$KEEP/$f"; git -C "$T" show "stack:$f" > "$T/$f"; done
restore() { for f in "${SRC[@]}"; do cp "$KEEP/$f" "$T/$f"; done; rm -rf "$KEEP"; }
trap restore EXIT
cd "$T" && ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$OUT" 2>&1 || true
tail -8 "$OUT"
