#!/bin/bash
# wk.sh <list>: under one WebKit lock, each line of the list, "<build> <script> [args]", in turn. Waits out a build in progress.
cd "$(dirname "$0")"
while read -r b s rest; do
  [ -z "$b" ] && continue
  for i in $(seq 90); do [ -e ../trees/.building ] || break; sleep 2; done
  if [ "$s" = control ]; then node control.mjs webkit; else node $s.mjs --eng webkit --build $b $rest; fi
done < "$1"
