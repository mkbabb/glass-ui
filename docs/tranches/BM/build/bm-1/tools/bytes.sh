#!/usr/bin/env bash
# Builds the library in the tree (base: the cure's src diff reversed inside the guarded run,
# then re-applied) and writes each built file's gzip -9 size, its hash stripped from the
# name, to readings/bytes/<side>.tsv. Usage: bytes.sh base|cure
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
side=$1
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
out=$L/readings/bytes
mkdir -p "$out" "$L/work"
inner='set -e; cd "$T"; if [ "$side" = base ]; then git -C "$T" diff -- src > "$L/work/src.diff"; [ -s "$L/work/src.diff" ] && git -C "$T" apply -R "$L/work/src.diff"; trap "git -C \"$T\" apply \"$L/work/src.diff\"" EXIT; fi; npx vite build >/dev/null 2>&1; cd dist; find . -type f \( -name "*.js" -o -name "*.css" \) | sort | while read -r f; do printf "%s\t%s\n" "$(echo "$f" | sed -E "s/-[A-Za-z0-9_-]{8}\.(js|css)$/.\1/")" "$(gzip -9 -c "$f" | wc -c | tr -d " ")"; done > "$out/$side.tsv"'
cd "$T" && ~/.claude/guard/guarded --timeout 30 -- env T="$T" L="$L" side="$side" out="$out" bash -c "$inner" > "$out/build-$side.log" 2>&1 || true
tail -2 "$out/build-$side.log"; wc -l < "$out/$side.tsv"
