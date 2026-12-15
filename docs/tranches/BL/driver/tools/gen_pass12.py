# Derives dock-pass-12.js from dock-pass-11.js (in the repo, so a reboot cannot lose it).
import re
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "dock-pass-11.js").read()
def js(t): return t.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
def rep(a, b, n=None):
    global s
    c = s.count(a)
    assert c >= 1 and (n is None or c == n), (a[:70], c)
    s = s.replace(a, b)
rep("name: 'dock-pass-11'", "name: 'dock-pass-12'")
s, n = re.subn(r"  description: '.*?',\n", lambda m: "  description: '" + js("The dock redesign's twelfth pass to RULINGS-11, for the dock-redesign minor: a harness seat, a source seat (M0 merge of v11.3.0 first), one whole measure, then an adversarial verify (Opus)") + "',\n", s, count=1); assert n == 1
rep("RULINGS-10.md (its final sections are the one source of record: \"The eleventh pass\\'s order (final)\", \"The ready list (final)\", \"The REMOVES list (final)\" and \"The budget arithmetic (final)\"",
    "RULINGS-11.md (its final sections are the one source of record: \"The twelfth pass\\'s order (final, after fold-11\\'s two rounds)\", \"The ready list (final, ...)\", \"The REMOVES list (final, ...)\" and \"The budget arithmetic (final, ...)\"")
rep("ORCH-LINES-10.md and ORCH-LINES-9.md (BINDING), fold-10.md, MEASURE-11.md and verify-11.md (the state you start from)",
    "ORCH-LINES-11.md, ORCH-LINES-10.md and ORCH-LINES-9.md (BINDING), fold-11.md, __MSTART__ and __VSTART__ (the state you start from)")
rep("The owner\\'s questions in RULINGS-10\\'s final list carry their defaults (26: the release waits; 31: 44 px seats, an odd number of whole pages, the dock as long as what it shows; 32: the fixed waits). No published 11.0.2, 11.1.x or 11.2.x cure may regress.",
    "The owner\\'s questions in RULINGS-11\\'s final list carry their defaults (26: the release waits; 31: 44 px seats, an odd number of whole pages, the dock as long as what it shows; 32: the fixed waits; 33: the persistent region stays in the folded face). No published 11.0.2, 11.1.x, 11.2.x or 11.3.0 cure may regress.")
rep("v11.2.2 is tagged (on 3dcbcec54), so M0 merges v11.2.2. This release is the dock-redesign minor, numbered when it ships; it is not 11.3.0, which ships the API lane and T-17 ahead of it (release/11.3.0, landing now). If v11.3.0 is tagged before the measure, the measure seat merges it first as M0\\'s second half.",
    "v11.3.0 is published (on f4f316d1d, 2026-12-09), so M0 merges v11.3.0 (ORCH-LINES-10 item 16, RU-298). This release is the dock-redesign minor, numbered when it ships. If a later tag (11.4.0) is published before the measure, the measure seat merges it first as M0\\'s second half. BM-1 has its own lane (driver/bm-1-toggle.js); its rows land with this release.")
rep("tip 413bf02d4 or later; origin has 413bf02d4", "tip 56e443d95 or later; origin has 56e443d95")
rep("items H1 to H8 of RULINGS-10\\'s final eleventh-pass order", "items H1 to H5 of RULINGS-11\\'s final twelfth-pass order")
rep("dock redesign\\'s eleventh pass (wave W-I.8, the dock-redesign minor)", "dock redesign\\'s twelfth pass (wave W-I.8, the dock-redesign minor)")
rep("harness/m11/ (reuse m10\\'s pieces", "harness/m12/ (reuse m11\\'s pieces")
rep("H6\\'s strips wait for the measure seat where RULINGS-10 says", "H5\\'s strips wait for the measure seat where RULINGS-11 says")
rep("SOURCE seat of the dock redesign\\'s eleventh pass. The harness seat has built H1 to H8", "SOURCE seat of the dock redesign\\'s twelfth pass. The harness seat has built H1 to H5")
rep("First M0 (RULINGS-10\\'s S M0 with the orchestrator\\'s lines above): merge the published tag v11.2.2 (which carries 11.2.1 and 11.2.2) into bl/dock/wi8",
    "First M0 (RULINGS-11\\'s S M0 with the orchestrator\\'s lines above): merge the published tag v11.3.0 into bl/dock/wi8")
rep("Then S1 to S9 of RULINGS-10\\'s final eleventh-pass order", "Then S1 to S7 of RULINGS-11\\'s final twelfth-pass order")
rep("MEASURE seat of the dock redesign\\'s eleventh pass: item M of RULINGS-10\\'s final eleventh-pass order", "MEASURE seat of the dock redesign\\'s twelfth pass: item M of RULINGS-11\\'s final twelfth-pass order")
rep("If v11.3.0 was tagged after the source seat\\'s M0", "If a later tag was published after the source seat\\'s M0")
rep("ADVERSARIAL VERIFIER of the eleventh pass", "ADVERSARIAL VERIFIER of the twelfth pass")
rep("glass-ui-dock11.tgz", "glass-ui-dock12.tgz")
rep("MEASURE-11", "MEASURE-12")
rep("verify-11", "verify-12")
rep("named *-11*", "named *-12*")
s = s.replace("RULINGS-10", "RULINGS-11")
s = s.replace("ORCH-LINES-10.md, the logs", "ORCH-LINES-11.md, the logs")
for a, b in [("'harness-11", "'harness-12"), ("'source-11", "'source-12"), ("'measure-11", "'measure-12"), ("'verify-11", "'verify-12")]:
    s = s.replace(a, b)
s = s.replace("__MSTART__", "MEASURE-11.md").replace("__VSTART__", "verify-11.md")
left = re.findall(r"eleventh-pass|RULINGS-10[^.]|413bf02d4|H1 to H8|S1 to S9|dock11", s)
print("left:", left)
open(DRV + "dock-pass-12.js", "w").write(s)
print("ok")
