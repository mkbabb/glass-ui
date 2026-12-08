#!/usr/bin/env bash
# tree.sh: the lane's one tree, trees/t, its own git root. Each published tag the
# bisect reads (v11.0.2, v11.1.0, v11.1.4, v11.2.0, v11.2.1, v11.2.2) and
# release/11.3.0's head are imported as `git archive`s without docs/, one commit
# each, tagged in the tree by the same name (r1130 for release/11.3.0's head).
# node_modules is a symlink to the main checkout's. Nothing is checked out, built
# or committed in the main checkout or in a release worktree; both are read with
# git -C and git archive only. Extra commits of the main repo come as arguments,
# <ref>=<tree tag> (the commit that turns the test red and its parent: pre53, c53).
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
R=/Users/mkbabb/Programming/.glass-release-1130
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/edge493-1130/trees/t
mkdir -p "$T"
[ -d "$T" ] || { echo "no tree at $T"; exit 1; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b import
  printf '%s\n' /node_modules '/dist-edge*' /edge.config.ts /test-results /.cache /playwright-report >> "$T/.git/info/exclude"
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"

imp() { # <source repo> <ref> <tree tag>
  local src="$1" ref="$2" name="$3"
  if git -C "$T" rev-parse -q --verify "refs/tags/$name" >/dev/null; then echo "$name: already imported"; return; fi
  git -C "$T" checkout -q import 2>/dev/null || true
  if git -C "$T" rev-parse -q --verify HEAD >/dev/null; then git -C "$T" rm -rq .; fi
  git -C "$src" archive "$ref" -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$T" add -A
  git -C "$T" commit -qm "$name ($(git -C "$src" rev-parse --short "$ref^{commit}"))" --allow-empty
  git -C "$T" tag "$name"
  echo "$name: $(git -C "$src" rev-parse --short "$ref^{commit}") -> $(git -C "$T" rev-parse --short HEAD)"
  for d in src tests tests-visual; do
    [ "$(git -C "$T" rev-parse "$name:$d")" = "$(git -C "$src" rev-parse "$ref:$d")" ] \
      && echo "  $d: tree hash equal" || echo "  $d: TREE HASH DIFFERS"
  done
}
for t in v11.0.2 v11.1.0 v11.1.4 v11.2.0 v11.2.1 v11.2.2; do imp "$G" "$t" "$t"; done
imp "$R" HEAD r1130
for pair in "$@"; do imp "$G" "${pair%%=*}" "${pair#*=}"; done
