# Derives dock-rulings-13.js from dock-rulings-12.js. Renames first, ORCH/MATTERS last.
import re
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "dock-rulings-12.js").read()
def js(t): return t.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
def rep(a, b, n=None):
    global s
    c = s.count(a)
    assert c >= 1 and (n is None or c == n), (a[:70], c)
    s = s.replace(a, b)
rep("name: 'dock-rulings-12'", "name: 'dock-rulings-13'")
rep("src at 5fe1aa045 (tip d79caf8cc), the twelfth pass\\'s harness, logs and rows", "src at d344b45af (tip 1ac730457), the thirteenth pass\\'s harness, logs and rows")
rep("branch tip d79caf8cc or later", "branch tip 1ac730457 or later")
rep("thirteenth-pass", "fourteenth-pass")
rep("the thirteenth pass\\'s order", "the fourteenth pass\\'s order")
rep("before the thirteenth pass", "before the fourteenth pass")
rep("RULING seat for the twelfth pass", "RULING seat for the thirteenth pass")
for a, b in [("The twelfth measure says NOT READY", "The thirteenth measure says NOT READY"),
             ("description: 'Rule on the dock redesign\\'s twelfth measure", "description: 'Rule on the dock redesign\\'s thirteenth measure")]:
    if a in s: rep(a, b)
rep("RULINGS-12", "RULINGS-13")
rep("RULINGS-11.md (RU-254 to RU-322,", "RULINGS-12.md (RU-323 to RU-380,")
rep("RULINGS-11", "RULINGS-12")
rep("ORCH-LINES-11.md", "ORCH-LINES-12.md")
rep("numbered from RU-323", "numbered from RU-381")
rep("MEASURE-12", "MEASURE-13")
rep("verify-12", "verify-13")
rep("fold-12", "fold-13")
if "challenge-12-" in s: rep("challenge-12-", "challenge-13-")
rep("with -12 in the name", "with -13 in the name")
ORCH = ("The orchestrator read MEASURE-13 and verify-13 (2026-12-20) and asks you to rule on these explicitly (observations to VERIFY, not conclusions): "
"(1) verify-13 holds NOT READY and refutes ten of MEASURE-13's claims; rule each by name. Part M ran every Chromium reader and strip without the GPU flags part H used, so SwiftShader drew no backdrop blur: its q21 and q23 strips show page text under the dock's words, and its dark-word readings are artefacts (with blur, 8 % reads 4.50 and 7 % 4.63), so RU-368 was left unbuilt on an artefact; the segment's press reads 0.005 apart, not 0.011. Rule that every Chromium reader and strip runs with the GPU flags, and build RU-368. B makes gregg's figure title move 48 px under Reduce Motion with gregg's branch in, unrecorded. The names line is 80 by RU-63's documented attributes (data-capsule), not 79. S4 inverted the published long-press cure's own unit test (GlassDock.click-integrity.test.ts) to the regression: RU-240 long is RED, every theme-seat tap lands on the dock in every context, a regression of 790b07b54. ru190-platedock was read on another plant's build. About 98 earlier plants never ran their WebKit legs, so lines marked GREEN in both engines are not. The control clock's edge snaps in one frame on current tabs and triggers. RU-348's witness never ran in a browser. strip-q29-13 shows rest frames only: B's plate steps 33.32 px between consecutive frames at the open's and the fold's start. "
"(2) The budget: code lines 6,658 against 4,741 (1,917 over; 235 under v11.3.1's 6,893); G-16 112,804 B against 104,297 (8,507 over; 3,859 under v11.3.1); names 80 or 79 by the method (rule the method). Question 26 went to the owner on 2026-12-19 with the census (census-q26-12.md: three branches no site uses, about 90 lines) and the recommendation of D; its default A holds until he answers. Rule what the fourteenth build does under each answer, and do not grow the dock past this build for anything but a cure or the owner's own asks. "
"(3) The failing lines on MEASURE-13's top line: B's glass stepping 33.3 px in one frame at the open's and the fold's start (the owner's law: nothing changes instantly; rule B's form again, or put question 29 back to him with A, B's cost and atlas's lift); G-3's returning face jumping 19.7 to 22.1 px at 0.3 to 0.5 opacity on six of eight 25 % cells; G-2 and G-4's seat-set first row at 83 to 92 ms against 34 (S1's hold for a removed seat holds the plate); G-10 in WebKit and gregg's reduced branch out (the plate steps 119.7 px in one frame); G-11's fold trigger frames; G-12's CAPSULE-RADIUS under a host's 999px rest; G-14's failures v11.3.1 lacks; G-15's BM-1 toggle face at 2.45 to 2.85 against 3:1; RU-240 long (the regression above); the edge-mix crash in WebKit 2311 on the static e+d mix, which v11.3.1 draws; the units' layout-measure failure from b9383313f; RU-302's twelve comment lines naming rulings and measures; the owed witnesses; the plants that do not bite; and the plants not read because the Mac slept at 18:59. Rule each cure at its root, with its witness and a plant that bites, and rule how a measure survives the Mac sleeping. "
"(4) Releases: v11.3.1 is merged (M0) and BM-1 has landed with its held-press fix (M0c). 11.4.0 is in its second landing part and is expected in late December: the next source seat merges it if it has tagged (M0b), and R-21's dock half and the opaque switch's README line land with it. "
"(5) The owner's eye (verify-13's owner view): a calmer dock with rounded-square buttons and a current page outlined in a thin edge whose fill is barely there (10, 8 and 7 % look alike); in q29 a dock that opens over its row and covers part of the legend's last word while nothing beside it moves at rest, but B's 33 px one-frame step shows in no strip; the pressed Format on the action row looks the same as a hovered Copy; the current Grid's glyph frame is boxed inside its edge; and row184 shows an empty stretch of held glass at 97 and 121 ms. The owner has questions 21, 23, 24, 26 and 29 open (strips sent 2026-12-19). Reconcile each with his order of 2026-12-15 and his law, and say which strips he should see again.")
MATTERS = ("The open matters: (a) every item on MEASURE-13.md's top line (NOT READY) and every reading in its parts H, S and M; (b) every refutation and smaller fault in verify-13.md, each by name; (c) what MEASURE-13 did not run (its not_run list: about 98 plants' WebKit legs, 44 plants' Chromium legs, the owed witnesses, the owner's Safari look); (d) the inbound dock items since RULINGS-12 (audit/INBOUND.md from 2026-12-19, ORCH-LINES-12 and its question 26 census) and the owner questions open in OWNER-READ.md; (e) the step-10 messages, rewritten from the final rulings for the dock-redesign minor.")
s, n = re.subn(r"const ORCH = '.*?'\n", lambda m: "const ORCH = '" + js(ORCH) + "'\n", s, count=1, flags=re.S); assert n == 1
s, n = re.subn(r"const MATTERS = '.*?'\n", lambda m: "const MATTERS = '" + js(MATTERS) + "'\n", s, count=1, flags=re.S); assert n == 1
body = re.sub(r"const (ORCH|MATTERS) = '.*?'\n", "", s, flags=re.S)
left = re.findall(r"RULINGS-11[^.]|MEASURE-12|verify-12|fold-12\b|challenge-12|5fe1aa045|d79caf8cc|RU-323\b", body)
print("left outside ORCH/MATTERS:", left)
open(DRV + "dock-rulings-13.js", "w").write(s)
print("ok")
