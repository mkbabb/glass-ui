# Inbound reader: every inbound row's booking, and whether it stands

Written 2026-12-04 13:47 EST by the inbound seat (claude-opus-5-5), read-only. The items are in `inbound.json` beside this file: 485 items, done ones included.

| state | items |
| --- | --- |
| done | 168 |
| live | 4 |
| resumable | 0 |
| needs-run | 119 |
| routed | 174 |
| owner-decision | 4 |
| obsolete | 3 |
| dropped | 13 |

## What I read

- `audit/INBOUND.md` from the first row to line 500: the register's table (O-53 to O-448 with C-2 and the lettered splits), the rc.1 table (G-RC1-1 to -9) and every section after it (the owner's dock asks, atlas's hotfix rows, the tracker's sweep, the O45-W0 relay, the owner's rulings, Home Assistant on 11.1.3).
- `audit/INBOUND-MAP.md` (its status counts and family table) and `audit/O-104-TRIAGE.md` (21 rows).
- The index or PLACED file of each audit folder: hassio-r13, hassio-r14, keyframes-pr44, triage-1119, owner-review-2026-11-13, phone-scroll, exits, dock-usage, hover-shift, last-ten, atlas-speed, demo-site, demo-error-1123, animation, inbound-critiques.
- Cross-reads for each booking: `waves/INDEX.md`, `waves/W-B.17.md` (its release section), `driver/RELEASE-TRAIN.md`, the train reader's `readers/train.json` (the state of every train row a register row names), `design/dock-rail/LANDING.md`, `design/sheet-rows/LANDING.md`, `design/dock-hover/FROM-WEDDING.md`, and greps of `design/*/*.md` and `design/dock/wi8/*.md` for the relay ids.
- git, read-only, for each cited commit: `log`, `show`, and also `tag --contains`, `merge-base --is-ancestor` and `grep` on release/11.2.0, which are outside the subcommands the seat names. Nothing was changed.

## What I did not read in full

- `audit/REGISTRY.md` (505 KB): used through INBOUND-MAP's family table only.
- INBOUND-MAP's row-by-row sections, and the full bodies of the longest register rows (read to their placement lines).
- The owner-review PNGs (not opened), and nothing under `~/.dev-logs/owner-1112/O41` or `O62`.
- Beyond their indexes: phone-scroll's ROOT and VERIFY, exits' TABLE, dock-usage, hover-shift, last-ten, demo-site, demo-error-1123 and inbound-critiques.
- `audit/atlas-speed/PLACED.md`: its table did not parse; O-418 is booked from the register's own placement line.
- A grep over all of `design/` stopped at its timeout (the folder holds worktrees); I searched only the top-level notes after that.

## Open items by state

**Live (4).** O-314, O-444, O-448, MB-08. MB-08 runs in sheet-rows round 9 (`wf_52bc6987-897`, after round 7 `wf_1fdf93a4-e78` held); GM-12 runs in dock-rail rounds 13-14 (`wf_6c03b5bb-14e`). O-448 rides both. No inbound row rides slider-press (`wf_9a8fcf33-968`) alone. The capsule slot (`wf_975d0deb-ffc`, M-26) answers O-279's later fission ask, which is still booked to W-I.8.

**Needs-run (119).** 60 wait on 11.2.1 lanes that have no driver: B5 dock (`bl-1112-dock.js` after GM-12 and M-26), B6 menus, B9 rings, B10 controls, B11 reduced, B12 demo, and an 11.2.1 surfaces driver for the rows the surfaces lane left at round 4. 21 wait on BM's parts minor: BM-4 (F-2), BM-5 (F-3, the thumbless Slider and its growth), BM-6 (F-4) and B22 (F-7, F-8). 14 wait on B19 and B20 in the dock-redesign minor. 17 are booked in INBOUND only, with no train row and no lane: G-RC1-5, G-RC1-6, tracker Popover tap mode, G-MB128-1, G-MB128-2, tracker sweep (5), G-R2-1, G-C1-1, G-C1-6, G-D1, G-SD1, G-CH-1, G-CH-2, G-CH-3, G-PV-1, MB-15 inline half, R-384.

**Routed (174).** 68 to 11.3.0, mostly rows read into W-I.8's ledger behind B19 (dock-pass-10.js, not written); 63 to BL band waves with no release; 21 to 12.0.0; 13 to 11.4.0; 8 to 13.0.0 (the blob run).

**Owner-decision (4).**

- O-74c: G-1 (SheetContent in flow) and G-2 (`text-wrap: balance`), 'PLACEMENT OWED (owner)'. G-2 is unbuilt on release/11.2.0.
- O-74d: 'each §1 primitive's release and the K-1 and K-2 rulings are the owner's'. The ten adoption primitives are named by no BM wave.
- O-364: train Q-5, P6's size question (the fold's widths under Reduce Motion).
- O-404: atlas's G10 in F-15, 'paper, an owner question'.

**Dropped (13).** Each one is wanted work with no booking that still stands:

