#!/bin/bash
# Packs trees/t as trees/packed.tgz and points the one-page apps' cure at it. pack.sh <name of this package>
set -e; T="$(cd "$(dirname "$0")/../trees" && pwd)"; N="$1"
(cd "$T/t" && npm pack --ignore-scripts --silent --pack-destination "$T" > /dev/null); mv "$T"/mkbabb-glass-ui-*.tgz "$T/packed.tgz"
mkdir -p "$T/one/pkg/$N"; tar -xzf "$T/packed.tgz" -C "$T/one/pkg/$N"; ln -sfn "$T/one/pkg/$N/package" "$T/one/app-cure/node_modules/@mkbabb/glass-ui"; ls -l "$T/packed.tgz"
