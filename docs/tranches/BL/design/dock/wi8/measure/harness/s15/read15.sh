#!/usr/bin/env bash
# read15.sh <chromium|webkit> [group,group]: MEASURE-15 part S. The cells S.2, S.4 and S.9 name, on .s13-tree's builds of the
# head (rdist15b, dist-s13): m15/row15.mjs judged by m15/cont15.py, m15/edge15.mjs. Each a run of m15/run15.sh; labels start s-.
# WebKit takes the lock once for the whole sitting (sit15's SIT15). Logs: logs/m15/s-*.txt, rows/m15/s-*; judgements logs/s15/.
set -uo pipefail
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; H="$W/docs/tranches/BL/design/dock/wi8/measure/harness"; L="$H/../logs/s15"; T="$W/.s13-tree"
E="$1"; GR=",${2:-row,rm,arr,plate,gag,edge},"
if [ "$E" = webkit ] && [ "${SIT15:-}" != 1 ]; then SIT15=1 exec ~/.claude/guard/guarded --exclusive webkit --timeout 90 -- bash "$0" "$@"; fi
PT=4711; [ "$E" = webkit ] && PT=4721
row() { local n="$1"; shift; case "$GR" in *,"${n%%-*}",*) ;; *) return 0;; esac
  bash "$H/m15/run15.sh" "s-$n" "$E" "$T" rdist15b $PT -- node m15/row15.mjs $PT "s-$n" --engine "$E" "$@" > "$L/s-$n.$E.txt" 2>&1; local rc=$?
  python3 -I "$H/m15/cont15.py" "$H/../rows/m15/s-$n.$E.json.gz" > "$L/cont-s-$n.$E.txt" 2>&1; echo "$n $E rc=$rc | $(tail -1 "$L/cont-s-$n.$E.txt") | loop errors at load $(grep -c 'loop errors [1-9]' "$L/s-$n.$E.txt")"; grep ' RED$' "$L/cont-s-$n.$E.txt" -A3 | cut -c1-230 | head -30; }
row row --cells bare,films,readme,shift,shifth
row rm --cells bare,films,readme --reduced
row arr --cells arrive,arriveo
row plate --cells plate,plateo
row gag --cells gaggle1,gagglek
case "$GR" in *,edge,*) bash "$H/m15/run15.sh" s-edge "$E" "$T" dist-s13 $PT -- node m15/edge15.mjs $PT "$L/s-edge.$E.json" --engine "$E" --natural > "$L/s-edge.$E.txt" 2>&1; tail -20 "$L/s-edge.$E.txt" | cut -c1-260;; esac
