# Slider.vue, landBody: 11.4.1's one reader of the popover state, and the accessibility lane's two removals.
import re, sys
p = sys.argv[1] + "/src/components/slider/Slider.vue"; s = open(p).read()
s, n = re.subn(r"<<<<<<< [^\n]*\n(.*?)=======\n[^\n]*:popover-open[^\n]*\n(.*?)>>>>>>> [^\n]*\n", r"\1\2", s, flags=re.S)
assert n == 1; open(p, "w").write(s)
