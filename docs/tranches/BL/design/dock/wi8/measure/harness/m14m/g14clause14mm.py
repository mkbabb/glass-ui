# g14clause14mm.py: MEASURE-14 part M, m14/g14clause14m.py on the fourteenth's G-14 rows (logs/m10-pw/m14m-*, logs/m14m/g14m).
# g14clause14m.py [--plant]: MEASURE-14 part H.1 (RU-429). m13m/g14clause13m.py with two changes: (1) a clause also has
# a trailing reading in square brackets taken out, as one in parentheses already was (`[{"after":120,...}]`), so two
# readings of one assertion compare as one clause; (2) two failing clauses are ordered by body line: the same body line
# and clause is the snapshot's ("same clause"); the tip failing at an earlier line than the snapshot is a failure the
# snapshot lacks ("snapshot later", counted); the tip failing at a later line is the snapshot's ("snapshot earlier", not
# counted), printed with both clauses; the same line with a different clause is counted ("same line, different clause").
# `--plant`: the tip's message for release-11-1-1.spec.ts:752 with one word of its clause changed, which must read
# "different". Read over M2's banked rows (logs/m10-pw/m13m-*, logs/m13m/g14m).
# g14clause13m.py: MEASURE-13 part M, m13/g14clause13.py on the thirteenth tip (logs/m10-pw/m13m-*, the tree .s13-tree) against v11.3.1s re-taken snapshot (logs/m13m/g14m). Its header:
# g14clause13.py: MEASURE-13 part H.1, RU-373. m12m/g14master12m.py's `compare` restated: each tip failure is compared
# with v11.3.0's re-taken snapshot by its FIRST FAILING ASSERTION, not by its title alone. A failure's clause is its
# error's message with the reading in parentheses taken out (Playwright prints `<step> (<json>): <clause>`), and its
# place in the test is the line of the test body the error's stack passes through (the deepest frame in the spec file
# that lies inside the test, a helper's call site rather than the helper), counted from the test's own first line, so
# the tip's spec and the tag's (whose bodies are equal, shifted) compare like for like. Verdicts:
#   same clause         the snapshot fails at the same clause: not counted ("fails too")
#   snapshot passes     counted
#   snapshot later      the snapshot passes the tip's clause and fails at a later one: counted, both clauses printed
#   snapshot earlier    the snapshot fails before the tip's clause is reached: printed, not counted (unread)
#   not on the snapshot no counterpart (a project or a test the tag lacks): printed
# Both clauses are printed. The plant is the twelfth's comparison by title (g14master12m's), whose verdict is printed
# beside each row ("by title: ..."). Reads logs/m10-pw/m12m-*.tip.<engine>.json (a re-read where RU-167 took one) and
# logs/m12m-g14m/*.json; the tip's spec from .m10-tip/tests-visual. No browser. Out: logs/m13-g14clause.txt.
import glob, json, os, re, sys
PLANT = "--plant" in sys.argv
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = os.path.join(H, "..", "logs")
TIP = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree/tests-visual"
ANSI = re.compile(r"\x1b\[[0-9;]*m")
FAILED = ("failed", "timedOut", "interrupted")

def clause(msg):
    m = ANSI.sub("", msg or "").split("\n")[0].strip()
    m = re.sub(r"^Error:\s*", "", m)
    # take out the reading in parentheses (balanced), keep the step label and the clause words
    out, depth = [], 0
    for ch in m:
        if ch == "(" : depth += 1; continue
        if ch == ")" and depth: depth -= 1; continue
        if not depth: out.append(ch)
    s = re.sub(r"\s+", " ", "".join(out)).strip()
    s = re.sub(r"\s*\[[^\[\]]*(\[[^\[\]]*\][^\[\]]*)*\]\s*$", "", s).strip()  # RU-429: a trailing reading in square brackets
    step = re.match(r"^(.*?\bS(\d+))\s*:", s)
    words = s.split(": ", 1)[1] if ": " in s else s
    return s, (int(step.group(2)) if step else None), words.strip()

