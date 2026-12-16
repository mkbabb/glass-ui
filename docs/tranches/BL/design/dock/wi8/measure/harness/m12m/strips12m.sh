#!/usr/bin/env bash
# strips12m.sh <out-dir>: MEASURE-12 part M, every strip of the one build: strips12m.py once per engine's invitation-page
# frames (each run draws both engines; only its own engine's files are kept), then the frames drawn listed in
# logs/m12m-strip-frames.txt. Run from anywhere; no browser.
set -eu; H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; O="$1"; B="$O/.two"; mkdir -p "$O"; : > ../logs/m12m-strip-frames.txt
cp ../logs/m10-strip-frames.txt "$O/.m10-frames"
for E in webkit chromium; do rm -rf "$B"; mkdir -p "$B"
  TOGGLE=today PLATE='m8-plate-m12m-q10*' NAMES="$H/../logs/m12m-names-1110.txt" PYTHONDONTWRITEBYTECODE=1 /opt/homebrew/bin/python3.14 m12m/strips12m.py ../logs/m12m-owner ../logs/m12m-q10-shots ../logs "$B" 01bbb68e7 ../logs/m12m-owner "../logs/m12m-owner/w-$E" | grep -vE '^wrote'
  cp "$B"/*."$E".png "$O/"; [ -f "$B/strip-q12-names-12.png" ] && cp "$B/strip-q12-names-12.png" "$O/"; cat ../logs/m10-strip-frames.txt >> ../logs/m12m-strip-frames.txt; done
sort -u -o ../logs/m12m-strip-frames.txt ../logs/m12m-strip-frames.txt; mv "$O/.m10-frames" ../logs/m10-strip-frames.txt; rm -rf "$B"; ls "$O" | wc -l
