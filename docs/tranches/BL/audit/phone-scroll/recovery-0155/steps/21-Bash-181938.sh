cd /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad && python3 -I - <<'EOF'
p='verify8-draft.md'
s=open(p).read()
def r(old,new):
    global s
    assert s.count(old)==1,(old[:70],s.count(old))
    s=s.replace(old,new)
r("""I checked today that `c8-cure`'s and `c8-1112`'s `src` equal a fresh archive with
`cure.patch`, file for file. Every heavy run went through the guard,
one at a time; the WebKit ones held the WebKit lock. No run was refused or stopped by the
guard.""",
"""I checked today that `c8-cure`'s and `c8-1112`'s `src` equal a fresh archive with
`cure.patch`, file for file. Every heavy run went through the guard, one at a time; the
WebKit ones held the WebKit lock. No run was refused or stopped by the guard.""")
r("""| as the verdict says; tables below |""", """| as the verdict says, read out under "Checked and holding" |""")
r("""- **The lock's sides**, right to left and left to right, in both engines.
- **The merge notes.** I built""",
"""- **The lock's sides**, right to left and left to right, in both engines.
- **The ring room** (G-4): a body wider than the sheet does not move sideways and its focus
  ring stays whole, in both engines.
- **The merge notes.** I built""")
open(p,'w').write(s)
EOF
rg -n -P -i -f /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/register-lint.pattern verify8-draft.md; echo "lint rc=$?"; wc -l verify8-draft.md; tail -5 /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/VERIFY.md; wc -l /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/VERIFY.md; grep -n "^## Round 8" /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/VERIFY.md