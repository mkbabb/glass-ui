python3 - <<'EOF'
p='/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md'
s=open(p).read()
old='''None is deleted. The permission check refused the removals I asked for (`rm -rf` of the
first four read trees at 11:52, and of `trees/c8-merge` alone after it), and I did not try
another way.'''
new='''None is deleted. The permission check refused the removals I asked for, `rm -rf` of four
read trees in one command and then of `trees/c8-merge` alone, and I did not try another way.'''
assert s.count(old)==1
s=s.replace(old,new)
open(p,'w').write(s)
EOF
tail -3 /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness/logs/c8/run.log