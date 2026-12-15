#!/usr/bin/env bash
# h4spec.sh <engine>: MEASURE-12 part H.4 (RU-280, RU-281): `:1319` (l1, the cap lifted under a scrolled run) and
# ro-loop (O-360a's four crossings) on three builds of the harness pages: the tip (S1's form, the root shrunk to the
# window and its parent observed), the parent observation out alone (RU-280), and form (i) prototyped with the odd count
# on every pointer (RU-281, RU-310). Run inside ONE guarded run (WebKit: `--exclusive webkit`).
H="$(cd "$(dirname "$0")/.." && pwd)"; E="$1"
if [ "$E" = webkit ]; then C1=webkit-2287.config.ts; C2=ro-loop.config.ts; else C1=playwright.config.ts; C2=playwright.config.ts; fi
for lab in tip ru280-noparent proto-shed_ru310-odd; do
  bash "$H/m12/spec12.sh" "$lab" 5601 "$E" l1-1319 "$C1" release-10-1-5.spec.ts "l1 a cap lifted under a run scrolled"
  bash "$H/m12/spec12.sh" "$lab" 5601 "$E" ro-loop "$C2" ro-loop.spec.ts
done
