cd /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad && python3 -I - <<'EOF'
p='verify8-draft.md'
s=open(p).read()
def r(old,new):
    global s
    assert s.count(old)==1,(old[:60],s.count(old))
    s=s.replace(old,new)
r("""- **The ring room** (`witness-r6.mjs sheet`, G-4). G4_LINE""",
"""- **The ring room** (`witness-r6.mjs sheet`, G-4, which the seventh round's critic did not
  read in a browser). The harness's detented sheet holds a body 10 px wider than itself, with
  and without the `scroll` arm, and with and without a consumer's own padding. In Chromium,
  swiped sideways by a finger, tabbed to its edge and turned by the wheel, the body moves
  10 px on 11.1.1 in all four cells and 0 on the cure, and the focus ring at its edge is whole
  on the cure in all four, where 11.1.1 cuts it unless the consumer pads the body. A script
  can still set the cure's body 10 px across, as the record says of any `overflow: hidden`
  box. atlas's drawer body (`g4atlas`) reads as the sixth round's table, cell for cell: the
  child's range 12 px on 11.1.1, 8 on the cure and 0 with atlas's override, and its inline end
  past the clip by 12, 8 and none. The strip and chord cells match it too. G4_WEBKIT""")
r("""  - No sideways scroll: G4_LAW""",
"""  - No sideways scroll: the ring room's body does not move sideways by a finger, the wheel
    or a focus move on the cure (G4_LAW_ENGINES). The 8 px range atlas's body keeps without
    its override is the record's own reading, and NOTE-atlas.md asks atlas to keep it.""")
r("""| `extra-c8.sh` | the detented exits again in WebKit on four trees; `witness-r6.mjs sheet` (the ring room by touch and wheel) in both engines | note 2; "Checked and holding" |""",
"""| `extra-c8.sh`, `extra2-c8.sh` | `witness-r6.mjs sheet` (the ring room by touch, focus and wheel) in both engines; the detented exits again in WebKit on `c8-cure`, `c8-p1112`, `c8-1112` and `c8-cure` again. I stopped `extra-c8.sh` myself while it waited 10 minutes for the WebKit lock, ran its Chromium step alone, and put its WebKit steps under one hold of the lock (`extra2-c8.sh`) | EXTRA_RESULT |""")
open(p,'w').write(s)
EOF
grep -n -E "G4_|HALF_RATE|EXTRA_RESULT" verify8-draft.md