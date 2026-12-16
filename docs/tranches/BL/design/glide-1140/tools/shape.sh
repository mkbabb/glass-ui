#!/usr/bin/env bash
# shape.sh [cure-ref] [branch]: in the lane's one tree, branch <branch> (default `shape`)
# from `stack` (the 11.4.0 stack), apply the shape lane's latest cure.patch, then this lane's
# cure (stack..<cure-ref>, default `cure`) on top: each with `git apply --check` first and
# `--3way` only if the check fails. Prints each patch's file time and the result, and whether
# the lane's diff there is the same as on the stack.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
T="$L/trees/t"
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/cure.patch
[ -d "$T/.git" ] || { echo "no tree" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
g() { git -C "$T" -c user.name=glide-lane -c user.email=glide-lane@localhost "$@"; }
apply() {
    if g apply --check "$1" 2>/dev/null; then g apply "$1"; echo "applied clean: $2"
    else echo "check failed: $2; trying --3way"; g apply --3way "$1"; echo "applied 3way: $2"; fi
}
CURE="${1:-cure}"; BR="${2:-shape}"
for f in /Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6/cure.patch "$S"; do
  echo "$(stat -f '%Sm' -t '%Y-%m-%d %H:%M:%S' "$f") $(stat -f %z "$f") $(shasum -a 256 "$f" | cut -c1-12) $f"; done
g checkout -q -B "$BR" stack
echo "shape cure.patch: $(stat -f '%Sm %z B' -t '%Y-%m-%d %H:%M:%S' "$S")"
apply "$S" "shape-1140 cure.patch"
g add -A; g commit -q -m "stack 5: shape-1140 cure.patch ($(stat -f '%Sm' -t '%Y-%m-%d %H:%M:%S' "$S"))"
g tag -f "$BR-base" >/dev/null
g diff stack "$CURE" > "$L/trees/glide-on-stack.diff"
apply "$L/trees/glide-on-stack.diff" "glide cure on shape"
g add -A; g commit -q -m "R-13 on shape-1140"
echo "the lane's diff on shape equals its diff on stack: $( [ "$(g diff "$BR~1" "$BR" | grep -v '^index ')" = "$(g diff stack "$CURE" | grep -v '^index ')" ] && echo yes || echo no)"
g log --oneline -3
rm -f "$L/trees/glide-on-stack.diff"
g checkout -q "$CURE"
