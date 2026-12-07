#!/usr/bin/env bash
# setup.sh: part 1's scratch tree (land-1121/trees/stack) takes a new branch, land2, at its
# head (468f14c, release/11.2.1 at 6eff5bca9 outside docs/), and the release head's one later
# commit (ac9de04cd, the CHANGELOG's reduced-motion lead) by git am. Then it checks that the
# scratch head and the release head hold the same tree outside docs/.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
W=/Users/mkbabb/Programming/.glass-release-1121
[ -d "$S/.git" ] && [ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ]
[ -d "$W" ]
if ! git -C "$S" rev-parse -q --verify refs/heads/land2 >/dev/null; then
  [ "$(git -C "$S" rev-parse --short HEAD)" = 468f14c ]
  git -C "$S" switch -c land2
  git -C "$W" format-patch -1 --stdout ac9de04cd | git -C "$S" am
fi
# the release head's tree outside docs/
want=$(git -C "$W" ls-tree HEAD | grep -v $'\tdocs$' | git -C "$W" mktree)
echo "release head $(git -C "$W" rev-parse --short HEAD) tree-outside-docs $want"
echo "stack land2 at $(git -C "$S" rev-parse --short land2) tree $(git -C "$S" rev-parse land2^{tree})"
