#!/bin/bash
cd $(dirname $0)
ONLY=sites TAG=-sites node masks.mjs cure > readings/masks-cure-chromium.log 2>&1; a=$?
node marks.mjs cure > readings/marks-cure-chromium.log 2>&1; b=$?
echo "$a $b"
