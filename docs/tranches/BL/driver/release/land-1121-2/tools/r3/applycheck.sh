#!/usr/bin/env bash
# applycheck.sh: whether each lane still out applies over the head this landing leaves, alone
# and stacked (rings, then the Chip flood over rings). Read in the scratch tree at land2r3
# (its tree outside docs/ is the release head's but for .bundle-ratchet) through a throwaway
# index, so neither the scratch tree's index nor its working tree changes. Output to stdout.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ]
IDX=$(mktemp -t land2r3-idx)
trap 'rm -f -- "$IDX"' EXIT
fresh() { GIT_INDEX_FILE="$IDX" git -C "$S" read-tree land2r3; }
check() { # check <label> <patch>...: apply each in turn to the throwaway index
  local label="$1"; shift; fresh
  for p in "$@"; do
    if ! GIT_INDEX_FILE="$IDX" git -C "$S" apply --cached "$p" 2>&1; then
      echo "$label: does not apply ($(basename "$(dirname "$p")"))"; return 0; fi
  done
  echo "$label: applies"
}
echo "land2r3 $(git -C "$S" rev-parse --short land2r3)"
for l in rings-1121 chip-flood-1121 sci70-1121; do
  echo "$l cure.patch sha256 $(shasum -a 256 "$D/$l/cure.patch" | cut -c1-16)"
done
check "rings alone" "$D/rings-1121/cure.patch"
check "chip flood alone" "$D/chip-flood-1121/cure.patch"
check "rings, then chip flood" "$D/rings-1121/cure.patch" "$D/chip-flood-1121/cure.patch"
check "sci70 alone" "$D/sci70-1121/cure.patch"
check "rings, then sci70" "$D/rings-1121/cure.patch" "$D/sci70-1121/cure.patch"
check "rings, chip flood, then sci70" "$D/rings-1121/cure.patch" "$D/chip-flood-1121/cure.patch" "$D/sci70-1121/cure.patch"
