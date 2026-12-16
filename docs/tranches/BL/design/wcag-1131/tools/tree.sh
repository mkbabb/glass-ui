#!/usr/bin/env bash
# tree.sh: the lane's one tree, trees/t, its own git root. v11.3.0 is imported as a
# git archive without docs/, one commit, tagged v11.3.0 in the tree. node_modules is a
# symlink to the main checkout's. The main checkout is read with git -C and git archive only.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/trees/t
mkdir -p "$T"
[ -d "$T" ] || { echo "no tree at $T"; exit 1; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b import
  printf '%s\n' /node_modules '/dist-*' /wcag.config.ts /test-results /.cache /playwright-report /tests-visual/wcag >> "$T/.git/info/exclude"
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"
if git -C "$T" rev-parse -q --verify refs/tags/v11.3.0 >/dev/null; then echo "v11.3.0: already imported"; exit 0; fi
git -C "$G" archive v11.3.0 -- . ':(exclude)docs' | tar -x -C "$T"
git -C "$T" add -A
git -C "$T" commit -qm "v11.3.0 ($(git -C "$G" rev-parse --short 'v11.3.0^{commit}'))"
git -C "$T" tag v11.3.0
echo "v11.3.0: $(git -C "$G" rev-parse --short 'v11.3.0^{commit}') -> $(git -C "$T" rev-parse --short HEAD)"
for d in src tests tests-visual; do
  [ "$(git -C "$T" rev-parse "v11.3.0:$d")" = "$(git -C "$G" rev-parse "v11.3.0:$d")" ] \
    && echo "  $d: tree hash equal" || echo "  $d: TREE HASH DIFFERS"
done
git -C "$T" checkout -q -b cure
