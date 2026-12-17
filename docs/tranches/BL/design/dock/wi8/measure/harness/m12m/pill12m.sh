#!/usr/bin/env bash
# pill12m.sh build | run <engine> | clean: MEASURE-12 part M, the pill's corners. The default shape is rounded on this
# tip (S4), so no cell of the corner run and no curve plant meets a round end: RU-213's sentence (RU-272) and RU-273's
# and RU-91's plants are read on builds with the default put back to pill (diag-pill, one line), each plant beside it:
#   diag-pill                      corner12m's cells (want: min(--radius-dock, half the cross) on one line, the one-row
#                                  corner on more), read12's curve and judge12's corner on the probes
#   diag-pill + ru213-cross        the line sentence out: corner12m's cells
#   diag-pill + s12-facesunset     RU-272: the faces not registered at mount: corner12m's cells
#   diag-pill + s12-crossbefore    RU-270: the corner read through the cross before: judge12's corner on the swap probes
#   diag-pill + ru273-squarefill   every seat a filled square; + g2-curve, `--radius-dock` back on the root: the curve
# `run` is inside the caller's guarded run. Logs: logs/m12m-pillcorner.<engine>.txt, rows/m12m-pill*/.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
PL="ru213-cross s12-facesunset s12-crossbefore ru273-squarefill g2-curve"; cd "$H"
case "$1" in
  build) bash m12m/build12m.sh diag-pill demo,hpages || exit 2; for p in $PL; do bash m12m/build12m.sh "diag-pill+$p" demo || exit 2; done;;
  run) E="$2"; O="$L/m12m-pillcorner.$E.txt"; : > "$O.part"
    probe() { local d="$1" o="$2"; shift 2; mkdir -p "../rows/$o"; for c in "$@"; do for s in scenarios-m12/$c.json; do node m12/probe12.mjs $W dock-wi8 $s --port 5592 --engine "$E" --out "../rows/$o" --no-strip; done; done >> "$O.part.log" 2>&1; { echo "## $d: read12"; node m12/read12.mjs ../rows/$o/*.$E.*.rows.json* | grep -E '^p[0-9]' ; echo "## $d: judge12's corner"; node m12/judge12.mjs ../rows/$o/*swap*.$E.*.rows.json* 2>/dev/null | grep -iE 'corner|segments|pass|FAIL' | cut -c1-400; } >> "$O.part" 2>&1; }
    export -f probe; export W E O H L
    echo "## diag-pill: corner12m" >> "$O.part"
    bash m11/serve11.sh dist-diag-pill 5592 -- bash -c 'bash m12/hserve12.sh "$0" hdist-diag-pill 5596 -- node m12m/corner12m.mjs 5592 5596 m12m-pill --engine "$1" >> "$2" 2>&1; probe diag-pill m12m-pill p3-fold-flow-coarse p3-fold-seat-coarse p3-swap-color-coarse p9-tall-fine p3-fold-flow-fine p3-swap-xf-fine p3-swap-xf-coarse p3-swap-return-15' "$T" "$E" "$O.part"
    echo "## diag-pill + ru213-cross: corner12m" >> "$O.part"
    bash m11/serve11.sh dist-diag-pill_ru213-cross 5592 -- bash -c 'bash m12/hserve12.sh "$0" hdist-diag-pill 5596 -- node m12m/corner12m.mjs 5592 5596 m12m-pill-ru213 --engine "$1" >> "$2" 2>&1' "$T" "$E" "$O.part"
    echo "## diag-pill + s12-facesunset: corner12m" >> "$O.part"
    bash m11/serve11.sh dist-diag-pill_s12-facesunset 5592 -- bash -c 'bash m12/hserve12.sh "$0" hdist-diag-pill 5596 -- node m12m/corner12m.mjs 5592 5596 m12m-pill-faces --engine "$1" >> "$2" 2>&1' "$T" "$E" "$O.part"
    bash m11/serve11.sh dist-diag-pill_s12-crossbefore 5592 -- bash -c 'probe diag-pill+s12-crossbefore m12m-pill-cross p3-swap-xf-fine p3-swap-xf-coarse p3-swap-return-15'
    bash m11/serve11.sh dist-diag-pill_ru273-squarefill 5592 -- bash -c 'probe diag-pill+ru273-squarefill m12m-pill-squarefill p3-fold-flow-coarse p3-fold-seat-coarse p3-swap-color-coarse'
    bash m11/serve11.sh dist-diag-pill_g2-curve 5592 -- bash -c 'probe diag-pill+g2-curve m12m-pill-g2curve p9-tall-fine p3-fold-flow-fine'
    mv "$O.part" "$O";;
  clean) rm -rf "$T"/dist-diag-pill* "$T"/hdist-diag-pill && echo "$(date '+%F %T') removed $T/dist-diag-pill*, hdist-diag-pill (read)" >> "$L/m12-disk.log";;
esac
