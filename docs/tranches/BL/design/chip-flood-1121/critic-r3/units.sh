#!/usr/bin/env bash
# critic-r3/units.sh <branch>...: the unit files in readings/unit-files.txt (every test file that reads
# the Chip, glass-chip.css, a11y-overrides.css or the reduced-motion layer, with the build seat's list),
# vitest run --maxWorkers=2 on each branch of trees/c1. Run only under guarded. Each checkout is
# git -C on the tree's checked absolute path.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/c1"; R="$L/critic-r3/readings"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
    git -C "$T" checkout -q "$b"
    echo "$(date +%T) units $b at $(git -C "$T" rev-parse --short HEAD)" >> "$R/guard.log"
    (cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $(tr '\n' ' ' < "$R/unit-files.txt")) > "$R/unit-$b.log" 2>&1 || true
    grep -E "^ (FAIL|×)" "$R/unit-$b.log" | sort -u > "$R/unit-failset-$b.txt" || true
    echo "$(date +%T) units $b: $(grep -E 'Test Files|Tests ' "$R/unit-$b.log" | tr -s ' ' | tr '\n' ' ')" >> "$R/guard.log"
done
