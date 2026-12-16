#!/usr/bin/env bash
# The critic's tree: v11.3.0's archive (docs/ restored only as tests/docs), the 11.4.0 stack,
# the lane's cure.patch (branch cure) and its row (branch row), each checked.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/c1
TR=/Users/mkbabb/Programming/glass-ui/docs/tranches
[ -d "$C/.git" ] || { echo "no tree" >&2; exit 2; }
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "not its own root" >&2; exit 2; }
g() { git -C "$C" -c user.name=critic -c user.email=critic@localhost "$@"; }
g add -A >/dev/null
g commit -q -m "v11.3.0 archive without docs/"
g apply --index "$TR/BL/design/rows-1140/cure.patch"; g commit -q -m "rows-1140"
g apply --index --exclude=src/components/carousel/styles.css "$TR/BM/build/bm-3/cure.patch"; g commit -q -m "bm-3"
g apply --index "$TR/BM/build/bm-5/cure.patch"; g commit -q -m "bm-5"; g tag bm5
g apply --index "$TR/BM/build/bm-6/cure.patch"; g commit -q -m "bm-6"; g branch stack
g checkout -q -b cure
g apply --check "$TR/BL/design/glide-1140/cure.patch" && echo "cure.patch checks on stack"
g apply --index "$TR/BL/design/glide-1140/cure.patch"; g commit -q -m "glide cure.patch"
g checkout -q -b row stack
g am -q "$TR/BL/design/glide-1140/rows/01-r-13.patch" && echo "row am ok"
echo "row tree $(g rev-parse 'row^{tree}') cure tree $(g rev-parse 'cure^{tree}')"
echo "lane cure tree $(git -C "$TR/BL/design/glide-1140/trees/t" rev-parse 'cure^{tree}'); lane stack $(git -C "$TR/BL/design/glide-1140/trees/t" rev-parse 'stack^{tree}'); mine $(g rev-parse 'stack^{tree}')"
g checkout -q cure
g log --oneline --all | head
