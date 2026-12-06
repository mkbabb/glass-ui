#!/usr/bin/env bash
# mutations.sh: round 6's mutations of the cure, one after another (tools/r6/mutate.sh), each
# reading the rule file with one token or line of useDockState.ts taken out.
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/tools/r6/mutate.sh
$M nobare 'if (!bare && !k.metaKey' 'if (!k.metaKey'
$M nometa '!bare && !k.metaKey && ' '!bare && '
$M noctrl ' && !k.ctrlKey' ''
$M noalt ' && !k.altKey' ''
$M nohint ':not([data-reveal=tooltip])' ''
$M noportalleave 'if (isTeleportedTarget(e.relatedTarget, dockId))
                    return scheduleCollapse();' 'if (isTeleportedTarget(e.relatedTarget, dockId)) return;'
$M noforget '        forgetPointer();
        keyed = false;' '        forgetPointer();'
