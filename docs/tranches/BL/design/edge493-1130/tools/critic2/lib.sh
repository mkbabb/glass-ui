#!/usr/bin/env bash
# critic round 2: sourced INSIDE a guarded run. build <ref> <label>; serve <label> <port>;
# spec <project> <port> <grep> <out> (the tree's checked-out spec, by title, under
# tests-visual/release-11-0-2.config.ts, one worker, no retries).
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/edge493-1130
T=$D/trees/c1
L=$D/logs/critic2
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
EDGE="glass-border-floating colours the folded edge"
KNOBS="dock-plate-expanded-border and --dock-plate-collapsed-border still colour"
build() {
  local ref="$1" label="$2"
  git -C "$T" checkout -q -f "$ref"
  cp "$D/tools/vite.edge.config.ts" "$T/edge.config.ts"
  (cd "$T" && EDGE_OUT="dist-c-$label" node node_modules/vite/bin/vite.js build --config edge.config.ts --logLevel warn) > "$L/build.$label.log" 2>&1 \
    || { echo "build $label failed"; tail -20 "$L/build.$label.log"; return 1; }
  echo '<!doctype html><title>edge build</title>' > "$T/dist-c-$label/index.html"
  echo "$(date '+%F %T') built dist-c-$label from $ref ($(git -C "$T" rev-parse --short HEAD))"
}
serve() {
  local label="$1" port="$2"
  (cd "$T" && EDGE_OUT="dist-c-$label" exec node node_modules/vite/bin/vite.js preview --config edge.config.ts --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/release-11-0-2/press-harness.html" && return 0; sleep 0.5; done
  echo "serve $label did not come up"; return 1
}
spec() {
  local project="$1" origin="$2" grep="$3" out="$4"
  (cd "$T" && GLASS_UI_DEMO_URL="$origin" PI_REPORT="$out.json" node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-0-2.config.ts tests-visual/release-11-0-2.spec.ts -g "$grep" --project="$project" --workers=1 --retries=0) > "$out.txt" 2>&1
  local rc=$?
  echo "-- $(basename "$out") rc=$rc: $(grep -E '[0-9]+ (passed|failed|skipped|did not run)' "$out.txt" | tr -s ' ' | tr '\n' ' ') $(grep -m1 -oE '(literal|mix)[^:]*, (live|held|static) dock[^:]*: [0-9.,e-]+ against [0-9.,e-]+' "$out.txt")"
}
