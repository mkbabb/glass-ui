#!/bin/bash
# build.sh <name> <git ref|-> <app>: builds a witness page from the tree at a ref (- for the tree as it stands).
set -e; H="$(cd "$(dirname "$0")" && pwd)"; W="$H/../trees/w"; test -d "$W/.git"
if [ "$2" != "-" ]; then test -z "$(git -C "$W" status --porcelain)"; b=$(git -C "$W" symbolic-ref --short HEAD); git -C "$W" checkout -q "$2"; trap 'git -C "$W" checkout -q "$b"' EXIT; fi
~/.claude/guard/guarded --timeout 10 -- node "$H/lib.mjs" "$1" --app="$3"
