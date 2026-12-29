#!/bin/bash
# label.sh <branch> <label>: the witness page of one branch of the tree, as builds/<label>; the tree goes back where it was
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$M/trees/t; [ -z "$(git -C "$T" status --porcelain)" ]
b=$(git -C "$T" branch --show-current); git -C "$T" checkout -q "$1"; ln -sfn /Users/mkbabb/Programming/.glass-release-1140/node_modules "$T/node_modules"
trap 'git -C "$T" checkout -q "$b"; ln -sfn /Users/mkbabb/Programming/.glass-release-1140/node_modules "$T/node_modules"' EXIT
~/.claude/guard/guarded --light -- node "$M/witness/build.mjs" "$T" "$2" 2>&1 | tail -1
