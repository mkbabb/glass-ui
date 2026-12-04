#!/bin/bash
# Writes the patches of the rows built on 88bb811f3: src and the row's own tests, never the harness.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
for row in "$@"; do
    t=$L/trees/$row
    test -d "$t"
    test "$(git -C "$t" rev-parse --show-toplevel)" = "$t"
    git -C "$t" diff -- src tests > "$L/$row.patch"
    echo "$row.patch: $(grep -c '^+++ ' "$L/$row.patch") files, $(wc -l < "$L/$row.patch" | tr -d ' ') lines"
done
