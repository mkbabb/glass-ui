#!/usr/bin/env bash
# mktrees.sh: archives release/11.1.2 and release/11.2.0 (without docs/) into
# trees/critic-r3-h4 and trees/critic-r3-rc3, each its own git root on branch base,
# node_modules a symlink to the main checkout's.
source "$(dirname "$0")/lib.sh"
mk() {
    local ref="$1" name="$2"
    local P="$TREES/$name"
    [ -e "$P" ] && { echo "exists: $P" >&2; return 9; }
    mkdir -p "$P"
    git -C "$REL" archive --format=tar "$ref" -- . ':(exclude)docs' | tar -x -C "$P"
    ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$P/node_modules"
    git -C "$P" init -q -b base
    [ "$(git -C "$P" rev-parse --show-toplevel)" = "$P" ] || { echo "not own root: $P" >&2; return 9; }
    printf 'node_modules\n.vite-cache\n.cr-vite.config.ts\n' >> "$P/.git/info/exclude"
    t "$P" add -A
    t "$P" commit -q -m "archive of $ref ($(git -C "$REL" rev-parse --short "$ref"))"
    echo "$name: $(git -C "$REL" rev-parse --short "$ref") -> $(t "$P" rev-parse --short HEAD)"
}
mk release/11.1.2 critic-r3-h4
mk release/11.2.0 critic-r3-rc3
