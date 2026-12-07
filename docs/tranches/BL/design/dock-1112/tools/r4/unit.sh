#!/usr/bin/env bash
# unit.sh <out.log> [--red <src-file>...] -- <test-file>...: guarded light vitest
# (--maxWorkers=2) in trees/d1. With --red, each named source file is first taken back
# to the base's (tag h1121: release/11.2.1's head without docs/; REDTAG=<ref> names
# another), and put back after: the RED half of a unit witness.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
OUT="$1"; shift; SRC=()
if [ "${1:-}" = "--red" ]; then shift; while [ "$1" != "--" ]; do SRC+=("$1"); shift; done; fi
[ "${1:-}" = "--" ] && shift
KEEP=$(mktemp -d "${TMPDIR:-/tmp}/red.XXXXXX")
restore() { for f in "${SRC[@]+"${SRC[@]}"}"; do cp "$KEEP/$f" "$T/$f"; done; rm -rf "$KEEP"; }
trap restore EXIT
for f in "${SRC[@]+"${SRC[@]}"}"; do mkdir -p "$KEEP/$(dirname "$f")"; cp "$T/$f" "$KEEP/$f"; git -C "$T" show "${REDTAG:-h1121}:$f" > "$T/$f"; done
cd "$T" && ~/.claude/guard/guarded --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$OUT" 2>&1 || true
grep -E 'Test Files|Tests |FAIL|✓|×|AssertionError' "$OUT" | head -30
