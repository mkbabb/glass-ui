# readme13.py <tree> [--cure]: MEASURE-13 part H.1, RU-379 (RU-350's witness). M's README row widened: every default in
# the dock README's "GlassDock props" table read against the default its source resolves, where the source gives one:
# a `withDefaults` value in GlassDock.vue, else a `props.<name> ?? <literal>` in the dock's composables, else the
# token the hover intent reads (`--dock-intent` on the base dock, its fallback in constants.ts); a prop with no default anywhere resolves to
# undefined, which the table writes `null` or `false` (Vue's boolean cast). One line per prop, the source line named.
# `--cure` reads the same table with the tip's one line put right (`shape` -> `rounded`), the form S7 writes, to show the
# row turns GREEN on the line alone. The plant is the tip's own line (RED). No browser.
import os, re, sys
tree = sys.argv[1]; cure = "--cure" in sys.argv
D = os.path.join(tree, "src/components/dock")
readme = open(os.path.join(D, "README.md")).read()
if cure: readme = readme.replace("| `shape` | `pill`, `rounded`, `card` | `pill` |", "| `shape` | `pill`, `rounded`, `card` | `rounded` |")
m = re.search(r"## GlassDock props\n\n(\| Prop .*?\n)((?:\|.*\n)+)", readme)
rows = [[c.strip() for c in l.strip().strip("|").split("|")] for l in m.group(2).splitlines() if not l.startswith("| ---")]
src = {}
for root, _, fs in os.walk(D):
    for f in fs:
        if f.endswith((".ts", ".vue")): src[os.path.relpath(os.path.join(root, f), D)] = open(os.path.join(root, f)).read()
gd = src["GlassDock.vue"]; wd = re.search(r"withDefaults\(defineProps<DockProps>\(\), \{(.*?)\}\);", gd, re.S).group(1)
consts = dict(re.findall(r"export const (\w+) = ([^;]+);", src["constants.ts"]))
def lineof(f, s): return src[f][: src[f].index(s)].count("\n") + 1
def resolve(p):
    w = re.search(rf"\b{p}: ([^,\n]+),", wd)
    if w: return w.group(1).strip(), f"GlassDock.vue:{lineof('GlassDock.vue', w.group(0))} (withDefaults)"
    for f, s in src.items():
        q = re.search(rf"props\.{p} \?\? ([^)\s;,]+)", s)
        if q: return q.group(1), f"{f}:{lineof(f, q.group(0))}"
    for f, s in src.items():
        q = re.search(rf"\b{p}\?\.value\) \?\?\s*\n?\s*tokenMs\(\"([^\"]+)\", (\w+)\)", s)
        if q:
            tok = re.search(re.escape(q.group(1)) + r": (\d+)ms;", open(os.path.join(D, "styles/shell.css")).read())
            return (tok.group(1) if tok else consts[q.group(2)].strip()), f"{f}:{lineof(f, q.group(0))} -> the token {q.group(1)} (styles/shell.css, the base dock; the controls preset sets its own), fallback constants.ts {q.group(2)} = {consts[q.group(2)].strip()}"
    return "undefined", "no default in the source"
norm = lambda v: v.strip("`").strip('"').strip("'")
bad = 0
print(f"# readme13 {'(cure: the shape line put right)' if cure else '(the tree as it is)'}: {tree}")
for prop, vals, dflt in ((r[0], r[1], r[2]) for r in rows):
    p = norm(prop); sv, where = resolve(p)
    ok = norm(dflt) == norm(sv) or (sv == "undefined" and norm(dflt) in ("null", "false"))
    bad += not ok
    print(f"  {p:<17} README {dflt:<16} source {sv:<16} {'ok' if ok else 'RED'}  ({where})")
print(f"=> {len(rows) - bad} of {len(rows)} defaults agree; {'GREEN' if not bad else 'RED'}")
