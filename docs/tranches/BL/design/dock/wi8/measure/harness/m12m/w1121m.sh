#!/usr/bin/env bash
# w1121m.sh: MEASURE-12 part M, m12/w1121b.sh with m12m/plant12m.py (the rex plants re-anchored on 01bbb68e7), logs in logs/m12m-w1121/. w1121b.sh build <lab> [plant] | run <engine> | clean: MEASURE-12 part H.3, the resume (RU-262 as amended M7 and round 2,
# RU-313). RU-240's twelve 11.2.1 cells on the current build's tree (.m10-tip, src 51be9b238), each read by its own
# lane's probe (copied to m12/w1121b/, the tree taken from W12_TREE, WebKit 2287) on the tip and on its row's published
# commit reverted on the tree (m12/plant12.py `rev-<sha>` where the hunk applies, `rex-<sha>` re-expressed where the tree
# rewrote it). The pages, each built over the tree's src as its lane built it, into the tree:
#   cpage  land-1121-3/tools/pages/cpage       -> cpage-<lab>-dist        hold (holdpress), long (longpress)
#   lpage  land-1121-2/critic/r2/page          -> ref-<lab>/lpage-dist    menupress, dblpress, expandpress, pressprobe,
#                                                                         restcorner
#   rw     land-1121-3/tools/pages/rw           -> rw-dist-<lab>           rings, pick (rings.mjs, the lane's r1 probe)
#   c4     dock-1112/tools/critic-r4/page       -> c4page-<lab>-dist       drag4, cedit4, capgap (critic4.mjs)
# `build` applies the plant, builds the pages its rows read (every page for the tip), reverts and checks the tree clean.
# Builds are quick commands (`guarded --light`); `run` runs inside the caller's guarded run (Chromium) or
# `--exclusive webkit` run, one browser at a time. The press probes read three contexts (light 1440 and 390 with full
# motion, light 1440 under Reduce Motion) of their lanes' eight. Logs: logs/m12-w1121/.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m12m-w1121"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; G=~/.claude/guard/guarded; PL="$H/m12m/plant12m.py"; mkdir -p "$L"
page() { # page <src dir> <dest under T> <config under T> <env-name> <out under T> <log>
  [ -n "$2" ] || return 2
  rm -rf "${T:?}/$2"; mkdir -p "$T/$2" && cp -R "$1/." "$T/$2/"
  ( cd "$T" && env "$4=$5" "$G" --light --timeout 15 -- node node_modules/vite/bin/vite.js build --config "$3" --logLevel error ) > "$6" 2>&1
  local rc=$?; echo "  page $2 -> $5 rc=$rc $(date +%H:%M:%S)"; rm -rf "${T:?}/$2"; echo "$(date '+%F %T') $T/$5 built (rc $rc)" >> "$H/../logs/m12-disk.log"
}
pages_for() { case "$1" in
  tip) echo "cpage lpage rw c4";;
  rev-8ae5c93d2|rex-8ae5c93d2|rev-790b07b54|rex-790b07b54|rev-6414dddec) echo "cpage lpage";;
  rev-811cee56e) echo "lpage";;
  rev-0f8134cdf|rex-0f8134cdf|rev-dcb0fa0c6|rex-dcb0fa0c6) echo "rw";;
  rev-5dc0a0a45) echo "c4";;
  *) echo "cpage lpage rw c4";; esac; }
