#!/usr/bin/env bash
# b8.sh <chromium|webkit> [steps]: MEASURE-12 part H, the resume: the rest of H.1 to H.4's cells in one engine, one browser
# at a time, run INSIDE one guarded run (Chromium: the browser pool, --cpu-cores 0; WebKit: --exclusive webkit, 2287).
# Steps (default all): films hasym row128 fivey steps rails arail h443 d443 h1386 inv corner rest w1121 walker marks grid
# q23, and g10, covtour, arms, c443 (the :443 crop reader alone on the dev server) and s1386 (`release-11-0-2.spec.ts:1386` itself in WebKit on the dev server) (by name only). d443 runs `release-11-1-1-reduce.spec.ts:443` itself (its projects in this engine, the JSON reporter keeping the
# spec's `press` attachment) and the crop reader against the tree's own dev server (m12/dserve12.sh), the server the
# G-14 runs read: the harness-pages build lacks the utility classes a Button's press paints with.
# Each step's output goes to logs/m12-b8-<step>.<engine>.txt (and the JSON each tool writes); a failing step does not
# stop the next. Servers: the measure page by m12/serve12.sh (a vite preview per build, stopped on exit), the harness
# pages by m12/hserve12.sh; the invitation-form page and the lanes' pages are served by each tool's own routes.
set -u
E="$1"; shift; STEPS="${*:-films hasym row128 fivey steps rails arail h443 d443 h1386 inv corner rest w1121 walker marks grid q23}"
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
C="$H/../crops-m12"; mkdir -p "$C"
cd "$H"
has() { case " $STEPS " in *" $1 "*) return 0;; esac; return 1; }
st() { echo "== $(date '+%F %T') $1 $E load $(sysctl -n vm.loadavg)" | tee -a "$L/m12-q.log"; }
if has films; then st films; bash m12/serve12.sh "$T" dist-tip 5611 -- node m12/films12.mjs 5611 b8 --engine "$E" > "$L/m12-b8-films.$E.txt" 2>&1
  bash m12/serve12.sh "$T" dist-films-held 5612 -- node m12/films12.mjs 5612 b8-films-held --engine "$E" --q '&lift=expanded' >> "$L/m12-b8-films.$E.txt" 2>&1; fi
if has hasym; then st hasym; bash m12/serve12.sh "$T" dist-tip 5611 -- node m12/hasym12.mjs 5611 b8 --engine "$E" > "$L/m12-b8-hasym.$E.txt" 2>&1
  bash m12/serve12.sh "$T" dist-ru291-lf14 5613 -- node m12/hasym12.mjs 5613 b8-ru291-lf14 --engine "$E" >> "$L/m12-b8-hasym.$E.txt" 2>&1; fi
if has row128; then st row128; bash m12/serve12.sh "$T" dist-tip 5611 -- bash -c "node m12/row128.mjs 5611 $C/row128 $L/m12-row128-fine.$E.json --engine $E --cell fine; node m12/row128.mjs 5611 $C/row128 $L/m12-row128-coarse.$E.json --engine $E --cell coarse" > "$L/m12-b8-row128.$E.txt" 2>&1; fi
if has fivey; then st fivey; bash m12/serve12.sh "$T" dist-tip 5611 -- node m12/fivey12.mjs 5611 "$L/m12-fivey.$E.json" --engine "$E" > "$L/m12-b8-fivey.$E.txt" 2>&1; fi
if has steps; then st steps; bash m12/serve12.sh "$T" dist-tip 5611 -- node m12/p443.mjs steps 5611 "$L/m12-p443-steps.$E.json" --engine "$E" > "$L/m12-b8-steps.$E.txt" 2>&1; fi
if has rails; then st rails; bash m12/serve12.sh "$T" dist-tip 5611 -- node m12/rails12.mjs 5611 b8 --engine "$E" > "$L/m12-b8-rails.$E.txt" 2>&1; fi
if has arail; then st arail; bash m12/serve12.sh "$T" dist-tip 5611 -- bash -c "node m12/cells12.mjs 5611 b8-rides-out --engine $E --only arail11 --q '&ride=0&inset=0'; node m12/cells12.mjs 5611 b8-inset-back --engine $E --only arail11 --q '&ride=0'" > "$L/m12-b8-arail.$E.txt" 2>&1; fi
if has h443; then st h443; bash m12/hserve12.sh "$T" hdist-tip 5614 -- node m12/p443.mjs crop 5614 "$C/p443" "$L/m12-p443-crop.$E.json" --engine "$E" > "$L/m12-b8-h443.$E.txt" 2>&1; fi
if has d443; then st d443; PR=$([ "$E" = webkit ] && echo "--project=webkit-desktop" || echo "--project=chromium-phone --project=chromium-desktop")
  bash m12/dserve12.sh 5616 -- bash -c "cd $T && GLASS_UI_DEMO_URL=http://127.0.0.1:5616 PLAYWRIGHT_JSON_OUTPUT_NAME=$L/m12-d443-spec.$E.json node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-1-1.config.ts tests-visual/release-11-1-1-reduce.spec.ts:443 $PR --workers=1 --retries=0 --reporter=list,json --output=$T/.pw-out-m12; rm -rf $T/.pw-out-m12; cd $H && node m12/p443.mjs crop 5616 $C/p443-dev $L/m12-p443-crop-dev.$E.json --engine $E" > "$L/m12-b8-d443.$E.txt" 2>&1; fi
