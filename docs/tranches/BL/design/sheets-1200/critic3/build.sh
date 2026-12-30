#!/bin/bash
set -e; C="$(cd "$(dirname "$0")" && pwd)"; T=$C/../trees/c3; test -d $T/.git
git -C $T checkout -q overlay; ~/.claude/guard/guarded --timeout 10 -- node $C/lib.mjs base1
git -C $T checkout -q cure; ~/.claude/guard/guarded --timeout 10 -- node $C/lib.mjs cure
