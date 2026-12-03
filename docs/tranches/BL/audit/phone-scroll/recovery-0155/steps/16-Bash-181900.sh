cd /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad && python3 -I - <<'EOF'
p='verify8-draft.md'
s=open(p).read()
def r(old,new):
    global s
    assert s.count(old)==1,(old[:70],s.count(old))
    s=s.replace(old,new)
r("""  8.90 % and 42 px or 20 px. No detented scrim is cut.""",
"""  8.90 % and 42 px or 20 px. No detented scrim is cut on a close, and one WebKit open in 25
  steps (note 3), where 11.1.1 cuts every one.""")
r("""guard. Free disk read 44 to 48 GB, and the zone 2.1 million elements.""",
"""guard. Free disk read 42 to 48 GB, and the zone 2.0 to 3.5 million elements.""")
r("""(`extra2-c8.sh`) | EXTRA_RESULT |""",
"""(`extra2-c8.sh`, 13:11 to 13:17) | the ring room as G-4 states it, in both engines; the detented exits at full rate on all four trees (note 2), 11.1.2's head without the cure cutting its scrims as 11.1.1 does, and one WebKit open on the cure stepping its scrim (note 3) |""")
r("""  frame 0.00 % of every sheet, and no detented scrim is cut. 11.1.1 shows 42 px and 4.17 % on""",
"""  frame 0.00 % of every sheet, and no detented scrim is cut on a close. 11.1.1 shows 42 px and 4.17 % on""")
r("""  WebKit three of 11.1.1's scrim taps leave the sheet open; the cure closes each. The side
  detented sheets' falls of 0.27 to 0.43 of the plate in Chromium are the software lane's
  dropped frames (limit 11).""",
"""  WebKit three of 11.1.1's scrim taps leave the sheet open; the cure closes each. The side
  detented sheets' falls of 0.27 to 0.43 of the plate in Chromium are the software lane's
  dropped frames (limit 11). 11.1.2's head without the cure (`c8-p1112`, WebKit, the detented
  cells) reads as 11.1.1: 4.17 % of each side sheet on its last frame, and the tall and side
  scrims cut. So the witness bites on 11.1.2's base too. Of the 25 side detented modal opens
  on the cured trees in WebKit, one stepped its scrim (note 3).""")
r("""  past the clip by 12, 8 and none. The strip and chord cells read as that round's too. G4_WEBKIT""",
"""  past the clip by 12, 8 and none. The strip and chord cells read as that round's too. In
  WebKit, whose touch only taps, the body tabbed to its edge and turned by the wheel: the
  unpadded body moves 10 px under the wheel on 11.1.1 and 0 on the cure, the padded one has
  no range on either (WebKit counts the padding into its width), and the ring is whole on the
  cure in all four cells, where 11.1.1 cuts it on the unpadded body. `g4atlas`, the strip and
  the chord read as in Chromium and as the sixth round's, cell for cell; WebKit's chord keeps
  the sheet open under the script's layer, as that round read it.""")
r("""    or a focus move on the cure (G4_LAW_ENGINES). The 8 px range atlas's body keeps without""",
"""    or a focus move on the cure (in WebKit, the wheel and the focus move). The 8 px range
    atlas's body keeps without""")
open(p,'w').write(s)
EOF
grep -n -E "G4_|HALF_RATE|EXTRA_RESULT" verify8-draft.md; sed -n 290,302p verify8-draft.md