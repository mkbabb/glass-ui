#!/bin/bash
# lanes-wit.sh: each lane's witnesses in Chromium on the branch as that lane left it.
cd "$(dirname "$0")" || exit 1
for x in "upkeep upkeep" "material material" "a11y a11y short" "defaults defaults" "parts parts short" "tile tile"; do bash ./wit.sh $x; done > ../readings/lanes/witness.txt 2>&1
