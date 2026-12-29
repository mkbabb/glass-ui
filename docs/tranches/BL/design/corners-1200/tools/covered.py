"""covered.py: the other way round from letters.py: every line of a site's code or tests that the census finds under a name or
value this release removes, and that no letter cites. A line is met by its file and number at the ref the letter was read at."""
import pathlib, re
L = pathlib.Path(__file__).resolve().parent.parent
GONE = ["--radius-bar", "data-shape=bar", "useBarShape", "--radius-strip", "--radius-panel", "rounded-panel", "--radius-badge", "--radius-tab", "--radius-button", "--radius-dialog", "--radius", "ChipMode",
        "data-mode chip", "data-mode bare", "h-mode", "Chip tag mode", "Chip tag shape", "glass-chip--pill", "controlSizeClass"]
cited, site, file = set(), None, None
for line in (L / "SITES.md").read_text().splitlines():
    if m := re.match(r"<!-- (\S+) (\S+) -->", line): site = m.groups(); file = None
    if line.startswith("## "): site = None
    here = (site[0], "u/o95-r12-sci") if site and "On `u/o95-r12-sci`" in line else site
    if not here: continue
    for f, a, b in re.findall(r"`([\w./-]+\.\w+)?(?::(\d+))?(?:-(\d+))?`", line):
        if f: file = f
        if a: cited |= {(*here, file, k) for k in range(int(a), int(b or a) + 1)}
# read, and right as they are: nothing to ask for
FINE = {("atlas", "tests/unit/contract/theme-facility.spec.ts:163"): "the names a theme may not set", ("atlas", "tests/unit/contract/theme-facility.spec.ts:176"): "the same",
        ("atlas", "tests/unit/platform/u-b7-glass-shape-tokens.spec.ts:16"): "the test's title; its line is cited", ("atlas", "tests/unit/platform/u-b7-glass-shape-tokens.spec.ts:39"): "asks that a part does not read it",
        ("value.js", "demo/shared/ui/api-status/ApiStatusChip.vue:14"): "a static recipe with no shape", ("value.js", "demo/test/palettes/ss8-b16-cures.test.ts:81"): "asks that the class is not there",
        ("value.js", "demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue:114"): "shape icon stays", ("home-assistant", "frontend/src/tiles/chip.ts:34"): "the shape comes from :19, cited",
        **{("home-assistant", f"tools/live/render/{x}"): "the house's own climate choices" for x in ("r18_climate.mjs:31", "r18_climate.mjs:37", "thermo_reads.mjs:214", "thermo_reads.mjs:229", "thermo_states.mjs:166")}}
REPO = {"sci": "sci-report", "fourier": "fourier-analysis", "home-assistant": "hassio-config", "invitation": "wedding"}
read = {c[:2] for c in cited}; same = {c[0]: {(f, k) for r, _, f, k in cited if r == c[0]} for c in cited}
n = bad = 0; seen = set()
for r in (L / "readings/census.tsv").read_text().splitlines():
    s, ref, _, key, f, k, kind, text = r.split("\t"); repo = REPO.get(s, s)
    if key not in GONE or kind == "comment" or (repo, ref) not in read or (repo, ref, f, k, key) in seen: continue
    seen.add((repo, ref, f, k, key)); n += 1
    if (repo if s != "home-assistant" else s, f"{f}:{k}") in FINE: continue
    elif (repo, ref, f, int(k)) not in cited and (f, int(k)) not in same.get(repo, ()): bad += 1; print("no letter:", s, ref, key, f"{f}:{k}", "|", text[:110])
print(n, "lines read at the letters' refs,", bad, "with no letter,", len(FINE), "read and left"); raise SystemExit(bool(bad))
