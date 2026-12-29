#!/usr/bin/env bash
# round3.sh <engine> <build> <cells>...: the witness on trees/dist-<build>, one guarded run a cell group, logged to readings/r3.log.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
e=$1 d=$2; shift 2; X=""; [ "$e" = webkit ] && X="--exclusive webkit"
for p in "$@"; do
    # shellcheck disable=SC2086
    ~/.claude/guard/guarded $X --timeout 28 -- node tools/witness.mjs --engine "$e" --dist "trees/dist-$d" --label "r3-$d-$p" --cells "$p" 2>&1 < /dev/null | grep -E '^(RED|GREEN|skip)|REFUSED|Error|killed' | sed "s/^/$(date +%H:%M) $e $d $p: /" | cut -c1-500 | tee -a readings/r3.log
done
