# Derives dock-rulings-14.js from dock-rulings-13.js. Renames first, ORCH/MATTERS last.
import re
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "dock-rulings-13.js").read()
def js(t): return t.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
def rep(a, b, n=None):
    global s
    c = s.count(a)
    assert c >= 1 and (n is None or c == n), (a[:70], c)
    s = s.replace(a, b)
rep("name: 'dock-rulings-13'", "name: 'dock-rulings-14'")
rep("src at d344b45af (tip 1ac730457), the thirteenth pass\\'s harness, logs and rows", "src at ae083394b (tip 2abc8c061), the fourteenth pass\\'s harness, logs and rows")
rep("branch tip 1ac730457 or later", "branch tip 2abc8c061 or later")
rep("fourteenth-pass", "fifteenth-pass")
rep("the fourteenth pass\\'s order", "the fifteenth pass\\'s order")
rep("before the fourteenth pass", "before the fifteenth pass")
rep("RULING seat for the thirteenth pass", "RULING seat for the fourteenth pass")
rep("The thirteenth measure says NOT READY", "The fourteenth measure says NOT READY")
rep("redesign\\'s thirteenth measure", "redesign\\'s fourteenth measure")
rep("RULINGS-13", "RULINGS-14")
rep("RULINGS-12.md (RU-323 to RU-380,", "RULINGS-13.md (RU-381 to RU-431,")
rep("RULINGS-12", "RULINGS-13")
rep("ORCH-LINES-12.md", "ORCH-LINES-13.md")
rep("numbered from RU-381", "numbered from RU-432")
rep("MEASURE-13", "MEASURE-14")
rep("verify-13", "verify-14")
rep("fold-13", "fold-14")
rep("challenge-13-", "challenge-14-")
rep("with -13 in the name", "with -14 in the name")
rep("whose name contains -9m", "whose name contains -14")
rep("(wave W-I.8, the dock-redesign minor)", "(wave W-I.8, 12.0.0\\'s dock half: " + js("BL/design/v1200/PLAN.md sections 1.4, 4.5 and 7 bind it; it tags nothing of its own") + ")")
rep("expect claude-opus-5-5", "expect claude-opus-5-6, or claude-opus-5-5")
ORCH = ("The orchestrator read MEASURE-14 and verify-14 (2026-12-23) and asks you to rule on these explicitly (observations to VERIFY, not conclusions): "
"(1) CONVERGE. This is the fourteenth pass. The owner's words are that the dock is a mess with all of this complexity, and the code is 1,926 lines over 11.1.0's. A cure that has failed its reading in three builds is not tried a fourth time in the same form: its feature is dropped, or the form that already works on a published version or in a site is taken. Prefer the ruling that deletes. Rule for each failing line whether it is a thing the owner would see, a site's use, or a harness artefact, and let the fifteenth be the last source pass before his answer on size: say which lines, if any, would still be red after it. "
"(2) B, THE DOCK IN A ROW, FAILS AGAIN AND BLOCKS. S1's carrier holds the glass still and the icons now jump in one frame, 33.3 px at 1440 and 119.6 px at 390, at nearly full opacity, on every open and fold verify-14 read in Chromium (WebKit unread), where atlas's header with its lift moves 0 px. B also raises one ResizeObserver loop error on every 390 open in three engines and steps gregg's dock 43.83 px under Reduce Motion with its branch out; with gregg's branch in, the glass goes 22 px the wrong way and then 171 to 223 px back in one frame at 1440, which the continuity clause passes because it ignores direction. B has now failed in each build that carried it. The orchestrator's recommendation, for you to test against the source: retire B and its lines, take question 29's A (the published form, which pushes its neighbours) as the default, and let a site that wants nothing to move lift the dock out of its row as atlas's header does, in one README sentence. Rule what gregg and atlas then keep. The continuity clause reads direction and every painted child, icons included, in whatever form is ruled. "
"(3) verify-14's other refutations, each by name: G-15's 2.89:1 is one side of the dials' edge, on a half-lit device pixel, and the owner's strip prints 4.40; the control clock is GREEN without the icon seat's edge leg or any current-fill leg; the atlas draft hides a 7.08 px step beside 2.20 and 2.72 on atlas's own header; w-atlas-preset and the one-glyph faces are unnamed (figure-tools' 102 by 56 faces print FAIL); start loads reached 28, not 16; six wrong strip labels. OWNER-READ question 29 says the jump is fixed, which is false: rewrite it, and nothing goes to him or to atlas saying so. "
"(4) The remaining reds on the top line: names 80; G-10; G-2 and G-4's seat-set first row at 98 to 101 ms in WebKit against 94.4; judge13's path clause on p3-swap-xf-dark (2 of 6 takes); the run's press moving the page 1.3 to 3.1 px under Reduce Motion; p3-swap-xf-rm's 79 ms edges; G-14's 36 failures v11.3.1 lacks; the units' two demo kills; five plants that bite in neither engine and four lines with no WebKit plant; the witnesses owed since RU-399. A gate whose plant has not bitten in two passes is replaced by one that bites or dropped with its reason, not owed again. "
"(5) The verifier's owner view: the four-button capsule at 320 px shows a sliver of the current page past the round end, which he would call a mess; rule its cure. In dark on the warm page the plate reads nearer a brown card than glass. "
"(6) RELEASES. v11.4.0 is tagged (380ec2b57) and pushed, unpublished only because a token expired: the next source seat merges the tag (RU-409, R-21's dock half). 11.4.1 is landing on release/11.4.1: the merge takes it if tagged by then, and otherwise hand-ports rows 3 and 4 of design/tests-1141 and its landing's rest read (design/tests-1141/LANDING.md, last section); only rows 1 and 2 apply as patches. The 11.5.0 minor is not merged here (PLAN section 7 item 8). Its defaults lane found that a cancelled drag chooses a tab in its own useDragMorph.ts, which DockLayerGroup.vue:154 also drags through; the minor's landing cures it, and the redesign adds a cancel cell for its switcher. The redesign ships inside 12.0.0, so its 17 removals are breaking changes with no aliases, and its drafts say 12.0.0. "
"(7) SIZE. Code 6,667 against 4,741; G-16 113,023 B against 104,297; both under v11.3.1 by 226 lines and 3,640 B. Question 26 has been with the owner since 2026-12-19, default A (the release waits), recommendation D (the published dock it replaces is the budget). Restate it in at most five plain sentences with the lines B's retirement gives back. Do not grow the dock past this build for anything but a cure or his own asks.")
MATTERS = ("The open matters: (a) every item on MEASURE-14.md's top line (NOT READY) and every reading in its parts H, S and M; (b) every refutation and smaller fault in verify-14.md, each by name; (c) what MEASURE-14 did not run (its not_run list, the owed witnesses, the icon jump in WebKit, the owner's Safari look); (d) the inbound dock items since RULINGS-13 (audit/INBOUND.md from 2026-12-20, atlas's R12 dock rows and design/atlas-r12/, ORCH-LINES-13, PLAN.md section 7) and the owner questions open in OWNER-READ.md; (e) the step-10 messages, rewritten from the final rulings for 12.0.0.")
s, n = re.subn(r"const ORCH = '.*?'\n", lambda m: "const ORCH = '" + js(ORCH) + "'\n", s, count=1, flags=re.S); assert n == 1
s, n = re.subn(r"const MATTERS = '.*?'\n", lambda m: "const MATTERS = '" + js(MATTERS) + "'\n", s, count=1, flags=re.S); assert n == 1
body = re.sub(r"const (ORCH|MATTERS) = '.*?'\n", "", s, flags=re.S)
print("left outside ORCH/MATTERS:", re.findall(r"RULINGS-12[^.]|MEASURE-13|verify-13|fold-13\b|challenge-13|d344b45af|1ac730457|RU-381 *\b(?! to)|thirteenth", body))
open(DRV + "dock-rulings-14.js", "w").write(s)
print("ok")
