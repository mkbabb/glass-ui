#!/usr/bin/env bash
# lanes-r7.sh <chromium|webkit>: every round-5 browser lane for one engine, one after
# another inside one guarded run (one browser at a time): this round's lanes on both trees
# (batch-r7.sh), the earlier batteries on the cured tree (batch-r7-cure.sh), and
# keyframes.js's site. Under the guard:
#   guarded [--exclusive webkit] --timeout 90 -- ./lanes-r7.sh <engine>
cd "$(dirname "$0")"
E="$1"
if [ "$E" = chromium ]; then
    ./batch-r7.sh chromium exits.mjs
    ./batch-r7.sh chromium witness-r7.mjs frames gpu
    ./batch-r7.sh chromium witness-r7.mjs stall gpu
    ./batch-r7.sh chromium witness-r7.mjs video gpu
    ./batch-r7.sh chromium witness-r7.mjs rtl
else
    ./batch-r7.sh webkit exits.mjs
    ./batch-r7.sh webkit witness-r7.mjs frames
    ./batch-r7.sh webkit witness-r7.mjs video
    ./batch-r7.sh webkit witness-r7.mjs rtl
fi
./batch-r7-cure.sh "$E"
node kf-site.mjs "$E" "data/r7/kf-site-$E.json" > "logs/r7/kf-site-$E.log" 2>&1; echo "kf-site $E rc=$? $(date +%T)"
# The landscape rail is on a scene's route (the home route has no controls).
node kf-site.mjs "$E" "data/r7/kf-site-cube-$E.json" "https://keyframes.babb.dev/#/cube" > "logs/r7/kf-site-cube-$E.log" 2>&1; echo "kf-site cube $E rc=$? $(date +%T)"
