#!/bin/bash
cd $(dirname $0)
node attack.mjs cure webkit > readings/attack-cure-webkit.log 2>&1; a=$?
ONLY=sites TAG=-sites node masks.mjs cure webkit > readings/masks-cure-webkit.log 2>&1; b=$?
echo "wk $a $b $(date +%T)"
