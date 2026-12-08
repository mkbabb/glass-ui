#!/usr/bin/env bash
# serve10.sh <kind> start|stop|status|fresh: MEASURE-10 part H's servers, each under `guarded --light --timeout 88` (a server is
# not a browser run), started detached with its pid in <tree>/.pids/<kind>. Kinds and ports:
#   prev  5591  vite preview of .m10-tip/dist-m10 (the ninth tip `a5a4fe546`'s src, VITE_DOCK_HOLD=1, sourcemaps), the
#               current build every cell reads
#   plant 5594  .m10-tip's vite dev server, VITE_DOCK_HOLD=1, reading src live: a plant or a candidate applied to the tree
#               (m10/plant10.py) is read with no build; a plant is judged against the tip on this same server (RU-177)
#   pprev 5592  vite preview of .m10-tip/dist-plant (a planted build, built and deleted by the item that needs it)
#   base  5593  vite preview of .v11.0.2/dist-base (v11.0.2's page, the "today" rows; part M of the tenth)
set -u
T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded
K="$1"; A="$2"; mkdir -p "$T/.pids"; P="$T/.pids/$K"
case "$K" in
  prev) PORT=5591; CMD="exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir dist-m10 --host 127.0.0.1 --port 5591 --strictPort";;
  pprev) PORT=5592; CMD="exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir dist-plant --host 127.0.0.1 --port 5592 --strictPort";;
  base) PORT=5593; CMD="exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir dist-base --host 127.0.0.1 --port 5593 --strictPort";;
  plant) PORT=5594; CMD="VITE_DOCK_HOLD=1 BROWSER=none exec node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5594 --strictPort";;
  *) echo "kind?" >&2; exit 2;;
esac
up() { curl -sf -o /dev/null -m 5 "http://127.0.0.1:$PORT/"; }
case "$A" in
  start)
    if up; then echo "$K up already"; exit 0; fi
    # the subshell waits on the guard (a guard whose parent is gone stops its run), and holds no pipe of the caller
    TT="$T"; [ "$K" = base ] && TT=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.v11.0.2
    (cd "$TT" && nohup "$G" --light --timeout 88 -- bash -c "$CMD") > "$T/.pids/$K.log" 2>&1 < /dev/null &
    echo $! > "$P"
    for _ in $(seq 1 120); do up && break; sleep 1; done
    if up; then
      [ "$K" = plant ] && for u in "?c=dock-wi8&cell=w-std" "?c=dock-comp&page=nav&ground=field"; do curl -sf -o /dev/null -m 180 "http://127.0.0.1:$PORT/$u"; done
      echo "$K up on $PORT"
    else echo "$K DID NOT START" >&2; exit 1; fi;;
  stop)
    if [ -f "$P" ]; then pid=$(cat "$P"); pkill -TERM -P "$pid" 2>/dev/null; kill -TERM "$pid" 2>/dev/null; sleep 2; rm -f "$P"; fi
    for _ in $(seq 1 10); do up || break; sleep 1; done
    up && echo "$K still up on $PORT" >&2 || echo "$K stopped";;
  status) up && echo "$K up on $PORT" || echo "$K down";;
  fresh)
    # up, and with at least 25 of the guard's 88 minutes left: a server older than 60 minutes is restarted before a run
    # (the guard's cap killed the dev server mid-run at 10:02 on 2026-12-06)
    age=999; [ -f "$P" ] && age=$(( ($(date +%s) - $(stat -f %m "$P")) / 60 ))
    if up && [ "$age" -lt 60 ]; then echo "$K up on $PORT ($age min)"; exit 0; fi
    up && "$0" "$K" stop; exec "$0" "$K" start;;
esac
