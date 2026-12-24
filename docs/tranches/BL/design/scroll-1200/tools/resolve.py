"""resolve.py <tree>: the two conflicts this lane's patch meets over names-1200's, each side's removal kept."""
import re, sys
T = sys.argv[1] + "/src/styles/"
C = re.compile(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n", re.S)
p = T + "glass/liquid-enter.css"
s = open(p).read()
o, t = C.search(s).groups()
scroll = t[: t.index("     • TRIGGER")]
trigger = o[o.index("     • TRIGGER") :]
s = C.sub(lambda m: scroll + trigger, s)
open(p, "w").write(s)
p = T + "tokens/property-regs-specular.css"
s = open(p).read()
head = "   §11b the pointer-anchored moving-specular :root/.dark magnitude cohort.\n"
s = C.sub(lambda m: head, s, count=1)
# Each side took one of the two registrations; what is left of both goes.
s = re.sub(r"\n*<<<<<<< ours\n.*?>>>>>>> theirs\n[^}]*\}\n", "\n", s, flags=re.S)
assert "<<<<" not in s
open(p, "w").write(s)
