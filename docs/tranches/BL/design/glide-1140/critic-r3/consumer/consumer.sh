#!/usr/bin/env bash
# consumer.sh <ref>...: the site-style test at each ref of trees/c3; the tree returns to the
# branch it was on.
set -u
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/c3
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r3
[ -d "$C/.git" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "no tree" >&2; exit 2; }
was="$(git -C "$C" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$C" checkout -q "$was"' EXIT
for ref in "$@"; do
  git -C "$C" checkout -q "$ref" || exit 3
  (cd "$D/consumer" && /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vitest run --config vitest.consumer.config.mts --maxWorkers=2) > "$D/readings/b-consumer-$ref.txt" 2>&1
  echo "$ref rc=$? $(grep -E 'Test Files|Tests |Errors|Unhandled' "$D/readings/b-consumer-$ref.txt" | tr -s ' ' | tr '\n' ' ')"
done
