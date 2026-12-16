#!/usr/bin/env bash
# lib.sh: sourced by the lane's run scripts, each run INSIDE a guarded run.
#   build <ref> <label>   check the tree out at <ref> (the tree's own git only, after the
#                         path is checked; "-" builds the working tree as it stands, the
#                         row applied), copy the harness in, build into dist-<label>;
#                         MIX_NODE_ENV=development keeps a site's development warnings
#   serve <label> <port>  vite preview of dist-<label> on 127.0.0.1:<port>; SERVE_PID is
#                         stopped by the caller's trap
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/t
L=$D/logs
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }

build() {
  local ref="$1" label="$2"
  [ -d "$T/.git" ] || return 1
  [ "$ref" = "-" ] || git -C "$T" checkout -q -f "$ref"
  mkdir -p "$T/tests-visual/mix-crash"
  cp "$D/tools/harness/mix-harness.html" "$D/tools/harness/mix-harness.ts" "$T/tests-visual/mix-crash/"
  cp "$D/tools/vite.mix.config.ts" "$T/mix.config.ts"
  (cd "$T" && NODE_ENV="${MIX_NODE_ENV:-production}" MIX_OUT="dist-$label" node node_modules/vite/bin/vite.js build --config mix.config.ts --logLevel warn) \
    > "$L/build.$label.log" 2>&1 || { echo "build $label failed"; tail -20 "$L/build.$label.log"; return 1; }
  echo '<!doctype html><title>mix build</title>' > "$T/dist-$label/index.html"
  echo "$(date '+%F %T') built dist-$label from $ref ($(git -C "$T" rev-parse --short HEAD)), $(du -sh "$T/dist-$label" | cut -f1)" | tee -a "$L/disk.log"
}

serve() {
  local label="$1" port="$2"
  (cd "$T" && MIX_OUT="dist-$label" exec node node_modules/vite/bin/vite.js preview --config mix.config.ts \
    --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.$port.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do
    curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/mix-crash/mix-harness.html" && return 0
    sleep 0.5
  done
  echo "serve $label on $port did not come up"; return 1
}
