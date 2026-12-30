#!/usr/bin/env bash
# The one scratch tree: release/11.4.1's archive without docs/, its own git root. Branch
# `v1141` is that commit as it is; `base` holds its src under the release worktree's tests, as
# they stand when this runs (run it again to bring them up to date).
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui; W=/Users/mkbabb/Programming/.glass-release-1142
D=$M/docs/tranches/BL/driver/release/land-1142; T=$D/trees/base; B=9898ed065
if [ ! -e "$T/.git" ]; then
    mkdir -p "$T"
    git -C "$M" archive "$B" -- . ':(exclude)docs' | tar -x -C "$T"
    ln -s "$M/../.glass-release-1140/node_modules" "$T/node_modules"
    git -C "$T" init -q -b v1141
    test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
    printf '/node_modules\n/.rel-vite.config.ts\n/tests-visual/.rel-*\n/tests-visual/zz*\n' >> "$T/.git/info/exclude"
    git -C "$T" add -A; git -C "$T" -c core.hooksPath=/dev/null commit -qm "release/11.4.1 at $B"
    git -C "$T" checkout -q -b base
fi
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
test "$(git -C "$T" branch --show-current)" = base
{ git -C "$W" diff --name-only "$B" -- tests; git -C "$W" ls-files --others --exclude-standard -- tests; } | sort -u | while read -r f; do mkdir -p "$(dirname "$T/$f")"; cp "$W/$f" "$T/$f"; done
git -C "$T" add -A; git -C "$T" -c core.hooksPath=/dev/null commit -qm "base: 11.4.1's src, the head's tests" || true
git -C "$T" log --oneline -3
