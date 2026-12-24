"""letter-apply.py <site> <Strip.vue>: writes the letter's strip and its test lines into the site's copy; stops if a line it names isn't there."""
import sys
S, strip = sys.argv[1:]
def sub(path, pairs):
    s = open(f"{S}/{path}").read()
    for a, b in pairs:
        assert s.count(a) == 1, (path, s.count(a), a)
        s = s.replace(a, b)
    open(f"{S}/{path}", "w").write(s)
s = open(strip).read()
for a, b in [('"@glass/components/fading-scroll"', '"@mkbabb/glass-ui/fading-scroll"'), ('"@glass/components/toggle-group"', '"@mkbabb/glass-ui/toggle-group"'),
             ('import { SPECIMEN_FAMILIES, SPECIMEN_TILES, useReducedMotion, type SpecimenTile } from "./catalogue";', 'import { useReducedMotion } from "@mkbabb/glass-ui/motion-core";\nimport { SPECIMEN_FAMILIES, SPECIMEN_TILES } from "./easingCatalogue";\nimport type { SpecimenTile } from "./easingCatalogue";')]:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
open(f"{S}/demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue", "w").write(s)
sub("e2e/smoke/views/gradient.spec.ts", [
    ('main.getByRole("group", { name: "Easing curve specimens" })', 'main.getByRole("radiogroup", { name: "Easing curve specimens" })'),
    ('strip.getByRole("button", { name: "steps", exact: true })', 'strip.getByRole("radio", { name: "steps", exact: true })')])
sub("e2e/smoke/ss8-b22-gradient-specimen.spec.ts", [
    ('s.querySelectorAll<HTMLElement>(".specimen-cell")', 's.querySelectorAll<HTMLElement>(".specimen-tile")'),
    ('c.querySelector(".specimen-tile")?.getAttribute("data-state")', 'c.getAttribute("data-state")')])
