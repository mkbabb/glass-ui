#!/usr/bin/env bash
# at10.sh <label> <cmd...>: MEASURE-10 part H4 (RU-151). Run inside `guarded` (`guarded [opts] -- m10/at10.sh <label>
# <cmd...>`). Reads the run's 1-minute load at its start as the guard reads it: the `load=` of the guard's own `start
# <GUARDED_RUN>` line in ~/.claude/guard/log/guarded.log (waited for up to 15 s). Writes it to logs/m10-load.log with
# the verdict, `counts` (36 or less) or `DOES NOT COUNT` (over 36), exports M10_START_LOAD and M10_COUNTS (1 or 0) to
# the command, runs it, and writes its rc. A run's load during or after it voids nothing (RU-151, RU-167).
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; LL="$H/../logs/m10-load.log"; GL=~/.claude/guard/log/guarded.log
LAB="$1"; shift
id="${GUARDED_RUN:-}"; ld=""
if [ -n "$id" ]; then
  for _ in $(seq 1 30); do ld="$(grep " start $id " "$GL" | tail -1 | sed -n 's/.* load=\([0-9.]*\) .*/\1/p')"; [ -n "$ld" ] && break; sleep 0.5; done
fi
if [ -z "$ld" ]; then ld="$(sysctl -n vm.loadavg | awk '{print $2}')"; src="sysctl (no guard line)"; else src="guard $id"; fi
# the rule's own plant: M10_LOAD_PLANT=<load> stands in for the guard's reading on a label's first take (#1) only
case "$LAB" in *"#1") [ -n "${M10_LOAD_PLANT:-}" ] && { ld="$M10_LOAD_PLANT"; src="$src; PLANTED in place of the guard reading"; };; esac
c=$(awk -v l="$ld" 'BEGIN{print (l <= 36) ? 1 : 0}')
echo "$(date '+%F %T') $LAB start load $ld ($src) $([ "$c" = 1 ] && echo counts || echo 'DOES NOT COUNT (over 36)')" >> "$LL"
M10_START_LOAD="$ld" M10_COUNTS="$c" "$@"; rc=$?
echo "$(date '+%F %T') $LAB end rc=$rc" >> "$LL"
exit $rc
