#!/usr/bin/env bash
# lib.sh: sourced by the lane's run scripts, each run INSIDE a guarded run.
#   state <patch>...     put the tree at v11.3.0 plus the named patches, in order: the
#                        patches the state file lists are reversed first (the tree's own
#                        git only, after the path is checked), then the new ones applied
#   build <label>        copy the harness in, build the tree as it stands into dist-<label>
#   serve <label> <port> vite preview of dist-<label> on 127.0.0.1:<port>; SERVE_PID is
#                        stopped by the caller's trap
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/t
L=$D/logs
S=$T/.git/wcag-state
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }

state() {
  [ -d "$T/.git" ] || return 1
  if [ -s "$S" ]; then
    tac "$S" | while read -r p; do git -C "$T" apply -R "$p"; done
  fi
  : > "$S"
  for p in "$@"; do git -C "$T" apply "$p"; echo "$p" >> "$S"; done
  echo "$(date '+%F %T') state: v11.3.0${*:+ + }$*" >> "$L/runs.log"
}

build() {
  local label="$1"
  [ -d "$T/.git" ] || return 1
  mkdir -p "$T/tests-visual/wcag"
  cp "$D/tools/harness/wcag-harness.html" "$D/tools/harness/wcag-harness.ts" "$D/tools/harness/wedding-admin.css" "$D/tools/harness/atlas-sheet.css" "$T/tests-visual/wcag/"
  cp "$D/tools/vite.wcag.config.ts" "$T/wcag.config.ts"
  (cd "$T" && WCAG_OUT="dist-$label" node node_modules/vite/bin/vite.js build --config wcag.config.ts --logLevel warn) \
    > "$L/build.$label.log" 2>&1 || { echo "build $label failed"; tail -20 "$L/build.$label.log"; return 1; }
  echo "$(date '+%F %T') built dist-$label ($(cat "$S" | xargs -n1 basename 2>/dev/null | tr '\n' ' ')), $(du -sh "$T/dist-$label" | cut -f1)" | tee -a "$L/runs.log"
}

serve() {
  local label="$1" port="$2"
  (cd "$T" && WCAG_OUT="dist-$label" exec node node_modules/vite/bin/vite.js preview --config wcag.config.ts \
    --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.$port.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do
    curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/wcag/wcag-harness.html" && return 0
    sleep 0.5
  done
  echo "serve $label on $port did not come up"; return 1
}
