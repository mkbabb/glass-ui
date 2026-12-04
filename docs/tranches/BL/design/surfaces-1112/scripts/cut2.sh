#!/bin/bash
# cut2.sh <row>...: writes each row's patch (trees/<row> against its base commit, new files
# included) to the lane folder as <row>.patch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
for row in "$@"; do
    T=$L/trees/$row
    test -d "$T"
    test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
    base=$(git -C "$T" rev-list --max-parents=0 HEAD)
    git -C "$T" add -A
    git -C "$T" diff --cached "$base" -- . ':(exclude)tests-visual/surfaces' ':(exclude)tests-visual/critic' ':(exclude)tests-visual/r2.config.ts' ':(exclude).rel-vite.config.ts' > "$L/$row.patch"
    echo "$row $(wc -l < "$L/$row.patch") lines, $(git -C "$T" diff --cached --stat "$base" -- . ':(exclude)tests-visual/surfaces' ':(exclude)tests-visual/critic' ':(exclude)tests-visual/r2.config.ts' ':(exclude).rel-vite.config.ts' | tail -1)"
done
