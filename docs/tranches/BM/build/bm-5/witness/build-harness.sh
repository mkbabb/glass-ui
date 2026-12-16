#!/usr/bin/env bash
# Builds the witness page against one branch of the lane tree into trees/harness-<name>:
#   base (v11.3.0), r2 (the round-2 cure, branch `cure2`), r3 (the round-3 cure, `cure3`),
#   cure (the round-4 cure, `cure4`; `r4-dev` while it was written).
# Usage: build-harness.sh <branch> <name>   (run through guarded). The tree is returned to
# the branch it was on.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5
T="$LANE/trees/v1130"
branch="$1"
name="$2"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
was="$(git -C "$T" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$T" checkout -q "$was"' EXIT
git -C "$T" checkout -q "$branch"
cd "$LANE/witness" && HARNESS_OUT="$LANE/trees/harness-$name" HARNESS_MINIFY="${HARNESS_MINIFY:-0}" \
  /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built $name from $branch at $(git -C "$T" rev-parse --short HEAD)"
