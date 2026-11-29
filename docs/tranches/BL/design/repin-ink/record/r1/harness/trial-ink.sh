#!/usr/bin/env bash
# trial-ink.sh <base-url> <engine> <out.jsonl>: the ink probe under each trial rule, one
# guarded run a trial, one after another.
set -uo pipefail
URL="$1"; ENGINE="$2"; OUT="$3"
HERE="$(cd "$(dirname "$0")" && pwd)"
PAGES="dark,light,spec,default,stripes,black,white"
run() { INK_CSS="$2" ~/.claude/guard/guarded --timeout 15 -- node "$HERE/probe-ink.mjs" "$URL" "$ENGINE" "$1" "$PAGES" >> "$OUT"; }
run strong '[data-plate="firm"]{--muted-foreground:var(--on-glass-muted-strong)}'
run strong+lvl20 '[data-plate="firm"]{--muted-foreground:var(--on-glass-muted-strong)} :root:not(.dark) [data-plate="firm"]{--glass-level:0.2}'
run strong+lvl15 '[data-plate="firm"]{--muted-foreground:var(--on-glass-muted-strong)} :root:not(.dark) [data-plate="firm"]{--glass-level:0.15}'
run lvl15 ':root:not(.dark) [data-plate="firm"]{--glass-level:0.15}'
run mix50 '[data-plate="firm"]{--muted-foreground:color-mix(in oklab, var(--foreground) 50%, var(--on-glass-muted-strong))}'
