cd /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad && python3 -I - <<'EOF'
p='verify8-draft.md'
s=open(p).read()
def r(old,new):
    global s
    assert s.count(old)==1,(old[:70],s.count(old))
    s=s.replace(old,new)
r("""    which the record states, and note 3's software lane.""",
"""    which the record states, and note 3's two readings: the dim with the plate on a dropped
    frame, and one scrim step at an open, under 11.1.1's step on every open.""")
r("""    or a focus move on the cure (in WebKit, the wheel and the focus move). The 8 px range
    atlas's body keeps without""",
"""    or a focus move on the cure (in WebKit, the wheel and the focus move). The 8 px range
    atlas's body keeps without""")
r("""2. **WebKit's detented exits on 11.1.2's head.** HALF_RATE""",
"""2. **WebKit's detented exits on 11.1.2's head.** In the 11:30 `exits.mjs` run on `c8-1112`,
   WebKit painted six of its seven detented exits at half rate: 23 or 24 frames over the same
   750 to 800 ms in which `c8-cure` painted 45 to 47, with falls of 0.198 a frame. The extra
   run read the seven cells again from 13:12 to 13:17 under one hold of the lock: `c8-cure`,
   `c8-p1112`, `c8-1112` and `c8-cure` again each paint 44 to 48 frames, with falls of 0.098
   to 0.15. The half rate was the moment, not the tree.""")
r("""3. **The dim on a dropped frame in Chromium's software lane.** The ramp takes the dim from
   the law to 0 over the last part of a close, about twice as fast as 11.1.1's law moves. So
   where that lane drops frames on a 1008 px side plate at 1440 (limit 11), the dim drops with
   them. One run of `left-det` reads 0.101 to under 0.02 in the frame the plate fell 409 px, and
   my side cell's close reads changes of 0.158 and 0.188 where the plate fell 222 and 258 px
   (11.1.1: 0.041 and 0.067). The frames lane on the GPU lane (round 7) reads no such fall.
   Limit 11 should name the dim with the plate.""",
"""3. **The dim on a dropped frame, and one step at an open.** The ramp takes the dim from the
   law to 0 over the last part of a close, about twice as fast as 11.1.1's law moves. So where
   Chromium's software lane drops frames on a 1008 px side plate at 1440 (limit 11), the dim
   drops with them. One run of `left-det` reads 0.101 to under 0.02 in the frame the plate
   fell 409 px, and my side cell's close reads changes of 0.158 and 0.188 where the plate fell
   222 and 258 px (11.1.1: 0.041 and 0.067). The frames lane on the GPU lane (round 7) reads
   no such fall. And in WebKit, one of the 25 side detented modal opens on the cured trees
   (`right-det`, the close route, the extra run's first `c8-cure` pass, whose route dropped
   two frames) stepped its scrim from under 0.02 to 0.141 on one frame, 7 ms after the last.
   That is the third round's one Chromium step (0.353, cause not known) in the other engine.
   11.1.1 steps 0.28 on every such open and close, and 11.1.2's head does too. Limit 11
   should name the dim with the plate, and this step in both engines.""")
open(p,'w').write(s)
EOF
grep -n -E "G4_|HALF_RATE|EXTRA_RESULT" verify8-draft.md; awk 'length>96 && !/^\|/{print FNR": "length": "$0}' verify8-draft.md | head