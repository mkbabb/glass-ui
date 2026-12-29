"""letters.py: every `file:line` a letter in SITES.md cites, read at the letter's ref: the file is there and the line holds what is asked about."""
import pathlib, re, subprocess
L = pathlib.Path(__file__).resolve().parent.parent; P = pathlib.Path("/Users/mkbabb/Programming")
ASK = re.compile(r"--radius(?:-(?:bar|badge|tab|button|dialog|strip|panel|xs|lg))?(?![-\w])|\brounded(?:-(?:e-)?(?:panel|lg|xs|button))?\b|--shadow-(?:sm|md)|mode[\"']?[=:]\s*[\"']|data-mode|useBarShape|\"pill\"|shape=\"pill\"")
EXTRA = {"dashboards/svf/tool/docks/ToolDocks.vue:492": ".svf-chip-leave-to", "dashboards/svf/tool/docks/SearchField.vue:368": ".svf-search-chip-leave-to", "src/charts/frame/PlateFilterChips.vue:303": "transition", "src/charts/frame/PlateFilterChips.vue:307": "transition", "src/components/survey/SurveyField.vue:86": "", "src/components/survey/SurveyField.vue:107": "flex flex-wrap gap-2 pt-1",
         "tests/unit/eddiediff/tokens.spec.ts:68": '"strip"', "tests/unit/eddiediff/tokens.spec.ts:70": '"panel"', "src/charts/frame/PlateFilterChips.vue:393": "[data-mode]",
         "tests/unit/eddiediff/owed.spec.ts:356": "await nextTick()", "tests/unit/eddiediff/owed.spec.ts:365": "await nextTick()",
         "tests/unit/design/radius-audit.spec.ts:89": '"panel"', **{f"tests/unit/school-grades/tokens.spec.ts:{n}": f'{w}: "' for n, w in ((222, "strip"), (223, "tab"), (225, "button"), (227, "badge"), (229, "bar"), (232, "panel"), (233, "dialog"))}}
site = None; file = None; n = bad = 0
for line in (L / "SITES.md").read_text().splitlines():
    if m := re.match(r"<!-- (\S+) (\S+) -->", line): site = m.groups(); file = None
    if line.startswith("## "): site = None
    here = site
    if "On `u/o95-r12-sci`" in line: here = ("sci-report", "u/o95-r12-sci")
    if not here: continue
    for f, a, b in re.findall(r"`([\w./-]+\.\w+)?(?::(\d+))?(?:-(\d+))?`", line):
        if f: file = f
        if not a: continue
        src = subprocess.run(["git", "-C", str(P / here[0]), "show", f"{here[1]}:{file}"], capture_output=True, text=True)
        rows = src.stdout.split("\n")
        for k in range(int(a), int(b or a) + 1):
            n += 1; t = rows[k - 1] if not src.returncode and k <= len(rows) else None; key = f"{file}:{k}"
            ok = t is not None and (EXTRA[key] in t if key in EXTRA else bool(ASK.search(t)))
            if not ok: bad += 1; print("BAD", here, key, "|", t)
print(f"{n} lines cited, {bad} bad"); raise SystemExit(bool(bad))
