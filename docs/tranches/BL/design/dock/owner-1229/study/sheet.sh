#!/bin/bash
# sheet.sh <name> <scheme> <page...> : the states rest, open, hover, press, focus side by side, a page a row.
cd "$(dirname "$0")/shots"; n=$1; s=$2; shift 2; rows=()
for p in "$@"; do c=(); for k in rest open hover press focus; do f=$n-$p-$s-$k.png; [ -f "$f" ] && c+=( \( "$f" -resize 380x190 -gravity center -background '#777' -extent 390x200 \) ) || c+=( \( -size 390x200 xc:'#777' \) ); done; magick "${c[@]}" +append "/tmp/sh-$$-$p.png"; rows+=("/tmp/sh-$$-$p.png"); done
magick "${rows[@]}" -append -resize 1200x "../sheet-$n-$s.png"; for r in "${rows[@]}"; do unlink "$r"; done
