# The orchestrator's ruling on the 12.0.0 plan's round 2 (2026-12-21 14:39)

**R2-B4: the dock redesign ships in 12.0.0.** The redesign deletes 17 public dock names (Z-15; RULINGS-10.md:438-440, RULINGS-13.md:676). The release train put those deletions in 12.0.0 (RELEASE-TRAIN.md:1194, :1245, D11), and a minor cannot carry a breaking change. The owner's standing rule is a clean break with no legacy aliases, which rules out keeping the names as deprecated aliases in a minor. Section 1's own default is that 12.0.0 waits for the redesign's dock parts. So the redesign is not a minor of its own: it lands as part of 12.0.0, with the library group (whose rc.1 may go first under `next`) and the dock group, and question 26 (the dock's size) still sets the date.
- PLAN.md's question 1 is restated: "the dock redesign and 12.0.0: one major, or the redesign as a minor that keeps its 17 names". Default: one major. The owner can still take the minor; it would then keep the names, against his no-aliases rule.
- **The redesign's own records** (RULINGS-13 and later, `dock-pass-14.js`'s successors) call its release 12.0.0's dock half from the fourteenth rulings on. Its CHANGELOG section folds into 12.0.0's.

R2-B1 to R2-B3 are the planning seat's, in a scoped third round:
- **R2-B1:** W-H.1's four dock tokens, ruled into section 1.3.
- **R2-B2:** the material rows' site columns, read again at the live refs.
- **R2-B3:** the redesign's merge into release/12.0.0, a lane of its own with its size, now one major's merge.

## The close (2026-12-21 15:20)

The plan's run (`wf_07923678-373`) ended after three rounds, the last holding after fixes: 153 rows in 28 lanes, briefed in `briefs/`. Its two items are carried into the briefs they concern, since every lane re-reads the sites when it starts (PLAN section 6, ruling 7):
- **R3-B1** goes into `material`, `material-minor` and `dock-plate`: read each site by a token's bare name, scripts and tests included, with the four breaking lines found.
- **R3-B2** goes into `land-merge`: the merge's lane set comes from the branch's own log, with the four missing files and parts-1200 added.

**Launch:**
- When 11.4.0 publishes, the library minor (11.5.0, six lanes) and 12.0.0's library group start through `gen_lane.py`. The aurora lane's two seats are set to Fable after generation.
- The dock group starts on the redesign's closed commit.
- The owner's 20 questions go to him with the first launch.

