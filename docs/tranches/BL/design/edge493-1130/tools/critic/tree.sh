#!/usr/bin/env bash
# critic round 1: trees/c1, its own git root. Imports v11.2.2, v11.1.4 and release/11.3.0's
# head as git archives without docs/, one commit each, then applies the row with git am on
# v11.2.2 (branch row) and on the head (branch am1130). Reads the release worktree with
# git -C and git archive only.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
R=/Users/mkbabb/Programming/.glass-release-1130
D=$G/docs/tranches/BL/design/edge493-1130
T=$D/trees/c1
P=$D/rows/01-test-dock-static-edge-witness.patch
mkdir -p "$T"
[ -d "$T" ] || { echo "no tree"; exit 1; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b import
  printf '%s\n' /node_modules '/dist-c*' /edge.config.ts /test-results /.cache /playwright-report /tests-visual/test-results /tests-visual/orig >> "$T/.git/info/exclude"
fi
[ -L "$T/node_modules" ] || ln -s "$G/node_modules" "$T/node_modules"
imp() {
  local src="$1" ref="$2" name="$3"
  if git -C "$T" rev-parse -q --verify "refs/tags/$name" >/dev/null; then echo "$name: already"; return; fi
  git -C "$T" checkout -q import 2>/dev/null || true
  if git -C "$T" rev-parse -q --verify HEAD >/dev/null; then git -C "$T" rm -rq .; fi
  git -C "$src" archive "$ref" -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$T" add -A
  git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$name ($(git -C "$src" rev-parse --short "$ref^{commit}"))"
  git -C "$T" tag "$name"
  for d in src tests tests-visual; do
    [ "$(git -C "$T" rev-parse "$name:$d")" = "$(git -C "$src" rev-parse "$ref:$d")" ] && echo "$name $d tree hash equal" || echo "$name $d TREE HASH DIFFERS"
  done
}
imp "$G" v11.2.2 v11.2.2
imp "$G" v11.1.4 v11.1.4
imp "$R" HEAD h1130
for pair in row:v11.2.2 am1130:h1130; do
  b=${pair%%:*}; base=${pair#*:}
  if git -C "$T" rev-parse -q --verify "refs/heads/$b" >/dev/null; then echo "$b: already"; continue; fi
  git -C "$T" checkout -q -f -B "$b" "$base"
  git -C "$T" -c user.name=critic -c user.email=critic@local am --3way "$P" && echo "$b: am ok" || { echo "$b: AM FAILED"; git -C "$T" am --abort; }
  git -C "$T" diff --stat "$base" "$b"
done
git -C "$T" log --all --oneline --decorate | head -10
