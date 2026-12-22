#!/bin/bash
# Build seat, round 4: each plant applied alone to the plant tree, its cells read, then
# reverted. Usage: plants.sh <engine> <builds|-> <projects> <plant>...
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
P=$D/trees/b4-plant
ENGINE="$1"; BUILDS="$2"; PROJECTS="$3"; shift 3
test -d "$P"
cells() {
  case "$1" in
    p3g-*) echo "where (one key|two keys|a press) glided it|b4b" ;;
    p2e-*|p2c-*) echo "after Escape a hover expands|after a clickless, cancel-less|b4a" ;;
  esac
}
for plant in "$@"; do
  git -C "$P" apply "$D/build4/plants/$plant.patch"
  echo "== plant $plant: $(git -C "$P" diff --stat -- src | tail -1)"
  $D/build4/leg.sh b4-plant "$plant" "$ENGINE" "$BUILDS" "$PROJECTS" "$(cells "$plant")" || true
  git -C "$P" checkout -- src
  test -z "$(git -C "$P" status --short -- src)" && echo "== src clean after $plant"
done
