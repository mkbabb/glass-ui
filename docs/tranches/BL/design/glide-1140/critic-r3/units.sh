#!/usr/bin/env bash
# units.sh <ref>...: the slider's unit files on two workers at each ref of trees/c3; the tree
# returns to the branch it was on.
set -u
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/c3
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r3/readings
[ -d "$C/.git" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "no tree" >&2; exit 2; }
was="$(git -C "$C" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$C" checkout -q "$was"' EXIT
SL="tests/components/ui/slider tests/components/slider.stream.test.ts tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts"
for ref in "$@"; do
  git -C "$C" checkout -q "$ref" || exit 3
  (cd "$C" && /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vitest run --config ../../critic-r3/vitest.c3.config.mts --maxWorkers=2 $SL) > "$R/unit-slider-$ref.txt" 2>&1
  echo "$ref rc=$? $(grep -E 'Test Files|Tests ' "$R/unit-slider-$ref.txt" | tr -s ' ' | tr '\n' ' ')"
done
