#!/usr/bin/env bash
# build12m.sh: m12/build12.sh with m12m/plant12m.py (MEASURE-12 part M). build12.sh <state> <kinds> [tree]: MEASURE-12 part H. One build per state of the tree (.m10-tip by default, the
# current build's src 51be9b238; another tree for M0, S1, S3 or S7's reads): <state> is `tip` or a plant of
# m12/plant12.py (`+`-joined), applied before, reverted after (also on exit) and the tree checked clean against its own
# commit (CLEAN_REF). <kinds> is a comma list of demo (the measure page, m12/dock-wi8.vue when it exists, else m11's;
# VITE_DOCK_HOLD=1, source maps; out dist-<lab>), wpage (the invitation-form page; wdist-<lab>) and hpages (every
# published harness page; hdist-<lab>). Each build is a quick command (`--light`). <lab> is the state with `+` as `_`.
# Log: logs/m12-build.log; disk lines in logs/m12-disk.log.
set -u; export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; ST="$1"; KINDS="$2"
T="${3:-/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip}"; G=~/.claude/guard/guarded
LAB="${ST//+/_}"; PL="${PLANT_PY:-$H/m12m/plant12m.py}"; log="$L/m12-build.log"
revert() { if [ "$ST" != tip ] && [ -d "$T/.s9-orig/$ST" ]; then python3 "$PL" "$T" "$ST" revert >> "$log" 2>&1; fi; return 0; }
trap revert EXIT INT TERM
echo "== $(date '+%F %T') build12 $ST [$KINDS] in $T load $(sysctl -n vm.loadavg)" >> "$log"
for d in "$T"/.s9-orig/*; do [ -d "$d" ] || continue; echo "-- a plant left applied: $(basename "$d"), reverted" >> "$log"; python3 "$PL" "$T" "$(basename "$d")" revert >> "$log" 2>&1; done
if [ "$ST" != tip ]; then python3 "$PL" "$T" "$ST" apply >> "$log" 2>&1 || { echo "apply failed: $ST" | tee -a "$log"; exit 2; }; fi
rc=0
case ",$KINDS," in *,demo,*)
  PG="$H/m12/dock-wi8.vue"; [ -f "$PG" ] || PG="$H/m11/dock-wi8.vue"
  cp "$PG" "$T/demo/__anim/mounts/dock-wi8.vue"; cp "$H/m11/paper.stage.vue" "$T/demo/__anim/mounts/comp/paper.stage.vue" 2>/dev/null
  (cd "$T" && $G --light --timeout 10 -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-$LAB --emptyOutDir --sourcemap" >> "$log" 2>&1) || rc=$?
  echo "$(date '+%F %T') $T/dist-$LAB built (rc $rc)" >> "$L/m12-disk.log";; esac
case ",$KINDS," in *,wpage,*)
  bash "$H/m12/wbuild12.sh" "$T" "$LAB" >> "$log" 2>&1 || rc=$?;; esac
case ",$KINDS," in *,hpages,*)
  cp "$H/m12/vite.hpages.config.ts" "$T/m12-hpages.config.ts"
  (cd "$T" && $G --light --timeout 10 -- env HP_OUT="hdist-$LAB" node node_modules/vite/bin/vite.js build --config m12-hpages.config.ts --logLevel warn >> "$log" 2>&1) || rc=$?
  [ -d "$T/hdist-$LAB" ] && echo '<!doctype html><title>MEASURE-12 harness pages</title>' > "$T/hdist-$LAB/index.html"
  echo "$(date '+%F %T') $T/hdist-$LAB built (rc $rc)" >> "$L/m12-disk.log";; esac
revert; trap - EXIT
CLEAN_REF="${CLEAN_REF:-HEAD}" python3 "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN after $ST" | tee -a "$log"; exit 3; }
echo "-- $(date '+%F %T') build12 $ST rc=$rc" >> "$log"; exit $rc
