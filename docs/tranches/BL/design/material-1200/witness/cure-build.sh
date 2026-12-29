#!/bin/bash
# the witness page and the demo of the tree as it stands, as <label>
set -e
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$W/trees/t; G=~/.claude/guard/guarded
[ -z "$(git -C "$T" status --porcelain)" ]
# a label is a branch: base 4684008, cure master, ahead onahead, under ahead (the lanes ahead without this one, for the eager graph)
case $1 in cure) B=master;; ahead) B=onahead;; under) B=ahead;; *) echo "no such label"; exit 1;; esac
[ "$(git -C "$T" branch --show-current)" = $B ] || { echo "the tree is not on $B"; exit 1; }
$G --light -- node $W/witness/build.mjs $T $1
(cd "$T" && $G --light -- npx vite build --config demo/vite.demo-dist.config.ts --outDir "$W/witness/demo/$1" --emptyOutDir) | tail -1
