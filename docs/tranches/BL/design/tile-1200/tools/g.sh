#!/bin/bash
# g.sh <pattern> [paths]: search the tree
p="$1"; shift; exec rg -n -g '!node_modules' -g '!package-lock.json' -e "$p" "${@:-.}"
