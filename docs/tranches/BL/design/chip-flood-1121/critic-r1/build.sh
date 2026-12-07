#!/usr/bin/env bash
# build.sh <branch>...: the critic's witness page (critic-r1/w) built from each branch of trees/c1
# into trees/c1/w-dist-<branch>. Each checkout is git -C on the tree's absolute path, checked first.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/c1"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
    git -C "$T" checkout -q "$b"
    rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/critic-r1/w/." "$T/w-src/"
    echo "$(date +%T) build $b at $(git -C "$T" rev-parse --short HEAD)"
    ~/.claude/guard/guarded --timeout 15 -- bash -c "cd '$T' && W_OUT='w-dist-$b' node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -6
    echo "rc=${PIPESTATUS[0]} $(date +%T)"
done
