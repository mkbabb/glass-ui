#!/usr/bin/env bash
# w1121x15m.sh: MEASURE-15 part M (m14/w1121x14.sh with m15m/plant15mm.py and its logs in logs/m15m). w1121x14.sh build <lab> [plant]: MEASURE-14 part H.4. m13m/w1121x13m.sh's build with m15m/plant15mm.py's table (RU-388's plant
# and diag), logs in logs/m15m/w1121. Its header follows.
# w1121x15m.sh: MEASURE-15 part M (m14/w1121x14.sh with m15m/plant15mm.py and its logs in logs/m15m). w1121x13m.sh build <lab> [plant] | run <engine>: MEASURE-13 part M, m12m/w1121m.sh's other three pages on the one tree
# (.s13-tree): cpage (hold, long: holdpress, longpress), rw (rings, pick: rings.mjs) and c4 (drag4, cedit4, capgap:
# critic4.mjs), each built over the tree's src as its lane built it into cpage-<lab>-dist, rw-dist-<lab> and
# c4page-<lab>-dist (each emptied by its build; the page sources copied over m13-*-src, nothing removed), with a plant of
# m13m/plant13m.py applied before and reverted after. `run` (inside the caller's guarded run) reads the tip beside its rows'
# commits: hold and long on tip and rex-8ae5c93d2, rings and pick on tip, rex-0f8134cdf and rex-dcb0fa0c6, the critic's
# three on tip and rev-5dc0a0a45. Logs: logs/m13m/w1121/.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m15m/w1121"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; G=~/.claude/guard/guarded; PL="$H/m15m/plant15mm.py"; mkdir -p "$L"
page() { mkdir -p "$T/$2" && cp -R "$1/." "$T/$2/"
  ( cd "$T" && env "$4=$5" "$G" --light --timeout 15 -- node node_modules/vite/bin/vite.js build --config "$3" --emptyOutDir --logLevel error ) > "$6" 2>&1
  echo "  page $2 -> $5 rc=$? $(date +%H:%M:%S)"; }
pages_for() { case "$1" in tip) echo "cpage rw c4";; rex-8ae5c93d2) echo "cpage";; rex-0f8134cdf|rex-dcb0fa0c6) echo "rw";; rev-5dc0a0a45) echo "c4";; *) echo "cpage";; esac; }
case "$1" in
  build)
    LAB="$2"; ST="${3:-tip}"
    if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" apply > "$L/apply-$LAB.log" 2>&1 || { echo "apply failed: $ST"; exit 2; }; fi
    for pg in $(pages_for "$ST"); do case "$pg" in
      cpage) page "$B/driver/release/land-1121-3/tools/pages/cpage" m13-cpage-src m13-cpage-src/vite.page.config.ts PAGE_OUT "cpage-$LAB-dist" "$L/build-cpage-$LAB.log";;
      rw) page "$B/driver/release/land-1121-3/tools/pages/rw" m13-rw-src m13-rw-src/vite.w.config.ts W_OUT "rw-dist-$LAB" "$L/build-rw-$LAB.log";;
      c4) page "$B/design/dock-1112/tools/critic-r4/page" m13-c4-src m13-c4-src/vite.page.config.ts PAGE_OUT "c4page-$LAB-dist" "$L/build-c4-$LAB.log";;
    esac; done
    if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" revert >> "$L/apply-$LAB.log" 2>&1; fi
    CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$L/apply-$LAB.log" 2>&1 || { echo "TREE NOT CLEAN after $ST"; exit 3; };;
  run)
    E="$2"; W=m12/w1121b; export W12_TREE="$T" W12_SHOTS="$L/shots"; mkdir -p "$W12_SHOTS"; cd "$H"
    P3="light-1440-full,light-390-full,light-1440-reduce"
    echo "== $(date +%T) hold"; TREES=tip,rex-8ae5c93d2 CTXS=$P3 node $W/holdpress.mjs "$E" "$L/hold.x.$E.json" > "$L/hold.x.$E.log" 2>&1; echo "rc=$?"
    echo "== $(date +%T) long"; TREES=tip,rex-8ae5c93d2 CTXS=$P3 node $W/longpress.mjs "$E" "$L/long.x.$E.json" > "$L/long.x.$E.log" 2>&1; echo "rc=$?"
    for cell in rings pick; do echo "== $(date +%T) $cell"; node $W/rings.mjs "$E" "$L/$cell.x.$E.json" tip,rex-0f8134cdf,rex-dcb0fa0c6 "$cell" light > "$L/$cell.x.$E.log" 2>&1; echo "rc=$?"; done
    echo "== $(date +%T) drag4,cedit4,capgap"; TREES=tip,rev-5dc0a0a45 node $W/critic4.mjs "$E" "$L/critic4.x.$E.json" drag4,cedit4,capgap light > "$L/critic4.x.$E.log" 2>&1; echo "rc=$?";;
esac
exit 0
