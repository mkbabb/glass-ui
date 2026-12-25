#!/usr/bin/env bash
# census15.sh: MEASURE-15 part M, m14/census14.sh at the day's refs. MEASURE-14 part H.5 (RU-398 as amended C13-2; RU-424). Read only, no build: at every site's ref in
# census-q26-12.md's table, and at each repository's newest committed branch tip where it is newer (its current ref),
# `git grep` for (1) `data-capsule` in code AND tests (no test exclusion: a site's own tests count as use, C13-2), and
# (2) every file that names `DockOutlet`, with each `DockCrossfade` or `DockLayerGroup` in the same file printed with its
# line, so a crossfade or layer group placed inside an outlet shows. The three sites with no commit (gregg, the tracker,
# scaena) are read with `grep -rn` on their working trees' source. Nothing in any site is changed.
P=~/Programming
row() { # repo ref...
  local repo="$1"; shift
  for ref in "$@"; do
    git -C "$repo" cat-file -e "$ref^{commit}" 2>/dev/null || { echo "  $ref: not in the repository"; continue; }
    local d; d=$(git -C "$repo" log -1 --format='%h %cs' "$ref")
    local cap; cap=$(git -C "$repo" grep -n -I 'data-capsule' "$ref" -- ':!**/node_modules/**' ':!**/dist/**' ':!**/*.map' ':!**/package-lock.json' ':!**/www/glass/chunks/**' ':!**/tranches/**' ':!**/archive/**' 2>/dev/null | cut -c1-200)
    local out; out=$(git -C "$repo" grep -l -I -E '\bDockOutlet\b' "$ref" -- ':!**/node_modules/**' ':!**/dist/**' ':!**/*.map' ':!**/*.md' ':!**/tranches/**' 2>/dev/null)
    echo "  $ref ($d): data-capsule $( [ -z "$cap" ] && echo none || echo "$(echo "$cap" | wc -l | tr -d ' ') hit(s)")"
    [ -n "$cap" ] && echo "$cap" | sed 's/^/      /'
    if [ -n "$out" ]; then echo "    files naming DockOutlet:"; for f in $out; do f2="${f#*:}"; echo "      $f2"; git -C "$repo" grep -n -E '\bDockCrossfade\b|\bDockLayerGroup\b|<DockOutlet|</DockOutlet' "$ref" -- "$f2" 2>/dev/null | sed 's/^/        /' | cut -c1-200; done; else echo "    no file names DockOutlet"; fi
  done
}
newest() { git -C "$1" for-each-ref --sort=-committerdate --format='%(refname:short)' refs/heads refs/remotes 2>/dev/null | grep -v HEAD | head -1; }
site() { local name="$1" repo="$2"; shift 2; echo "== $name ($repo)"; local n; n=$(newest "$repo"); row "$repo" "$@" $( [ -n "$n" ] && echo "$n" ); }
site atlas $P/atlas u/o95-r12-atlas origin/master
site sci-report $P/sci-report u/school-grades-sci u/o95-r12-sci
site "Home Assistant" $P/hassio-config HEAD hassos/master design/real-card
site value.js $P/value.js origin/master
site keyframes.js $P/keyframes.js origin/master
site fourier $P/fourier-analysis origin/master origin/f62g
site daraksha $P/daraksha origin/master
site gaggle $P/gaggle site-r-w6 tranche-c
site slides $P/slides origin/main npig
site wedding $P/wedding refine gallery-paper-1219 notes-1223
site speedtest $P/speedtest origin/master glass-10.1
site parkway $P/parkway npig/v3
site reddit $P/reddit main
site k12cyber $P/k12cyber main
for wt in "gregg:$P/gregg/src" "the tracker:$HOME/Documents/wedding-venue-scout/dashboard/src" "scaena:$P/scaena/apps/web/src"; do
  n="${wt%%:*}"; d="${wt#*:}"; echo "== $n (working tree $d)"
  [ -d "$d" ] || { echo "  missing"; continue; }
  c=$(grep -rn --include='*.vue' --include='*.ts' --include='*.tsx' --include='*.js' --include='*.css' 'data-capsule' "$d" 2>/dev/null | cut -c1-200)
  echo "  data-capsule $( [ -z "$c" ] && echo none || echo "$c")"
  o=$(grep -rln --include='*.vue' --include='*.ts' -E '\bDockOutlet\b' "$d" 2>/dev/null); [ -n "$o" ] && echo "  files naming DockOutlet: $o" || echo "  no file names DockOutlet"
done
