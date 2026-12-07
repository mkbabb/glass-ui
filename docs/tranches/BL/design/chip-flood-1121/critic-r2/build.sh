#!/usr/bin/env bash
# build.sh <branch>...: critic-r2/w (the build seat's witness page and the critic's edge mount) built
# from each branch of trees/c1 into trees/c1/w-dist-<branch>, one guarded run each. Each checkout is
# git -C on the tree's checked absolute path; the page is copied into trees/c1/w-src.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/c1"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
    git -C "$T" checkout -q "$b"
    rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/critic-r2/w/." "$T/w-src/"
    echo "$(date +%T) build $b at $(git -C "$T" rev-parse --short HEAD)"
    ~/.claude/guard/guarded --timeout 15 -- bash -c "cd '$T' && W_OUT='w-dist-$b' node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
    echo "rc=${PIPESTATUS[0]} $(date +%T)"
done
