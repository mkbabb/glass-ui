# Derives dock-rulings-12.js from dock-rulings-11.js (kept in the repo so a reboot cannot lose it).
# The renames run first and ORCH/MATTERS go in last, so the renames never touch the new text
# (gen_rulings11 inserted first, which turned its "since RULINGS-10" into "since RULINGS-11").
import re
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "dock-rulings-11.js").read()
def js(t): return t.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
def rep(a, b, n=None):
    global s
    c = s.count(a)
    assert c >= 1 and (n is None or c == n), (a[:70], c)
    s = s.replace(a, b)
rep("name: 'dock-rulings-11'", "name: 'dock-rulings-12'")
rep("src at 51be9b238, the eleventh pass\\'s harness, logs and rows", "src at 5fe1aa045 (tip d79caf8cc), the twelfth pass\\'s harness, logs and rows")
rep("branch tip 56e443d95 or later", "branch tip d79caf8cc or later")
rep("twelfth-pass", "thirteenth-pass")
rep("the twelfth pass\\'s order", "the thirteenth pass\\'s order")
rep("before the twelfth pass", "before the thirteenth pass")
rep("RULING seat for the eleventh pass", "RULING seat for the twelfth pass")
for a, b in [("The eleventh measure says NOT READY", "The twelfth measure says NOT READY"),
             ("description: 'Rule on the dock redesign\\'s eleventh measure", "description: 'Rule on the dock redesign\\'s twelfth measure")]:
    if a in s: rep(a, b)
