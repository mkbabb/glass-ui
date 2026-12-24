# Settles 5-select-trigger over a11y-minor: its height rules stay, less the touch arm (the target is an area now).
import re, sys
T = sys.argv[1]
def fix(p, f):
    s = open(f"{T}/{p}").read(); s, n = re.subn(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", f, s, flags=re.S); assert n < 2, (p, n); open(f"{T}/{p}", "w").write(s)
fix("src/components/select/SelectTrigger.vue", lambda m: m[1].replace("flex w-full cursor-pointer items-center justify-between px-3", "flex cursor-pointer items-center justify-between gap-2 px-3"))
def css(m):
    ours, mine = m[1], m[2]
    cut = ours.index("    }\n    /* On touch the padding")
    return ours[:cut] + "\n" + mine
fix("src/styles/glass/control-surfaces.css", css)
