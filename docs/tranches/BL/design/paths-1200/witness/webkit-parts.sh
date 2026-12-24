#!/bin/bash
# WebKit: a site's classes, the published parts together and one an entry, with motion on.
cd "$(dirname "$0")" || exit; G="$HOME/.claude/guard/guarded"
"$G" --exclusive webkit --timeout 6 -- node own-classes.mjs --eng webkit
"$G" --exclusive webkit --timeout 9 -- node parts.mjs --eng webkit --build 0 --motion no-preference
"$G" --exclusive webkit --timeout 9 -- node parts.mjs --eng webkit --build 0 --motion no-preference --alone 1
