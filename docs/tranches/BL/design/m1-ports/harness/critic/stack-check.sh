#!/usr/bin/env bash
# stack-check.sh <tree> <label> <sibling.patch>... -- <row.patch>...
# Critic round 1: on a fresh branch of <tree>'s base commit, applies each sibling patch in
# order (stopping at the first that fails), then runs `git apply --check` for each row patch.
set -euo pipefail
T="$1"; L="$2"; shift 2
[ -d "$T/.git" ] || { echo "no tree $T" >&2; exit 2; }
SIBS=(); while [ "$#" -gt 0 ] && [ "$1" != "--" ]; do SIBS+=("$1"); shift; done; shift
BASE=$(git -C "$T" rev-list --max-parents=0 HEAD | tail -1)
git -C "$T" checkout -q -f "$BASE"
git -C "$T" clean -qfd -e node_modules
ok=1
for s in ${SIBS[@]+"${SIBS[@]}"}; do
  if git -C "$T" apply --whitespace=nowarn "$s" 2>/tmp/null.$$; then echo "  sib ok   $(basename "$s")"; else echo "  sib FAIL $(basename "$s"): $(head -2 /tmp/null.$$ | tr '\n' ' ')"; ok=0; break; fi
done
rm -f /tmp/null.$$
echo "[$L]"
if [ $ok = 1 ]; then
  for r in "$@"; do
    if out=$(git -C "$T" apply --check "$r" 2>&1); then echo "  ok   $(basename "$r")"; else echo "  FAIL $(basename "$r"): $(echo "$out" | grep -m2 error | tr '\n' ' ')"; fi
  done
fi
git -C "$T" checkout -q -f "$BASE"; git -C "$T" clean -qfd -e node_modules