case "$1" in
  build)
    LAB="$2"; ST="${3:-tip}"
    for d in "$T"/.s9-orig/*; do [ -d "$d" ] && python3 "$PL" "$T" "$(basename "$d")" revert; done
    if [ "$ST" != tip ]; then python3 "$PL" "$T" "$ST" apply > "$L/apply-$LAB.log" 2>&1 || { echo "apply failed: $ST"; cat "$L/apply-$LAB.log"; exit 2; }; fi
    for pg in $(pages_for "$ST"); do case "$pg" in
      cpage) page "$B/driver/release/land-1121-3/tools/pages/cpage" m12-cpage-src m12-cpage-src/vite.page.config.ts PAGE_OUT "cpage-$LAB-dist" "$L/build-cpage-$LAB.log";;
      lpage) page "$B/driver/release/land-1121-2/critic/r2/page" m12-lpage-src m12-lpage-src/vite.page.config.ts PAGE_OUT "ref-$LAB/lpage-dist" "$L/build-lpage-$LAB.log";;
      rw) page "$B/driver/release/land-1121-3/tools/pages/rw" m12-rw-src m12-rw-src/vite.w.config.ts W_OUT "rw-dist-$LAB" "$L/build-rw-$LAB.log";;
      c4) page "$B/design/dock-1112/tools/critic-r4/page" m12-c4-src m12-c4-src/vite.page.config.ts PAGE_OUT "c4page-$LAB-dist" "$L/build-c4-$LAB.log";;
    esac; done
    if [ "$ST" != tip ]; then python3 "$PL" "$T" "$ST" revert >> "$L/apply-$LAB.log" 2>&1; fi
    CLEAN_REF=HEAD python3 "$H/pm/clean.py" "$T" >> "$L/apply-$LAB.log" 2>&1 || { echo "TREE NOT CLEAN after $ST"; exit 3; };;
  run)
    E="$2"; W=m12/w1121b; export W12_TREE="$T" W12_SHOTS="${W12_SHOTS:?}"; cd "$H"
    P3="light-1440-full,light-390-full,light-1440-reduce"
    PRESS="tip,rex-8ae5c93d2,rex-790b07b54,rev-6414dddec"
    echo "== $(date +%T) hold"; TREES=$PRESS CTXS=$P3 node $W/holdpress.mjs "$E" "$L/hold.$E.json" > "$L/hold.$E.log" 2>&1; echo "rc=$?"
    echo "== $(date +%T) long"; TREES=$PRESS CTXS=$P3 node $W/longpress.mjs "$E" "$L/long.$E.json" > "$L/long.$E.log" 2>&1; echo "rc=$?"
    echo "== $(date +%T) menupress"; TREES=$PRESS CTXS=$P3 node $W/menupress.mjs "$E" "$L/menupress.$E.json" > "$L/menupress.$E.log" 2>&1; echo "rc=$?"
    echo "== $(date +%T) expandpress"; TREES=$PRESS CTXS=$P3 node $W/expandpress.mjs "$E" "$L/expandpress.$E.json" > "$L/expandpress.$E.log" 2>&1; echo "rc=$?"
    echo "== $(date +%T) pressprobe"; TREES=$PRESS CTXS=$P3 node $W/pressprobe.mjs "$E" "$L/pressprobe.$E.json" > "$L/pressprobe.$E.log" 2>&1; echo "rc=$?"
    for t in tip rex-8ae5c93d2 rex-790b07b54 rev-6414dddec; do echo "== $(date +%T) dblpress $t"; TREE=$t CTXS=$P3 node $W/dblpress.mjs "$E" "$L/dblpress-$t.$E.json" > "$L/dblpress-$t.$E.log" 2>&1; echo "rc=$?"; done
    echo "== $(date +%T) restcorner"; TREES=tip,rev-811cee56e node $W/restcorner.mjs "$E" "$L/restcorner.$E.json" > "$L/restcorner.$E.log" 2>&1; echo "rc=$?"
    for cell in rings pick; do echo "== $(date +%T) $cell"; node $W/rings.mjs "$E" "$L/$cell.$E.json" tip,rex-0f8134cdf,rex-dcb0fa0c6 "$cell" light > "$L/$cell.$E.log" 2>&1; echo "rc=$?"; done
    echo "== $(date +%T) drag4,cedit4,capgap"; TREES=tip,rev-5dc0a0a45 node $W/critic4.mjs "$E" "$L/critic4.$E.json" drag4,cedit4,capgap light > "$L/critic4.$E.log" 2>&1; echo "rc=$?";;
  clean)
    for d in "$T"/cpage-*-dist "$T"/ref-* "$T"/rw-dist-* "$T"/c4page-*-dist; do [ -e "$d" ] && rm -rf "$d" && echo "$(date '+%F %T') removed $d (RU-262's cells read)" >> "$H/../logs/m12-disk.log"; done; echo cleaned;;
esac
