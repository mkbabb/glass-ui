# Derives dock-rulings-11.js from dock-rulings-10.js (kept in the repo so a reboot cannot lose it).
import re
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "dock-rulings-10.js").read()
def js(t): return t.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
def rep(a, b, n=None):
    global s
    c = s.count(a)
    assert c >= 1 and (n is None or c == n), (a[:70], c)
    s = s.replace(a, b)
ORCH = ("The orchestrator read MEASURE-11 and verify-11 (2026-12-15) and asks you to rule on these explicitly (observations to VERIFY, not conclusions): "
"(1) verify-11 holds NOT READY and refutes thirteen of MEASURE-11's claims: :493 read against a spec ORCH-LINES-10 item 15 ruled stale and still named as RU-246's witness; seven GREEN lines on witnesses that did not run as ruled or plants that cannot bite (the vertical leaving pane, a popover's neighbours, the scrolled-run corner and the reopen, hard cell 1's films, the critic's press cells, the toolbar's edge, G-1's menu hold after M0's portalOpen port); twelve of RU-240's browser cells for 11.2.1's rows never ran; two owner strips whose labels their frames contradict (q19 shows no dialog; q25 calls a 41 px stadium the one-row corner) and q14 half of question 29's pair. Rule each by name. "
"(2) The budget: code lines 6,548 against v11.1.0's 4,741 (1,807 over) and 338 under v11.2.2's 6,886; G-16 111,736 B against 104,297 (7,439 over; 4,929 under v11.2.2); names 79. Question 26 is still the owner's; its default A keeps the release waiting. Rule what more goes on a reading, and put the table to him again with the eleventh build's numbers. "
"(3) The failing lines on MEASURE-11's top line: G-2 (outlet lanes, the corner off its rests, many-c360 hiding a seat), G-3 (the staying face off the plate's start edge on all twelve reversal cells), G-4 (swap corners, curves, ink overlaps, seatset-rm's plate in one frame), G-13's corners, RU-240 not built, G-11's one forced layout, ORCH line 5's loop errors in twelve of twelve reps and ro-loop in four projects, G-14's twenty-two failures v11.2.2 lacks, G-15's 5Y in dark, hard cell 5, the press-glide variant, the phone carousel beside four capsule seats at 320 and 360, atlas's rail trail, w-ha's fill, ringd's ring cut, w-pwords' stale fit flag (a regression), and the README's three lines. Rule each cure at its root, with its witness and a plant that bites. "
"(4) v11.3.0 is published (2026-12-09) and the next source seat merges it first (ORCH-LINES-10 item 16): rule the merge and that none of 11.3.0's shadow-root reads, dev-warning gate or API rows regress. "
"(5) The owner's eye (verify-11's owner view): the carousel reads clean on the phone strips, flush at the ends, whole pages; the capsule's nine-tenths black sun dwarfs the small glyphs and is the loudest thing in every frame; in light a hovered seat and the current one look like the same pill a shade apart; in dark the firmer plate reads as smoked glass on the grid and a brown card on the warm page. Reconcile each with BM's ratified choices and the owner's questions 10, 23 and 24, and give him the strips again where a reading changes his question.")
MATTERS = ("The open matters: (a) every item on MEASURE-11.md's top line (NOT READY) and every reading in its parts H, S and M; (b) every refutation and smaller fault in verify-11.md, each by name; (c) what MEASURE-11 did not run (its not_run list); (d) the inbound dock items since RULINGS-10 (audit/INBOUND.md from 2026-12-08: ORCH-LINES-10 items 12 to 16, the invitation's whole-seat readings and question 33, Home Assistant's 11.3.0 notes) and the owner questions open in OWNER-READ.md's eleventh section; (e) the step-10 messages, rewritten from the final rulings for the dock-redesign minor.")
s, n = re.subn(r"const ORCH = '.*?'\n", lambda m: "const ORCH = '" + js(ORCH) + "'\n", s, count=1, flags=re.S); assert n == 1
s, n = re.subn(r"const MATTERS = '.*?'\n", lambda m: "const MATTERS = '" + js(MATTERS) + "'\n", s, count=1, flags=re.S); assert n == 1
rep("name: 'dock-rulings-10'", "name: 'dock-rulings-11'")
rep("src at fd6dc77cc, the tenth pass\\'s harness, logs and rows", "src at 51be9b238, the eleventh pass\\'s harness, logs and rows")
rep("branch tip 413bf02d4 or later", "branch tip 56e443d95 or later")
rep("eleventh-pass", "twelfth-pass")
rep("the eleventh pass\\'s order", "the twelfth pass\\'s order")
rep("before the eleventh pass", "before the twelfth pass")
rep("RULING seat for the tenth pass", "RULING seat for the eleventh pass")
rep("The tenth measure says NOT READY", "The eleventh measure says NOT READY")
rep("description: 'Rule on the dock redesign\\'s tenth measure", "description: 'Rule on the dock redesign\\'s eleventh measure")
rep("(wave W-I.8, the dock-redesign minor, 11.3.0)", "(wave W-I.8, the dock-redesign minor)")
rep("RULINGS-10", "RULINGS-11")
rep("RULINGS-9.md (RU-123 to RU-188,", "RULINGS-10.md (RU-189 to RU-253,")
rep("RULINGS-9", "RULINGS-10")
rep("ORCH-LINES-9.md", "ORCH-LINES-10.md")
rep("numbered from RU-189", "numbered from RU-254")
rep("MEASURE-10", "MEASURE-11")
rep("verify-10", "verify-11")
rep("fold-10", "fold-11")
rep("challenge-10-", "challenge-11-")
rep("with -10 in the name", "with -11 in the name")
left = re.findall(r"RULINGS-9[^0-9]|MEASURE-10|verify-10|fold-10\b|challenge-10|fd6dc77cc|413bf02d4", s)
print("left:", left)
open(DRV + "dock-rulings-11.js", "w").write(s)
print("ok")
