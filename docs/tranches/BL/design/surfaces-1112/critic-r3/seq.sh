#!/bin/bash
# seq.sh: every cell on the stack and the base, one project at a time, each through the guard.
set -u
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112/critic-r3/run.sh
for spec in "c3-st webkit-phone 5391" "c3-base webkit-phone 5392" "c3-st chromium-phone 5391" "c3-base chromium-phone 5392" \
            "c3-st webkit-desktop 5391" "c3-base webkit-desktop 5392" "c3-st chromium-desktop 5391" "c3-base chromium-desktop 5392"; do
    set -- $spec
    tag="${1#c3-}-$2"
    echo "== $(date +%H:%M:%S) $tag"
    "$R" "$1" "$2" "$3" "$tag"
done
echo "== $(date +%H:%M:%S) done"
