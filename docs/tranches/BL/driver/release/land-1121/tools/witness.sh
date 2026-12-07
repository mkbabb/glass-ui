#!/usr/bin/env bash
# witness.sh build | chromium | webkit: each lane's browser witnesses read on the assembled head.
# trees/stack holds the head's tree (it equals release/11.2.1 outside docs/).
#   build     each lane's witness page built from the head's src, one guarded run each: the dwell fold's
#             slim page (trees/stack/slim-dist), the menus and controls pages (moved to
#             trees/menus-page/w-dist and trees/controls-page/w-dist), the reduced-motion page
#             (trees/stack/slim-dist-r4) and the sheets page (trees/sheets-dist/head). The demo is
#             trees/stack/dist-demo, built for the release reads.
#   chromium  every lane's cells in Chromium (Playwright's headless shell), one guarded run each.
#   webkit    every lane's cells in Playwright WebKit, run inside ONE guarded --exclusive webkit run
#             (guarded --exclusive webkit --timeout 90 -- bash witness.sh webkit), so the lock is taken once.
# The probes are the lanes' own: copied under tools/<lane>/ with their tree folder pointed at trees/, or run
# in place where they name no tree folder. A refused or stopped run is logged and never retried.
set -uo pipefail
LR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=$LR/trees/stack
R=$LR/readings
G=~/.claude/guard/guarded
test -d "$S/src" && test "$(git -C "$S" rev-parse --show-toplevel)" = "$S" || { echo "no tree $S"; exit 2; }
note() { grep -E 'REFUSED|refused|stopped|killed|exit [0-9]+|Error:' "$1" | grep -v WARNING | head -3 || true; }
MODE=$1
# run <timeout> <log> -- cmd...: under the guard in the chromium phase; bare inside the webkit bundle.
run() {
  local t=$1 log=$2; shift 3
  if [ "$MODE" = webkit ]; then "$@" > "$log" 2>&1; else $G --timeout "$t" -- "$@" > "$log" 2>&1; fi
  local rc=$?; echo "  rc=$rc $(basename "$log") $(date +%H:%M:%S)"; note "$log"
}
mkdir -p "$R"/{fold,menus,controls,reduced,sheets,surfaces,demo}

page() { # page <src dir> <dest under S> <config path under S> <log> [<function run after the copy>]
  rm -rf "${S:?}/$2" && mkdir -p "$S/$2" && cp -R "$1/." "$S/$2/"
  if [ -n "${5:-}" ]; then "$5"; fi
  ( cd "$S" && $G --timeout 15 -- node node_modules/vite/bin/vite.js build --config "$3" --logLevel warn ) > "$4" 2>&1
  echo "  page $2 rc=$? $(date +%H:%M:%S)"
}

# The reduced page's scrim mount wears `sheet-animate` as a site's own scrim would. The demo's CSS scans
# demo/ and src/components only, and the head names the class in no component (the scrim with motion off
# drops it), so the page names it itself, as a site's Tailwind finds it in the site's own sources.
scan_scrim() {
  printf '%s\n' '@import "../demo/demo.css";' '@source inline("sheet-animate");' > "$S/slim-r4/scan.css"
  sed -i '' 's#^import "../demo/demo.css";#import "./scan.css";#' "$S/slim-r4/main.ts"
  grep -q '^import "./scan.css";' "$S/slim-r4/main.ts"
}

