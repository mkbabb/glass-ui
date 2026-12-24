# Ran once, 2026-12-24 00:29: corrected OWNER-READ, wrote ORCH-LINES-14, carried two brief lines, derived dock-pass-15.js from -14 (one sentence of the source seat then fixed by hand). Its asserts stop a second run.
import re,subprocess
BL='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/'; W=BL+'design/dock/wi8/'
now=subprocess.check_output(['date','+%Y-%m-%d %H:%M'],text=True).strip()
R=open(W+'RULINGS-14.md').read()
# --- owner page
p=W+'OWNER-READ.md'; full=open(p).read(); i=full.index('## Added 2026-12-22, after the fourteenth build was measured'); head,t=full[:i],full[i:]
def rep(a,b):
    global t
    assert t.count(a)==1,(a[:60],t.count(a)); t=t.replace(a,b)
rep("the dock's glass no longer jumps when a dock in a row opens or folds;","when a dock in a row opens or folds its glass no longer jumps, but the icons that leave it still do, by 33 px in one frame at desktop width and 120 px at phone width (corrected 24 December);")
rep("the current page's edge fades with its fill on tabs and menus","the current page's edge fades in and out on tabs and menus")
def line(start,new):
    global t
    a=t.index(start); b=t.index('\n',a); t=t[:a]+new+t[b:]
line("- **A dock in a row, at phone width.**","- **A dock in a row** (corrected 24 December). Its glass eases from the first frame, but the icons that leave it jump, by 33 px at desktop width and 120 px at phone width. Each open at phone width also raises one browser warning in both browsers, and on a copy of gregg's figure dock under Reduce Motion, with gregg's own code out, the glass jumps 44 px in Chrome at phone width. So this form goes; question 29 says what the dock does instead.")
line("- **In dark, the dials' selected segment**","- **In dark, the dials' selected segment** (corrected 24 December). On the warm page one side of its edge reads 2.9 to 1 against a hovered neighbour, under the 3 to 1 I ask, and the other side reads 4.4. I don't know the cause yet; it may be where a thin line lands between two pixels. I'm reading that before I change anything.")
rep("- Nothing beside a dock in its row moves, at desktop","- Nothing beside a dock in its row moves in the form this build carried, which is now dropped (question 29), at desktop")
Q=R[R.index('## The owner questions'):R.index('## Asked of the orchestrator')]
def q(n):
    m=re.search(r'^%s\. .*$'%n,Q,re.M); assert m,n; return m.group(0)
for n in (23,24,29,31): line(f'\n{n}. **','\n'+q(n)) if False else None
for n in (23,24,29,31):
    m=re.search(r'^%d\. \*\*.*$'%n,t,re.M); assert m,n; t=t[:m.start()]+q(n)+t[m.end():]
t=t.rstrip()+f"\n\nAdded 24 December ({now[11:]}), from the fourteenth rulings. The images above show the form that opened over its row, which is dropped; the next build's images show what replaces it.\n\n"+'\n\n'.join(q(n) for n in (10,12,26))+"\n\n"+re.search(r'^VEHICLES 7\. (.*)$',Q,re.M).group(1)+"\n"
open(p,'w').write(head+t)
# --- orchestrator's answers
open(W+'ORCH-LINES-14.md','w').write(f'''# The orchestrator's answers to RULINGS-14 ({now})

RULINGS-14.md, "Asked of the orchestrator", after the fold's two rounds:

1. **OWNER-READ is corrected** (RU-436, RU-474): the four lines and questions 10, 12, 23, 24, 26, 29 and 31. Nothing had gone to him with the old text of question 29's strips. The status message of 23 December 23:51 told him the icons jump.
2. **Carried:** `graspHeld` to `design/v1200/briefs/dock-names.txt` (RU-452); `ownAnimation.ts` stays, to `briefs/land-merge.txt` (RU-455).
3. **Question 26 went to him again** in the message of 23 December 23:51 with D recommended and A the default. If gaggle's search bar needs the slot (RU-469), the measure's record gives the new figures and he is told.
4. **Question 23's last sentences** wait on H.3's reading (RU-437).
5. **B and C of question 26** are passed on if he names them (RU-471).
6. **D's bound is the published dock on the day he answers:** 11.4.1's if it has shipped, else 11.3.1's 6,893. The projected tree, about 6,690 lines, is under both.
7. **11.4.1** is landing on release/11.4.1 (`~/Programming/.glass-release-1141`). S.1 merges the tag v11.4.1 if it exists when S starts; else the branch head if `driver/release/land-1141/LANDING.md` says its round closed clean; else the rows by hand (RU-456). It never merges a head whose critic has not passed.
8. **This is the last source pass before his answer.** If the fifteenth reads red on anything but the code lines, G-16 and question 29's printed line, the verifier names it and it goes to him or to a ruling of its own. No sixteenth pass is opened by default.
''')
def carry(f,k,x):
    p=BL+'design/v1200/briefs/'+f; s=open(p).read().rstrip()
    if k not in s: open(p,'w').write(s+'\n\n'+x+'\n')