rep("RULINGS-11", "RULINGS-12")
rep("RULINGS-10.md (RU-189 to RU-253,", "RULINGS-11.md (RU-254 to RU-322,")
rep("RULINGS-10", "RULINGS-11")
rep("ORCH-LINES-10.md", "ORCH-LINES-11.md")
rep("numbered from RU-254", "numbered from RU-323")
rep("MEASURE-11", "MEASURE-12")
rep("verify-11", "verify-12")
rep("fold-11", "fold-12")
if "challenge-11-" in s: rep("challenge-11-", "challenge-12-")
rep("with -11 in the name", "with -12 in the name")
ORCH = ("The orchestrator read MEASURE-12 and verify-12 (2026-12-19) and asks you to rule on these explicitly (observations to VERIFY, not conclusions): "
"(1) verify-12 holds NOT READY and corrects MEASURE-12 on four counts; rule each by name. The vertical pane is not GREEN while its plant ru209-nohold reads firstMove 0 (RU-256). CAPSULE-RADIUS was printed held under the corner hold that ORCH-LINES-11 item 8 lifted at 00:48 on 2026-12-16, so its witness never ran: the harness seat's resume text still carried the hold, and this pass's S4 built the corners by owner-95-1215/VEHICLES.md section 1.2; rule the corners on that table and name each corner gate's witness. A run dock that mounts folded shows no current page once it opens (no .dock-run-mark 2.5 s after a hover-open): dockRunReadingOf no longer carries the run-port reading v11.3.0 wrote on open, a regression no gate reads. q33's labels name six pages where the frame shows three. Rule its seven minor corrections too (verify-12.md). "
"(2) The budget: code lines 6,600 against v11.1.0's 4,741 (1,859 over; 293 under v11.3.0's 6,893); G-16 112,225 B against 104,297 (7,928 over; 4,438 under v11.3.0); names 79. Twelve passes have closed 293 lines of a 2,152-line gap. Question 26 is still the owner's, and its default A keeps the release waiting. Rule either a plan that reaches the bound through a named set of removals with their line counts, or question 26 put to him again with this build's numbers and your recommendation; say which. Rule MEASURE-12's coverage reading (RU-268 (c): 356 of 4,641 code lines run by neither the units nor the tour, all of useDockHold.ts among them; 96 of 285 CSS rules never match in the tour) as removals wherever the code is dead, and as owed witnesses where it is not. "
"(3) The failing lines on MEASURE-12's top line: G-2 and G-4's seat hidden in its lane (RU-274); G-3's staying face on all twelve reversal cells (RU-275); swap's turn (RU-314); the 184 px route; G-11's forced layout (useDockRun.ts:579); G-13's concentric ends (the seat relay waits on 11.4.0's tokens); G-14's failures v11.3.0 lacks; hard cell 5 and its press variant; the root's box against v11.2.2's (RU-281 (1)); w-ha's fill on ink (RU-291); dblpress (RU-262); the orphan-css-partial unit (a11y-fallback.css:79-83 unlayered); the README's props table still giving pill as the default; and the plants with no bite (M3). Rule each cure at its root, with its witness and a plant that bites. "
"(4) Releases since RULINGS-11. v11.3.1 is published (2026-12-16: the WCAG colour rows, and a docs note on the dock's edge in WebKit build 2311); the next source seat merges it first. 11.4.0 is in its landing: BM's parts, then the owner's 2026-12-15 order (the three role corners --radius-mark, --radius-control and --radius-surface; the Chip's rounded shape; the opaque switch; the hints, strips, scroll latch and slider glide). When it tags, the redesign merges it (ORCH-LINES-11 item 4), and the seat relay and --radius-dock-card on --radius-surface land with its tokens. BM-1 (the toggle's face and the theme's one crossfade) lands in the dock-redesign minor with its close ruling's held-press fix (/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1/LANDING.md). Rule the merges and their order, and that none of 11.3.1's or 11.4.0's rows regress. "
"(5) The owner's eye (verify-12's owner view): in light every phone strip shows the dock inside a pale empty band at both ends, a second outline around the glass widest at 430 and 440 px (MEASURE-12 found it too: 7 to 32 px between the shed glass and the root's shadow at 360 to 440 px on a capsule dock, and no gate reads it); dark plates still read as smoked glass with the page showing through; the invitation's dock opened from folded marks no current page; on light docks a hovered button is barely distinct from the current page at 6.5 %; the grid glyph hides its own current disc; and q29 and the 184 px route each show a change that lands in one frame. Reconcile each with the owner's 2026-12-15 order (items less rounded, no full pills, hovers snappier and less in the way: /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/owner-95-1215/VEHICLES.md), BM's ratified choices and his open questions, and give him the strips again where a reading changes his question.")
MATTERS = ("The open matters: (a) every item on MEASURE-12.md's top line (NOT READY) and every reading in its parts H, S and M; (b) every refutation and smaller fault in verify-12.md, each by name; (c) what MEASURE-12 did not run (its not_run list, with the owed Safari look); (d) the inbound dock items since RULINGS-11 (audit/INBOUND.md from 2026-12-15: the owner's 2026-12-15 order and owner-95-1215/VEHICLES.md sections 1.2, 1.5 and 4's lane 7, with its questions 4 to 7, which restate questions 32, 29 and 24 and the round option, and question 25 closed; the 11.3.1 note on the dock's edge) and the owner questions open in OWNER-READ.md; (e) the step-10 messages, rewritten from the final rulings for the dock-redesign minor.")
s, n = re.subn(r"const ORCH = '.*?'\n", lambda m: "const ORCH = '" + js(ORCH) + "'\n", s, count=1, flags=re.S); assert n == 1
s, n = re.subn(r"const MATTERS = '.*?'\n", lambda m: "const MATTERS = '" + js(MATTERS) + "'\n", s, count=1, flags=re.S); assert n == 1
body = re.sub(r"const (ORCH|MATTERS) = '.*?'\n", "", s, flags=re.S)
left = re.findall(r"RULINGS-10[^.]|MEASURE-11|verify-11|fold-11\b|challenge-11|51be9b238|56e443d95|eleventh", body)
print("left outside ORCH/MATTERS:", left)
open(DRV + "dock-rulings-12.js", "w").write(s)
print("ok")
