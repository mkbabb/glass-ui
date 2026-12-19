#!/usr/bin/env bash
# w1121b13.sh build <lab> <state> | run <engine> <cells> <trees>: MEASURE-13 part H.3 (RU-351). m12/w1121b.sh's lpage
# (land-1121-2/critic/r2/page, the page RU-240's press and corner cells read) built over .m10-tip with <state> (`tip` or
# m13/plant13.py's plants, `+`-joined) into ref-<lab>/lpage-dist, which the build itself empties (`emptyOutDir`); the
# page's source is copied over m13-lpage-src each time and nothing is removed by any route. Builds are quick commands
# (`guarded --light`), the tree checked equal to 01bbb68e7 after. `run` runs inside the caller's guarded run, the cells
# m12/w1121b's probes (expandpress, menupress, pressprobe, restcorner; dblpress per tree), TREES the labs, three
# contexts (light 1440 and 390, light 1440 under Reduce Motion). Logs: logs/m13-w1121/.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m13-w1121"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; G=~/.claude/guard/guarded; PL="$H/m13/plant13.py"; mkdir -p "$L"
case "$1" in
  build)
    LAB="$2"; ST="$3"
    [ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
    if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" apply > "$L/apply-$LAB-$ST.log" 2>&1 || { echo "apply failed: $ST"; exit 2; }; fi
    mkdir -p "$T/m13-lpage-src" && cp -R "$B/driver/release/land-1121-2/critic/r2/page/." "$T/m13-lpage-src/"
    ( cd "$T" && env PAGE_OUT="ref-$LAB/lpage-dist" "$G" --light --timeout 15 -- node node_modules/vite/bin/vite.js build --config m13-lpage-src/vite.page.config.ts --logLevel error ) > "$L/build-$LAB-$ST.log" 2>&1; rc=$?
    if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" revert >> "$L/apply-$LAB-$ST.log" 2>&1; fi
    echo "$(date '+%F %T') $T/ref-$LAB/lpage-dist built from $ST (rc $rc)" >> "$H/../logs/m13-disk.log"
    CLEAN_REF=01bbb68e7 python3 -I "$H/pm/clean.py" "$T" >> "$L/apply-$LAB-$ST.log" 2>&1 || { echo "TREE NOT CLEAN after $ST"; exit 3; }
    echo "build $LAB $ST rc=$rc"; exit $rc;;
  run)
    E="$2"; CELLS="$3"; TR="$4"; W=m12/w1121b; export W12_TREE="$T" W12_SHOTS="$L/shots"; mkdir -p "$W12_SHOTS"; cd "$H"
    P3="light-1440-full,light-390-full,light-1440-reduce"
    for cell in ${CELLS//,/ }; do
      if [ "$cell" = dblpress ]; then for t in ${TR//,/ }; do echo "== $(date +%T) dblpress $t"; TREE=$t CTXS=$P3 node $W/dblpress.mjs "$E" "$L/dblpress-$t.$E.json" > "$L/dblpress-$t.$E.log" 2>&1; echo "rc=$?"; done
      elif [ "$cell" = restcorner ]; then echo "== $(date +%T) restcorner"; TREES=$TR node $W/restcorner.mjs "$E" "$L/restcorner-${TR//,/-}.$E.json" > "$L/restcorner-${TR//,/-}.$E.log" 2>&1; echo "rc=$?"
      else echo "== $(date +%T) $cell"; TREES=$TR CTXS=$P3 node $W/$cell.mjs "$E" "$L/$cell-${TR//,/-}.$E.json" > "$L/$cell-${TR//,/-}.$E.log" 2>&1; echo "rc=$?"; fi
    done;;
esac
