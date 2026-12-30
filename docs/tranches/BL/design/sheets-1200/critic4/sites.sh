#!/bin/bash
# Where a site brings a row into view, in files that also draw a Sheet or a Dialog, or hear a detent.
while read -r _ repo ref; do r=$HOME/Programming/$repo; [ -d "$r" ] || continue; echo "== $repo $ref $(git -C "$r" rev-parse --short "$ref" 2>/dev/null)"; git -C "$r" grep -nE 'scrollIntoView|scrollTo\(\{' "$ref" -- '*.vue' '*.ts' ':(exclude)*test*' ':(exclude)*spec*' ':(exclude)docs' 2>/dev/null | cut -c1-230 | head -25; done < ../witness/refs.txt
