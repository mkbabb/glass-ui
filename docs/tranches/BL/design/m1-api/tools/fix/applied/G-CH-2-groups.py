import sys, shutil
shutil.copy("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api/tools/fix/G-CH-2.motion.ts", sys.argv[1] + "/src/components/command/motion.ts")
p = sys.argv[1] + "/src/components/command/README.md"; s = open(p).read()
a = '''out where it stood while the rows that stay close up under it, a group's heading fades
with the last of its rows, and the list's height eases between the two.'''
assert s.count(a) == 1
s = s.replace(a, '''out where it stood while the rows that stay close up under it, a group whose last row
leaves fades out whole the same way, the empty row fades in, and the list's height eases
between the two.''', 1)
open(p, "w").write(s)
