#!/usr/bin/env bash
# Writes tools/sites.tsv: each site's repo and the refs this census reads (read-only: rev-parse and log only).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12
P=/Users/mkbabb/Programming
specs=(
  "atlas atlas u/o65-maps-atlas"
  "atlas atlas u/o68-figs-atlas"
  "atlas atlas u/rc4-atlas"
  "atlas atlas u/lv-atlas"
  "sci sci-report u/p3-sci"
  "sci sci-report u/o68-int1-sci"
  "sci sci-report u/o68-mapdata-sci"
  "sci sci-report u/o68-figs-sci"
  "hassio hassio-config apx/home-away-r5"
  "hassio hassio-config master"
  "hassio hassio-config apx/ui-r16"
  "valuejs value.js origin/master"
  "valuejs value.js val-431"
  "keyframes keyframes.js origin/master"
  "keyframes keyframes.js kf662"
  "fourier fourier-analysis origin/master"
  "fourier fourier-analysis f62g"
  "daraksha daraksha origin/master"
  "daraksha daraksha ship-1204"
  "gaggle gaggle site-r-w6"
  "gaggle gaggle tranche-c"
  "slides slides npig"
  "wedding wedding text-1205"
  "wedding wedding refine"
  "wedding wedding master"
  "speedtest speedtest glass-10.1"
  "dns dns-analysis origin/master"
)
{
  printf 'site\trepo\tref\tsha\tdate\tglass\n'
  for spec in "${specs[@]}"; do
    read -r site repo ref <<<"$spec"
    sha=$(git -C "$P/$repo" log -1 --format=%h "$ref")
    date=$(git -C "$P/$repo" log -1 --format=%cd --date=format:'%Y-%m-%d %H:%M' "$ref")
    pin=$(git -C "$P/$repo" grep -h -o -P '"@mkbabb/glass-ui":\s*"[^"]+"' "$ref" -- 'package.json' '*/package.json' ':(exclude)*node_modules*' 2>/dev/null | head -1 | sed 's/.*: *//; s/"//g' || true)
    printf '%s\t%s\t%s\t%s\t%s\t%s\n' "$site" "$P/$repo" "$ref" "$sha" "$date" "${pin:-none}"
  done
} > "$D/tools/sites.tsv"
column -t -s$'\t' "$D/tools/sites.tsv"
