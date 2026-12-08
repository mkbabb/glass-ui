# groups11.py <ref> [<ref> ...]: MEASURE-11 part H7 (RU-244, RU-192, RU-221; ORCH line 2's counting rule, s8/codelines.mjs's
# file set and line rule: .ts, .vue and .css under src/components/dock, tests aside; a line is code unless blank or it
# opens or continues a comment). For each ref, every code line is given the commit `git blame` names for it and put in
# one group: v11.1.0's own commits; each of RU-244's published groups (by its commits); every other commit by its first
# release tag (11.1.1 to 11.2.2: one line per commit, with its subject, so the second M0's groups read by row); and the
# branch's (no tag). Then the readings RU-192 and RU-221 name:
#   capsule.css line by line: the transform rules under [data-morphing] (a `scale`, `transform-origin` or `translate`
#     declaration in a rule whose selector holds [data-morphing]); the rules that read the five unwritten variables or
#     the private --_dock-capsule-* values; the rest;
#   the folded face's arrival walker (0f76cef5b's lines in GlassDock.vue) and useDockSpring.ts's frame cap (0f76cef5b's
#     lines there), with useDockSpring's callers under src/;
#   11.2.1's dwell growth (5481c4655) apart: its lines by file, the hunks that compute the wait from dwell named.
# The merged tree is M0's (the source seat's): this pass reads the tenth tip and v11.2.2, and the measure seat reads
# the merged tree with the same script.
import os, re, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "m10"))
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"; D = "src/components/dock"
git = lambda *a: subprocess.run(["git", "-C", W, *a], capture_output=True, text=True).stdout
src = open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "m10", "growth10.py")).read()
exec(src[src.index("def kinds"):src.index("def files")])  # growth10's line classifier, unchanged
RU244 = [("a3201a55f", "the capsule (11.2.0)"), ("0f76cef5b", "the first and last frames (11.1.2)"), ("74793245b", "the cut cap and the clip (11.2.0)"),
         ("da59e2d5d", "folded under a resting pointer (11.1.4)"), ("90cb12268", "a pressed control through a fold (11.2.0)"),
         ("15a4a4862", "the compact door's slop (11.2.0)"), ("48226de2a a1f55e7a0", "a slider's touch and press plate (11.2.0)"),
         ("8e2ee71f2 7627fd4da b32eb36b8", "the reduced-motion press and plate (11.1.1)"), ("bd36094db", "the mark marks a run seat (11.2.0)"),
         ("a763218bb", "GM-12's fade, markup (11.2.0)"), ("8f74af564 c8740ebb0", "run=plain and hoverIntent (11.2.0)"),
         ("f75b7585f", "held open under a resting pointer (11.2.0)"), ("952126cf2 45843612b", "the chevron and no part wider (11.1.2)"),
         ("0e661add3", "the toolbar-resize hold (11.1.3)"), ("d853acd8d", "a static dock's hairline (11.2.0)")]
G = {c: name for cs, name in RU244 for c in cs.split()}
anc = {}
def isanc(c, t):
    k = (c, t)
    if k not in anc: anc[k] = subprocess.run(["git", "-C", W, "merge-base", "--is-ancestor", c, t]).returncode == 0
    return anc[k]
tagof = {}
def first_tag(c):
    if c not in tagof:
        t = [x for x in git("tag", "--contains", c, "--sort=version:refname").split() if re.fullmatch(r"v\d+\.\d+\.\d+", x)]
        tagof[c] = t[0] if t else "the branch"
    return tagof[c]
def files(ref):
    return [f for f in git("ls-tree", "-r", "--name-only", ref, "--", D).split("\n") if re.search(r"\.(ts|vue|css)$", f) and not re.search(r"\.test\.ts$|/__tests__/", f)]
