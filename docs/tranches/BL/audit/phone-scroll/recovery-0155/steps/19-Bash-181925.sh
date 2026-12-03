cd /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad && python3 -I - <<'EOF'
p='verify8-draft.md'
s=open(p).read()
def r(old,new):
    global s
    assert s.count(old)==1,(old[:70],s.count(old))
    s=s.replace(old,new)
r("""- `cure.patch` (sha256 `6bc97806…91e5`, 20 files) and `slide.patch` (`f2b57944…ee09`, 9 files),
  the hashes the record names. Against `cure-round7.patch` three files differ, as the record
  says: `SheetContent.vue`, `sheet-motion.test.ts` and `exit-clock.test.ts`;""",
"""- `cure.patch` (sha256 `6bc97806…91e5`, 20 files) and `slide.patch` (`f2b57944…ee09`,
  9 files), the hashes the record names. Against `cure-round7.patch` three files differ, as
  the record says: `SheetContent.vue`, `sheet-motion.test.ts` and `exit-clock.test.ts`;""")
r("""**Witness.** The test above as one more of `sheet-motion.test.ts`'s floor tests, red on the current
patch in both arms and green on 11.1.1 and with the line; and the floor lane's two
`leave-lower-reopen` cells, which on the trial rest at the law with `data-past-edge` off in
both engines, with their largest step between two frames no larger than the cure's other
cells'. Over the cured floor, `slide.patch`'s first `SheetContent.vue` hunk (the floor block it
removes) no longer applies, so it is cut again.""",
"""**Witness.** The test above as one more of `sheet-motion.test.ts`'s floor tests, red on the
current patch in both arms and green on 11.1.1 and with the line; and the floor lane's two
`leave-lower-reopen` cells, which on the trial rest at the law with `data-past-edge` off in
both engines, with their largest step between two frames no larger than the cure's other
cells'. Over the cured floor, `slide.patch`'s first `SheetContent.vue` hunk (the floor block
it removes) no longer applies, so it is cut again.""")
r("""  frame 0.00 % of every sheet, and no detented scrim is cut on a close. 11.1.1 shows 42 px and 4.17 % on
  the side detented sheets, 20 px and up to 7.44 % (Chromium) and 8.90 % (WebKit) on the inset
  ones, and up to 3.32 % on the other sheets, and cuts the tall and side detented scrims. In""",
"""  frame 0.00 % of every sheet, and no detented scrim is cut on a close. 11.1.1 shows 42 px
  and 4.17 % on the side detented sheets, 20 px and up to 7.44 % (Chromium) and 8.90 %
  (WebKit) on the inset ones, and up to 3.32 % on the other sheets, and cuts the tall and
  side detented scrims. In""")
open(p,'w').write(s)
EOF
awk 'length>96 && !/^\|/{print FNR": "length": "$0}' verify8-draft.md | head; rg -n -P -i -f /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/register-lint.pattern verify8-draft.md; echo "lint rc=$?"