#!/usr/bin/env bash
# law10s.sh <tag> <engine> [scenario...]: the tenth pass's source seat, law 7 and hard cell 4 (RU-143, RU-144, RU-161) on
# the S item's build (.m10-tip/dist-m10 on 5591, m10/serve10.sh prev). Each probe is one guarded run (WebKit under
# `--exclusive webkit`, one lock for the whole list), its rows in rows/s10-<tag>/, then m10/law10.mjs on them in H8's
# forms (h8-judge.sh): the plate's edges, the ride's regions, Play still on w-kfedge. Default scenarios: hard cell 4's
# H8 cells. Log: logs/s10-law-<tag>.<engine>.txt. WebKit rows 16 to 17 ms apart are void by RU-150: printed, not counted.
set -u; cd "$(dirname "$0")/.."
TAG="$1"; E="$2"; shift 2; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; G=~/.claude/guard/guarded
OUT=../rows/s10-$TAG; LOG=../logs/s10-law-$TAG.$E.txt; mkdir -p "$OUT"
SC=("$@"); [ ${#SC[@]} = 0 ] && SC=(scenarios-m10/p10-edge-fine.json scenarios-m10/p10-edge-390.json scenarios-m9/p9-persist-fine.json scenarios-m3/p3-fold-wide-coarse.json scenarios-m3/p3-fold-wide-dark.json scenarios-m10/p10-kfedge-fine.json scenarios-m10/p3-seatset-fine.json)
echo "$(date '+%F %T') law10s $TAG $E start load $(sysctl -n vm.loadavg)" >> ../logs/s10-q.log
export SC_LIST="${SC[*]}" W E OUT
if [ "$E" = webkit ]; then $G --exclusive webkit --timeout 40 -- bash -c 'SC=($SC_LIST); for s in "${SC[@]}"; do node probe.mjs "$W" dock-wi8 "$s" --port 5591 --engine "$E" --out "$OUT" --no-strip > /dev/null 2>&1 || echo "probe $s rc=$?"; done'
else $G --timeout 30 -- bash -c 'SC=($SC_LIST); for s in "${SC[@]}"; do node probe.mjs "$W" dock-wi8 "$s" --port 5591 --engine "$E" --out "$OUT" --no-strip > /dev/null 2>&1 || echo "probe $s rc=$?"; done'; fi
rc=$?; echo "$(date '+%F %T') law10s $TAG $E probes rc=$rc" >> ../logs/s10-q.log
rows() { ls $OUT/$1.wi8.$E.*.json* 2>/dev/null | grep -v '\.strip' ; }
{
  echo "# s10 law 7 and hard cell 4, $TAG, $E, $(date '+%F %T'), probes rc=$rc"
  for s in "${SC[@]}"; do n=$(basename "$s" .json)
    for f in $(rows "$n"); do echo "== $n -- $(basename "$f")"
      case "$n" in
        p9-persist-fine) node m10/law10.mjs --q plate.l,plate.r,persistent.x,pend.x "$f";;
        p10-kfedge-fine) node m10/law10.mjs --q plate.l,plate.r --still play.x "$f";;
        *) node m10/law10.mjs --q plate.l,plate.r "$f";;
      esac
    done
  done
} > "$LOG" 2>&1
echo "wrote $LOG ($(wc -l < "$LOG") lines)"
