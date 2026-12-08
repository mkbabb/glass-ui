#!/usr/bin/env bash
# critic round 1: sourced inside a guarded run. build <ref> <label>; serve <label> <port>; spec <project> <port> <out>
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/edge493-1130
T=$D/trees/c1
L=$D/logs/critic
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
G_TITLE="glass-border-floating colours the folded edge"
build() {
  local ref="$1" label="$2"
  git -C "$T" checkout -q -f "$ref"
  cp "$D/tools/vite.edge.config.ts" "$T/edge.config.ts"
  (cd "$T" && EDGE_OUT="dist-c-$label" node node_modules/vite/bin/vite.js build --config edge.config.ts --logLevel warn) > "$L/build.$label.log" 2>&1 || { echo "build $label failed"; tail -20 "$L/build.$label.log"; return 1; }
  echo '<!doctype html><title>edge build</title>' > "$T/dist-c-$label/index.html"
  echo "$(date '+%F %T') built dist-c-$label from $ref"
}
serve() {
  local label="$1" port="$2"
  (cd "$T" && EDGE_OUT="dist-c-$label" exec node node_modules/vite/bin/vite.js preview --config edge.config.ts --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/release-11-0-2/press-harness.html" && return 0; sleep 0.5; done
  echo "serve $label did not come up"; return 1
}
spec() {
  local project="$1" port="$2" out="$3"
  (cd "$T" && GLASS_UI_DEMO_URL="http://127.0.0.1:$port" PI_REPORT="$out.json" node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-0-2.config.ts tests-visual/release-11-0-2.spec.ts -g "$G_TITLE" --project="$project" --workers=1 --retries=0) > "$out.txt" 2>&1
  echo "-- $(basename "$out") rc=$?: $(grep -E '[0-9]+ (passed|failed|skipped)' "$out.txt" | tr -s ' ' | tr '\n' ' ')"
}
