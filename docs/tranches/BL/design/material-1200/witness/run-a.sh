#!/bin/bash
# run-a.sh [cure|ahead]: the lens finder over every page of one built demo, and its plant. A refusal goes to a file of its own.
L=${1:-cure}; W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$W/trees/t; G=~/.claude/guard/guarded; D=$W/witness/lens-$L; R=$W/readings
mkdir -p "$D/a/b" && cp "$T/scripts/perf/lenses.mjs" "$T/scripts/perf/demo.mjs" "$D/a/b/" && ln -sfn "../demo/$L" "$D/dist-demo" && ln -sfn "$T/node_modules" "$D/node_modules" && cd "$D" || exit 1
P=""; [ "$L" = cure ] || P="$L-"
go() { "$G" --timeout 60 -- node a/b/lenses.mjs chromium "${@:2}" > "$R/$1.new" 2>&1; x=$?; echo "exit $x" >> "$R/$1.new"; if grep -q "guarded. REFUSED" "$R/$1.new"; then mv "$R/$1.new" "$R/$1-refused.log"; else mv "$R/$1.new" "$R/$1.log"; fi; }
ROUTES=/ go "${P}lenses-plant" --plant
go "${P}lenses-chromium"
