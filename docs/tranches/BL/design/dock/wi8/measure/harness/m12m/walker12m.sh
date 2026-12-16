#!/usr/bin/env bash
# walker12m.sh: MEASURE-12 part M, m12/walker12.sh with m12m/plant12m.py, logs in logs/m12m-walker/. walker12.sh build | run <engine> | clean: MEASURE-12 part H.4, the resume (RU-268 (a)): the arrival walker (0f76cef5b's
# summary observer in GlassDock.vue, the folded face's arrivals faded in) read against the carrier's join under 11.1.2's
# own cells: dock-frames' slim page (tools/root/slim, built by its own build.sh over the current tree's src) for the tip
# and for `ru268-nowalk` (the walker out), each moved to .m10-tip/m12-frames/<state>/slim-dist; then the lane's arrival
# probes on both: critique3's ticker, badge and rest (a live text never fades; a badge that arrives fades in and its
# count then changes in place; a glyph resting at 0.8 fades to 0.8) and round4's hoverfade, moved and swapglyph. If the
# walker-out build reads as the tip in every cell, the carrier's join carries the arrivals and the walker can go
# (about -80 lines); where it differs, the walker carries them. Builds `guarded --light`; `run` inside the caller's run.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m12m-walker"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-frames/tools/root/slim; PL="$H/m12m/plant12m.py"; G=~/.claude/guard/guarded; mkdir -p "$L"
case "$1" in
  build)
    for ST in tip ru268-nowalk; do
      for d in "$T"/.s9-orig/*; do [ -d "$d" ] && python3 "$PL" "$T" "$(basename "$d")" revert; done
      [ "$ST" != tip ] && { python3 "$PL" "$T" "$ST" apply > "$L/apply-$ST.log" 2>&1 || { echo "apply failed $ST"; exit 2; }; }
      $G --light --timeout 10 -- bash "$F/build.sh" "$T" > "$L/build-$ST.log" 2>&1; rc=$?
      [ "$ST" != tip ] && python3 "$PL" "$T" "$ST" revert >> "$L/apply-$ST.log" 2>&1
      rm -rf "${T:?}/m12-frames/$ST"; mkdir -p "$T/m12-frames/$ST"; mv "$T/slim-dist" "$T/m12-frames/$ST/slim-dist"; rm -rf "${T:?}/slim"
      ln -sf "$T/package.json" "$T/m12-frames/$ST/package.json"; ln -sfn "$T/node_modules" "$T/m12-frames/$ST/node_modules"
      echo "$(date '+%F %T') $T/m12-frames/$ST/slim-dist built (rc $rc)" >> "$H/../logs/m12-disk.log"; echo "built $ST rc=$rc"
    done
    CLEAN_REF=HEAD python3 "$H/pm/clean.py" "$T" >> "$L/apply-tip.log" 2>&1 || { echo "TREE NOT CLEAN"; exit 3; };;
  run)
    E="$2"; export W12_FRAMES="$T/m12-frames"; cd "$H"
    node m12/frames/arrive3.mjs "$E" "$L/arrive3.$E.json" tip,ru268-nowalk ticker,badge,rest > "$L/arrive3.$E.log" 2>&1; echo "arrive3 rc=$?"
    node m12/frames/arrive4.mjs "$E" "$L/arrive4.$E.json" tip,ru268-nowalk hoverfade,moved,swapglyph > "$L/arrive4.$E.log" 2>&1; echo "arrive4 rc=$?";;
  clean) rm -rf "${T:?}/m12-frames" && echo "$(date '+%F %T') removed $T/m12-frames (RU-268 (a) read)" >> "$H/../logs/m12-disk.log";;
esac
