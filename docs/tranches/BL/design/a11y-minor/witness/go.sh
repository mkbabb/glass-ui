#!/bin/bash
# go.sh <eng> <build> <scripts...> : one guarded run each
cd "$(dirname "$0")"; e=$1; b=$2; shift 2; ex=(); [ "$e" = webkit ] && ex=(--exclusive webkit)
for s in "$@"; do ~/.claude/guard/guarded "${ex[@]}" --timeout 12 -- node $s.mjs --eng $e --build $b $GO 2>&1 | grep --line-buffered -v WARN; done
