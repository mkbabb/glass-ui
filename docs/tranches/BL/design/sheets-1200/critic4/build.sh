#!/bin/bash
# build.sh <branch> <name>
set -e; C="$(cd "$(dirname "$0")" && pwd)"; T=$C/../trees/c4; test -d $T/.git
git -C $T checkout -q "$1"; ~/.claude/guard/guarded --timeout 10 -- node $C/lib.mjs "$2"
