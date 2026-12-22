#!/bin/bash
# Critic, round 4: a plain tree from a git archive of a ref, without docs/, its own git root.
# Usage: mktree.sh <name> <ref>
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$D/trees/$1"
test ! -e "$T"
mkdir -p "$T"
git -C /Users/mkbabb/Programming/glass-ui archive "$2" -- . ':(exclude)docs' | tar -x -C "$T"
test -d "$T/tests/docs" || echo "WARN no tests/docs"
ln -s /Users/mkbabb/Programming/.glass-release-1140/node_modules "$T/node_modules"
git -C "$T" init -q
git -C "$T" add -A
git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "base $2 $(git -C /Users/mkbabb/Programming/glass-ui rev-parse --short "$2")"
git -C "$T" log --oneline -1
