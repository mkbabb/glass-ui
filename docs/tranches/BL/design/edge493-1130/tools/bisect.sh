#!/usr/bin/env bash
# bisect.sh: part 1. Run INSIDE one guarded run. On each published tag, the edge page
# built over that tag's src and the tag's own edge test (`release-11-0-2.spec.ts`, title
# "glass-border-floating colours the folded edge"), Chromium (chromium-headless-new).
# Readings: logs/bisect.<tag>.txt and .json (the test's "edge" annotation holds every read).
# The builds of v11.1.4 and v11.2.2 are kept for part 3; the rest are deleted by
# tools/reclaim.sh once read.
set -uo pipefail
source "$(dirname "$0")/lib.sh"
PORT=5741
trap '[ -n "${SERVE_PID:-}" ] && kill "$SERVE_PID" 2>/dev/null' EXIT
for tag in ${TAGS:-v11.0.2 v11.1.0 v11.1.4 v11.2.0 v11.2.1 v11.2.2}; do
  build "$tag" "$tag" || continue
  serve "$tag" "$PORT" || { kill "$SERVE_PID" 2>/dev/null; continue; }
  spec chromium-headless-new "$PORT" "glass-border-floating colours the folded edge" "$L/bisect.$tag"
  kill "$SERVE_PID" 2>/dev/null; wait "$SERVE_PID" 2>/dev/null; SERVE_PID=
done
