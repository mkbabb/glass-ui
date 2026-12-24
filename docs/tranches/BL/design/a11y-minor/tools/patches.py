#!/usr/bin/env python3
"""Writes cure.patch and rows/*.patch. A file two rows share is split by hunk: each changed block goes to the row whose words it holds."""
import difflib, re, subprocess, pathlib, tempfile
F = pathlib.Path(__file__).resolve().parent.parent; T = F / "trees/a"
g = lambda *a, cwd=T: subprocess.run(["git", "-C", str(cwd), *a], capture_output=True, text=True, check=True).stdout
g("add", "-A", "-N", ".")
names = [n for n in g("diff", "--name-only").split() if n != "node_modules"]
ROWS = ["1-titles-and-menu-key", "2-arrivals", "3-form-participation", "4-findable", "5-slider-target-and-name", "6-said-once", "7-caption-floor", "8-select-text-size", "9-axe-over-the-demo"]
def row(n):
    b = n
    if "Slider.vue" in b and "components/slider" in b: return lambda t: 2 if re.search(r"articipation|isDisabled|given|fieldsetDisabled|form's own|\bsend\b", t) else 4
    if b.endswith("select/SelectTrigger.vue"): return lambda t: 7 if re.search(r"VALUE_LINES|line-clamp|h-\(--control", t) and "aria-invalid\": \"true" not in t else 2
    if re.search(r"menu/DropdownMenuContent|command/CommandList", b): return lambda t: 3 if "RowList" in t else 5
    if b.endswith("demo/router.ts"): return lambda t: 1 if re.search(r"installRouteArrivals|routeTransition|arrival's transition", t) else 0
    if b.endswith("number-field/NumberField.vue"): return lambda t: 5 if "aria-labelledby" in t and "Participation" not in t else 2
    if re.search(r"number-field/(context|NumberFieldInput)", b): return lambda t: 5
    if re.search(r"^demo/(stories|chassis/stage|shell/BottomDock)|metric|components/table", b): return lambda t: 8
    if "control-surfaces" in b: return lambda t: 7
    for i, pat in enumerate([
        r"index\.html|DropdownMenuTrigger|context-key|served-app", r"^demo/|route-transition|skip-link",
        r"_shared/field|checkbox|switch/|radio-group|number-field|components/select/(Select\.vue|openInput)|select\.contract|components/field/|labeled-field|/Input\.vue|Textarea",
        r"disclosure|accordion|collapsible|configurator|tab-loop|_shared/(overlay/index|focus|menu/rowList)|handmark|components/(dialog|sheet|popover|expandable-container)/", r"components/slider|coarse-target|ui/slider|slider",
        r"typewriter|said-once|toast|overlay-plate|deck|carousel|pager-dots|sortable|chip|command", r"tokens/|typography|SelectLabel|group-label"]):
        if re.search(pat, b): return lambda t, i=i: i
    raise SystemExit("no row for " + b)
# One line two rows write: what it reads after the first of them (row index, last row index, the final words, the words until then).
SHARED = {"src/components/slider/Slider.vue": (2, 4, 'v-bind="mergeProps(forwarded, rootAttrs)"', 'v-bind="forwarded"')}
def until(n, k, text):
    if n in SHARED and SHARED[n][0] <= k < SHARED[n][1]: text = text.replace(SHARED[n][2], SHARED[n][3])
    return text
TMP = tempfile.TemporaryDirectory(prefix="a11y-rows-"); S = pathlib.Path(TMP.name); g("init", "-q", cwd=S)
base = {n: subprocess.run(["git", "-C", str(T), "show", "HEAD:" + n], capture_output=True, text=True).stdout for n in names}
new = set(n for n in names if subprocess.run(["git", "-C", str(T), "cat-file", "-e", "HEAD:" + n], capture_output=True).returncode)
cure = {n: (T / n).read_text() for n in names}
def commit(k):
    g("add", "-A", cwd=S); g("-c", "user.name=x", "-c", "user.email=x@x", "commit", "-q", "--allow-empty", "-m", k, cwd=S)
for n in names:
    if n not in new: (S / n).parent.mkdir(parents=True, exist_ok=True); (S / n).write_text(base[n])
commit("base"); (F / "rows").mkdir(exist_ok=True)
for old in (F / "rows").glob("*.patch"): old.unlink()
for k, r in enumerate(ROWS):
    for n in names:
        f = row(n); a, b = base[n].splitlines(True), cure[n].splitlines(True); out = []
        for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
            out += b[j1:j2] if tag != "equal" and f("".join(a[i1:i2] + ["\n"] + b[j1:j2])) <= k else a[i1:i2]
        if n in new and not out: continue
        (S / n).parent.mkdir(parents=True, exist_ok=True); (S / n).write_text(until(n, k, "".join(out)))
    commit(r); p = g("diff", "HEAD~1", "HEAD", cwd=S); (F / "rows" / f"{r}.patch").write_text(p); print(r, len(p.splitlines()))
assert all((S / n).read_text() == cure[n] for n in names)
(F / "cure.patch").write_text(g("diff", "--", *names)); print("cure", len(names), "files")
