#!/usr/bin/env bash
# w1121m15m.sh: MEASURE-15 part M (m14/w1121m14.sh with m15m/plant15mm.py and its logs in logs/m15m). w1121m14.sh build <label> [plant] | run <engine> <cells> <labels>: MEASURE-14 part H.4. m13m/w1121m.sh with
# m15m/plant15mm.py's table, logs in logs/m15m/w1121. Its header follows.
# w1121m15m.sh: MEASURE-15 part M (m14/w1121m14.sh with m15m/plant15mm.py and its logs in logs/m15m). w1121m.sh build <label> [plant] | run <engine> <cells> <labels>: MEASURE-13 part M. s13/w1121.sh with plants: the 11.2.1
# page RU-240's press cells read (land-1121-2/critic/r2/page) built over the one tree into ref-<label>/lpage-dist, which
# the build empties itself (`tip` for the tip; one reused `m13p` for every plant, built in turn), with a plant of
# m13m/plant13m.py applied before and reverted after; `run` (inside the caller's guarded run) runs m12/w1121b's probes on
# the labels named, three contexts (light 1440 and 390, light 1440 under Reduce Motion). Logs: logs/m13m/w1121/.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m15m/w1121"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; G=~/.claude/guard/guarded; mkdir -p "$L"
case "$1" in
  build)
    LAB="$2"; PL="${3:-}"
    mkdir -p "$T/m13-lpage-src" && cp -R "$B/driver/release/land-1121-2/critic/r2/page/." "$T/m13-lpage-src/"
    revert() { [ -n "$PL" ] && python3 -I "$H/m15m/plant15mm.py" "$T" "$PL" revert >> "$L/build.log" 2>&1; return 0; }
    if [ -n "$PL" ]; then python3 -I "$H/m15m/plant15mm.py" "$T" "$PL" apply >> "$L/build.log" 2>&1 || { echo "apply failed $PL"; exit 2; }; fi
    trap revert EXIT
    ( cd "$T" && env PAGE_OUT="ref-$LAB/lpage-dist" "$G" --light --timeout 15 -- node node_modules/vite/bin/vite.js build --config m13-lpage-src/vite.page.config.ts --logLevel error ) >> "$L/build.log" 2>&1; rc=$?
    revert; trap - EXIT
    echo "$(date '+%F %T') ref-$LAB built ${PL:+with $PL }rc=$rc" >> "$L/build.log"
    CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$L/build.log" 2>&1 || { echo "TREE NOT CLEAN"; exit 3; }
    echo "build $LAB rc=$rc"; exit $rc;;
  run)
    E="$2"; CELLS="$3"; LABS="$4"; W=m12/w1121b; export W12_TREE="$T" W12_SHOTS="$L/shots"; mkdir -p "$W12_SHOTS"; cd "$H"
    P3="light-1440-full,light-390-full,light-1440-reduce"; tag="${LABS//,/_}"
    for cell in ${CELLS//,/ }; do
      if [ "$cell" = dblpress ]; then for lab in ${LABS//,/ }; do echo "== $(date +%T) dblpress $lab"; TREE=$lab CTXS=$P3 node $W/dblpress.mjs "$E" "$L/dblpress.$lab.$E.json" > "$L/dblpress.$lab.$E.log" 2>&1; echo "rc=$?"; done
      else echo "== $(date +%T) $cell"; TREES=$LABS CTXS=$P3 node $W/$cell.mjs "$E" "$L/$cell.$tag.$E.json" > "$L/$cell.$tag.$E.log" 2>&1; echo "rc=$?"; fi
    done;;
esac
