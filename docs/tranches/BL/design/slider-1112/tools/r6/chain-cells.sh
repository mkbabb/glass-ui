#!/usr/bin/env bash
# chain-cells.sh: round 6's demo builds and browser cells, each step under the guard and the
# seat lock (record/r6/.seat.lock). The WebKit run is queued as soon as its builds are done,
# under --exclusive webkit, in the background, and takes the seat lock once the guard admits
# it; the Chromium runs go on meanwhile, one at a time. A refusal or stop ends its part and is
# logged; nothing is retried.
#   trees/r6-dist, built here: h6k, c6k, x20k, x12k (app5); h6d, c6d, x20d, x12d (app4);
#   x20, x12 (app). h6 = release/11.2.0 at f9115f69a (r6-20 `base`), c6 = round 5's cure on
#   it (`rows5n`), x20 = round 6's 11.2.0 cure (`rows6`), x12 = round 6's 11.1.x cure (r2-12
#   `rows6`). Linked: b12k, c12k, c12d (the round-5 critic's builds of the 11.1.2 head and
#   round 5's 11.1.x cure), b12d (the round-4 critic's build of the 11.1.2 head).
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
G=~/.claude/guard/guarded
L=$D/record/r6/.seat.lock
O=$D/record/r6
LOG=$O/cells.log
T20=$D/trees/r6-20 T12=$D/trees/r2-12
step() { echo "$(date '+%F %T') $*" >> "$LOG"; }
run() { # label, then the guarded command's arguments
  local what=$1; shift
  step "$what: start"
  if "$@" >> "$LOG" 2>&1; then step "$what: done"; else step "$what: stopped (exit $?)"; return 1; fi
}
run "build app5" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/build.sh" "$T20" app5 base:h6k rows5n:c6k rows6:x20k || exit 1
run "build app5 11.1.x" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/build.sh" "$T12" app5 rows6:x12k || exit 1
run "build app4" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/build.sh" "$T20" app4 base:h6d rows5n:c6d rows6:x20d || exit 1
run "build app4 11.1.x" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/build.sh" "$T12" app4 rows6:x12d || exit 1
run "build app" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/build.sh" "$T20" app rows6:x20 || exit 1
run "build app 11.1.x" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/build.sh" "$T12" app rows6:x12 || exit 1
cd "$D/trees/r6-dist"
for l in b12k c12k c12d; do [ -e "$l" ] || ln -s "../crit5-dist/$l" "$l"; done
[ -e b12d ] || ln -s ../crit4-dist/b12d b12d
step "linked b12k, c12k, c12d (crit5-dist) and b12d (crit4-dist)"
cd "$D"
(
  run "webkit" $G --exclusive webkit --timeout 25 -- lockf -k "$L" "$D/tools/r6/webkit.sh"
) &
wk=$!
run "chromium kf" $G --timeout 15 -- lockf -k "$L" "$D/tools/r6/run.sh" r5 chromium "$O/c-6kf.json" h6k,c6k,x20k,b12k,c12k,x12k kf
run "chromium dock2 dockswipe errs" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/run.sh" r5 chromium "$O/c-6d.json" h6d,c6d,x20d,b12d,c12d,x12d dock2,dockswipe,errs
run "chromium r4d dock grab" $G --timeout 15 -- lockf -k "$L" "$D/tools/r6/run.sh" r4d chromium "$O/c-6r4d.json" x20d,x12d dock,grab
run "chromium r3" $G --timeout 20 -- lockf -k "$L" "$D/tools/r6/run.sh" r3 chromium "$O/c-6r3.json" x20,x12 twofinger,twoslide,thirdtap,holdtwo,catchup,glide,swipe,tap,vjs
run "chromium r4" $G --timeout 15 -- lockf -k "$L" "$D/tools/r6/run.sh" r4 chromium "$O/c-6r4.json" x20,x12 pdef,longpress,swipe,taphover,tap
wait "$wk"
step "chain done"
