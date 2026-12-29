#!/bin/bash
# queue.sh <label> <step>...: the head's gate, one run at a time. Steps: cr:<lane>[:cells], wk:<lane>[:cells], unit, browser, payload. The pages are w/<lane>/trees/dist-<label>.
source "$(dirname "$0")/env.sh"; set +e; [ -z "${HELD:-}" ] || GD=held; n=$1; shift; Q=$L/readings/queue-$n.txt; WKQ=${WKQ:-0}
held() { while [ $# -gt 0 ] && [ "$1" != -- ]; do shift; done; shift; timeout -k 10 ${STEP:-780} "$@"; } # HELD=1: one guarded hold of the lock round several steps, each ended at 13 minutes: the reaper takes a WebKit helper older than 15 for an orphan
wait_flag() { while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 20; done
  # one heavy run at a time: a Chromium step waits while this landing's WebKit step holds the lock
  [ "$WKQ" = 1 ] || while pgrep -f "^node .*(webkit)" | while read -r p; do lsof -a -p "$p" -d cwd -Fn 2>/dev/null; done | grep -q "release/land-1200/"; do sleep 5; done; }
one() { # engine lane cells
  local e=$1 l=$2 c=$3 X="" S=$L/w/$2 log; [ "$e" = webkit ] && X="--exclusive webkit"; log=$L/readings/$l/$n-$e-$(echo "$c" | tr -cd 'a-z0-9-' | cut -c1-40).log
  case $l in
    names) cd "$S" && { ls readings/.detached-"$e"-* > /dev/null 2>&1 || $GD $X --timeout 15 -- node tools/witness.mjs --build base --eng "$e" --only '^detached/(sheet|rail)' > /dev/null 2>&1; true; } && $GD $X --timeout 25 -- node tools/witness.mjs --build "$n" --eng "$e" --only "$c" ;;
    scroll) cd "$S" && $GD $X --timeout 25 -- node tools/witness.mjs --engine "$e" --dist "trees/dist-$n" --cells "$c" --label "$n-$(echo "$c" | cut -d, -f1)" ;;
    corners) cd "$S" && $GD $X --timeout 40 -- node tools/witness.mjs --engine "$e" --dist "trees/dist-$n" --cells "$c" --label "$n-$c" ;;
    overlay) cd "$S/witness" && if [ "$c" = motion ]; then $GD $X --timeout 25 -- node motion.mjs "$e" --build="$n"; else $GD $X --timeout 30 -- node contract.mjs "$e" --build="$n" ${c:+"--only=$c"}; fi ;;
    paths) cd "$S" && case $c in own) $GD $X --timeout 15 -- node witness/own-classes.mjs --eng "$e" ;; slider) $GD $X --timeout 25 -- node trees/crit4-states.mjs --eng "$e" ;; parts) $GD $X --timeout 30 -- node witness/parts.mjs --eng "$e" --motion no-preference ;; esac ;;
  esac > "$log" 2>&1; local rc=$?
  echo "$(date +%T) $e $l $c exit $rc $(grep -E "GREEN|green, | pass$|/[0-9]+ |of [0-9]+ pass" "$log" | tail -1 | cut -c1-160)" >> "$Q"
}
# a hold's place in the lock's line is long to win, so three holds carry every WebKit step, each in a browser of its own
[ -z "${HELD:-}" ] || case $1 in
  "wk:scroll:rail,fade,quiet,rules") set -- "wk:scroll:rail,fade,quiet,rules" "wk:corners:parts,own,marks" "wk:names:^(names|ring/|demo|press|capsule|slider|marks|warp|reveal)" "wk:names:^(metric|easing|detached|ring-ease|atlas|reduce|active)" "wk:overlay:escape ·|keys ·" "wk:overlay:outside ·|site layer" ;;
  "wk:overlay:motion") set -- "wk:overlay:motion" "wk:overlay:gap ·|fit ·|name ·|edge ·|ceiling ·" "wk:overlay:cast ·" "wk:paths:slider" vs:webkit "wk:scroll:sites,bar" ;;
  "ex:webkit-phone:1") set -- "wkbase:names:^metric" "wk:names:^(metric|config)" "wk:overlay:outside ·" "wk:overlay:the page closes a live Sheet" "wk:overlay:page closes a live Sheet" "wk:overlay:closes a live Sheet" "wk:overlay:box ·" ex:webkit-phone:1 ex:webkit-desktop:1 ex:webkit-phone:2 ex:webkit-desktop:2 ex:webkit-phone:4 ex:webkit-desktop:4 ;;
