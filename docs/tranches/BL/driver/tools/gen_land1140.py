# Derives bl-1140-landing.js (part 1) or bl-1140-landing-2.js (part 2) from bl-1131-landing.js.
# usage: gen_land1140.py PART NOW BASE
import re, sys
part, now, base = sys.argv[1:4]
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "bl-1131-landing.js").read()
suf = {"1": "", "2": "-2", "3": "-3", "4": "-4"}[part]
lab = {"1": "land1140", "2": "land1140b", "3": "land1140c", "4": "land1140d"}[part]
brief = open(DRV + "briefs/land-1140" + suf + ".txt").read().strip().replace("{NOW}", now).replace("{BASE}", base)
def js_dq(t): return t.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
def js_sq(t): return t.replace("\\", "\\\\").replace("'", "\\'")
name = "bl-1140-landing" + suf
desc = ("the 11.4.0 landing, part 4: what the release battery found: the phone Select's rows under 4.5:1 and its backdrop under Reduce Transparency, cells written for 11.3's design restated by ruling, then the whole exit gate A-B-A'd against v11.3.1; build then integration critic, up to 3 rounds (Opus)" if part == "4" else "the 11.4.0 landing, part 3: part 2's three close items, the latch's held option and the 14 px group label floor for atlas, then the release's whole reading on the head; build then integration critic, up to 3 rounds (Opus)" if part == "3" else "the 11.4.0 landing, part 1: the carousel rows, BM-3, BM-13, BM-5 and BM-6 with their rulings' fixes, onto release/11.4.0 cut from release/11.3.1; build then integration critic, up to 3 rounds (Opus)" if part == "1"
        else "the 11.4.0 landing, part 2: the corners, hints and strips, scroll latch and slider glide with their rulings' fixes, then the version, CHANGELOG, MIGRATION, boot graph, ratchet, gates and letters; build then integration critic, up to 3 rounds (Opus)")
s = s.replace("name: 'bl-1131-landing'", "name: '" + name + "'")
s, n = re.subn(r"description: '.*?',\n", lambda m: "description: '" + js_sq(desc) + "',\n", s, count=1); assert n == 1
s = s.replace("const DIR = BL + '/driver/release/land-1131'", "const DIR = BL + '/driver/release/land-1140" + suf + "'"); assert "land-1140" + suf + "'" in s
s = s.replace("Work on a git archive of release/11.3.1 as it stands", "Work on a git archive of release/11.4.0 as it stands"); assert "release/11.4.0 as it stands" in s
s, n = re.subn(r'const BRIEF = ".*?"\n', lambda m: 'const BRIEF = "' + js_dq(brief) + '"\n', s, count=1, flags=re.S); assert n == 1
s = s.replace("'land1131-build-'", "'" + lab + "-build-'").replace("'land1131-critic-'", "'" + lab + "-critic-'")
s = s.replace("11.3.1 landing", "11.4.0 landing (part " + part + " of " + ({"3": "3", "4": "4"}.get(part, "2")) + ")")
s = s.replace("return { item: 'bl-1131-landing', rounds }", "return { item: '" + name + "', rounds }")
assert "land1131" not in s and "'bl-1131-landing'" not in s and "release/11.3.1 as it stands" not in s
open(DRV + name + ".js", "w").write(s)
print("ok", name)
