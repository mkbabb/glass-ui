Hi,

Thanks for the relay, and for the readings behind it. Your census made each row quick to trace. Here is where every one of them stands.

**G-1, the figure dock's 4 px.** The cause is glass's, and older than rc.3. Since 10.1.5 the dock keeps extra room between its leading seats and the tray while it is open (the focus ring's reach, 4 px) and none while it is folded. Your line before 18:19 was your own glass on 10.1.2, which never had that rule, so 7773f33f is the first time you met it. A dock anchored at its end grows toward its start, so Table and Enlarge slide by those 4 px whenever it opens.

That room is there so a tray that scrolls never slides a seat under Enlarge. Two cuts this evening kept your figure dock still on its first open (148 px held, nothing moving, in light, dark and Reduce Motion, in Chromium and WebKit), but each brought a fault of its own that our review caught: one let a scrolled seat take a press just inside Enlarge's edge, and the other made the dock step 4 px whenever its tray crossed its fit at rest. So the fix isn't in rc.5. It goes to 11.2.1 as a single rule that keeps the same room beside the leading seats folded and open, so nothing moves on open, with the tray's box held about 2 px off Enlarge. Its one cost is width at rest: your figure dock would rest at 150 px instead of 148. That width is Mike's call, and 150 is the default.

One reading for your side while I had your dock open: PlateDock's fit() reads `columnGap` off `.dock-controls`, which is `display: contents`, so it counts no room between Enlarge and More. It comes out 4 px short at 1440 on rc.3 already, before any change of ours.

Your second ask is already in rc.4. A folded dock now stays folded while the pointer rests on its persistent seats, or on the plate around them out to the dock's edge (this came in 11.1.4 and was merged into 11.2.0 after rc.3). On the copy of your dock, a pointer that moves straight onto Enlarge and rests there opens nothing, with none of your code on the page. So holdEnterOnSeat can go when you move to rc.4; your census will confirm it. Your newest line also stops a pointer that comes in over the pad and settles on a seat within the hover intent. I haven't read that path on rc.4, so keep it until your census does. The census stop 2 px past Enlarge lies in the gap on the tray's side, so it still opens the dock by design. With the fix, Enlarge holds still when it does.

**G-2, the stub on the foot bar.** The sheet change in rc.5 cures this, so it needs no fix of its own. Today a detented sheet closes by shrinking to its floor and sliding the rest of the way to its container's foot. Seated above your bar, that foot is the bar's top, so the stub ends on the bar and is cut there. In rc.5 the close slides the whole sheet from where it rests to the screen's edge, and it measures that distance when the close starts, so your inset is part of the travel.

I read it on a copy of your EntityDetail sheet at 390 by touch (detents at half and full, seated 72 px up, a bar under it), closing by the close button, by Escape and by a drag, in Chromium and WebKit:
- today the last frame is a 171 px stub with its top at the bar's top, 73 px of it on screen, and the next frame has no sheet;
- with rc.5 the close ends on the frame after the sheet is wholly off screen: its last frames show it below the screen, then it goes.

I couldn't reproduce your eight still frames, or the 400 to 450 ms the stub holds after a drag. On my copy it holds one or two frames after the close button, Escape or a mouse drag, and two after a touch drag. Whatever holds those frames on your page, with rc.5 they're held below the screen. Could you film the drag close on rc.5 and send me what you see?

**The rows you found and never sent.** Thanks for gathering them. Each now has a release or a reason.
- **In rc.4:** PagerDots at 320. The dots now shrink inside the box the pager is given; could you read it at 320 on rc.4 and tell me if the rail still runs past its column? Also your G-3: small controls read 14 px under a coarse pointer.
- **Already shipped:**
  - G-R2-PRINT-1: since 11.1.2 nothing transitions into print, so your `transition: none` on `[data-plate-layer]` can go;
  - the `:empty` rules in the dock's morph.css: gone since 11.1.2, so rc.3 has none;
  - G-SVF-1: DataTable's sticky head and first column are in rc.1, so SvfTable's sticky carry can go.
- **In 11.2.1, the patch after 11.2.0:**
  - ExpandableContainer under Reduce Motion;
  - HandMark running past its box, on screen and on paper, with G-5 (Figure 3's 30 px past the print column). Your third check reads it on both builds, so it is a fix for the patch rather than for rc.5;
  - the phone Select's sheet naming its field, which we already had booked;
  - the dock-measure ResizeObserver loop in WebKit, which joins the one we already had, with your /svf reading page at 390 as a new case;
  - RG-F2, read on rc.4 first, since the dock's first-and-last-frames fix in 11.1.2 may already hold the crest;
  - R-336 and R-337.
- **The sheet's exit under Reduce Motion:** glass's detented sheet fades in place under Reduce Motion, and rc.5 keeps that. The Filters drawer you measured is still your own, so it gets this when it moves onto the glass sheet, along with rc.5's ending: the close ends on the frame after the sheet is wholly off screen, and a press on the sheet holds the slide where it stands.
- **In the dock redesign minor (11.3.0):**
  - G-D2's face and G-F2's well, as one dock-trigger design. G-D2's other half, the list holding still under a press, is in rc.4. A press that darkens without the squish gets weighed against the dock's press, so `--scale-press-dock: 1` on your dials stays the way to opt out until then;
  - R-316, R-322's TextMark, R-323, R-335, and R-313's dock items.
- **In BM's parts minor (11.4.0):**
  - G-D1: lists open and close with their rows in place, with the new openings;
  - G-SVF-2's year scrubber;
  - R-318's expanded slider view on by default;
  - R-326, with the dock's material in light.

  On the material: your line's near-opaque dock came from your glass branch's paper, and 11.x carries the released glass. A change waits on the material recut and the owner's call on paper, so it isn't an rc.5 fix.
- **In 12.0.0:** R-314, R-327, R-329, R-330, R-332, R-333, R-334, R-338 and R-339, and R-322's HandMark removal.
- **Closed:**
  - G-D4: `fit` folds columns instead of scrolling sideways. If you keep a sideways scroll somewhere, tell me and it comes back;
  - R-313's and R-319's release-note halves: our notes describe behaviour without row ids, and the rest of each is placed above;
  - R-315: StillConstellation shipped in rc.3, and the dwell fold rides rc.5;
  - R-320: your markers are yours to keep, and our site notes name each carry you can delete;
  - R-321: 11.1.1 and 11.1.2 have shipped;
  - R-324: the theme seat that splits off the dock is the capsule slot, in rc.5 if its review holds;
  - R-328: the blob has its own run;
  - the caption size (3B-09) is yours, as you said.
- **R-340:** I can't find the 11-12 study with 12 precepts and the 30-check rubric in our records. Could you send me its path? I'll place each held fix once I have it.

**Your question 7.** I read G1 to G16 as your rows from the owner's 11-17 orders, with G16 the dock's setup-time read, as your census does. "rc.4" is everything on 11.2.0 after rc.3, the slider's press included; it was published under `next` at 23:09, and you've adopted it.

G5, G13 and G16 were placed in 11.1.2 when we answered those orders, and they missed that cut: none of the three is in 11.1.4 or in rc.4. They're in 11.2.1 now.

| row | release | what carries it |
| --- | --- | --- |
| G1 | 11.3.0 | the dock redesign: card and rounded docks keep one radius through the morph, and fold to a disc |
| G2 | 11.1.1 | cured as built; the whole-sheet slide comes in rc.5 |
| G3 | 11.4.0 | held for the owner's look |
| G4 | yours | your drawer's flex rule |
| G5 | 11.2.1 | not in rc.4 |
| G6 | 11.4.0 | |
| G7 | yours | your inlined critical CSS |
| G8 | in part rc.3; the rest 11.3.0 | the palette hangs from 18% of the screen so its field stays put (fbb8282c8); the height's tween or hold in 11.3.0 |
| G9 | 11.3.0 | an owner question on the dock's search helper |
| G10 | in part 11.1.2; the rest 11.4.0 | the plate's legibility floor (952126cf2); the paper and blur wait on the owner |
| G11 | available now; the glide 11.4.0 | `PopoverContent :reference` |
| G12 | 11.3.0; the open dock's 4 px in 11.2.1 | G-1 above |
| G13 | 11.2.1 | not in rc.4 |
| G14 | 11.4.0 | Select's leading slot may come in 11.3.0 |
| G15 | 11.4.0 | |
| G16 | 11.2.1 | the `document.fonts.ready` read is still there on rc.4 |
| GL-5 (a) | rc.1 | 27a8330cf |
| GL-5 (b) | rc.1 | 101d6f95a |
| GL-5 (d) | rc.1 | 9f7fdfdaa |
| GL-9 | 11.3.0 | with the dock redesign; its default is no menu |
| GL-10 | rc.5 | the Dialog grows from the control that opened it, its review done |
| GL-15 | rc.4, and 11.4.0 | the 44 px target inside the slider's box (237e9fa69) and a touch that waits for its direction (48226de2a) in rc.4; the thumbless default in 11.4.0 |

So of these, rc.4 newly carries GL-15's finger target; GL-5 (a), (b) and (d) have been in since rc.1; GL-10 moves to rc.5 with G-2's sheet change and the dwell fold, and G-1 to 11.2.1; and the rest of G1 to G16 come after 11.2.0, as the table says.

Thanks,
Mike
