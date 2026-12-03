python3 - <<'EOF'
p='/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md'
s=open(p).read()
s=s.replace('''- **The page holds by touch.** CHROMIUM_PROBE In WebKit, opened by a tap, every non-modal''','''- **The page holds by touch.** By a finger in Chromium, upright (390x844) and sideways
  (844x390), every non-modal surface holds the page on the cure and on 11.1.2 with it: the
  Select, the dock's Select, the menus, the popovers and both drawers. On 11.1.1 a swipe on or
  beside each of them moves the page by 41 to 310 px. Their lists still scroll. In WebKit, opened by a tap, every non-modal''')
s=s.replace('''- **The page by touch** (`probe.mjs`). CHROMIUM_PROBE_LONG In WebKit, by a tap''','''- **The page by touch** (`probe.mjs`). In Chromium by CDP touch at 390x844 and 844x390, on the
  cure and on 11.1.2 with it, every non-modal surface holds the page on, in and beside it,
  with the root hidden while it is open and the layer laid under the Select, the dock's
  Select, the menus and the popovers; the long lists scroll; every modal surface holds, as on
  11.1.1. One cell differs by run, not by tree: sideways, the probe's swipe "beside" the
  detented sheet lands on its header once the sheet is at full height, and whether that drag
  closes it varies from run to run (it closed on 11.1.1 and on 11.1.2 with the cure in this
  run, on the cure in the sixth round's, and on none in the fifth's and seventh's). Where it
  closes, the next swipe moves the page the close has let go, as it should. In WebKit, by a tap''')
open(p,'w').write(s)
EOF
grep -n "CHROMIUM_\|G4_\|HALF_RATE" /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md