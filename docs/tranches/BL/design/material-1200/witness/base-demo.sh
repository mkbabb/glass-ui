#!/bin/bash
# the base's demo and witness page, then the cure's witness page
set -e
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$W/trees/t; G=~/.claude/guard/guarded
[ -d "$T/.git" ]; [ -z "$(git -C "$T" status --porcelain)" ]
git -C "$T" checkout -q "$(git -C "$T" log --format=%H --grep='^base$' -1)"
trap 'git -C "$T" checkout -q master' EXIT
(cd "$T" && $G --light -- npx vite build --config demo/vite.demo-dist.config.ts --outDir "$W/witness/demo/base" --emptyOutDir)
$G --light -- node $W/witness/build.mjs $T base
git -C "$T" checkout -q master
$G --light -- node $W/witness/build.mjs $T cure
