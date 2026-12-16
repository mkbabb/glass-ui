#!/usr/bin/env bash
# b1.sh <engine> [steps]: MEASURE-12 part S, S1's cells on S1's build (.s12-tree, built by m12/build12.sh), one browser
# at a time, run INSIDE one guarded run (Chromium: the browser pool; WebKit: --exclusive webkit, 2287). Steps (default
# all): ends (the invitation-form phone, desktop and site cells, RU-281, RU-309, RU-310, RU-289; v11.2.2 beside), left
# (the pointer cell, RU-281), spec (`:1319` and ro-loop, RU-280, RU-281), demo (p5-many-lift-fine for RU-309 and
# p3-seat-long-coarse for RU-286's leg, judged by m12/read12.mjs and m12/judge12.mjs; w-pwords, RU-282), press
# (RU-287's glide and RU-288's menu scenes). Logs logs/s12/s1-<step>.<engine>.*; rows rows/s12-s1.<engine>/.
set -u
E="$1"; shift; STEPS="${*:-ends left spec demo press}"
H="${S12_H:-}"; [ -n "$H" ] || H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/s12"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
T="${S12_TREE:-$W/.s12-tree}"; LAB="${S12_LAB:-s1}"; cd "$H"
has() { case " $STEPS " in *" $1 "*) return 0;; esac; return 1; }
st() { echo "== $(date '+%F %T') $LAB $1 $E load $(sysctl -n vm.loadavg)" | tee -a "$L/q.log"; }
SC() { for d in scenarios-m12 scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; }
P() { node m12/probe12.mjs "$W" dock-wi8 "$(SC "$1")" --port 5592 --engine "$E" --out "$2" --no-strip 2>&1 | cut -c1-140; }
export -f SC P; export E W H
if has ends; then st ends; node m12/ends12.mjs "$E" "$LAB=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122" "$L/$LAB-ends.$E.json" "form=phone,capn=2,scheme=light,dpr=1|form=phone,capn=4,scheme=light,dpr=1|form=long,scheme=light,dpr=1,width=1000|form=long,scheme=light,dpr=1,width=1024|form=site,scheme=light,dpr=1,width=390|form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440" > "$L/$LAB-ends.$E.txt" 2>&1; fi
if has left; then st left; node m12/leftover12.mjs "$E" "$LAB=$T/wdist-tip" "$L/$LAB-leftover.$E.json" > "$L/$LAB-leftover.$E.txt" 2>&1; fi
if has spec; then st spec; if [ "$E" = webkit ]; then C1=webkit-2287.config.ts; C2=ro-loop.config.ts; else C1=playwright.config.ts; C2=playwright.config.ts; fi
  { TREE="$T" bash m12/spec12.sh "$LAB" 5601 "$E" l1-1319 "$C1" release-10-1-5.spec.ts "l1 a cap lifted under a run scrolled"
    RO_LOOP_WEBKIT=1 TREE="$T" bash m12/spec12.sh "$LAB" 5601 "$E" ro-loop "$C2" ro-loop.spec.ts; } > "$L/$LAB-spec.$E.txt" 2>&1; fi
if has demo; then st demo; rm -rf "$H/../rows/s12-$LAB.$E"
  bash m12/serve12.sh "$T" dist-tip 5592 -- bash -c "P p5-many-lift-fine ../rows/s12-$LAB.$E; for k in 1 2; do P p3-seat-long-coarse ../rows/s12-$LAB.$E/take\$k; done; node m12/pwords12.mjs 5592 $LAB $L/$LAB-pwords.$E.json --engine $E" > "$L/$LAB-demo.$E.txt" 2>&1
  { node m12/read12.mjs $(ls "$H/../rows/s12-$LAB.$E"/p5-many-lift-fine*); node m12/judge12.mjs $(ls "$H/../rows/s12-$LAB.$E"/take*/p3-seat-long-coarse*); } >> "$L/$LAB-demo.$E.txt" 2>&1; fi
if has press; then st press; node m12/press12.mjs "$E" "$LAB=$T/wdist-tip" "$L/$LAB-press.$E.json" --takes 8 > "$L/$LAB-press.$E.txt" 2>&1; fi
echo "== $(date '+%F %T') $LAB b1 $E done" | tee -a "$L/q.log"
