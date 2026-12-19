#!/usr/bin/env bash
# unit.sh <ref>: the slider's unit files and the comment ratio on trees/c3 at <ref>; the tree
# goes back to the branch it was on. Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; T=$L/trees/c3
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
was=$(git -C "$T" branch --show-current); git -C "$T" checkout -q "$1"; trap 'git -C "$T" checkout -q "$was"' EXIT
FILES=$(git -C "$T" ls-files tests | grep -i -E "slider|comment-ratio" | grep -v browser)
cd "$T" && node node_modules/vitest/vitest.mjs run --config "$L/critique-r3/tools/vitest.c3.config.mts" --maxWorkers=2 $FILES
