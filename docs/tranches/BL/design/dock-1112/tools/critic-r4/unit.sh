#!/usr/bin/env bash
# unit.sh <src-tag> <out.log> <tests...> (critic round 4): in trees/c1, takes src/ to
# <src-tag>'s (tests stay c4-cure's), runs the tests with guarded light vitest
# (--maxWorkers=2), and puts src/ back to the tag c4-cure.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
[ "$(git -C "$C" rev-parse HEAD)" = "$(git -C "$C" rev-parse c4-cure)" ]
TAG="$1"; OUT="$2"; shift 2
restore() { git -C "$C" checkout -q c4-cure -- src; git -C "$C" clean -fdq -- src; git -C "$C" reset -q; }
trap restore EXIT
git -C "$C" checkout -q c4-cure -- src; git -C "$C" clean -fdq -- src
if [ "$TAG" != c4-cure ]; then git -C "$C" rm -rq --cached src >/dev/null; git -C "$C" checkout -q "$TAG" -- src; git -C "$C" clean -fdq -- src 2>/dev/null || true; fi
cd "$C" && ~/.claude/guard/guarded --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" > "$OUT" 2>&1 || true
grep -E 'Test Files|Tests |FAIL|×' "$OUT" | head -60 || true
