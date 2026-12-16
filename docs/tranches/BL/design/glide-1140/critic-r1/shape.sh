#!/usr/bin/env bash
# The critic's re-apply: branch c-shape from stack, the corners lane's latest cure.patch, then
# the glide lane's cure.patch, each checked first. Prints each patch's file time and size.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
C="$L/trees/c1"
TR=/Users/mkbabb/Programming/glass-ui/docs/tranches
[ -d "$C/.git" ] || { echo "no tree" >&2; exit 2; }
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "not its own root" >&2; exit 2; }
[ -z "$(git -C "$C" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
g() { git -C "$C" -c user.name=critic -c user.email=critic@localhost "$@"; }
for f in BL/design/shape-1140/cure.patch BM/build/bm-6/cure.patch BM/build/bm-5/cure.patch; do
  echo "$(stat -f '%Sm' -t '%Y-%m-%d %H:%M:%S' "$TR/$f") $(stat -f %z "$TR/$f") $(shasum -a 256 "$TR/$f" | cut -c1-12) $f"; done
g checkout -q -B c-shape stack
g apply --check "$TR/BL/design/shape-1140/cure.patch" && echo "shape: check clean"
g apply --index "$TR/BL/design/shape-1140/cure.patch"; g commit -q -m "shape-1140"
if g apply --check "$L/cure.patch"; then echo "glide on shape: check clean"; g apply --index "$L/cure.patch"; else echo "glide on shape: check failed, 3way"; g apply --3way --index "$L/cure.patch"; fi
g commit -q -m "glide on shape"
echo "glide's diff on shape equals its diff on stack: $( [ "$(g diff c-shape~1 c-shape | grep -v '^index ')" = "$(g diff stack cure | grep -v '^index ')" ] && echo yes || echo no)"
g checkout -q cure
