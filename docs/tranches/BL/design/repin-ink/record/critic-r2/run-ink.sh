#!/usr/bin/env bash
# run-ink.sh <dist> <engine> <label> <out.jsonl>: the plate cells over every page, then the
# free and wide menus over four.
set -uo pipefail
cd "$(dirname "$0")"
node ink.mjs "$1" "$2" "$3" select,menu > "$4"
node ink.mjs "$1" "$2" "$3" menu-free,menu-wide dark,light,black,white >> "$4"
