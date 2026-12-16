#!/usr/bin/env bash
# stack.sh: commits the lane tree's v11.3.0 archive (master) and applies the 11.4.0 stack in
# merge order, a commit each: rows-1140, BM-3 (carousel/styles.css excluded), BM-5 (tag
# bm5), BM-6 (branch stack). The tree must hold the archive and no commit yet.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
T="$L/trees/t"
TR=/Users/mkbabb/Programming/glass-ui/docs/tranches
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
g() { git -C "$T" -c user.name=glide-lane -c user.email=glide-lane@localhost "$@"; }
g add -A >/dev/null
g commit -q -m "v11.3.0 (f4f316d1d), git archive without docs/"
g apply --index "$TR/BL/design/rows-1140/cure.patch"
g commit -q -m "stack 1: rows-1140 cure.patch (2026-12-15 18:07:54)"
g apply --index --exclude=src/components/carousel/styles.css "$TR/BM/build/bm-3/cure.patch"
g commit -q -m "stack 2: BM-3 cure.patch (2026-12-15 18:22:40), --exclude=src/components/carousel/styles.css"
g apply --index "$TR/BM/build/bm-5/cure.patch"
g commit -q -m "stack 3: BM-5 cure.patch (2026-12-16 00:44:09, cure4 be6bbd8)"
g tag bm5
g apply --index "$TR/BM/build/bm-6/cure.patch"
g commit -q -m "stack 4: BM-6 cure.patch (2026-12-16 00:22:16)"
g branch stack
g log --oneline
