# Derives dock-pass-13.js from dock-pass-12.js (in the repo, so a reboot cannot lose it).
import re
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "dock-pass-12.js").read()
def js(t): return t.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
def rep(a, b, n=None):
    global s
    c = s.count(a)
    assert c >= 1 and (n is None or c == n), (a[:70], c)
    s = s.replace(a, b)
rep("name: 'dock-pass-12'", "name: 'dock-pass-13'")
s, n = re.subn(r"  description: '.*?',\n", lambda m: "  description: '" + js("The dock redesign's thirteenth pass to RULINGS-12, for the dock-redesign minor: a harness seat (its strips to the owner first), a source seat (M0 merge of v11.3.1, BM-1's rows), one whole measure, then an adversarial verify (Opus)") + "',\n", s, count=1); assert n == 1
rep("RULINGS-11.md (its final sections are the one source of record: \"The twelfth pass\\'s order (final, after fold-11\\'s two rounds)\", \"The ready list (final, ...)\", \"The REMOVES list (final, ...)\" and \"The budget arithmetic (final, ...)\"",
    "RULINGS-12.md (its final sections are the one source of record: \"The thirteenth pass\\'s order (final, after the fold)\", \"The ready list (final, after the fold)\", \"The REMOVES list (final, after the fold)\" and \"The budget arithmetic (final, after the fold)\"")
rep("ORCH-LINES-11.md, ORCH-LINES-10.md and ORCH-LINES-9.md (BINDING), fold-11.md, MEASURE-11.md and verify-11.md (the state you start from)",
    "ORCH-LINES-12.md, ORCH-LINES-11.md and ORCH-LINES-10.md (BINDING), fold-12.md, __MSTART__ and __VSTART__ (the state you start from)")
new_lines = ("The owner\\'s questions in RULINGS-12\\'s final list carry their defaults (21: 8 % in dark, 10 % in light; 23: a 1 px edge at 3:1 on the current seat, hovers fade in over 120 ms; 24: nine tenths; 26: the release waits; 29: B, a dock in a row opens over it; 31: 44 px seats, the largest odd number of whole pages that fits, the glass as long as what it shows; 32: 2.4 s after a hover, 6 s and 3 s otherwise; 33: A). "
    "The strips for 21, 23, 24 and 29 go to the owner as soon as H shoots them (ORCH-LINES-12 item 6); S builds on the defaults unless his answers come back first. No published 11.0.2, 11.1.x, 11.2.x, 11.3.0 or 11.3.1 cure may regress. "
    "THE ORCHESTRATOR\\'S LINES (2026-12-19, ORCH-LINES-12): v11.3.1 is published (on 6d061ebb1, 2026-12-16), so M0 merges v11.3.1 (RU-336). 11.4.0 is in its landing and will not tag within days: the source seat builds the seat relay on --radius-md and re-points it at the merge (R4), and M0b merges 11.4.0 only if it has tagged when M0 runs. M0c lands BM-1\\'s rows by its stacking notes, then its held-press fix (RU-361; /Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1/LANDING.md and the ruling at its end). "
    "Corners are ruled by RULINGS-12 and /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/owner-95-1215/VEHICLES.md section 1.2; no corner is held (ORCH-LINES-12 item 8). Every dock keeps its one outer layer (RU-357, ORCH-LINES-12 item 7). "
    "A disk refusal (DISK-LOW, set below 40 GB free, cleared above 60) is a wait, not a stop: wait in the foreground, then run it as its own run. The session\\'s permission check refuses rm -rf in this worktree; never remove a tree by another route (Python, find -delete or any wrapper): make one tree a build, reuse it, and list what remains. "
    "The totality plan\\'s additions for this wave (' + BL + '/driver/resume/totality/TOTALITY.md, b19) stand as RULINGS-12 disposes of them. Opus for the pass; a Fable design seat only where a ruling needs a picture.")
s, n = re.subn(r"The owner\\'s questions in RULINGS-11\\'s final list carry their defaults.*?a Fable design seat only where a ruling needs a picture\.", lambda m: new_lines, s, count=1, flags=re.S); assert n == 1
rep("tip 56e443d95 or later; origin has 56e443d95", "tip d79caf8cc or later; origin has d79caf8cc")
rep("dock redesign\\'s twelfth pass (wave W-I.8, the dock-redesign minor): items H1 to H5 of RULINGS-11\\'s final twelfth-pass order", "dock redesign\\'s thirteenth pass (wave W-I.8, the dock-redesign minor): items H1 to H5 of RULINGS-12\\'s final thirteenth-pass order")
rep("harness/m12/ (reuse m11\\'s pieces", "harness/m13/ (reuse m12\\'s pieces")
rep("H5\\'s strips wait for the measure seat where RULINGS-11 says they follow the source items: build their tooling only.",
    "H4\\'s strips (q29 from B\\'s prototype beside A and atlas\\'s lift, light and dark; q23, q23zpair and q24 with the edge and the relay; q21 with its label corrected) are shot now, first among H\\'s outputs, and named in part H with their paths, because they go to the owner before S (ORCH-LINES-12 item 6).")
rep("SOURCE seat of the dock redesign\\'s twelfth pass. The harness seat has built H1 to H5", "SOURCE seat of the dock redesign\\'s thirteenth pass. The harness seat has built H1 to H5")
rep("First M0 (RULINGS-11\\'s S M0 with the orchestrator\\'s lines above): merge the published tag v11.3.0 into bl/dock/wi8", "First M0, M0b and M0c (RULINGS-12\\'s S with the orchestrator\\'s lines above): M0 merges the published tag v11.3.1 into bl/dock/wi8")
rep("Then S1 to S7 of RULINGS-11\\'s final twelfth-pass order", "Then S1 to S7 of RULINGS-12\\'s final thirteenth-pass order")
rep("MEASURE seat of the dock redesign\\'s twelfth pass: item M of RULINGS-11\\'s final twelfth-pass order", "MEASURE seat of the dock redesign\\'s thirteenth pass: item M of RULINGS-12\\'s final thirteenth-pass order")
rep("ADVERSARIAL VERIFIER of the twelfth pass", "ADVERSARIAL VERIFIER of the thirteenth pass")
rep("glass-ui-dock12.tgz", "glass-ui-dock13.tgz")
rep("MEASURE-12", "MEASURE-13")
rep("verify-12", "verify-13")
rep("named *-12*", "named *-13*")
s = s.replace("RULINGS-11", "RULINGS-12")
s = s.replace("ORCH-LINES-11.md, the logs", "ORCH-LINES-12.md, the logs")
for a, b in [("'harness-12", "'harness-13"), ("'source-12", "'source-13"), ("'measure-12", "'measure-13"), ("'verify-12", "'verify-13")]:
    s = s.replace(a, b)
s = s.replace("__MSTART__", "MEASURE-12.md").replace("__VSTART__", "verify-12.md")
left = re.findall(r"twelfth-pass|twelfth pass|56e443d95|v11\.3\.0 into|H5\\'s strips|dock12|fold-11", s)
print("left:", left)
open(DRV + "dock-pass-13.js", "w").write(s)
print("ok")
