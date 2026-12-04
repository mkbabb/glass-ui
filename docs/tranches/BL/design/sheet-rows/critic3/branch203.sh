#!/usr/bin/env bash
# branch203.sh: the branch mb08r203 in trees/critic3: mb08 with rows/r203.over-mb-08.patch,
# committed; prints its tree id (the record names 6cfe6ddd for this stack). The tree ends on rel.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
finish() { t "$T" checkout -q rel; t "$T" status --short | head -3; }
trap finish EXIT
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q -B mb08r203 mb08
t "$T" apply --index "$SR/rows/r203.over-mb-08.patch"
t "$T" commit -q -m "mb08 + r203.over-mb-08"
echo "mb08r203 tree $(t "$T" rev-parse 'mb08r203^{tree}')"
