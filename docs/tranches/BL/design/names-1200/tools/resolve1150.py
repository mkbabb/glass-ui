# The five conflicts of cure.patch on release/11.5.0, each resolved to both sides' intent.
import os,re
from pathlib import Path
R=Path(os.environ["T"])
def res(p,f):
    s=(R/p).read_text(); s2=re.sub(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n",lambda m:f(m[1],m[2]),s,flags=re.S); assert s!=s2 and "<<<<<<<" not in s2; (R/p).write_text(s2)
res("src/components/chip/chipVariants.ts",lambda o,t:o.replace(" glass-capsule-hover",""))
res("src/components/select/SelectTrigger.vue",lambda o,t:o.replace(" glass-capsule-hover",""))
res("src/components/metric/styles.css",lambda o,t:o[:o.index("    /* ── The two layout composers")]+t)
res("src/styles/glass/liquid-enter.css",lambda o,t:o.replace("`useLiquidReveal`, the source-rect bloom.","`useElementMorph` from the trigger's rect."))
res("src/styles/tokens/scale-paper.css",lambda o,t:o[:o.index("    /* Reads the house `--focus-ring-color`")]+t)
p=R/"src/composables/motion/engage/engageClasses.ts"; s=p.read_text(); k='    handmark: "static",\n'; assert k in s; p.write_text(s.replace(k,""))
