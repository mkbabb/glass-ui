python3 - <<'EOF'
p='/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md'
s=open(p).read()
old='''close cells. The cure's largest change between two frames is 0.038 to 0.079 in Chromium and
  0.046 to 0.064 in WebKit, against 11.1.1's 0.013 to 0.05. That is the ramp's own pace, which
  the record states: where the box rises fast through the ramp the dim follows it (in the
  lowered-then-raised cell, 0.231, 0.265, 0.312, 0.391, 0.454 as the box goes from 213 to
  333 px).'''
new='''close cells. The cure's largest change between two frames is 0.02 to 0.079 in Chromium and
  0.039 to 0.068 in WebKit, against 11.1.1's 0.013 to 0.067, leaving out the side cell's close
  in Chromium's software lane (note 3) and one WebKit run that dropped a frame in which the
  box fell 80 px (0.115). That is the ramp's own pace, which the record states: where the box
  rises fast through the ramp the dim follows it (in the lowered-then-raised cell, 0.231,
  0.265, 0.312, 0.391, 0.454 as the box goes from 213 to 333 px).'''
assert s.count(old)==1
s=s.replace(old,new)
open(p,'w').write(s)
EOF
echo ok