for ref in sys.argv[1:]:
    groups, subj, per = {}, {}, {}
    blamed = {}
    total = 0
    for f in files(ref):
        k = kinds(git("show", f"{ref}:{f}"))
        owner, cur = [], None
        for line in git("blame", "--porcelain", ref, "--", f).split("\n"):
            p = line.split(" ")
            if len(p[0]) == 40 and len(p) >= 3 and p[1].isdigit(): cur = p[0][:9]; owner.append(cur)
            elif line.startswith("summary ") and cur: subj.setdefault(cur, line[8:110])
        blamed[f] = list(zip(k, owner))
        for kind, c in blamed[f]:
            if kind != "code": continue
            total += 1
            if isanc(c, "v11.1.0"): g = "v11.1.0's own commits"
            elif c in G: g = "RU-244: " + G[c]
            else:
                t = first_tag(c); g = f"{t}: {c} {subj.get(c, '')}" if t != "the branch" else "the branch's commits"
            groups[g] = groups.get(g, 0) + 1
            per.setdefault(g, {}).setdefault(f[len(D) + 1:], 0); per[g][f[len(D) + 1:]] += 1
    print(f"== {ref} ({git('rev-parse', '--short', ref + '^{commit}').strip()}): code {total}")
    for g, n in sorted(groups.items(), key=lambda x: (not x[0].startswith("v11.1.0"), not x[0].startswith("RU-244"), x[0].startswith("the branch"), x[0])):
        top = ", ".join(f"{fn} {m}" for fn, m in sorted(per[g].items(), key=lambda x: -x[1])[:4])
        print(f"   {n:5}  {g}  [{top}]")
    # capsule.css line by line
    cf = f"{D}/styles/capsule.css"
    if cf in blamed:
        lines = git("show", f"{ref}:{cf}").split("\n")
        sel, depth, cls = "", 0, {"transform under [data-morphing]": [], "reads the five variables or --_dock-capsule-*": [], "the rest": []}
        stack = []
        for i, (line, (kind, c)) in enumerate(zip(lines, blamed[cf])):
            t = line.strip()
            if "{" in t and not t.startswith("--"): stack.append(t.split("{")[0])
            if kind == "code":
                ctx = " ".join(stack)
                if "[data-morphing]" in ctx and re.match(r"(scale|transform-origin|translate)\s*:", t): cls["transform under [data-morphing]"].append(i + 1)
                elif re.search(r"--dock-capsule-(px|clip|reach)|--dock-morph-origin|--dock-size-scale|--_dock-capsule-", t): cls["reads the five variables or --_dock-capsule-*"].append(i + 1)
                else: cls["the rest"].append(i + 1)
            for _ in range(t.count("}")):
                if stack: stack.pop()
        print(f"   capsule.css: " + "; ".join(f"{k} {len(v)}" for k, v in cls.items()))
        for k, v in cls.items():
            if k != "the rest": print(f"      {k}: lines {','.join(map(str, v))}")
    for fn, c, what in [("GlassDock.vue", "0f76cef5b", "the arrival walker and 11.1.2's first and last frames in GlassDock.vue"), ("composables/useDockSpring.ts", "0f76cef5b", "useDockSpring.ts's frame cap (0f76cef5b)"), ("composables/useDockState.ts", "5481c4655", "11.2.1's dwell fold (5481c4655) in useDockState.ts")]:
        f = f"{D}/{fn}"
        if f in blamed:
            ls = [i + 1 for i, (kind, cc) in enumerate(blamed[f]) if kind == "code" and cc == c]
            print(f"   {what}: {len(ls)} code lines" + (f" (lines {ls[0]}-{ls[-1]})" if ls else ""))
    callers = git("grep", "-n", "useDockSpring(", ref, "--", "src").strip().split("\n")
    print(f"   useDockSpring's callers: {len([c for c in callers if c and 'function useDockSpring' not in c and 'export' not in c])} ({'; '.join(c.split(':')[1] + ':' + c.split(':')[2] for c in callers if c and 'export' not in c)})")
