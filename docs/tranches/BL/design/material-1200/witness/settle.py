"""settle.py <tree> <step>: the meetings of one step of `onahead.sh`, each settled by name."""
import os, re, subprocess, sys
T, step = sys.argv[1] + "/", sys.argv[2]
D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/"
def git(*a, cwd=T): return subprocess.run(["git", "-C", cwd, *a], check=True, capture_output=True, text=True).stdout
def rd(f): return open(T + f).read()
def wr(f, t): open(T + f, "w").write(t)
def fix(f, pick):
    """the one conflict in <f>: pick(ours, theirs)"""
    p = r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n"; t = rd(f); assert len(re.findall(p, t, flags=re.S)) == 1, f
    wr(f, re.sub(p, lambda m: pick(m[1], m[2]), t, flags=re.S))
if step == "lane":
    fix("src/components/button/Button.vue", lambda a, b: "") # each side took the other's line out
    fix("src/components/expandable-container/styles.css", lambda a, b: "        box-shadow: var(--glass-shadow-wash);\n") # names-1200's shadow, no filter
    fix("src/components/progress/liquid-fill.css", lambda a, b: b[b.index("   Compositor-only"):])
    fix("src/composables/motion/dissolve/dissolveGrammar.ts", lambda a, b: a) # names-1200 took the table of dialects out
    f = "src/composables/motion/dissolve/dissolveGrammar.ts"; s = "The backdrop filter releases in three\n// channels on three clocks while the ink drops first."; assert s in rd(f)
    wr(f, rd(f).replace(s, "The ink drops first, the plate goes\n// next and the surface's own backdrop filter, where it has one, clears last."))
    fix("src/styles/tokens/shadow.css", lambda a, b: b.replace("glass tier or a step of the scale above", "glass tier")) # and the scale
    fix("tests-visual/button-glass.spec.ts", lambda a, b: b)
    fix("src/components/music-staff/styles.css", lambda a, b: b.split("\n")[0] + "\n" + a.split("\n")[1] + "\n") # the lane's card, corners-1200's radius
    fix("src/styles/utilities/base-misc.css", lambda a, b: "".join(l + "\n" for l in b.split("\n")[:2])) # the one line this lane adds; the rest left with scroll-1200
    fix("package.json", lambda a, b: b.split("\n")[0] + "\n") # `prepare` left with paths-1200
