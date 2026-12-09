#!/usr/bin/env bash
# w1121.sh build|chromium|webkit: MEASURE-11 part M, RU-240's rows' cells (11.2.1's dock commits outside the lane
# folders) on the one tree. 11.2.1's landing witness (driver/release/land-1121/tools/witness.sh) cut to the lanes those
# rows name: the reduced lane's page (design/reduced-1121/tools/r4/slim, its scrim scanned) and the controls lane's
# (design/controls-1121/tools/critic-r3/w), built from .m10-tip's src into .m10-tip/slim-dist-r4 and .m10-tip/w-dist; the
# lanes' probes copied to m11m/w1121/ with their tree root at the worktree, tree `.m10-tip`. Cells: the reduced lane's
# pair, toggle, menurow, tab, trig (row 06), dock-vs, dock-vf, dock-ps (rows 09 and 12, on GM-12's cross-fade); the
# controls lane's sel (0011). Logs logs/m11m-w1121/. build runs guarded --light; the cells run inside the caller's
# guarded run (Chromium) or `--exclusive webkit` run.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m11m-w1121"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; G=~/.claude/guard/guarded; mkdir -p "$L"
page() { # page <src dir> <dest under T> <config path under T> <log> [after-copy]
  [ -n "$2" ] || return 2
  [ -d "${T:?}/$2" ] && find "${T:?}/$2" -delete
  mkdir -p "$T/$2" && cp -R "$1/." "$T/$2/"
  if [ -n "${5:-}" ]; then "$5"; fi
  ( cd "$T" && $G --light --timeout 15 -- node node_modules/vite/bin/vite.js build --config "$3" --logLevel warn ) > "$4" 2>&1
  echo "  page $2 rc=$? $(date +%H:%M:%S)"
}
scan_scrim() {
  printf '%s\n' '@import "../demo/demo.css";' '@source inline("sheet-animate");' > "$T/slim-r4/scan.css"
  sed -i '' 's#^import "../demo/demo.css";#import "./scan.css";#' "$T/slim-r4/main.ts"
  grep -q '^import "./scan.css";' "$T/slim-r4/main.ts"
}
case "$1" in
  build)
    page "$D/reduced-1121/tools/r4/slim" slim-r4 slim-r4/vite.slim.config.ts "$L/build-reduced.log" scan_scrim
    page "$D/controls-1121/tools/critic-r3/w" w-src w-src/vite.w.config.ts "$L/build-controls.log"
    python3 "$H/pm/clean.py" "$T";;
  chromium|webkit)
    e=$1
    node "$H/m11m/w1121/reduced-probe-lane.mjs" $e "$L/reduced-$e.json" .m10-tip pair,toggle,menurow,tab,trig,dock-vs,dock-vf,dock-ps light,dark reduce,no-preference > "$L/reduced-$e.log" 2>&1; echo "reduced $e rc=$?"
    node "$H/m11m/w1121/controls-probe.mjs" $e "$L/controls-$e.json" .m10-tip sel light reduce > "$L/controls-$e.log" 2>&1; echo "controls $e rc=$?";;
  clean)
    for d in slim-r4 slim-dist-r4 w-src w-dist; do [ -d "${T:?}/$d" ] && find "${T:?}/$d" -delete; done; echo cleaned;;
esac
