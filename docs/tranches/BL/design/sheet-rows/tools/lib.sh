# lib.sh: sourced by the sheet-rows scripts. Every git call that changes a tree goes through
# t(), which runs `git -C <tree>` only after checking that the tree is this lane's own git
# root under trees/ (never the main checkout).
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
TREES="$SR/trees"
BL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
REL="/Users/mkbabb/Programming/.glass-release-1120"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/*) ;; *) echo "refused: $tree is not under $TREES" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=sr@local -c user.name=sr "$@"
}
# mktree <name> <rev>: a git archive of <rev> without docs/, made its own git root, node_modules
# a link to the main checkout's, committed as "base <rev>".
mktree() {
    local name="$1" rev="$2" dir="$TREES/$1"
    [ ! -e "$dir" ] || { echo "refused: $dir exists" >&2; return 9; }
    mkdir -p "$dir"
    git -C "$REL" archive "$rev" | tar -x -C "$dir" --exclude='docs'
    ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$dir/node_modules"
    git -C "$dir" init -q
    [ "$(git -C "$dir" rev-parse --show-toplevel)" = "$dir" ] || { echo "refused: $dir is not its own root" >&2; return 9; }
    printf 'node_modules\ndist\ndist-demo\n.vite*\n' > "$dir/.git/info/exclude"
    t "$dir" add -A
    t "$dir" commit -q -m "base $rev"
}
