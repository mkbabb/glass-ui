#!/bin/bash
# The demo's eager scripts and their bytes.
for d in "$@"; do echo "$d"; (cd "$d"; { grep -oE 'modulepreload"[^>]*href="[^"]+' index.html | sed 's/.*href="//'; grep -oE '<script type="module"[^>]*src="[^"]+' index.html | sed 's/.*src="//'; } | while read -r f; do printf '%s %s\n' "$(stat -f %z ".$f")" "$(basename "$f" | sed -E 's/-[A-Za-z0-9_-]{8}\.js//')"; done | sort -k2); done
