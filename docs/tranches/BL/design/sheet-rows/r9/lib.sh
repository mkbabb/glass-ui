# lib.sh: sourced by round 9's scripts. Every git call that changes a tree goes through t(),
# which runs git -C <tree> only on trees/sr9 or trees/sr9g after checking the tree exists and is
# its own git root (never the main checkout).
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R9="$SR/r9"
TREES="$SR/trees"
BL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
REL="/Users/mkbabb/Programming/.glass-release-1120"
T="$TREES/sr9"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/sr9|"$TREES"/sr9g) ;; *) echo "refused: $tree is not a round-9 tree" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=sr9@local -c user.name=sr9 "$@"
}
