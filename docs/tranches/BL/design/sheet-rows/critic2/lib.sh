# lib.sh: sourced by the round-2 critic's scripts. Every git call that changes a tree goes
# through t(), which runs git -C <tree> only after checking the tree is this critic's own git
# root under trees/ (never the main checkout).
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
C2="$SR/critic2"
TREES="$SR/trees"
BL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
REL="/Users/mkbabb/Programming/.glass-release-1120"
T="$TREES/critic2"
PR="$BL/design/phone-register/cure.patch"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/critic2*) ;; *) echo "refused: $tree is not a critic2 tree" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: $tree has no .git" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=c2@local -c user.name=c2 "$@"
}
