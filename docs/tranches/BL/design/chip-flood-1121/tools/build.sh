#!/usr/bin/env bash
# build.sh <branch>...: tools/w (the witness page) built from each branch of trees/t into
# trees/t/w-dist-<branch><SUFFIX> (SUFFIX from the environment, default none; GUARD_MODE=--light for a
# build beside a browser run), one guarded run each. Each checkout is git -C on the tree's checked
# absolute path; library source is never touched; the page is copied into trees/t/w-src.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/t"
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
    git -C "$T" checkout -q "$b"
    rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/tools/w/." "$T/w-src/"
    echo "$(date +%T) build $b at $(git -C "$T" rev-parse --short HEAD)"
    ~/.claude/guard/guarded ${GUARD_MODE:-} --timeout 15 -- bash -c "cd '$T' && W_OUT='w-dist-$b${SUFFIX:-}' node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
    echo "rc=${PIPESTATUS[0]} $(date +%T)"
done
