#!/usr/bin/env bash
# films.sh <chromium|webkit> [steps]: the fixes' witnesses, red on each lane's cure and green
# on its fix, one guarded run per step (WebKit under --exclusive webkit), each one browser per
# build, a context per cell. Steps: rows bm3 bm5 bm6 (all by default). Logs to readings/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
G=/Users/mkbabb/.claude/guard/guarded
E="$1"; shift
STEPS=" ${*:-rows bm3 bm5 bm6} "
on() { [[ "$STEPS" == *" $1 "* ]]; }
lock=(); [ "$E" = webkit ] && lock=(--exclusive webkit)
R=$L/critique-r1/readings; cd "$L" || exit 2
on rows && { $G ${lock[@]+"${lock[@]}"} --timeout 30 -- bash -c "node $L/critique-r1/tools/rows-fix.mjs --dist $L/trees/dist-rows-red --engine $E --label rows-red --out $R && node $L/critique-r1/tools/rows-fix.mjs --dist $L/trees/dist-rows-green --engine $E --label rows-green --out $R" > $R/films-rows-$E.log 2>&1; echo "rows $E rc=$?: $(grep -E ' of ' $R/films-rows-$E.log | tr '\n' ' ')"; }
on bm3 && { $G ${lock[@]+"${lock[@]}"} --timeout 30 -- node $L/critique-r1/tools/bm3-player.mjs $E bm3-red,bm3-green > $R/films-bm3-$E.log 2>&1; echo "bm3 $E rc=$?: $(grep -E ' of ' $R/films-bm3-$E.log | tr '\n' ' ')"; }
if on bm5; then
  if [ "$E" = chromium ]; then engines="chromium chromium-old firefox"; else engines=webkit; fi
  for e in $engines; do
    $G ${lock[@]+"${lock[@]}"} --timeout 30 -- bash -c "cd $L/critique-r1/tools/bm5 && node probe-land.mjs $e --states lane,fix --out ../../readings/bm5-$e.json" > $R/films-bm5-$e.log 2>&1
    echo "bm5 $e rc=$?: $(grep -c '^GREEN' $R/films-bm5-$e.log) green, $(grep -c '^RED' $R/films-bm5-$e.log) red"
  done
fi
on bm6 && { $G ${lock[@]+"${lock[@]}"} --timeout 40 -- bash -c "$L/critique-r1/tools/bm6-run.sh bm6-cure $E bm6-red tests/components/presentations/critic-r3.browser.test.ts -t 'A: '; $L/critique-r1/tools/bm6-run.sh bm6-fix $E bm6-green tests/components/presentations/critic-r3.browser.test.ts tests/components/presentations/veil.browser.test.ts -t \"A: |the window's height\"" > $R/films-bm6-$E.log 2>&1; echo "bm6 $E rc=$?: $(tr '\n' ' ' < $R/films-bm6-$E.log)"; }