if has c443; then st c443; bash m12/dserve12.sh 5616 -- node m12/p443.mjs crop 5616 "$C/p443-dev" "$L/m12-p443-crop-dev2.$E.json" --engine "$E" > "$L/m12-b8-c443.$E.txt" 2>&1; fi
if has s1386 && [ "$E" = webkit ]; then st s1386; bash m12/dserve12.sh 5617 -- bash -c "cd $T && GLASS_UI_DEMO_URL=http://127.0.0.1:5617 PLAYWRIGHT_JSON_OUTPUT_NAME=$L/m12-s1386-spec.$E.json node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-0-2.config.ts tests-visual/release-11-0-2.spec.ts:1386 --project=webkit --workers=1 --retries=0 --reporter=list,json --output=$T/.pw-out-m12s; rm -rf $T/.pw-out-m12s" > "$L/m12-b8-s1386.$E.txt" 2>&1; fi
if has h1386; then st h1386; bash m12/hserve12.sh "$T" hdist-tip 5614 -- node m12/c1386.mjs 5614 "$L/m12-c1386.$E.json" --engine "$E" > "$L/m12-b8-h1386.$E.txt" 2>&1; fi
if has inv; then st inv; { node m12/inv12.mjs "$E" "tip=$T/wdist-tip" "$L/m12-inv12-tip.$E.json" --crops "$C/capsule";
  node m12/inv12.mjs "$E" "tip=$T/wdist-tip" "$L/m12-inv12-plate2.$E.json" --only g10 --plate2;
  node m12/inv12.mjs "$E" "capscale=$T/wdist-ru297-capscale" "$L/m12-inv12-capscale.$E.json" --only capsule; } > "$L/m12-b8-inv.$E.txt" 2>&1; fi
if has g10; then st g10; { node m12/inv12.mjs "$E" "tip=$T/wdist-tip" "$L/m12-inv12-g10.$E.json" --only g10;
  node m12/inv12.mjs "$E" "tip=$T/wdist-tip" "$L/m12-inv12-g10plate2.$E.json" --only g10 --plate2; } > "$L/m12-b8-g10.$E.txt" 2>&1; fi
if has covtour && [ "$E" = chromium ]; then st covtour; bash m12/cov12.sh tour > "$L/m12-b8-covtour.$E.txt" 2>&1; fi
if has arms; then st arms; node m12/armsread.mjs "$E" "tip=$T/wdist-tip,arms=$T/wdist-ru260-arms" > "$L/m12-b8-arms.$E.txt" 2>&1; fi
if has corner; then st corner; CORNER_FORMS=pill,rounded,card node m11/inv11.mjs "$E" "tip=$T/wdist-tip,arms=$T/wdist-ru260-arms" "$L/m12-corner-arms.$E.json" --only corner > "$L/m12-b8-corner.$E.txt" 2>&1; fi
if has rest; then st rest; node m12/rest288.mjs "$E" "diag=$T/wdist-diag-carrier_diag-fit" "$L/m12-rest288.$E.json" --takes "$([ "$E" = webkit ] && echo 8 || echo 4)" > "$L/m12-b8-rest.$E.txt" 2>&1; fi
if has w1121; then st w1121; W12_SHOTS="${W12_SHOTS:-$C/w1121-shots}" bash m12/w1121b.sh run "$E" > "$L/m12-b8-w1121.$E.txt" 2>&1; fi
if has walker; then st walker; bash m12/walker12.sh run "$E" > "$L/m12-b8-walker.$E.txt" 2>&1; fi
if has marks && [ "$E" = webkit ]; then st marks; bash m12/serve12.sh "$T" dist-tip 5611 -- bash -c "for k in 1 2 3; do node m9/ink9.mjs 5611 m12-marks\$k --engine webkit --pages nav,action-row,canvas-tools,dials --grounds field,flat --base ../logs/m8-ink-base.webkit.json; done" > "$L/m12-b8-marks.$E.txt" 2>&1; fi
if has grid && [ "$E" = webkit ]; then st grid; bash m12/serve12.sh "$T" dist-tip 5611 -- node m12/gridread12.mjs 5611 ../crops-m12/grid-webkit ../logs/m12-h4-grid.webkit.json --engine webkit > "$L/m12-b8-grid.$E.txt" 2>&1; fi
if has q23 && [ "$E" = chromium ]; then st q23; bash m12/serve12.sh "$T" dist-tip 5611 -- node m12/owner12.mjs 5611 "${OWNER_OUT:?}" --engine chromium --only q23 > "$L/m12-b8-q23.$E.txt" 2>&1; fi
echo "== $(date '+%F %T') b8 $E done" | tee -a "$L/m12-q.log"
