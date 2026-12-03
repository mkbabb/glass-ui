python3 - <<'EOF'
p='/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md'
s=open(p).read()
old='''  item 1). CHROMIUM_REFIT In WebKit the dim at the write stands one frame with the box and goes
  on; my own lane'''
new='''  item 1). In both engines, on the cure and on 11.1.2 with it, the dim at the write stands one
  frame with the box and goes on, and rests at the law; my own lane'''
assert s.count(old)==1
s=s.replace(old,new)
open(p,'w').write(s)
EOF
sed -n 50,75p /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md; tail -4 /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness/logs/c8/run.log