#!/bin/bash
# the widths and margins sites put on the plate
show(){ git -C ~/Programming/$1 show $2:$3 | sed -n "$4" | sed "s#^#$1 $(basename $3): #" | cut -c1-170; }
show atlas u/o95-r13-atlas src/filter/ui/FilterPanel.vue 538,582p
show atlas u/o95-r13-atlas src/platform/provenance/DataViewerRoute.vue 355,372p
show atlas u/o95-r13-atlas src/platform/provenance/DataViewerRoute.vue 565,595p
show atlas u/o95-r13-atlas src/platform/provenance/VizAppendixDock.vue 425,452p
git -C ~/Programming/atlas grep -n -E "data-dialog--sheet|glossary-dialog--sheet|dock-menu--sheet" u/o95-r13-atlas -- src | cut -c1-170
for x in "gaggle site-r-w6 dashboard/src" "sci-report u/school-grades-sci dashboards" "parkway npig/v3 src" "speedtest glass-10.1 src" "hassio-config master frontend/src" "daraksha origin/master src" "slides npig src"; do set -- $x; echo "== $1"; git -C ~/Programming/$1 grep -n -A14 -E "sheet-content\"?\]|<SheetContent" $2 -- $3 | grep -v -i "/test\|spec\|proto" | grep -E "max-inline-size|max-width|max-w-|inline-size|[^-]width|margin|mx-" | grep -v region | cut -c1-200 | head -20; done
