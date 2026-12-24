# Settles the two comment conflicts of 2-density over a11y-minor (its caption floor is 14px everywhere).
import re, sys
T = sys.argv[1]
def fix(p, f):
    s = open(f"{T}/{p}").read(); s, n = re.subn(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", f, s, flags=re.S); assert n < 2, (p, n); open(f"{T}/{p}", "w").write(s)
fix("src/styles/tokens/light-dark.css", lambda m: m[1].replace("the micro step under it keeps its 11px. */", "the micro step under it paints 11px, and 12px\n   on touch. */"))
fix("src/styles/tokens/sizing.css", lambda m: m[1] + m[2][m[2].index("    /* THE MICRO FLOOR"):])
