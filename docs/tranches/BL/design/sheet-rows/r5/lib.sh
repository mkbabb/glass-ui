# lib.sh: sourced by round 5's scripts. Every git call that changes a tree goes through t(),
# which runs git -C <tree> only after checking the tree is this seat's own git root under
# trees/ (never the main checkout).
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R5="$SR/r5"
TREES="$SR/trees"
BL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
SU="$BL/design/surfaces-1112"
REL="/Users/mkbabb/Programming/.glass-release-1120"
T="$TREES/sr5"
PR="$BL/design/phone-register/cure.patch"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/sr5|"$TREES"/sr5g) ;; *) echo "refused: $tree is not a round-5 tree" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=sr5@local -c user.name=sr5 "$@"
}
