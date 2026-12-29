#!/bin/bash
# pack.sh <name>: trees/t's dist packed as a site gets it, and the one-page apps' cure pointed at it.
source "$(dirname "$0")/env.sh"; P=$L/w/paths/trees; N=$1; cd "$T"
npm pack --ignore-scripts --silent --pack-destination "$P" > /dev/null; mv "$P"/mkbabb-glass-ui-*.tgz "$P/packed.tgz"
mkdir -p "$P/one/pkg/$N"; tar -xzf "$P/packed.tgz" -C "$P/one/pkg/$N"; ln -sfn "$N" "$P/one/pkg/cure"
for a in base cure; do if [ -d "$P/one/app-$a/node_modules/@mkbabb" ]; then ln -sfn "$P/one/pkg/$a/package" "$P/one/app-$a/node_modules/@mkbabb/glass-ui"; fi; done; ls -l "$P/packed.tgz"
