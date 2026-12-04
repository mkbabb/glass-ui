# lib.sh: sourced by the round-7 critic's scripts. Every git call that changes a tree goes
# through t(), which runs git -C <tree> only on trees/critic7 or trees/critic7g after checking
# the tree exists and is its own git root (never the main checkout).
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
C7="$SR/critic7"
TREES="$SR/trees"
BL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
REL="/Users/mkbabb/Programming/.glass-release-1120"
T="$TREES/critic7"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/critic7|"$TREES"/critic7g) ;; *) echo "refused: $tree is not a critic-7 tree" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=c7@local -c user.name=c7 "$@"
}
