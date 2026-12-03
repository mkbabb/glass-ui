#!/usr/bin/env bash
# Each consumer read from origin/master with git grep (read-only).
set -uo pipefail
P=/Users/mkbabb/Programming
for r in value.js keyframes.js fourier-analysis daraksha gaggle sci-report hassio-config; do
  [ "$(git -C $P/$r rev-parse --show-toplevel 2>/dev/null)" = "$P/$r" ] || { echo "skip $r"; continue; }
  echo "######## $r @ $(git -C $P/$r rev-parse --short origin/master)"
  git -C $P/$r grep -n -I -E "slider-thumb|slider-range|slider-track|glass-slider|--slider-|data-control-target|glass-liquid-fill|glass-grasp|glass-chip--interactive|reka-slider-thumb|data-held" origin/master -- ':!node_modules' ':!*.lock' ':!package-lock.json' ':!dist' ':!**/dist/**' ':!*.min.*' ':!docs/**' 2>/dev/null | grep -v -E "^\S+:(CHANGELOG|.*\.md:)" | head -60
done
