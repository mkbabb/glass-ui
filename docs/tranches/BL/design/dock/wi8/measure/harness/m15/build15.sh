#!/usr/bin/env bash
# build15.sh: the fifteenth pass, m14/build14m.sh with the tree as T15 (default .s13-tree), the plants of m15/plant15m.py
# and its log in logs/m15. Its header follows.
# build14m.sh <kinds> [plant] [suffix]: MEASURE-14 part H.1 (RU-401). m13m/build13m.sh with the build's own stamp: each
# kind's build (vite, which empties its output directory itself as it writes: `--emptyOutDir`) is followed, only on exit 0,
# by a stamp in that directory, `plant14.txt`, naming the plant (or `tip`) and the build's start; the plant runner reads
# it and prints NOT READ unless it names the plant of this build. B14_TIMEOUT (minutes, default 10) is the build's guard
# timeout (the plant RU-401 names is a build killed by hand: a timeout of seconds). No directory is removed by any route.
# build13m.sh's header follows.
# build13m.sh <kinds> [plant] [suffix]: MEASURE-13 part M. s13/build.sh with the harness pages: builds over .s13-tree
# (the one tree, laid at the tip by m13m/tree13m.sh) into one reused directory per kind, which the build empties itself:
# demo (the measure page m13/dock-wi8.vue, VITE_DOCK_HOLD=1, the diag build that turns the carrier's performance marks
# on, source maps) into dist-<suffix>; wpage (the invitation-form page, m12/wpage) into wdist-<suffix>; hpages (every
# published harness page, m12/vite.hpages.config.ts) into hdist-<suffix>. <suffix> is s13 for the tip, plant13 for a
# plant. With [plant] (`+`-joined), m13m/plant13m.py's exact replacements are applied before and reverted after (also on
# exit), and the tree checked equal to its ref by pm/clean.py. No directory is removed by any route. Each build is a
# quick command (`guarded --light`). Log: logs/m13m/build.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="${T15:-$W/.s13-tree}"; L="$H/../logs/m15"
KINDS="$1"; PL="${2:-}"; [ "$PL" = tip ] && PL=""; SUF="${3:-s13}"; G=~/.claude/guard/guarded; log="$L/build.log"; mkdir -p "$L"
BT="${B14_TIMEOUT:-10}"; START="$(date +%s)"; NAME="${PL:-tip}"
stamp() { [ "$1" = 0 ] && [ -d "$T/$2" ] && echo "BUILT $NAME $START" > "$T/$2/plant14.txt"; return 0; }
revert() { if [ -n "$PL" ]; then python3 -I "${PLANTPY:-$H/m15/plant15m.py}" "$T" "$PL" revert >> "$log" 2>&1; fi; return 0; }
echo "== $(date '+%F %T') build [$KINDS] ${PL:+plant $PL }-> *-$SUF on $(cat "$T/.s13-ref" 2>/dev/null || cat "$T/.ref") load $(sysctl -n vm.loadavg)" >> "$log"
if [ -n "$PL" ]; then python3 -I "${PLANTPY:-$H/m15/plant15m.py}" "$T" "$PL" apply >> "$log" 2>&1 || { echo "apply failed: $PL" | tee -a "$log"; exit 2; }; fi
trap revert EXIT INT TERM
rc=0
case ",$KINDS," in *,demo,*)
  cp "$H/m13/dock-wi8.vue" "$T/demo/__anim/mounts/dock-wi8.vue"; cp "$H/m11/paper.stage.vue" "$T/demo/__anim/mounts/comp/paper.stage.vue"
  (cd "$T" && $G --light --timeout "$BT" -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-$SUF --emptyOutDir --sourcemap" >> "$log" 2>&1); r=$?; stamp $r "dist-$SUF"; [ $r = 0 ] || rc=$r;; esac
case ",$KINDS," in *,wpage,*)
  mkdir -p "$T/wpage11/mounts"; cp "$H/m12/wpage/index.html" "$H/m12/wpage/main.ts" "$H/m12/wpage/vite.page.config.ts" "$T/wpage11/"; cp "$H/m12/wpage/mounts/w.vue" "$T/wpage11/mounts/w.vue"
  (cd "$T" && PAGE_OUT="wdist-$SUF" $G --light --timeout "$BT" -- node node_modules/vite/bin/vite.js build --config wpage11/vite.page.config.ts --logLevel warn >> "$log" 2>&1); r=$?; stamp $r "wdist-$SUF"; [ $r = 0 ] || rc=$r;; esac
case ",$KINDS," in *,hpages,*)
  cp "$H/m12/vite.hpages.config.ts" "$T/m12-hpages.config.ts"
  (cd "$T" && $G --light --timeout 10 -- env HP_OUT="hdist-$SUF" node node_modules/vite/bin/vite.js build --config m12-hpages.config.ts --emptyOutDir --logLevel warn >> "$log" 2>&1) || rc=$?
  [ -d "$T/hdist-$SUF" ] && echo '<!doctype html><title>MEASURE-13 harness pages</title>' > "$T/hdist-$SUF/index.html";; esac
revert; trap - EXIT
CLEAN_REF="$(cat "$T/.s13-ref" 2>/dev/null || cat "$T/.ref")" python3 -I "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN after build" | tee -a "$log"; exit 3; }
echo "-- $(date '+%F %T') build [$KINDS] ${PL:+plant $PL }rc=$rc" >> "$log"; exit $rc
