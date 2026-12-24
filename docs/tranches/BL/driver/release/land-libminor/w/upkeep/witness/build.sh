#!/bin/bash
# build.sh <name>: the witness page over trees/pkg-<name>, into trees/out-<name>/w
set -e
H="$(cd "$(dirname "$0")" && pwd)"
cd "$H/app"
PKG="$H/../trees/pkg-$1" OUT="$H/../trees/out-$1/w" ~/.claude/guard/guarded --light -- "$H/../trees/node_modules/.bin/vite" build