- O-121: RETIRE glass's K-1 compensation 9d93e6097 (useDragMorph.ts release handler: if (!spring.settled && ... Next: book the retirement into the next patch (keyframes cured it at the root, per the row) or record why it stays.
- O-216: Detented side sheets stop scrolling in Firefox. 3c703c282 (grabber on block-edge sheets only) ... Next: read the gripless side sheet in Firefox on release/11.2.0 and book it with the sheet rows, or record it cured.
- O-253: Haptics. "for all of our sites, see if you can integrate haptics into every element." One glass ... Next: form the haptics design loop and book it to a named minor (F-15 or its own row).
- O-255: DataTable column head takes no markup. Next: book a header slot on DataTableColumn with the atlas DataTable rows (M-3's lane) or decline it.
- O-277: Readings and one proposal: (a) "the scroll bars on each viz flash": atlas is checking whether a ... Next: book (b) with the sheet rows' Safari reading; rule (c) in or out.
- O-278 (unrowed W-B.17 pieces): W-B.17's 11.2.0 (old numbering) pieces with no train row: the glyph's four verbs, the authorized ... Next: add 11.3.0 rows for the glyph's verbs, the authorized fades and the no-snap check (with T-4), and book or rule the held size pieces.
- O-332: Frames for W-B.17. (1) Reduced motion cuts on every component of all seven families, and the ... Next: book W-B.17's site tables with the unrowed pieces.
- O-334 (train row 216): O-334's part in train row 216: Row 216: O-334 (h): SegmentedTabs ships no panel, so a consumer's ... Next: a design seat, then a named minor.
- O-405: Sheets on a phone: "as you scroll on mobile the half screen popups are not smooth or performant". ... Next: measure a scroll inside an open detented sheet on a phone (WebKit and Safari) and book the cure.
- O-428 (train row 164): O-428's part in train row 164: Row 164: The floating Configurator takes the card's radius. The ... Next: book it into a named minor or close it.
- O-440 (train row 117): O-440's part in train row 117: Row 117: MB-28's arrow: only the sorted column carries a sort arrow. ... Next: book it into a named minor or close it.
- tracker sweep (1)(2): the tracker's sweep: a shape="tab" seat set in the run loses its content size when current; worded ... Next: weigh both and book them with W-I.8 (11.3.0).
- tracker primary Button hover: the tracker's sweep: the primary Button's hover shows no change on a host --primary fill. Next: book it (B10 controls or BM-2's plate, T-4).

## Flags for the merge

- **Unplaced band waves.** 62 rows, nearly all from September and October (O-54 to O-182), sit wholly or partly in BL waves that PLAN gave to 10.2.0, which was never cut. The bj reader books them the same way (routed, unplaced). No release names them.
- **W-B.17.** The train carries its plate (T-4) and presence (BM-6, F-4). The glyph's four verbs, the authorized fades, the no-snap check and the held size pieces have no row. They are split out as `O-278 (unrowed W-B.17 pieces)`.
- **Release numbers.** A row booked '11.2.0' before 2026-11-24 means the dock minor (11.3.0), and a row booked '11.3.0' then means BM's parts minor (11.4.0). T-17 and F-15 carry most of these. O-253 and O-255 fell between the two numberings and are dropped.
- **Bookings without a train row.** O-448's later-minor readings (G-HF-MAP-2, G-O29 readings 1-2, GM-7, GM-11), GO-1, G-SD5, G-F1, the owner's no-trailing-'.0' read and Home Assistant's fold-on-scroll-and-idle option are routed to 11.3.0 or 11.4.0 by INBOUND, but no T or F row names them.
- **Inherited train drops.** The train reader's dropped rows 117, 164 and 216 are split out under O-440, O-428 and O-334.

## The wedding desk's runs (session 1f18eb99)

These runs belong to the wedding desk. None is an inbound row, so they are not in `inbound.json`. The list is copied from the train reader's `train.md`.

- `wf_e8d5d4d6-02f` rsvp-form, open at site-build (11-29)
- `wf_9bbcd751-b6e` photographers, open (11-30)
- `wf_b529ab65-4df` style to packages, open at verify:1-3 (11-30)
- `wf_01a917b0-762` messages-emails, open at critique-v3 (11-30)
- `wf_9e94f59f-2d9` orchid-harvest, open at design-pass-3 (11-30)
- `wf_1ee6b44c-976` critique-v5, open at build-v5 and review-v5 (11-30)
- `wf_271b1d2d-979` process-her, open at review-1 (11-30)
- `wf_8f5e600a-4e4` proto-deck, open at revise-v6 (12-01)
- `wf_12462ad7-e9c` survey, open at caches, repos and misc (12-01)
- `wf_74a26f46-669` restyle-deploy, open at review-live (12-01)
- `wf_771a0591-7db` build-cut1-a, open at review-cut1 (12-01)
- `wf_8ed8dcea-b95` build-shell-venues, open at review-live (12-01)
- `wf_4c9563ea-231` plan-v6-1, open at build-foundation (12-01)
- `wf_28b0efa6-bfc` deck-dock-shading, open at both steps (12-01)
- `wf_47a5e835-617` reply-desk, open at check-desk (12-01)
- `wf_3edcf5c2-f59` venues-cards-dock, open at check-tracker (12-01)
- `wf_d5badc19-405` design-fable, open at build-content and build-deck-dock-shading (12-01)
- `wf_f26898ee-27e` build-c-resume, failed (12-02)
- `wf_11683158-190` tracker 0032, failed at ship, open at design and build (12-02)
- `wf_4403891b-d9e` desk-7, failed at rest, nudges and check (12-02)
- `wf_305246bb-0d1` dig-0032, failed at five steps, open at design-0032-fable (12-02)
- `wf_7aa47078-f49` edit-rsvp-desc, open (12-02; restored by `wf_fd1b9132-834`)
- `wf_cea25ecd-dda` desk-8, failed (12-02)
- `wf_7df43adf-021` design-1703, open at build, data and design (12-03)
- `wf_0ed72a8c-b87` design-1656, open at build-1656-d-motion and -e-look (12-03)
- `wf_9255e956-37c` design-1929, open at build, checks and ship (12-03)
- `wf_9d17bbbc-a2a` fix-menu-exit, open (12-03)
- `wf_ebb30230-9e5` design-2343, failed at check-2343-1, open at build-2343 (12-04)
- `wf_581c47a6-2d2` design-1202, live (12-04 12:14)
