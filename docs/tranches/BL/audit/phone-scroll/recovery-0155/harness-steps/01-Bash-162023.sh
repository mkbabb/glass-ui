cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && python3 - <<'EOF'
import re
p='combine-c8.sh'
s=open(p).read()
s=s.replace('cp "$G/docs/tranches/BL/design/dock-frames/cure-11.1.2.patch" "$L/lanes/dock-frames.patch"\n',
 'cp "$G/docs/tranches/BL/design/dock-frames/cure-11.1.2.patch" "$L/lanes/dock-frames.patch"\ncp "$G/docs/tranches/BL/design/dock-frames/cure-release-11.1.2.patch" "$L/lanes/dock-frames-1112.patch"\n')
s=s.replace('check 1112 cure dock-frames\n','check 1112 cure dock-frames\ncheck 1112 dock-frames-1112\ncheck 1112 dock-frames-1112 cure\ncheck 1112 cure dock-frames-1112\n')
s=s.replace('check 1112 dock-frames cure repin-ink\n','check 1112 dock-frames cure repin-ink\ncheck 1112 dock-frames-1112 cure repin-ink\n')
open(p,'w').write(s)
EOF
grep -n "dock-frames-1112" combine-c8.sh; ~/.claude/guard/guarded --light --timeout 10 -- ./combine-c8.sh > logs/c8/combine.log 2>&1; echo rc=$?; grep -E '^\[|copied|^combine' logs/c8/combine.log; cat logs/c8/lane-patches.sha