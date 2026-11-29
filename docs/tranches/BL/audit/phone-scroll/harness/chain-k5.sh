#!/usr/bin/env bash
# chain-k5.sh <engine> <lane...>: the round-5 critic's lanes of critic-r5.mjs, one after
# another (one browser at a time), on both trees. Under the guard.
cd "$(dirname "$0")"
E="$1"; shift
for lane in "$@"; do ./batch-k5.sh "$E" critic-r5.mjs "$lane"; done
