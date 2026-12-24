# What cure.patch meets on top of paths-1200: two conflicts, the part sheet it gives HandMark, and one word in Surface.
import os,re
from pathlib import Path
R=Path(os.environ["T"])
def sub(p,a,b=""):
    s=(R/p).read_text(); assert s.count(a)==1,(p,a,s.count(a)); (R/p).write_text(s.replace(a,b))
p="src/components/chip/chipVariants.ts"; s=(R/p).read_text(); s2=re.sub(r"<<<<<<< ours\n(.*?)=======\n.*?>>>>>>> theirs\n",lambda m:m[1].replace("glass-capsule-hover ",""),s,flags=re.S); assert s!=s2; (R/p).write_text(s2)
p="src/styles/glass/overlay-plate.css"; s=(R/p).read_text(); s2=re.sub(r"<<<<<<< ours\n(.*?)=======\n.*?>>>>>>> theirs\n",lambda m:m[1],s,flags=re.S); assert s!=s2; (R/p).write_text(s2)
s=(R/"package.json").read_text(); s2=re.sub(r'        "\./styles/handmark": \{[^}]*\},\n','',s); assert s!=s2; (R/"package.json").write_text(s2)
sub("scripts/data/payload.json",'    "@mkbabb/glass-ui/styles/handmark": 1024,\n')
sub("scripts/lib/part-sheets.mjs","    handmark: [],\n")
sub("MIGRATION.md","| `handmark.css`, `switch.css`,","| `switch.css`,")
# paths-1200 takes a template's words for classes. "static" here is an attribute's value, and the foundation held that
# utility only because a sentence in the dismissal table, which this lane removes, had the word. So Surface names it no more.
sub("src/components/surface/Surface.vue","""backdropMode === 'static' ? 'static' : undefined""","""backdropMode === 'live' ? undefined : backdropMode""")
