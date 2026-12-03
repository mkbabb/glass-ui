cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && python3 - <<'EOF'
p='/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md'
s=open(p).read()
old='''| cell | engine | plain | cure | c1112 | fix |
|---|---|---|---|---|---|
FLOOR_TABLE'''
new='''| cell | engine | plain | cure | c1112 | fix |
|---|---|---|---|---|---|
| bottom (`leave-lower-reopen`) | chromium | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| bottom | webkit | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| right (`side-leave-lower-reopen`) | chromium | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| right | webkit | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |

Each cell gives the dim at rest in each run, and `past-edge` where the plate still carries it.
The box rests at its rung on every tree (253 px at the foot, 432 px at the right). WebKit's
plain, cure and c1112 columns are from before the pause; the rest are today's.'''
assert s.count(old)==1
s=s.replace(old,new)
s=s.replace("**Witness.** The test above as a fifth floor test in `sheet-motion.test.ts`,","**Witness.** The test above as one more of `sheet-motion.test.ts`'s floor tests,")
open(p,'w').write(s)
EOF
echo ok