# lib.sh: the round-3 critic's helpers. Every git call that changes a tree runs as
# git -C <tree> only after checking the tree is this critic's own root under trees/.
set -euo pipefail
R2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/ports-1112"
TREES="$R2/trees"
PD="$R2/patches"
CR="$R2/record/critic-r3"
REL="/Users/mkbabb/Programming/.glass-release-1112"
t() {
    local tree="$1"; shift
    case "$tree" in "$TREES"/critic-r3-*) ;; *) echo "refused: $tree" >&2; return 9 ;; esac
    [ -d "$tree/.git" ] || { echo "refused: no .git in $tree" >&2; return 9; }
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree not its own root" >&2; return 9; }
    git -C "$tree" -c user.email=critic@local -c user.name=critic "$@"
}