esac
for s in "$@"; do wait_flag; case $s in
  cr:*) IFS=: read -r _ l c <<< "$s"; one chromium "$l" "$c" ;;
  wkbase:names:*) cd "$L/w/names"; $GD -- node tools/witness.mjs --build base --eng webkit --only "${s#wkbase:names:}" > "$L/readings/names/base-webkit.log" 2>&1 ;;
  wk:*) IFS=: read -r _ l c <<< "$s"; one webkit "$l" "$c" ;;
  look) cd "$L/w/scroll"; $GD --timeout 15 -- node tools/look.mjs --dist "trees/dist-$n" --engine chromium --label "$n" --only configurator > "$L/readings/scroll/look.log" 2>&1; echo "$(date +%T) look exit $?" >> "$Q" ;;
  vs:*) e=${s#vs:}; cd "$L/w/scroll"; X=""; [ "$e" = webkit ] && X="--exclusive webkit"; for d in names "$n"; do $GD $X --timeout 20 -- node tools/witness.mjs --engine "$e" --dist "trees/dist-$d" --cells strip --label "vs-$d"; done > "$L/readings/scroll/vs-$e.log" 2>&1; $GD --light -- node tools/versus.mjs "$e" "vs-$n" vs-names >> "$L/readings/scroll/vs-$e.log" 2>&1; echo "$(date +%T) versus $e exit $? $(tail -1 "$L/readings/scroll/vs-$e.log" | cut -c1-140)" >> "$Q" ;;
  ex:*) # ex:<project>:<part 1-4>, the 11.1.1 exits cells on dist-demo
    IFS=: read -r _ pr k <<< "$s"; parts=("(form|glass|exit|routes|round|weight|lift|sheet) · " "(reverse|tooltip|expand|leave) · " "standing · " "(site|fade|fold|mark|press|still) · ")
    X=""; [[ $pr = webkit* ]] && X="--exclusive webkit"; port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close()})')
    mkdir -p "$L/readings/exits"; log=$L/readings/exits/$n-$pr-$k.log; cd "$T/tests-visual" && GLASS_UI_DEMO_OWN=1 GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL=http://localhost:$port $GD $X --timeout 45 -- npx playwright test -c release-11-1-1.config.ts --project="$pr" --workers=1 -g "${parts[$((k-1))]}" --reporter=line > "$log" 2>&1
    echo "$(date +%T) exits $pr $k exit $? $(grep -E '^ +[0-9]+ (passed|failed|flaky|skipped)' "$log" | tr '\n' ' ')" >> "$Q" ;;
  unit) cd "$T"; $GD --timeout 40 -- npx vitest run --maxWorkers=2 --reporter=dot > "$L/readings/$n-unit.log" 2>&1; echo "$(date +%T) unit exit $? $(grep -E '^ *(Tests|Test Files) ' "$L/readings/$n-unit.log" | tr '\n' ' ')" >> "$Q" ;;
  browser) cd "$T"; $GD --timeout 60 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$L/readings/$n-browser.log" 2>&1; echo "$(date +%T) browser exit $? $(grep -E '^ *(Tests|Test Files) ' "$L/readings/$n-browser.log" | tr '\n' ' ')" >> "$Q" ;;
esac; done; echo "$(date +%T) done" >> "$Q"
