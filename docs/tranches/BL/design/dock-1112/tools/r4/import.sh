#!/usr/bin/env bash
# import.sh: in trees/d1, three commits built from the main repository's refs without
# docs/ (git archive of every top-level path but docs, added to a scratch index):
#   v1120   = v11.2.0 (8c931641b), parent 5dae22f (round 1's rc.5 base)
#   fold1121 = release/11.2.1's dwell fold commit (5481c4655, v11.2.0 + the fold as landed)
#   h1121   = release/11.2.1's head as read when this round began (6eff5bca9)
# Each is tagged. No work tree is touched.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
T=$G/docs/tranches/BL/design/dock-1112/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gt() { git -C "$T" -c user.name=lane -c user.email=lane@local "$@"; }
W=$(mktemp -d "${TMPDIR:-/tmp}/d1import.XXXXXX"); trap 'rm -rf "$W"' EXIT
imp() { # imp <ref> <parent> <msg>: prints the new commit
  local ref=$1 parent=$2 msg=$3 tree
  rm -rf "$W/t" "$W/idx"; mkdir -p "$W/t"
  # shellcheck disable=SC2046
  git -C "$G" archive "$ref" -- $(git -C "$G" ls-tree --name-only "$ref" | grep -v -x docs) | tar -x -C "$W/t"
  GIT_INDEX_FILE="$W/idx" git -C "$T" --work-tree="$W/t" add -A -f .
  tree=$(GIT_INDEX_FILE="$W/idx" git -C "$T" write-tree)
  gt commit-tree "$tree" -p "$parent" -m "$msg"
}
V=$(imp 8c931641b 5dae22f "base v11.2.0 (8c931641b) without docs/"); gt tag -f v1120 "$V" >/dev/null
F=$(imp 5481c4655 "$V" "release/11.2.1 5481c4655 (v11.2.0 + the dwell fold) without docs/"); gt tag -f fold1121 "$F" >/dev/null
H=$(imp 6eff5bca9 "$F" "release/11.2.1 head 6eff5bca9 without docs/"); gt tag -f h1121 "$H" >/dev/null
gt log --oneline -4 h1121
