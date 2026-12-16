# bytes12m.py <ease|capsule> : MEASURE-12 part M, DOCK-BYTES (RU-269): what two parts of the carrier cost a page. The
# tip's archive tree (.m12-g16tip, the tree G-16's figure was read on) is edited, its library and the fixture built by
# m11m/g16fix11m.sh, and the file restored from git: `ease`, the reduced-motion ease of the plate's edges and of the
# run's offset taken out of useDockBody.ts (each lands in its frame); `capsule`, the capsule's two plates taken out of
# the carrier. Price = the tip's figure less this one. Log: logs/pm-g16-m12m-no<part>.json.
import os, re, subprocess, sys
part = sys.argv[1]; H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"; T = f"{W}/.m12-g16tip"; F = "src/components/dock/composables/useDockBody.ts"
src = subprocess.run(["git", "-C", W, "show", f"01bbb68e7:{F}"], capture_output=True, text=True, check=True).stdout
def cut(s, a, b, put=""):
    i = s.index(a); j = s.index(b, i); assert s.count(a) == 1, (s.count(a), a)
    return s[:i] + put + s[j:]
s = src
if part == "ease":
    s = cut(s, "    const eases = new Map<Q,", "    let scrollLand:")
    s = cut(s, "    let clockMissing = false;", "    /* THE DIP.")
    s = cut(s, "                const clock = reduce && !seated ? reducedClock(el) : null;", "                for (const q of quantities()) {\n                    if (clock")
    s = s.replace("                    if (clock && edges.includes(q) && q.d !== 0) eases.set(q, { d0: q.d, clock, ms: 0, last: null });\n                    else q.d = 0;", "                    q.d = 0;")
    s = cut(s, "            for (const [q, ease] of eases) {", "            const dipped = new Set<Q>();")
    s = s.replace("                if (eases.has(q)) continue;\n", "")
    s = cut(s, "            const clock = postureTravel ? null : reducedClock(r);", "        }\n        if (scrollQ.d === 0 && scrollQ.v === 0 && raf", "            scrollQ.d = 0;\n")
    s = re.sub(r"\n\s*eases\.(clear\(\)|delete\(scrollQ\));", "", s)
    left = re.findall(r".*\b(?:eases|reducedClock)\b.*", s)
else:
    s = cut(s, "    function readCapsule(", "    /** The open run's seats at the last reading")
    s = re.sub(r"\n\s*readCapsule\(el, posture\);", "", s)
    s = cut(s, "        if (capPlate && capK > 0) {", "            plate.style.inset = insetOf(P);", "        {\n")
    s = cut(s, "        if (capPlate) {\n            capPlate.style.removeProperty(\"inset\");", "\n        }\n", "        {")
    left = re.findall(r".*\breadCapsule\b.*", s)
left = [l for l in left if not l.strip().startswith(("*", "//", "/*"))]
assert not left, left
if len(sys.argv) > 2: open(sys.argv[2], "w").write(s); sys.exit(0)
open(f"{T}/{F}", "w").write(s)
try: r = subprocess.run(["bash", f"{H}/m11m/g16fix11m.sh", "01bbb68e7", T, f"m12m-no{part}"]).returncode
finally: open(f"{T}/{F}", "w").write(src)
sys.exit(r)
