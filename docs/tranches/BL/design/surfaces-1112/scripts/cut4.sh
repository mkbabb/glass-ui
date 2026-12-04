#!/bin/bash
# cut4.sh <row>...: writes each row's patch from trees/<row>-4 (on 49cc730ea, new files included)
# to the lane folder as <row>.patch, the readings' copies left out.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
EX=(':(exclude)tests-visual/surfaces' ':(exclude)tests-visual/critic2' ':(exclude)tests-visual/c2.config.ts' ':(exclude)tests/r4' ':(exclude).r4-ssr.config.ts' ':(exclude).rel-vite.config.ts')
for row in "$@"; do
    T=$L/trees/$row-4
    test -d "$T"
    test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
    base=$(git -C "$T" rev-list --max-parents=0 HEAD)
    git -C "$T" add -A
    git -C "$T" diff --cached "$base" -- . "${EX[@]}" > "$L/$row.patch"
    echo "$row: $(git -C "$T" diff --cached --stat "$base" -- . "${EX[@]}" | tail -1)"
done
