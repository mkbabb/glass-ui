#!/usr/bin/env bash
# chain6.sh: the whole suites, then the WebKit readings, one after another, each under
# guarded. A refused or stopped run is logged with its exit and not retried.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
G="$HOME/.claude/guard/guarded"
D="$HERE/../.."
T="$D/trees"
echo "chain start $(date +%H:%M:%S)"
for pair in "r4-base r3-rc3" "r4-cure r3-cure" "r3-o29 r3-o29-ports"; do
  set -- $pair
  "$G" --rss-gb 16 --timeout 60 -- bash "$D/tools/suites.sh" "$T/$1" "$2"; echo "suites $2 exit $? $(date +%H:%M:%S)"
done
"$G" --exclusive webkit --rss-gb 12 --timeout 80 -- bash "$HERE/engine.sh" webkit leave; echo "webkit run exit $? $(date +%H:%M:%S)"
echo "chain done $(date +%H:%M:%S)"
