# Derives bm-1-toggle.js from bm-6-presentations.js (in the repo, so a reboot cannot lose it).
import re, sys
now = sys.argv[1]
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
TR = "/Users/mkbabb/Programming/glass-ui/docs/tranches"
src = open(DRV + "bm-6-presentations.js").read()
m = re.search(r'const BRIEF = "(.*?)"\n', src, re.S)
tail = m.group(1)[m.group(1).index(' THE BASE: v11.3.0'):]
def js_dq(t): return t.replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n')
def js_sq(t): return t.replace('\\', '\\\\').replace("'", "\\'")
brief = ("BM-1, THE TOGGLE'S NEW FACE AND THE THEME'S ONE CROSSFADE, FOR THE DOCK-REDESIGN MINOR (written " + now + " on 2026-12-15). The dock redesign does not tag without it (RULINGS-11, RU-301 as amended; ORCH-LINES-11 item 2). Read in full first: " + TR + "/BM/waves/BM-1.md, " + TR + "/BL/driver/RELEASE-TRAIN.md brief B20 (line ~1054; its BM-1 half), " + TR + "/BL/driver/resume/totality/TOTALITY.md row 20 (b20-bm1-bm2), " + TR + "/BM/study/DESIGN.md section 9 and where BM-1 cites it, " + TR + "/BM/PROGRESS.md, and " + TR + "/BL/design/dock/wi8/RULINGS-11.md where it names BM-1 and the toggle (verify-11's owner view: the capsule's nine-tenths black sun dwarfs the small glyphs and is the loudest thing in every frame). THE WORK: BM-1, the toggle's new face (the owner's order O-428 and BM's ratified section 9: the coloured face, not a solid black sun) and the theme's one crossfade (O-333), with its rows 107, 189 and 191 where they are BM-1's. Re-read its release/11.1.1 cites on v11.3.0 first (the toggle's name 9cbb5a314, the dock 0f76cef5b). The toggle lives in the DarkModeToggle component, not the dock's files: keep clear of the dock's files, which the redesign owns, and say how the rows stack with bl/dock/wi8 (read with git -C, never check out). 11.2.2's leave the pointer did not make (a theme turn's view transition keeps an open dock open) must stay green. BM-2 is not this lane. Nothing changes instantly; the theme turns in one crossfade with weight.")
s = src.replace("const DIR = '" + TR + "/BM/build/bm-6'", "const DIR = '" + TR + "/BM/build/bm-1'")
assert "const DIR = '" + TR + "/BM/build/bm-1'" in s
s = re.sub(r'const BRIEF = ".*?"\n', lambda mm: 'const BRIEF = "' + js_dq(brief) + tail + '"\n', s, count=1, flags=re.S)
s = s.replace("'bm6-build-'", "'bm1-build-'").replace("'bm6-critic-'", "'bm1-critic-'")
s = s.replace("glass-ui\\'s BM-6, the presentations, for 11.4.0", js_sq("glass-ui's BM-1, the toggle, for the dock-redesign minor"))
s = s.replace("name: 'bm-6-presentations'", "name: 'bm-1-toggle'")
s = re.sub(r"description: '.*?',\n", lambda mm: "description: '" + js_sq("BM-1, the toggle's new face and the theme's one crossfade, for the dock-redesign minor: build then adversarial critic, up to 3 rounds (Opus)") + "',\n", s, count=1)
s = s.replace("return { item: 'bm-6-presentations', rounds }", "return { item: 'bm-1-toggle', rounds }")
s = s.replace("a CHANGELOG line per row for 11.4.0's section", "a CHANGELOG line per row for the dock-redesign minor's section")
assert "bm6" not in s and "bm-6" not in s
open(DRV + "bm-1-toggle.js", "w").write(s)
print("ok")
