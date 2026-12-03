#!/usr/bin/env bash
# Makes the two base trees for the slider lane: an archive of each release head,
# docs/ excluded, its own git root, node_modules linked to the main checkout.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
mk() {
  local name=$1 src=$2 ref=$3
  local tree=$T/$name
  [ -e "$tree" ] && { echo "exists: $tree"; return; }
  mkdir -p "$tree"
  git -C "$src" archive --format=tar "$ref" -- . ':(exclude)docs' | tar -x -C "$tree"
  ln -s "$GU/node_modules" "$tree/node_modules"
  git -C "$tree" init -q -b base
  [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "toplevel mismatch $tree"; exit 1; }
  git -C "$tree" add -A >/dev/null
  git -C "$tree" -c user.name=lane -c user.email=lane@local commit -q -m "base: $ref"
  echo "made $tree at $(git -C "$tree" rev-parse --short HEAD) from $ref"
}
mk b20 /Users/mkbabb/Programming/.glass-release-1120 d515ec44b
mk b12 /Users/mkbabb/Programming/.glass-release-1112 7d760cd54
# 11.2.0's base takes repin-leave's landing patch while the 11.1.2 merge has not landed
cd "$T/b20"
if git -C "$T/b20" apply --check "$GU/docs/tranches/BL/design/repin-leave/landing.patch" 2>/dev/null; then
  git -C "$T/b20" apply "$GU/docs/tranches/BL/design/repin-leave/landing.patch"
  git -C "$T/b20" add -A >/dev/null
  git -C "$T/b20" -c user.name=lane -c user.email=lane@local commit -q -m "base: repin-leave landing.patch"
  echo "b20: landing.patch applied"
else
  echo "b20: landing.patch does not apply"; git -C "$T/b20" apply --check "$GU/docs/tranches/BL/design/repin-leave/landing.patch" || true
fi
