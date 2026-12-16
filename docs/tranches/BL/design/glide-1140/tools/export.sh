#!/usr/bin/env bash
# export.sh: writes rows/01-r-13.patch (the row commit `r13`, its message as its header) and
# cure.patch (git diff stack r13) from the lane's tree, then checks that each applies to
# `stack` and that the row rebuilds the cure's tree exactly. Returns the tree to its branch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
T="$L/trees/t"
[ -d "$T/.git" ] || { echo "no tree" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
mkdir -p "$L/rows"
git -C "$T" format-patch -1 r13 --stdout > "$L/rows/01-r-13.patch"
git -C "$T" diff stack r13 > "$L/cure.patch"
was="$(git -C "$T" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$T" checkout -q -f "$was"' EXIT
git -C "$T" checkout -q --detach stack
git -C "$T" apply --check "$L/cure.patch" && echo "cure.patch: applies to stack"
git -C "$T" apply --check "$L/rows/01-r-13.patch" && echo "rows/01-r-13.patch: applies to stack"
git -C "$T" apply "$L/rows/01-r-13.patch"
git -C "$T" add -A
[ "$(git -C "$T" write-tree)" = "$(git -C "$T" rev-parse 'r13^{tree}')" ] && echo "row rebuilds the cure's tree $(git -C "$T" rev-parse --short 'r13^{tree}')"
git -C "$T" reset -q --hard stack
git -C "$T" diff --stat stack r13 | tail -1
for f in "$L/cure.patch" "$L/rows/01-r-13.patch"; do echo "$(stat -f '%z' "$f") bytes $(shasum -a 256 "$f" | cut -c1-12) $f"; done