carry('dock-names.txt','graspHeld',"CARRIED (RULINGS-14 RU-452, 2026-12-24): `graspHeld` leaves the dock's exposed members in the redesign itself (GlassDock.vue:736), so it is not this lane's; the names count is 79 when you start.")
carry('land-merge.txt','ownAnimation.ts` stays',"CARRIED (RULINGS-14 RU-455, RU-432, 2026-12-24): `ownAnimation.ts` stays: 11.4.0's ScrollProgressRim reads it, so the merge does not delete it. The dock form that opened over its row is dropped; a dock takes its open width in the row, as published, and the README describes atlas's lift.")
# --- pass 15
D=BL+'driver/'; s=open(D+'dock-pass-14.js').read()
def r2(a,b,n=None):
    global s
    c=s.count(a); assert c>=1 and (n is None or c==n),(a[:80],c); s=s.replace(a,b)
def js(t): return t.replace("\\","\\\\").replace("'","\\'").replace("\n"," ")
r2("name: 'dock-pass-14'","name: 'dock-pass-15'")
s,n=re.subn(r"  description: '.*?',\n",lambda m:"  description: '"+js("The dock redesign's fifteenth pass to RULINGS-14, 12.0.0's dock half and the last source pass before the owner's answer on size: harness, source (merges 11.4.0 and 11.4.1), one whole measure, then an adversarial verify (Opus)")+"',\n",s,count=1); assert n==1
r2("expect claude-opus-5-5","expect claude-opus-5-6, or claude-opus-5-5")
r2('RULINGS-13.md (its final sections are the one source of record: "The fourteenth pass\\\'s order", "The ready list", "The REMOVES list" and "The budget arithmetic", as fold-13\\\'s two rounds left them','RULINGS-14.md (its final sections are the one source of record: "The fifteenth pass\\\'s order", "The ready list", "The REMOVES list" and "The budget arithmetic", as fold-14\\\'s two rounds left them; its section (i), RU-470 to RU-481, amends the earlier ones')
r2("ORCH-LINES-13.md, ORCH-LINES-12.md and ORCH-LINES-11.md (BINDING), fold-13.md, MEASURE-13.md and verify-13.md (the state you start from)","RULINGS-13.md (whose rulings and ready list stand where RULINGS-14 does not change them), ORCH-LINES-14.md, ORCH-LINES-13.md, ORCH-LINES-12.md and ORCH-LINES-11.md (BINDING), fold-14.md, MEASURE-14.md and verify-14.md (the state you start from)")
new=("The owner's questions in RULINGS-14's list carry their defaults (10: the third dark step; 12: the search slot stays out once gaggle's bar is proven; 23: a 1 px edge on the current seat, 6.5 % in light and 5 % in dark; 24: nine tenths and the edge; 26: A, the release waits; 29: A, as published, with B out; 31 as written; 32: 2.4 s after a hover, 6 s and 3 s otherwise; 33: A). "
"THE ORCHESTRATOR'S LINES (2026-12-24, ORCH-LINES-14): the redesign ships inside 12.0.0 and tags nothing of its own. S.1 merges v11.4.0 (tagged, 380ec2b57), then v11.4.1 if tagged when S starts, else release/11.4.1's head only if driver/release/land-1141/LANDING.md in the main checkout says its landing closed clean, else its rows by hand (RU-456). The 11.5.0 minor is not merged. EVERY Chromium reader and strip runs with the GPU and ANGLE flags; a reading without them never judges a colour, a contrast or a blur. The names bound is fewer than 80. A reading banked across a sleep of the Mac (pmset -g log) is void and taken again; nothing holds power. No published cure of 11.0.2 to 11.4.1 may regress. Corners are ruled by the rulings and BL/design/owner-95-1215/VEHICLES.md section 1.2. The one WebKit lock is shared by six seats and other repositories: queue it early in short sittings, and go on with Chromium or the record while it waits. The guard refuses every run from a kernel zone of 20M. A disk refusal (DISK-LOW, set below 30 GB free, cleared above 40) is a wait, not a stop. The session's permission check refuses rm -rf in this worktree; never remove a tree by another route: make one tree a build, reuse it, and list what remains. THIS IS THE LAST SOURCE PASS before the owner's answer on size: a ruling that proves false is recorded with its reading and stops, and nothing is added in its place. Opus for the pass.")
s,n=re.subn(r"The owner\\'s questions in RULINGS-13\\'s list carry their defaults.*?a Fable design seat only where a ruling needs a picture\.",lambda m:js(new),s,count=1,flags=re.S); assert n==1
r2("tip 1ac730457 or later; origin has 1ac730457","tip 2abc8c061 or later; origin has 2abc8c061")
r2("fourteenth pass (wave W-I.8, the dock-redesign minor): items H1 to H5 of RULINGS-13\\'s fourteenth-pass order","fifteenth pass (wave W-I.8, 12.0.0\\'s dock half): items H.1 to H.4 of RULINGS-14\\'s fifteenth-pass order, all of H.3 read")
r2("M0 is the source seat\\'s, not yours. ","The merges are the source seat\\'s, not yours; H.3\\'s last line per reading says whether S.4, S.5, S.8 or S.9 has anything to build. ")
r2("harness/m14/ (reuse m13\\'s pieces","harness/m15/ (reuse m14\\'s pieces")
r2("SOURCE seat of the dock redesign\\'s fourteenth pass. The harness seat has built H1 to H5","SOURCE seat of the dock redesign\\'s fifteenth pass. The harness seat has built H.1 to H.4")
a=s.index("First M0b (RULINGS-13"); b=s.index("one commit each. After M0 and after each item",a)
s=s[:a]+js("S.1 to S.11 of RULINGS-14's fifteenth-pass order, in order, the conditional items only where H.3's readings or the owner's words call for them. In S.1 each conflict is resolved by the rulings and recorded, and each code line a merge carries into src/components/dock is named for the count; keep wi8's deletion of dockMorphMeasure.ts and keep ownAnimation.ts (RU-455). ")+s[b:]
r2("After M0 and after each item","After the merges and after each item")
r2("MEASURE seat of the dock redesign\\'s fourteenth pass: item M of RULINGS-13\\'s fourteenth-pass order","MEASURE seat of the dock redesign\\'s fifteenth pass: item M of RULINGS-14\\'s fifteenth-pass order")
r2("after the source seat\\'s M0, merge it first as M0 says","after the source seat\\'s merges, and it is 11.4.1\\'s, merge it first as S.1 says")
r2("for the dock-redesign minor\\'s build seat by","for land-1200\\'s merge by")
r2("ADVERSARIAL VERIFIER of the fourteenth pass","ADVERSARIAL VERIFIER of the fifteenth pass")
r2("every published 11.0.2, 11.1.x and 11.2.x dock cure","every published 11.0.2 to 11.4.1 dock cure")
r2("on v11.2.0-rc.5","on v11.3.1")
r2("is the dark plate still glass.","is the dark plate still glass. Read every painted icon frame by frame yourself on a row, on atlas\\'s header and on gregg\\'s dock, not the plate alone (verify-14\\'s blocking find).")
r2("glass-ui-dock14.tgz","glass-ui-dock15.tgz"); r2("named *-14*","named *-15*")
# record names outside BIND's start state
k=s.index("const TREE ="); h2,b2=s[:k],s[k:]
for a,b in [("MEASURE-14","MEASURE-15"),("verify-14.md and return","verify-15.md and return"),("RULINGS-13","RULINGS-14"),("ORCH-LINES-13.md","ORCH-LINES-14.md"),("'harness-14","'harness-15"),("'source-14","'source-15"),("'measure-14","'measure-15"),("'verify-14'","'verify-15'"),("ORCH-LINES-13 item 3","ORCH-LINES-14")]:
    assert a in b2,a; b2=b2.replace(a,b)
s=h2+b2
print('left:',re.findall(r".{25}(?:fourteenth|thirteenth|RULINGS-13|M0\b|M0b|dock-redesign minor|-14\b).{25}",b2))
open(D+'dock-pass-15.js','w').write(s)
