# lib.sh: sourced by the round-9 critic's scripts. Every git call that changes a tree goes through
# t(), which runs git -C only on trees/critic9 or trees/critic9g after checking the tree exists
# and is its own git root (never the main checkout).
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
C9="$SR/critic9"
TREES="$SR/trees"
BL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
REL="/Users/mkbabb/Programming/.glass-release-1120"
T="$TREES/critic9"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/critic9|"$TREES"/critic9g) ;; *) echo "refused: $tree is not a critic-9 tree" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=c9@local -c user.name=c9 "$@"
}
