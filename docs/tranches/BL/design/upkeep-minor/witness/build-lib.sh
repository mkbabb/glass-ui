#!/bin/bash
# build-lib.sh <name>: the library from trees/t into trees/pkg-<name>, then the witness page over it
set -e
H="$(cd "$(dirname "$0")" && pwd)"; T="$H/../trees/t"
cd "$T"
~/.claude/guard/guarded -- node_modules/.bin/vite build > "$H/../trees/build-$1.log" 2>&1 || { tail -20 "$H/../trees/build-$1.log"; exit 1; }
mkdir -p "$H/../trees/pkg-$1"
rsync -a --delete dist package.json MIGRATION.md README.md "$H/../trees/pkg-$1/"
"$H/build.sh" "$1" 2>&1 | grep -iE "error" || true
