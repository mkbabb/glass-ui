#!/usr/bin/env bash
# cells10s.sh <tag> <engine> <step>...: the tenth pass's source seat, an S item's cells on its build (5591), one guarded
# run at a time (WebKit under `--exclusive webkit`), the start load of each in logs/s10-q.log. Steps:
#   cells:<only>   m10/cells10.mjs --only <only>          -> logs/m10-cells-s10-<tag>.<engine>.json
#   face           m10/face10.mjs                         -> logs/m10-face-s10-<tag>.<engine>.json
#   fit            m7/fit7.mjs                            -> its own log, tag s10-<tag>
#   mark           m10/mark10.mjs                         -> its own log, tag s10-<tag>
#   cause:<only>   m10/cause10.mjs --only <only>          -> logs/m10-cause-s10-<tag>.<engine>.json
# A run the guard refuses (rc 75) stops the list with rc 75.
set -u; cd "$(dirname "$0")/.."; G=~/.claude/guard/guarded
TAG="$1"; E="$2"; shift 2; FL=(); [ "$E" = webkit ] && FL=(--exclusive webkit)
for s in "$@"; do
  case "$s" in
    cells:*) C=(node m10/cells10.mjs 5591 "s10-$TAG" --engine "$E" --only "${s#cells:}");;
    face) C=(node m10/face10.mjs 5591 "s10-$TAG" --engine "$E");;
    fit) C=(node m7/fit7.mjs 5591 "s10-$TAG" --engine "$E");;
    mark) C=(node m10/mark10.mjs 5591 "s10-$TAG" --engine "$E");;
    cause:*) C=(node m10/cause10.mjs 5591 "s10-$TAG" --engine "$E" --only "${s#cause:}");;
    *) echo "unknown step $s"; continue;;
  esac
  echo "$(date '+%F %T') cells10s $TAG $E $s start load $(sysctl -n vm.loadavg)" >> ../logs/s10-q.log
  "$G" ${FL[@]+"${FL[@]}"} --timeout 25 -- "${C[@]}" > "../logs/s10-$TAG-${s//[:,]/-}.$E.txt" 2>&1; rc=$?
  echo "$(date '+%F %T') cells10s $TAG $E $s rc=$rc" >> ../logs/s10-q.log
  [ $rc = 75 ] && { echo "guard REFUSED at $s"; exit 75; }
done
exit 0
