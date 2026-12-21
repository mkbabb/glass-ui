# Derives dock-pass-14.js from dock-pass-13.js (in the repo, so a reboot cannot lose it).
import re
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "dock-pass-13.js").read()
def js(t): return t.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
def rep(a, b, n=None):
    global s
    c = s.count(a)
    assert c >= 1 and (n is None or c == n), (a[:80], c)
    s = s.replace(a, b)
rep("name: 'dock-pass-13'", "name: 'dock-pass-14'")
s, n = re.subn(r"  description: '.*?',\n", lambda m: "  description: '" + js("The dock redesign's fourteenth pass to RULINGS-13, for the dock-redesign minor: a harness seat, a source seat (M0b merge of 11.4.0 if tagged), one whole measure with the GPU flags, then an adversarial verify (Opus)") + "',\n", s, count=1); assert n == 1
rep("RULINGS-12.md (its final sections are the one source of record: \"The thirteenth pass\\'s order (final, after the fold)\", \"The ready list (final, after the fold)\", \"The REMOVES list (final, after the fold)\" and \"The budget arithmetic (final, after the fold)\"",
    "RULINGS-13.md (its final sections are the one source of record: \"The fourteenth pass\\'s order\", \"The ready list\", \"The REMOVES list\" and \"The budget arithmetic\", as fold-13\\'s two rounds left them")
rep("ORCH-LINES-12.md, ORCH-LINES-11.md and ORCH-LINES-10.md (BINDING), fold-12.md, MEASURE-12.md and verify-12.md (the state you start from)",
    "ORCH-LINES-13.md, ORCH-LINES-12.md and ORCH-LINES-11.md (BINDING), fold-13.md, __MSTART__ and __VSTART__ (the state you start from)")
new_lines = ("The owner\\'s questions in RULINGS-13\\'s list carry their defaults (21: the current fill\\'s dark step as RU-382 reads it with blur; 23: a 1 px edge at 3:1 on the current seat, hovers fade in over 120 ms; 24: nine tenths; 26: the release waits; 29: B as RULINGS-13 rules it, or back to him with its cost; 31: 44 px seats, the largest odd number of whole pages that fits, the glass as long as what it shows; 32: 2.4 s after a hover, 6 s and 3 s otherwise; 33: A). "
    "The owner\\'s strips (RU-416: q29 with its first frames named, q23 beside q21, q24 beside q23zpair) are shot where RULINGS-13\\'s order places them and named with their paths in MEASURE-14.md; the orchestrator sends them (ORCH-LINES-13 item 4). No published 11.0.2, 11.1.x, 11.2.x, 11.3.0 or 11.3.1 cure may regress, nor 11.4.0\\'s if it is merged. "
    "THE ORCHESTRATOR\\'S LINES (2026-12-20, ORCH-LINES-13): v11.3.1 and BM-1 are on the branch since the thirteenth pass. M0b merges 11.4.0 only if v11.4.0 is tagged when the source seat starts; otherwise the relay stays on --radius-md and R-21\\'s dock half waits. EVERY Chromium reader and strip runs with the GPU and ANGLE flags part H used (ORCH-LINES-13 item 3); a reading without them is printed as no-blur and never judges a colour, a contrast or a blur. The names bound is fewer than 80, so the build takes one name out (ORCH-LINES-13 item 2). A reading banked across a sleep of the Mac (pmset -g log) is void and taken again; nothing holds power (RU-403, ORCH-LINES-13 item 6). "
    "Corners are ruled by the rulings and /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/owner-95-1215/VEHICLES.md section 1.2; no corner is held. Every dock keeps its one outer layer (RU-357). "
    "A disk refusal (DISK-LOW, set below 30 GB free, cleared above 40) is a wait, not a stop: wait in the foreground, then run it as its own run. The session\\'s permission check refuses rm -rf in this worktree; never remove a tree by another route (Python, find -delete or any wrapper): make one tree a build, reuse it, and list what remains. "
    "The totality plan\\'s additions for this wave (' + BL + '/driver/resume/totality/TOTALITY.md, b19) stand as the rulings dispose of them. Opus for the pass; a Fable design seat only where a ruling needs a picture.")
s, n = re.subn(r"The owner\\'s questions in RULINGS-12\\'s final list carry their defaults.*?a Fable design seat only where a ruling needs a picture\.", lambda m: new_lines, s, count=1, flags=re.S); assert n == 1
rep("tip d79caf8cc or later; origin has d79caf8cc", "tip 1ac730457 or later; origin has 1ac730457")
rep("dock redesign\\'s thirteenth pass (wave W-I.8, the dock-redesign minor): items H1 to H5 of RULINGS-12\\'s final thirteenth-pass order", "dock redesign\\'s fourteenth pass (wave W-I.8, the dock-redesign minor): items H1 to H5 of RULINGS-13\\'s fourteenth-pass order")
rep("harness/m13/ (reuse m12\\'s pieces", "harness/m14/ (reuse m13\\'s pieces")
rep("H4\\'s strips (q29 from B\\'s prototype beside A and atlas\\'s lift, light and dark; q23, q23zpair and q24 with the edge and the relay; q21 with its label corrected) are shot now, first among H\\'s outputs, and named in part H with their paths, because they go to the owner before S (ORCH-LINES-12 item 6).",
    "Read and run every Chromium cell with the GPU and ANGLE flags (ORCH-LINES-13 item 3).")
rep("SOURCE seat of the dock redesign\\'s thirteenth pass. The harness seat has built H1 to H5", "SOURCE seat of the dock redesign\\'s fourteenth pass. The harness seat has built H1 to H5")
rep("First M0, M0b and M0c (RULINGS-12\\'s S with the orchestrator\\'s lines above): M0 merges the published tag v11.3.1 into bl/dock/wi8", "First M0b (RULINGS-13\\'s S with the orchestrator\\'s lines above): it merges the published tag v11.4.0 into bl/dock/wi8 if that tag exists when you start, and otherwise merges nothing")
rep("Then S1 to S7 of RULINGS-12\\'s final thirteenth-pass order", "Then S1 to S7 of RULINGS-13\\'s fourteenth-pass order")
rep("MEASURE seat of the dock redesign\\'s thirteenth pass: item M of RULINGS-12\\'s final thirteenth-pass order", "MEASURE seat of the dock redesign\\'s fourteenth pass: item M of RULINGS-13\\'s fourteenth-pass order")
rep("ADVERSARIAL VERIFIER of the thirteenth pass", "ADVERSARIAL VERIFIER of the fourteenth pass")
rep("glass-ui-dock13.tgz", "glass-ui-dock14.tgz")
rep("MEASURE-13", "MEASURE-14")
rep("verify-13", "verify-14")
rep("named *-13*", "named *-14*")
s = s.replace("RULINGS-12", "RULINGS-13")
s = s.replace("ORCH-LINES-12.md, the logs", "ORCH-LINES-13.md, the logs")
for a, b in [("'harness-13", "'harness-14"), ("'source-13", "'source-14"), ("'measure-13", "'measure-14"), ("'verify-13", "'verify-14")]:
    s = s.replace(a, b)
s = s.replace("__MSTART__", "MEASURE-13.md").replace("__VSTART__", "verify-13.md")
left = re.findall(r"thirteenth-pass|thirteenth pass|d79caf8cc|v11\.3\.1 into|H4\\'s strips|dock13|fold-12", s)
print("left:", left)
open(DRV + "dock-pass-14.js", "w").write(s)
print("ok")
