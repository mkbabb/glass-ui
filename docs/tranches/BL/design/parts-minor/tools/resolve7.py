# Settles 7-direction over the lanes ahead: their side of each bind, plus the direction.
import re, sys
T = sys.argv[1]
def fix(p, *fs):
    s = open(f"{T}/{p}").read(); it = iter(fs)
    s, n = re.subn(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", lambda m: next(it)(m), s, flags=re.S); assert n in (0, len(fs)), (p, n); open(f"{T}/{p}", "w").write(s)
both = lambda m: m[1] + m[2]
ours = lambda m: m[1] + "        :dir=\"props.dir ?? direction\"\n"
fix("src/components/command/Command.vue", both)
fix("src/components/radio-group/RadioGroup.vue", ours)
fix("src/components/select/Select.vue", both, lambda m: m[1] + "const direction = useDirection();\n", both)
fix("src/components/slider/Slider.vue", ours)
fix("src/components/table/TableHead.vue", lambda m: m[1].replace("text-left", "text-start").replace("text-right", "text-end").replace(":pr-0", ":pe-0"))
