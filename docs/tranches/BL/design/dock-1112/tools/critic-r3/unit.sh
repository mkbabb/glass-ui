#!/usr/bin/env bash
# unit.sh <src-tag> <out.log> <tests...> (critic round 3): in trees/c1, takes src/ to
# <src-tag>'s (tests stay cure3's), runs the tests with guarded light vitest
# (--maxWorkers=2), and puts src/ back to the tag `cure3`.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
TAG="$1"; OUT="$2"; shift 2
restore() { git -C "$C" checkout -q cure3 -- src; git -C "$C" clean -fdq -- src; git -C "$C" reset -q; }
trap restore EXIT
git -C "$C" checkout -q cure3 -- src; git -C "$C" clean -fdq -- src
if [ "$TAG" != cure3 ]; then git -C "$C" rm -rq --cached src >/dev/null; git -C "$C" checkout -q "$TAG" -- src; git -C "$C" clean -fdq -- src 2>/dev/null || true; fi
cd "$C" && ~/.claude/guard/guarded --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$OUT" 2>&1 || true
grep -E 'Test Files|Tests |FAIL|×' "$OUT" | head -40 || true
