#!/usr/bin/env bash
# full.sh: the whole vitest suite (--maxWorkers=2) on trees/r5work (no page build in it),
# first at its base commit (the head, 49cc730ea), then with the five patches applied in
# LANDING's order; then the tree is reset to its base. Each suite is its own guarded run,
# one after the other. Every git command names the tree's own root, checked first. A
# refusal or stop is logged and not retried.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
T=$D/trees/r5work
R=$D/readings/r5
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T" >&2; exit 9; }
base=$(git -C "$T" log --format=%H --grep='^base 49cc730ea' -1)
[ -n "$base" ]
reset() {
    [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 9
    git -C "$T" reset -q --hard "$base"
    git -C "$T" clean -q -fd -e node_modules -e .rel-vite.config.ts
}
reset
echo "base queued $(date '+%H:%M:%S')"
rc=0; "$G" --timeout 15 -- bash "$D/tools/critic-r2/full.sh" "$T" "$R/full-base.txt" || rc=$?
echo "base exit $rc at $(date '+%H:%M:%S')"
for p in 209 124 127c 127a 127d-test; do git -C "$T" apply "$D/row-$p.patch"; done
echo "cure queued $(date '+%H:%M:%S')"
rc=0; "$G" --timeout 15 -- bash "$D/tools/critic-r2/full.sh" "$T" "$R/full-cure.txt" || rc=$?
echo "cure exit $rc at $(date '+%H:%M:%S')"
reset
