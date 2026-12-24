#!/bin/bash
# wk.sh <list>: under one WebKit lock, each line "<build> <script>" in turn
cd "$(dirname "$0")"
while read -r b s rest; do [ -z "$b" ] && continue; node $s.mjs --eng webkit --build $b $rest; done < "$1"
exit 0
