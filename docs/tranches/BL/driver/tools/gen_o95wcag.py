# Derives bl-1131-o95-wcag.js from bl-1131-mix-crash.js (in the repo, so a reboot cannot lose it).
import re, sys
now = sys.argv[1]
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
BLp = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL"
src = open(DRV + "bl-1131-mix-crash.js").read()
def js_dq(t): return t.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
def js_sq(t): return t.replace("\\", "\\\\").replace("'", "\\'")
brief = ("THREE PUBLISHED WCAG COLOUR FAILURES IN GLASS'S OWN DEFAULTS, FOR AN 11.3.1 PATCH (written " + now + " on 2026-12-16). The owner asked on 2026-12-15 for WCAG AA colour on every dashboard; atlas's audit found six rows that land on glass, and glass's owner-95 table rules them: read " + BLp + "/design/owner-95-1215/VEHICLES.md section 2.5 (rows G-1 to G-6, each with glass's source at v11.3.0, the form, the witness and the sites), section 4's lane 1 row (this lane's gate) and section 7 (the close). Atlas's own audit files are named in VEHICLES; read them read-only. "
"THE WORK, on v11.3.0: G-1, the selected SegmentedTabs pill stands at 3:1 against its track by a 1 px edge in the perimeter ink, light and dark, the dark arm given its own measured scalar if it reads under 3:1; no bolder label. G-2, the DataTable's card label and header row take the strong muted ink to 4.5:1. G-3, a field's placeholder takes the on-glass muted ink to 4.5:1 on the field's resting, hovered and focused fills, light and dark. G-6, --destructive as text: read it on glass's card, popover and field grounds, light and dark; if any reads under 4.5:1 it is cured here, otherwise it is recorded for 11.4.0 as VEHICLES rules. G-4 and G-5 need no change; confirm each in one reading. A patch changes no corner, size, clock or name. "
"THE MIX-CRASH LANE runs beside this one for the same 11.3.1 (" + BLp + "/design/mix-crash-1131/, its driver bl-1131-mix-crash.js): G-1's edge mixes one level deep, in the form that lane leaves the perimeter ink, so read its current patch (with its file time) before you write G-1's edge, keep every colour you add to one level of color-mix(), and run G-1's cell on a site whose --foreground is itself a color-mix() in Playwright WebKit with the mix-crash patch applied. Before your gate, re-apply your patch on that lane's latest patch (git apply --check, then --3way) and re-run your witnesses there. "
"WITNESS: each row red on v11.3.0 and green on the cure by pixels (the drawn colours composited on their real ground, not tokens), Chromium and Playwright WebKit (guarded --exclusive webkit), light and dark, fine and coarse pointer; types and the unit subset near the parts touched. DELIVER in the folder: one row patch per row in rows/ and a combined cure.patch over v11.3.0, the readings, LANDING.md with the contrast numbers before and after and the bytes, a CHANGELOG line for 11.3.1 by what a reader sees, and SITES.md for every site that shows these parts (atlas, value.js, fourier, keyframes.js, Home Assistant, daraksha, the wedding tracker and the others read at their origin/master), each told what changes, in outward prose. The permission check refuses rm -rf on lane trees: make one tree, reuse it, and list what remains in ROOT.")
s = src
s = s.replace("const DIR = BL + '/design/mix-crash-1131'", "const DIR = BL + '/design/wcag-1131'")
assert "/design/wcag-1131'" in s
s, n = re.subn(r'const BRIEF = ".*?"\n', lambda m: 'const BRIEF = "' + js_dq(brief) + '"\n', s, count=1, flags=re.S); assert n == 1
s = s.replace("'mixcrash-build-'", "'wcag1131-build-'").replace("'mixcrash-critic-'", "'wcag1131-critic-'")
s = s.replace(js_sq("glass-ui's dock edge-mix crash row for 11.3.1"), js_sq("glass-ui's WCAG colour rows for 11.3.1"))
s = s.replace("name: 'bl-1131-mix-crash'", "name: 'bl-1131-o95-wcag'")
s, n = re.subn(r"description: '.*?',\n", lambda m: "description: '" + js_sq("three published WCAG colour failures in glass's defaults (the selected pill, the table's labels, the placeholder), with --destructive read, for an 11.3.1 patch beside the mix-crash row; build then critic, up to 3 rounds (Opus)") + "',\n", s, count=1); assert n == 1
s = s.replace("return { item: 'bl-1131-mix-crash', rounds }", "return { item: 'bl-1131-o95-wcag', rounds }")
assert "mixcrash-build" not in s and "'bl-1131-mix-crash'" not in s
open(DRV + "bl-1131-o95-wcag.js", "w").write(s)
print("ok")
