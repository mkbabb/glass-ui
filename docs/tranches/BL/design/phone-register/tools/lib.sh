# lib.sh: sourced by the phone-register scripts. Every git call that changes a tree goes
# through t(), which runs `git -C <tree>` only after checking that the tree is this lane's
# own git root under trees/ (never the main checkout).
set -euo pipefail
PR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register"
TREES="$PR/trees"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/*) ;; *) echo "refused: $tree is not under $TREES" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=pr@local -c user.name=pr "$@"
}
