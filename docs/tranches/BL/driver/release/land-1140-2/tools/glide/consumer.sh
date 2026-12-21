#!/usr/bin/env bash
# consumer.sh <ref>...: the glide critic's site-style test at each ref of trees/t; the tree
# returns to the branch it was on. Logs readings/glide-consumer-<ref>.txt.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2; T=$L/trees/t
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
was="$(git -C "$T" branch --show-current)"
trap 'git -C "$T" checkout -q "$was"' EXIT
for ref in "$@"; do
  git -C "$T" checkout -q "$ref" || exit 3
  (cd "$L/tools/glide/consumer" && /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vitest run --config vitest.consumer.config.mts --maxWorkers=2) > "$L/readings/glide-consumer-$ref.txt" 2>&1
  echo "$ref rc=$? $(grep -E 'Test Files|Tests |Errors|Unhandled' "$L/readings/glide-consumer-$ref.txt" | tr -s ' ' | tr '\n' ' ')"
done
