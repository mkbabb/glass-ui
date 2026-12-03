#!/bin/bash
# Writes each row's patch from its tree: src and the row's own tests, never the lane's harness.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
patch_of() {
    local name=$1 out=$2
    shift 2
    local tree=$LANE/trees/$name
    test -d "$tree"
    test "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree"
    for f in "$@"; do git -C "$tree" add -N -- "$f"; done
    git -C "$tree" diff -- src "$@" > "$LANE/$out"
    echo "$out: $(grep -c '^+++ ' "$LANE/$out") files, $(wc -l < "$LANE/$out") lines"
}
patch_of r85 r85.patch src/components/_shared/overlay/shadow-modal.ts tests/components/dialog/dialog-shadow-hide.test.ts
patch_of r68 r68.patch
patch_of r203 r203.patch
patch_of r167 r167.patch
