#!/usr/bin/env bash
# tree.sh: the lane's one tree, trees/t, its own git root. v11.3.0 is imported as a
# `git archive` without docs/, one commit, tagged v11.3.0 in the tree. node_modules is
# a symlink to the main checkout's. Nothing is checked out, built or committed in the
# main checkout; it is read with git -C and git archive only.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/trees/t
mkdir -p "$T"
[ -d "$T" ] || { echo "no tree at $T"; exit 1; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b import
  printf '%s\n' /node_modules '/dist-*' /mix.config.ts /test-results /.cache /playwright-report >> "$T/.git/info/exclude"
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"
imp() { # <ref> <tree tag>
  local ref="$1" name="$2"
  if git -C "$T" rev-parse -q --verify "refs/tags/$name" >/dev/null; then echo "$name: already imported"; return; fi
  if git -C "$T" rev-parse -q --verify HEAD >/dev/null; then git -C "$T" rm -rq .; fi
  git -C "$G" archive "$ref" -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$T" add -A
  git -C "$T" commit -qm "$name ($(git -C "$G" rev-parse --short "$ref^{commit}"))" --allow-empty
  git -C "$T" tag "$name"
  echo "$name: $(git -C "$G" rev-parse --short "$ref^{commit}") -> $(git -C "$T" rev-parse --short HEAD)"
  for d in src tests tests-visual; do
    [ "$(git -C "$T" rev-parse "$name:$d")" = "$(git -C "$G" rev-parse "$ref:$d")" ] \
      && echo "  $d: tree hash equal" || echo "  $d: TREE HASH DIFFERS"
  done
}
imp v11.3.0 v11.3.0
