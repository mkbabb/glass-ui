#!/usr/bin/env bash
# lib.sh: sourced by the lane's run scripts, each run INSIDE a guarded run.
#   build <ref> <label>   check the tree out at <ref> (the tree's own git only), build the
#                         edge page into dist-edge-<label> (tools/vite.edge.config.ts)
#   serve <label> <port>  vite preview of dist-edge-<label> on 127.0.0.1:<port>; the pid in
#                         SERVE_PID, stopped by the caller's trap
#   spec <project> <port> <grep> <out>  the tree's own tests-visual/release-11-0-2.spec.ts
#                         (or $spec_file) by title under tests-visual/release-11-0-2.config.ts, one worker,
#                         no retries; the config's list output to <out>.txt, its JSON report (PI_REPORT) to <out>.json
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/edge493-1130
T=$D/trees/t
L=$D/logs
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }

build() {
  local ref="$1" label="$2"
  git -C "$T" checkout -q -f "$ref"
  git -C "$T" clean -fdq
  cp "$D/tools/vite.edge.config.ts" "$T/edge.config.ts"
  (cd "$T" && EDGE_OUT="dist-edge-$label" node node_modules/vite/bin/vite.js build --config edge.config.ts --logLevel warn) \
    > "$L/build.$label.log" 2>&1 || { echo "build $label failed"; tail -20 "$L/build.$label.log"; return 1; }
  # a page at "/" so the config's webServer finds the server up and reuses it
  echo '<!doctype html><title>edge build</title>' > "$T/dist-edge-$label/index.html"
  echo "$(date '+%F %T') built dist-edge-$label from $ref ($(git -C "$T" rev-parse --short HEAD))" | tee -a "$L/disk.log"
}

serve() {
  local label="$1" port="$2"
  (cd "$T" && EDGE_OUT="dist-edge-$label" exec node node_modules/vite/bin/vite.js preview --config edge.config.ts \
    --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.$port.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do
    curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/release-11-0-2/press-harness.html" && return 0
    sleep 0.5
  done
  echo "serve $label on $port did not come up"; return 1
}

spec() {
  local project="$1" port="$2" grep="$3" out="$4"
  (cd "$T" && GLASS_UI_DEMO_URL="http://127.0.0.1:$port" PI_REPORT="$out.json" \
    node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-0-2.config.ts \
    "${spec_file:-tests-visual/release-11-0-2.spec.ts}" -g "$grep" --project="$project" --workers=1 --retries=0) \
    > "$out.txt" 2>&1
  local rc=$?
  echo "-- $(basename "$out") rc=$rc: $(grep -E '[0-9]+ (passed|failed|skipped)' "$out.txt" | tr -s ' ' | tr '\n' ' ')"
  return 0
}
