#!/bin/bash
# Parity of the demo, base against cure, and the cure's own pages with their sheets reversed.
cd "$(dirname "$0")"; G="$HOME/.claude/guard/guarded"; D="$PWD/../trees/demo-r4"; B="$PWD/../../upkeep-minor/trees/t/dist-demo"
"$G" --timeout 15 -- node demo-parity.mjs --b "$D" "$@"
"$G" --timeout 15 -- node shuffle.mjs --dir "$D" --env light,dark,phone-dark,forced,contrast "$@"
"$G" --timeout 15 -- node shuffle.mjs --dir "$B" --tag base --env light "$@"
