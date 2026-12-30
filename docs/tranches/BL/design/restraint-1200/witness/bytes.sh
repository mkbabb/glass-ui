#!/bin/bash
# bytes.sh <dir>: every stylesheet under a build, in bytes and gzipped a file at a time
n=0; z=0; while IFS= read -r f; do n=$((n+$(wc -c < "$f"))); z=$((z+$(gzip -9c "$f" | wc -c))); done < <(find "$1" -name '*.css'); echo "$1 $n $z"
