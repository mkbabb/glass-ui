#!/bin/bash
# run.sh <build> <engine> [--only=text]: builds nothing; one browser, headless, through the guard.
set -e; cd "$(dirname "$0")"
b=$1; e=$2; shift 2
x=""; [ "$e" = webkit ] && x="--exclusive webkit"
exec ~/.claude/guard/guarded $x --timeout 25 -- node contract.mjs "$e" --build="$b" "$@"
