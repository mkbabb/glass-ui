# lib.sh: sourced by round 3's scripts. Every git call that changes a tree goes through t(),
# which runs git -C <tree> only after checking the tree is this seat's own git root under
# trees/ (never the main checkout).
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R3="$SR/r3"
TREES="$SR/trees"
BL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
REL="/Users/mkbabb/Programming/.glass-release-1120"
T="$TREES/sr3"
PR="$BL/design/phone-register/cure.patch"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/sr3|"$TREES"/sr3g) ;; *) echo "refused: $tree is not a round-3 tree" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=sr3@local -c user.name=sr3 "$@"
}