build() {
  # the dwell fold's page (dock-linger tools/critic-r7/slim)
  mkdir -p "$S/slim/mounts"
  page "$D/dock-linger/tools/critic-r7/slim" slim slim/vite.slim.config.ts "$R/fold/build.log"
  for x in menus controls; do
    if [ $x = menus ]; then src=$D/menus-1121/tools/crit-r3/w; else src=$D/controls-1121/tools/critic-r3/w; fi
    page "$src" w-src w-src/vite.w.config.ts "$R/$x/build.log"
    rm -rf "$LR/trees/$x-page" && mkdir -p "$LR/trees/$x-page" && mv "$S/w-dist" "$LR/trees/$x-page/w-dist"
  done
  page "$D/reduced-1121/tools/r4/slim" slim-r4 slim-r4/vite.slim.config.ts "$R/reduced/build.log" scan_scrim
  # the sheets page: the lane's app under the demo's dist config, the demo entry wrapped for the build and put back
  local A=$D/sheets-1121/tools/r2/app
  [ -z "$(git -C "$S" status --porcelain -- demo)" ] || { echo "sheets: demo/ not clean, refused"; return 9; }
  mkdir -p "$S/demo/__c" "$LR/trees/sheets-dist" && cp "$A/entry.ts" "$A/Page.vue" "$S/demo/__c/"
  mv "$S/demo/main.ts" "$S/demo/main.demo.ts"
  cat > "$S/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("c")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
  ( cd "$S" && $G --timeout 20 -- node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base /head/ --outDir "$LR/trees/sheets-dist/head" --emptyOutDir --logLevel warn ) > "$R/sheets/build.log" 2>&1
  echo "  sheets page rc=$? $(date +%H:%M:%S)"
  rm -f "$S/demo/main.ts"; mv "$S/demo/main.demo.ts" "$S/demo/main.ts"; rm -rf "$S/demo/__c"
  git -C "$S" status --porcelain | grep -v '^??' | head -3
  # the surfaces specs and their harness pages
  local L=$D/surfaces-1121; mkdir -p "$S/tests-visual/surfaces1121" "$LR/cache/vite-stack"
  cp "$L/tools/harness/s1.ts" "$L/tools/harness/s1.spec.ts" "$L/tools/critic-r1/c1.ts" "$L/tools/critic-r1/c1.spec.ts" "$L/tools/r2/r2.ts" "$L/tools/r2/r2.spec.ts" \
     "$L/tools/critic-r2/c2.ts" "$L/tools/critic-r2/c2.spec.ts" "$L/tools/r3/r3.ts" "$L/tools/r3/r3.spec.ts" "$L/tools/critic-r3/c3.ts" "$L/tools/critic-r3/c3.spec.ts" "$S/tests-visual/surfaces1121/"
  for p in s1 c1 r2 c2 r3 c3; do sed "s/sheet-harness.ts/$p.ts/" "$S/tests-visual/release-11-1-1/sheet-harness.html" > "$S/tests-visual/surfaces1121/$p.html"; done
  cp "$L/tools/harness/s1.config.ts" "$S/tests-visual/s1.config.ts"
  cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$S/.rel-vite.config.ts"
}

