#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part>...: the round-2 browser reads, each part its own
# guarded run (WebKit with --exclusive webkit), one after another, to readings/r2/.
#   <tree>-<scheme>  the eight cells (sweep, d4800, rest, focus, escape, outside, kbreturn,
#                    clickleave) with full motion and Reduce Motion, plus panel in light
#   minute-<tree>    d60000 (a minute inside), light, full motion
#   focus-<tree>     sweep, focus, kbreturn and clickleave, light and dark, full and reduce
# <tree> is r2 (the cure) or r2b0 (the base).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E="$1"; shift
G=(~/.claude/guard/guarded --timeout 30 --)
[ "$E" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 30 --)
for P in "$@"; do
    case "$P" in
    minute-*) T=${P#minute-}; ARGS=("$L/trees/$T" d60000 light full) ;;
    focus-*)  T=${P#focus-}; ARGS=("$L/trees/$T" sweep,focus,kbreturn,clickleave light,dark full,reduce) ;;
    *-light)  T=${P%-light}; ARGS=("$L/trees/$T" sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave,panel light full,reduce) ;;
    *-dark)   T=${P%-dark}; ARGS=("$L/trees/$T" sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave dark full,reduce) ;;
    *) echo "unknown part $P"; exit 2 ;;
    esac
    echo "== $E $P $(date '+%H:%M:%S')"
    "${G[@]}" node "$L/tools/r2/probe.mjs" "$E" "$L/readings/r2/$E-$P.json" "${ARGS[@]}" > "$L/readings/r2/$E-$P.log" 2>&1
    echo "rc=$? $(date '+%H:%M:%S')"
    grep -E 'REFUSED|stopped|killed' "$L/readings/r2/$E-$P.log" | head -3
done
