#!/usr/bin/env bash
# xfd15.sh <out-prefix> <n> <tree-a>:<dist> [<tree-b>:<dist>]: H.3 (RU-442). Inside a guarded run: serves each build and takes
# p3-swap-xf-dark n times on each, alternating, by m14/probe14.mjs; the rows go to rows/m15/<out-prefix>-{a,b}-<k>/.
set -u; H="$(cd "$(dirname "$0")/.." && pwd)"; O="$1"; N="$2"; A="$3"; B="${4:-}"; P="${XFD_PORT:-4731}"; cd "$H"
S="${XFD_SCEN:-scenarios-m12/p3-swap-xf-dark.json}"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
if [ -n "$B" ] && [ -z "${XFD_IN:-}" ]; then XFD_IN=1 exec bash m12/serve12.sh "${A%:*}" "${A##*:}" "$P" -- bash m12/serve12.sh "${B%:*}" "${B##*:}" $((P + 1)) -- env XFD_IN=1 bash m15/xfd15.sh "$@"; fi
if [ -z "${XFD_IN:-}" ]; then exec bash m12/serve12.sh "${A%:*}" "${A##*:}" "$P" -- env XFD_IN=1 bash m15/xfd15.sh "$@"; fi
rc=0; for k in $(seq 1 "$N"); do for x in a ${B:+b}; do for s in $S; do node m14/probe14.mjs "$W" dock-wi8 "$s" --port $([ $x = a ] && echo "$P" || echo $((P + 1))) --engine "${XFD_ENGINE:-chromium}" --out "../rows/m15/$O-$x-$k" --no-strip 2>&1 | cut -c1-200 || rc=1; done; done; done; exit $rc
