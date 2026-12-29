#!/bin/bash
# WebKit: the faces on a first visit, and a run of pages against the base and against their reversed sheets.
cd "$(dirname "$0")" || exit; G="$HOME/.claude/guard/guarded"; D="$PWD/../trees/demo-r4"; B="$PWD/../../upkeep-minor/trees/t/dist-demo"; P='^/(display/(buttons|chips|atoms|badges)|containers/(dialog|dropdown-menu|sheet|popover|card)|forms/(select|checks|inputs|slider)|data/table|navigation/tabs|feedback/(toast|progress)|dock/chrome)$'
"$G" --exclusive webkit --timeout 8 -- node fonts.mjs --eng webkit
"$G" --exclusive webkit --timeout 9 -- node demo-parity.mjs --eng webkit --b "$D" --env light,phone-dark --only "$P"
"$G" --exclusive webkit --timeout 9 -- node shuffle.mjs --eng webkit --dir "$D" --env light,phone-dark --only "$P"
