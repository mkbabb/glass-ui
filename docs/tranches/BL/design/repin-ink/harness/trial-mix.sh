#!/usr/bin/env bash
# trial-mix.sh <base-url> <engine> <out.jsonl>: the firm plate's muted ink as a mix of the
# foreground into the strong on-glass rung, at several shares per scheme.
set -uo pipefail
URL="$1"; ENGINE="$2"; OUT="$3"
HERE="$(cd "$(dirname "$0")" && pwd)"
PAGES="dark,light,spec,stripes,black,white"
mix() { echo "color-mix(in oklab, var(--foreground) $1%, var(--on-glass-muted-strong))"; }
run() { INK_CSS="[data-plate=\"firm\"]{--muted-foreground:$(mix $2)}" ~/.claude/guard/guarded --timeout 15 -- node "$HERE/probe-ink.mjs" "$URL" "$ENGINE" "mix$2" "$PAGES" "$3" >> "$OUT"; }
run 30 30 light
run 40 40 light
run 45 45 light
run 15 15 dark
run 25 25 dark
