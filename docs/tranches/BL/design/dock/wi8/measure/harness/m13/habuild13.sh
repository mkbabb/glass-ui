#!/usr/bin/env bash
# habuild13.sh <tip|v1122>: MEASURE-13 part H.2, RU-346. m13/hapage (w-ha on names both trees export) built over the
# tip's tree (.m10-tip, 01bbb68e7) or v11.2.2's (.m11-1122) into <tree>/hadist13, which the build empties itself; the
# page is copied over <tree>/hapage13 (nothing is removed by any route). A quick command (`guarded --light`).
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; G=~/.claude/guard/guarded
case "$1" in tip) T="$W/.m10-tip";; v1122) T="$W/.m11-1122";; *) echo "tip or v1122"; exit 2;; esac
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
mkdir -p "$T/hapage13/mounts"; cp "$H/m13/hapage/index.html" "$H/m13/hapage/main.ts" "$H/m13/hapage/vite.page.config.ts" "$T/hapage13/"; cp "$H/m13/hapage/mounts/w.vue" "$T/hapage13/mounts/w.vue"
(cd "$T" && PAGE_OUT=hadist13 $G --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config hapage13/vite.page.config.ts --logLevel warn) > "$H/../logs/m13-habuild-$1.log" 2>&1; rc=$?
echo "$(date '+%F %T') $T/hadist13 built (rc $rc)" >> "$H/../logs/m13-disk.log"; echo "habuild $1 rc=$rc"; exit $rc
