# sourced by the lane's jobs: the trees and the log and row directories
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.s13-tree; V=$W/.m15-1140; O=$W/docs/tranches/BL/design/dock/wi8/measure/logs/m15; R=$W/docs/tranches/BL/design/dock/wi8/measure/rows/m15
j() { python3 -I cont15.py "$R/$1" > "$O/cont-${1%.json.gz}.txt"; tail -1 "$O/cont-${1%.json.gz}.txt"; return 0; }
