#!/usr/bin/env bash
# Round 2 critic's tree: a fresh git archive of v11.3.0 (f4f316d1d) without docs/, its own
# git root, node_modules a link to the main checkout's; the 11.4.0 stack in merge order; the
# lane's cure.patch (branch cure) and its row by git am (branch row); the corners lane's
# latest on the stack (branch shape) with the lane's cure re-applied on it (branch shapecure).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
C="$L/trees/c2"
TR=/Users/mkbabb/Programming/glass-ui/docs/tranches
MAIN=/Users/mkbabb/Programming/glass-ui
[ ! -e "$C" ] || { echo "tree exists: $C" >&2; exit 2; }
mkdir -p "$C"
git -C "$MAIN" archive f4f316d1d -- . ':(exclude)docs' | tar -x -C "$C"
git -C "$C" init -q
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "not its own root" >&2; exit 2; }
ln -s "$MAIN/node_modules" "$C/node_modules"
echo node_modules >> "$C/.git/info/exclude"
g() { git -C "$C" -c user.name=critic2 -c user.email=critic2@localhost "$@"; }
g add -A >/dev/null
g commit -q -m "v11.3.0 archive without docs/"
g apply --index "$TR/BL/design/rows-1140/cure.patch"; g commit -q -m "rows-1140"
g apply --index --exclude=src/components/carousel/styles.css "$TR/BM/build/bm-3/cure.patch"; g commit -q -m "bm-3"
g apply --index "$TR/BM/build/bm-5/cure.patch"; g commit -q -m "bm-5"; g tag bm5
g apply --index "$TR/BM/build/bm-6/cure.patch"; g commit -q -m "bm-6"; g branch stack
g checkout -q -b cure
g apply --check "$L/cure.patch" && echo "cure.patch --check clean on stack"
g apply --index "$L/cure.patch"; g commit -q -m "glide cure.patch"
g checkout -q -b row stack
g am -q "$L/rows/01-r-13.patch" && echo "row am clean"
echo "row tree $(g rev-parse 'row^{tree}') cure tree $(g rev-parse 'cure^{tree}')"
echo "lane: stack $(git -C "$L/trees/t" rev-parse 'stack^{tree}') r13 $(git -C "$L/trees/t" rev-parse 'r13^{tree}'); mine: stack $(g rev-parse 'stack^{tree}')"
g checkout -q -b shape stack
g apply --check "$TR/BL/design/shape-1140/cure.patch" && echo "shape --check clean on stack"
g apply --index "$TR/BL/design/shape-1140/cure.patch"; g commit -q -m "shape-1140 latest"
g checkout -q -b shapecure shape
g apply --check "$L/cure.patch" && echo "cure.patch --check clean on shape"
g apply --3way --index "$L/cure.patch" && echo "cure.patch --3way clean on shape"
g commit -q -m "glide cure.patch on shape"
g checkout -q cure
g log --oneline --all --graph | head -20
