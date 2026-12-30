#!/bin/bash
# pages.sh: this lane's page and tile-minor's, on this lane alone and on the lanes ahead, and this lane's page on the base
set -euo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200/tools/page.sh
"$P" "$(git -C "${P%/tools/page.sh}/trees/t" rev-list --max-parents=0 master)" base; "$P" master cure; "$P" master tile-cure tile
TREE=a "$P" work ahead; TREE=a "$P" work tile-ahead tile
