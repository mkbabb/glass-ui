#!/usr/bin/env bash
# tree.sh [<ref> <tag>]: the landing's one scratch tree, trees/t, its own git root.
# With no arguments: imports v11.3.0 as a git archive without docs/, one commit, tagged
# v11.3.0 there. With a ref of the main repository and a tag: commits that ref's state
# over the tree's HEAD (git diff from the tree's last imported ref, without docs/, applied),
# tagged <tag> in the tree. node_modules is a symlink to the main checkout's. The main
# repository is read with git -C, git diff and git archive only.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
R=$G/docs/tranches/BL/driver/release/land-1131
T=$R/trees/t
L=$R/logs/runs.log
mkdir -p "$T"
[ -d "$T" ] || { echo "no tree at $T"; exit 1; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b land
  printf '%s\n' /node_modules '/dist-*' /dist /dist-demo /h.config.ts /test-results /.cache /playwright-report \
    /tests-visual/h /.rel-vite.config.ts /tests-visual/.rel-exits.config.ts /tests-visual/test-results >> "$T/.git/info/exclude"
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
if [ $# -eq 0 ]; then
  if git -C "$T" rev-parse -q --verify refs/tags/v11.3.0 >/dev/null; then echo "v11.3.0: already imported"; exit 0; fi
  git -C "$G" archive v11.3.0 -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$T" add -A
  git -C "$T" commit -qm "v11.3.0 ($(git -C "$G" rev-parse --short 'v11.3.0^{commit}'))"
  git -C "$T" tag v11.3.0
  git -C "$T" config land.from "$(git -C "$G" rev-parse 'v11.3.0^{commit}')"
  echo "$(date '+%F %T') tree t: v11.3.0 imported ($(git -C "$T" rev-parse --short HEAD))" >> "$L"
else
  ref=$1; tag=$2
  from=$(git -C "$T" config land.from)
  to=$(git -C "$G" rev-parse "$ref^{commit}")
  test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
  git -C "$G" diff --binary "$from" "$to" -- . ':(exclude)docs' > "$R/trees/step.diff"
  if [ -s "$R/trees/step.diff" ]; then git -C "$T" apply --whitespace=nowarn "$R/trees/step.diff"; fi
  git -C "$T" add -A
  git -C "$T" commit -q --allow-empty -m "$tag ($(git -C "$G" rev-parse --short "$to"))"
  git -C "$T" tag -f "$tag" >/dev/null
  git -C "$T" config land.from "$to"
  echo "$(date '+%F %T') tree t: $tag = main $(git -C "$G" rev-parse --short "$to") ($(git -C "$T" rev-parse --short HEAD))" >> "$L"
fi
for d in src tests tests-visual; do
  want=$(git -C "$G" rev-parse "$(git -C "$T" config land.from):$d")
  [ "$(git -C "$T" rev-parse "HEAD:$d")" = "$want" ] && echo "  $d: tree hash equal" || { echo "  $d: TREE HASH DIFFERS"; exit 4; }
done
