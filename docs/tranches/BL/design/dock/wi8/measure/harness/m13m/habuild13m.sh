#!/usr/bin/env bash
# habuild13m.sh: MEASURE-13 part M. m13/habuild13.sh over the one tree (.s13-tree): m13/hapage (w-ha on names both trees
# export) built into .s13-tree/hadist13, which the build empties itself (v11.2.2's twin is part H's .m11-1122/hadist13,
# built from the same page and unchanged since). A quick command (`guarded --light`).
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; G=~/.claude/guard/guarded
mkdir -p "$T/hapage13/mounts"; cp "$H/m13/hapage/index.html" "$H/m13/hapage/main.ts" "$H/m13/hapage/vite.page.config.ts" "$T/hapage13/"; cp "$H/m13/hapage/mounts/w.vue" "$T/hapage13/mounts/w.vue"
(cd "$T" && PAGE_OUT=hadist13 $G --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config hapage13/vite.page.config.ts --logLevel warn) > "$H/../logs/m13m/habuild.log" 2>&1; rc=$?
CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$H/../logs/m13m/habuild.log" 2>&1 || { echo "TREE NOT CLEAN"; exit 3; }
echo "habuild rc=$rc"; exit $rc
