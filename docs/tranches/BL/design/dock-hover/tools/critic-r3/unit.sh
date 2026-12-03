#!/usr/bin/env bash
# unit.sh <tree name> <label> <test file>...: copy the critic's unit files into a tree's dock tests, run them with
# Vitest (--maxWorkers=2), and remove the copies. Run under the guard. Logs to readings/critic-r3/unit-<label>.log.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
T="$H/trees/$1"; L="$2"; shift 2
[ -d "$T/tests/components/custom/dock" ] || { echo "no tree: $T" >&2; exit 2; }
copies=()
for f in "$@"; do cp "$f" "$T/tests/components/custom/dock/"; copies+=("tests/components/custom/dock/$(basename "$f")"); done
trap 'for c in "${copies[@]}"; do rm -f "$T/$c"; done' EXIT
cd "$T" && echo "tree: $T ($(git -C "$T" log --oneline -1 | cut -c1-70)); staged: $(git -C "$T" diff --cached --stat | tail -1)" && npx vitest run --maxWorkers=2 "${copies[@]}"