cells() { # cells <engine>
  local e=$1 A=sweep+d4800+rest+focus+escape+outside
  local FULL="$A+menuesc+rateesc+menuescin+shareescin+esctab+kbreturn+k1-ArrowRight+k1-Space+k2-Escape+field+menuarrowesc+menutype"
  local SHORT="$A+menuescin+esctab+menuarrowesc"
  local F1 S1 F2 S2
  # the fold: FULL in WebKit dark under Reduce Motion and Chromium light with motion; SHORT in the other two
  if [ $e = webkit ]; then F1=dark; F2=reduce; S1=light; S2=full; else F1=light; F2=full; S1=dark; S2=reduce; fi
  local P=$D/dock-linger/tools/critic-r8/probe.mjs
  echo "fold $e"
  run 45 "$R/fold/$e-$F1-$F2.log" -- node "$P" $e "$R/fold/$e-$F1-$F2.json" "$S#$FULL" "$(echo "$FULL" | tr + ,)" $F1 $F2
  run 45 "$R/fold/$e-$S1-$S2.log" -- node "$P" $e "$R/fold/$e-$S1-$S2.json" "$S#$SHORT" "$(echo "$SHORT" | tr + ,)" $S1 $S2
  echo "menus $e"
  local C=scroll192,off192,reach192,end106,reveal113,table186,p114
  [ $e = chromium ] && C=scroll192,off192,reach192,end106,reveal113,table186,g7,g8,mb10,fc,press114
  run 20 "$R/menus/$e-seat.log" -- node "$LR/tools/menus/r3/probe.mjs" $e "$R/menus/$e-seat.json" menus-page "$C"
  run 20 "$R/menus/$e-fade.log" -- node "$LR/tools/menus/crit-r3/probe.mjs" $e "$R/menus/$e-fade.json" menus-page fade106
  echo "controls $e"
  local CL=tabdrag,tabcancel,taboob,tabsedge,tabslate,tabreseat,tabtouch,dockswitch,docktouch,button,sitescale,sitepress,tlhover,sortdrop,crossdrop,handmark,pagerhops,tlfall,panes,slright,slroot,sel,phover,hybrid,pctpress,tabreflow,loadsmall,tabinterrupt,slctrl,loadrow
  local CK=sitepress,pctpress,tabinterrupt,tabreflow,slctrl,dockswitch,loadrow,phover,button,loadsmall
  local CR=sitepress,pctpress,tabinterrupt,tabreflow,slctrl,dockswitch,loadrow,panes,tlhover
  run 30 "$R/controls/$e-light.log" -- node "$LR/tools/controls/probe.mjs" $e "$R/controls/$e-light.json" controls-page "$CL" light no-preference
  run 30 "$R/controls/$e-dark.log" -- node "$LR/tools/controls/probe.mjs" $e "$R/controls/$e-dark.json" controls-page "$CK" dark no-preference
  run 30 "$R/controls/$e-reduce.log" -- node "$LR/tools/controls/probe.mjs" $e "$R/controls/$e-reduce.json" controls-page "$CR" light reduce
  echo "reduced $e"
  local RC=dialog,sheet,dsheet,tooltip,accordion,fadeless,scrim,aurora,specular,pair,toggle,toggle-still,menurow,vt-rerank,vt-zoom,expand,dock-vs,dock-vf,dock-ps,submenu,c-ctl,c-vsi,c-vtd,c-ground,cb,field,tab,trig,deck-clocks,deck,staff,le,theme,c2-kf,c2-named,c2-route,vt-cb,route-bare
  run 45 "$R/reduced/lane-$e.log" -- node "$LR/tools/reduced/probe-lane.mjs" $e "$R/reduced/lane-$e.json" stack "$RC" light,dark reduce,no-preference
  run 20 "$R/reduced/c4-$e.log" -- node "$LR/tools/reduced/probe-c4.mjs" $e "$R/reduced/c4-$e.json" stack c3-strip,c4-fhdr,c3-overlap light,dark reduce,no-preference
  echo "sheets $e"
  local port=5391; [ $e = webkit ] && port=5392
  run 30 "$R/sheets/$e.log" -- bash -c "set -euo pipefail; node '$D/sheets-1121/tools/serve.mjs' '$LR/trees/sheets-dist' $port > '$R/sheets/serve-$e.log' 2>&1 & srv=\$!; trap 'kill \$srv 2>/dev/null || true; wait \$srv 2>/dev/null || true' EXIT; sleep 1
    node '$D/sheets-1121/tools/r2/probe.mjs' $e $port '$R/sheets/$e-off.json' off,offopen head
    node '$D/sheets-1121/tools/r2/probe.mjs' $e $port '$R/sheets/$e-armed.json' armed head
    node '$D/sheets-1121/tools/r2/probe.mjs' $e $port '$R/sheets/$e-wheel.json' wheel head"
  echo "surfaces $e"
  for p in $e-phone $e-desktop; do
    ( cd "$S" && export GLASS_REL_VITE_CACHE="$LR/cache/vite-stack" GLASS_UI_DEMO_PORT=5397 && run 25 "$R/surfaces/$p.log" -- npx playwright test -c tests-visual/s1.config.ts --project="$p" --workers=1 )
    grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped)' "$R/surfaces/$p.log" | tr -s ' ' | tr '\n' ' '; echo
  done
  echo "demo $e"
  local dp=5395; [ $e = webkit ] && dp=5396
  ( cd "$S" && run 25 "$R/demo/mark-$e.log" -- bash -c "set -euo pipefail; npx vite preview --config demo/vite.demo-dist.config.ts --port $dp --strictPort > '$R/demo/preview-$e.log' 2>&1 & pv=\$!; trap 'kill \$pv 2>/dev/null || true; wait \$pv 2>/dev/null || true' EXIT
    for i in \$(seq 1 60); do curl -s -o /dev/null http://localhost:$dp/ && break; sleep 0.5; done
    node '$D/demo-site/tools/r2/mark.mjs' $e http://localhost:$dp '$R/demo/mark-$e.json'" )
  if [ $e = chromium ]; then
    ( cd "$S" && run 10 "$R/demo/served.txt" -- bash -c "set -euo pipefail; npx vite preview --config demo/vite.demo-dist.config.ts --port $dp --strictPort > '$R/demo/preview-served.log' 2>&1 & pv=\$!; trap 'kill \$pv 2>/dev/null || true; wait \$pv 2>/dev/null || true' EXIT
      for i in \$(seq 1 60); do curl -s -o /dev/null http://localhost:$dp/ && break; sleep 0.5; done
      for p in /icons/favicon.svg /icons/apple-touch-icon.png /icons/manifest.webmanifest /icons/nope.png /favicon.svg /favicon.ico /dock/nav; do curl -s -o /dev/null -w '%{http_code} %{content_type} %{size_download} B  '\$p'\n' http://localhost:$dp\$p; done
      node scripts/check-served.mjs http://localhost:$dp/ --tries 1 2>&1 || echo check-served exit \$?" )
  fi
}

echo "== $MODE $(date +%H:%M:%S)"
case "$MODE" in build) build ;; chromium|webkit) cells "$MODE" ;; *) echo "build | chromium | webkit"; exit 2 ;; esac
echo "== $MODE done $(date +%H:%M:%S)"
