#!/usr/bin/env bash
# mkred.sh <tree> <rows-branch>: branch `red` = base source with every row's test files
# taken from <rows-branch>, so each row's tests read RED on the head's source.
source "$(dirname "$0")/lib.sh"
P="$TREES/$1"
FILES=(); for f in $(cat "$(dirname "$0")/rowfiles.txt"); do FILES+=("$f"); done
t "$P" checkout -q -f -B red base
t "$P" checkout "$2" -- "${FILES[@]}"
t "$P" commit -q -m "base source + every row's tests"
t "$P" log --oneline -1 | cat
t "$P" checkout -q -f base
