# lib.sh: sourced by the round-2 scripts. Every git call that changes a tree goes
# through t(), which runs `git -C <tree>` only after checking the tree is the ports
# lane's own git root under trees/ (never the main checkout).
set -euo pipefail
R2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/ports-1112"
TREES="$R2/trees"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/*) ;; *) echo "refused: $tree is not under $TREES" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=ports@local -c user.name=ports "$@"
}
