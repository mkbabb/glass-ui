#!/bin/bash
# Build seat, round 3: each plant applied alone to the plant tree, its cells read, then
# reverted. Usage: plants.sh <engine> <builds|-> <projects> <plant>...
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
P=$D/trees/b3-plant
ENGINE="$1"; BUILDS="$2"; PROJECTS="$3"; shift 3
test -d "$P"
cells() {
  case "$1" in
    p2a-*) echo "after Escape a (click|tap) on the folded face" ;;
    p2b-*) echo "after the keys move" ;;
    p2c-*) echo "after Escape a hover expands|after a clickless, cancel-less" ;;
    p2d-*) echo "after Escape a hover expands|after the keys move" ;;
    p3a-*) echo "a capture keeps a scrolled run" ;;
    p3b-*) echo "its end as its last seat widens" ;;
    p3c-*|p3f-*) echo "a capture keeps a scrolled run|a resize keeps a run|a run keeps its" ;;
    p3d-*) echo "two resizes a beat apart|b3l" ;;
    p3e-*) echo "seat it rests on is hidden" ;;
  esac
}
for plant in "$@"; do
  git -C "$P" apply "$D/build3/plants/$plant.patch"
  echo "== plant $plant: $(git -C "$P" diff --stat | tail -1)"
  $D/build3/leg.sh b3-plant "$plant" "$ENGINE" "$BUILDS" "$PROJECTS" "$(cells "$plant")" || true
  git -C "$P" checkout -- src
  test -z "$(git -C "$P" status --short -- src)" && echo "== src clean after $plant"
done
