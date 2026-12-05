#!/usr/bin/env bash
# cut.sh <tree> <out.patch> <path>...: the tree's committed head against its `base` tag (the
# release commit it was archived from), limited to the given paths.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
T="$L/trees/$1"; OUT="$2"; shift 2
test -d "$T/.git"
git -C "$T" diff --stat=100 base HEAD -- "$@"
git -C "$T" diff base HEAD -- "$@" > "$OUT"
shasum -a 256 "$OUT"; wc -c < "$OUT"
