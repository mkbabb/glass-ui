#!/usr/bin/env bash
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic5/lib.sh"
IDX="$C5/.idx"; trap 'rm -f "$IDX"' EXIT
GIT_INDEX_FILE="$IDX" t "$T" read-tree st
GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check -R "$PR" 2>&1 | head -5 || true
echo "st reverse exit done"
