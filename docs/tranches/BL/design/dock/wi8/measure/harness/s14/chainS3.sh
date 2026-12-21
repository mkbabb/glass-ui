#!/usr/bin/env bash
# chainS3.sh: MEASURE-14 part S, S3's cells, one guarded run at a time on .s13-tree laid at S3's commit: CAPSULE-RADIUS
# (m14/capwhy14.mjs and m13/inv13.mjs capcorner on wdist-s13), the edge's clock on a current tab and trigger the dock's rules
# reach (s14/edgeclock.mjs), G-15's dark leg at the built step (m14/edge14.mjs with no --cstep), w-ha's mark with its three
# variants (m14/hasym14.mjs), and the mix lane in WebKit 2311 (s14/mix.sh). Both engines where named. VOID runs taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; L=../logs/s14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
for E in chromium webkit; do
  r s3-capwhy $E $T - 0 -- node m14/capwhy14.mjs $E $T/wdist-s13 $L/capwhy.$E.json > $L/capwhy.$E.txt 2>&1
  r s3-capcorner $E $T - 0 -- node m13/inv13.mjs $E s3=$T/wdist-s13 $L/inv13-capcorner.$E.json --only capcorner > $L/inv13-capcorner.$E.txt 2>&1
  r s3-edgeclock $E $T dist-s13 5649 -- node s14/edgeclock.mjs 5649 $L/edgeclock.$E.json --engine $E > $L/edgeclock.$E.txt 2>&1
  r s3-edge $E $T dist-s13 5649 -- node m14/edge14.mjs 5649 $L/edge.$E.json --engine $E --light 72 --dark 76 > $L/edge.$E.txt 2>&1
  for v in none scale press bloom; do r s3-hasym-$v $E $T dist-s13 5649 -- node m14/hasym14.mjs 5649 s3 --engine $E --variant $v > $L/hasym-$v.$E.txt 2>&1; done
done
r s3-mix wk2311 $T - 0 -- bash s14/mix.sh s3 > $L/mix-s3.txt 2>&1
echo done > $L/chainS3.done
