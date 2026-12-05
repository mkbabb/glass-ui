#!/usr/bin/env bash
# webkit-rest.sh: the critic's two remaining WebKit runs, one after the other (each its own
# guarded --exclusive webkit run): the witness cells in dark with Reduce Motion on base and
# cure, then the menu page (menupick, railsim) on base, cure and the probe tree, with the
# probe tree's regression cells.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
T=$L/trees; E=$L/tools/critic-r2/engine.sh
$E webkit dr sweep,d4800,rest,focus,escape,outside,kbreturn,clickleave,eschover,kbtabout dark reduce
DIST=slim-menu-dist TREES="$T/c2b0#menupick+railsim,$T/c2#menupick+railsim,$T/c2x#menupick+railsim+panellong+kbreturn+clickleave+sweep+focus+kbtabout" $E webkit menu x light full
echo WEBKITDONE
