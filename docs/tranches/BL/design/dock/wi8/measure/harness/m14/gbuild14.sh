#!/usr/bin/env bash
# gbuild14.sh <tree> <out>: MEASURE-14 part H.4. Lays m14/gpage (gregg's figure dock page) beside the tree's own pages as
# <tree>/gpage14 and builds it over the tree's src into <tree>/<out> (vite empties it itself), one quick guarded run.
# With <tree> = .m13-1131 the tree is first laid at v11.3.1 (`git archive v11.3.1` written over it; nothing removed, so the
# tip's extra files stay and are listed by pm/clean.py; the page imports none of them). Log: logs/m14/build.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; T="$1"; OUT="$2"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; L="$H/../logs/m14"; log="$L/build.log"
case "$T" in *.m13-1131) git -C "$W" archive v11.3.1 -- . ':(exclude)docs' | tar -x -C "$T"; echo "$(date '+%F %T') .m13-1131 laid at v11.3.1: $(CLEAN_REF=v11.3.1 python3 -I "$H/pm/clean.py" "$T" 2>&1 | cut -c1-400)" >> "$log";; esac
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
PG="${GPAGE:-gpage}"; mkdir -p "$T/${PG}14/mounts"; cp "$H/m14/$PG/index.html" "$H/m14/$PG/main.ts" "$H/m14/$PG/vite.page.config.ts" "$T/${PG}14/"; cp "$H/m14/$PG/mounts/"*.vue "$T/${PG}14/mounts/"
echo "== $(date '+%F %T') gpage14 -> $T/$OUT" >> "$log"
(cd "$T" && PAGE_OUT="$OUT" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config ${PG}14/vite.page.config.ts --logLevel warn >> "$log" 2>&1); rc=$?
[ $rc = 0 ] && echo "BUILT gpage14 $(date +%s)" > "$T/$OUT/plant14.txt"
echo "-- gpage14 rc=$rc" >> "$log"; exit $rc
