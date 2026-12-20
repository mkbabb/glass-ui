#!/usr/bin/env bash
# w1121.sh build | run <engine> <cells>: MEASURE-13 part S. m13/w1121b13.sh over this seat's tree (.s13-tree): the 11.2.1
# page RU-240's press cells read (land-1121-2/critic/r2/page) built into ref-s13/lpage-dist, which the build empties
# itself; `run` (inside the caller's guarded run) runs m12/w1121b's probes on it, three contexts (light 1440 and 390,
# light 1440 under Reduce Motion). Logs: logs/s13/w1121/.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/s13/w1121"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; G=~/.claude/guard/guarded; mkdir -p "$L"
case "$1" in
  build)
    mkdir -p "$T/m13-lpage-src" && cp -R "$B/driver/release/land-1121-2/critic/r2/page/." "$T/m13-lpage-src/"
    ( cd "$T" && env PAGE_OUT="ref-s13/lpage-dist" "$G" --light --timeout 15 -- node node_modules/vite/bin/vite.js build --config m13-lpage-src/vite.page.config.ts --logLevel error ) > "$L/build.log" 2>&1; rc=$?
    CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$L/build.log" 2>&1 || { echo "TREE NOT CLEAN"; exit 3; }
    echo "build rc=$rc"; exit $rc;;
  run)
    E="$2"; CELLS="$3"; W=m12/w1121b; export W12_TREE="$T" W12_SHOTS="$L/shots"; mkdir -p "$W12_SHOTS"; cd "$H"
    P3="light-1440-full,light-390-full,light-1440-reduce"
    for cell in ${CELLS//,/ }; do
      if [ "$cell" = dblpress ]; then echo "== $(date +%T) dblpress"; TREE=s13 CTXS=$P3 node $W/dblpress.mjs "$E" "$L/dblpress.$E.json" > "$L/dblpress.$E.log" 2>&1; echo "rc=$?"
      else echo "== $(date +%T) $cell"; TREES=s13 CTXS=$P3 node $W/$cell.mjs "$E" "$L/$cell.$E.json" > "$L/$cell.$E.log" 2>&1; echo "rc=$?"; fi
    done;;
esac