def results(f):
    out = []
    def walk(s):
        for sp in s.get("specs", []):
            for t in sp["tests"]:
                r = t["results"][-1] if t["results"] else None
                st = r["status"] if r else "skipped"
                e0 = (r.get("errors") or [{}])[0] if r else {}
                if not e0.get("message") and r and r.get("error"): e0 = r["error"]
                st_ = e0.get("stack", "") or ((r.get("error") or {}).get("stack", "") if r else "") or ""
                fr = [int(m.group(1)) for m in re.finditer(re.escape(sp["file"]) + r":(\d+):\d+", st_)]
                inside = [l for l in fr if l >= sp["line"]]
                off = (inside[-1] - sp["line"]) if inside else None
                out.append((t["projectName"], sp["file"], sp["line"], sp["title"], st, (e0.get("message", ""), off)))
        for c in s.get("suites", []): walk(c)
    try: d = json.load(open(f))
    except Exception: return out
    for s in d.get("suites", []): walk(s)
    return out

spec_cache = {}
def place(fi, line, words):
    if fi not in spec_cache:
        p = os.path.join(TIP, fi); spec_cache[fi] = open(p).read().split("\n") if os.path.exists(p) else []
    lines = spec_cache[fi]
    key = re.sub(r"\s+", " ", words)[:40]
    end = next((i for i in range(line, len(lines)) if re.match(r"\s*test\(", lines[i])), len(lines))
    for i in range(line - 1, end):
        if key and key in lines[i]: return i + 1
    for i, l in enumerate(lines):
        if key and key in l: return i + 1
    return None

tip = []
for f in sorted(glob.glob(os.path.join(L, "m10-pw", "m14m-*.tip.*.json"))):
    if "bisect" in os.path.basename(f) or "r13m-clean" in f: continue  # the cause read (M2's bisect), not the measure's rows
    if f.endswith(".reread.json"): continue
    eng = f.split(".")[-2]; rr = f[:-5] + ".reread.json"
    reread = {(p, fi, ti): (st, e) for p, fi, ln, ti, st, e in results(rr)} if os.path.exists(rr) else {}
    for p, fi, ln, ti, st, e in results(f):
        st2, e2 = reread.get((p, fi, ti), (st, e))
        if st2 in FAILED: tip.append(dict(engine=eng, project=p, file=fi, line=ln, title=ti, status=st2, err=e2))
snap = {}
for f in glob.glob(os.path.join(L, "m14m", "g14m", "*.json")):
    for p, fi, ln, ti, st, e in results(f): snap[(p, fi, ti)] = (st, e)

counted = {"title": 0, "clause": 0}; tally = {}
print("# G-14 by first failing assertion (RU-373): the tip's failures against v11.3.1's re-taken snapshot")
for x in sorted(tip, key=lambda x: (x["engine"], x["file"], x["line"], x["project"])):
    s = snap.get((x["project"], x["file"], x["title"]))
    if PLANT and x["file"].endswith("release-11-1-1.spec.ts") and x["line"] == 752: x = {**x, "err": (x["err"][0].replace("presses land", "presses fall", 1), x["err"][1])}
    tfull, tstep, twords = clause(x["err"][0]); toff = x["err"][1]
    by_title = "the tenth's own spec" if x["file"].startswith("m10-g14") else ("not on the snapshot" if s is None else ("fails too" if s[0] in FAILED else "counted"))
    if by_title == "counted": counted["title"] += 1
    if s is None or x["file"].startswith("m10-g14"): v = by_title
    elif s[0] not in FAILED: v = "snapshot passes"
    else:
        sfull, sstep, swords = clause(s[1][0]); soff = s[1][1]
        if twords == swords and tstep == sstep: v = "same clause"
        elif toff is not None and soff is not None and toff == soff: v = "same line, different clause"
        else:
            later = (soff > toff) if (toff is not None and soff is not None and soff != toff) else None
            if later is None and tstep is not None and sstep is not None and sstep != tstep: later = sstep > tstep
            v = "snapshot later" if later else ("snapshot earlier" if later is False else "different clause, order unread")
        v += f" (body line +{toff} on the tip, +{soff} on the snapshot)"
    if v == "snapshot passes" or v.startswith("snapshot later") or v.startswith("same line, different clause") or v.startswith("different clause, order unread"): counted["clause"] += 1
    vk = v.split(" (")[0]; tally[vk] = tally.get(vk, 0) + 1
    line = f"  {x['engine']:8} {x['project']:22} {x['file']}:{x['line']} | {v} | by title: {by_title}\n      tip: {tfull[:150]}"
    if s is not None and s[0] in FAILED: line += f"\n      snapshot: {clause(s[1][0])[0][:150]}"
    print(line)
print(f"\ntip failures {len(tip)}; by clause: {tally}")
print(f"counted by clause (a failure the snapshot lacks): {counted['clause']}; counted by title (the twelfth's form, the plant): {counted['title']}")
