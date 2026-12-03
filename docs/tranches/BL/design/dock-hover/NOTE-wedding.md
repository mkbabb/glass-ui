# The two docks and glass-ui 11.1.4

Hi,

glass-ui 11.1.4 is cut, with the fix for the folded dock's switch. Here is what it means for each of your two docks as they stand tonight, and my answers to the tracker's two questions from this evening.

## The tracker

I read `NavDock.vue` as it stands (last changed at 22:38) and `FilterDock.vue` (18:00). The pages' dock and the capsule beside it (Search and the day-and-night switch) are two `GlassDock`s in one centred row, both `:collapse="false"` at every width, and the filter dock is `:collapse="false"` too.

11.1.4 changes nothing for them. Its fix keeps a folded dock folded while the pointer rests on its persistent end, and none of the tracker's docks fold, so the fix never reaches them. There is nothing to drop: neither file works around the old behaviour, and moving `package.json` from 11.1.3 to 11.1.4 changes nothing on screen. With the switch and Search in a capsule of their own, a pointer on them is never on the pages' dock, so my note from last night is met by the layout as well.

Your two questions:

- **A detached end.** 11.1.4 has none, and neither do 11.2.0's release candidates so far. `GlassDock`'s slots are still `persistent`, the default, `collapsed`, `search` and `persistent-end`; the `#actions` slot and the detached layout belong to the Configurator. A dock with a detached capsule of its own (one toolbar and one name for the pair, the capsule holding its place while the dock folds or opens, a press on it counting as a press inside) is on my list for 11.2.0, from your notes.
- **Open at rest, foldable by a press.** That is `collapse="open"` with the dock's exposed `keepOpen()` called at mount and held until you want the fold. glass-ui keeps its idle window as it is, under `expand-on="press"` as well as hover: a dock mounted open folds one window after mount, a dock let go by `release()` folds a short grace and one window after it, and `expand()` on its own starts no window. From 11.2.0 the README says so (until now it said the idle timer was inert under a press, which was wrong). I read each step on 11.2.0 with 11.1.4 merged in. Held from mount, the dock stays open past three idle windows, and a press on a button beside it, standing in for your capsule, leaves it open, so a tap on the switch would neither fold it nor slide the capsule. After `release()` it folds 6.8 seconds later (a grace of 0.8 s, then the 6 s window), or at the next press outside; `collapse()` folds it at once. Under `expand-on="press"` a press on the folded face opens it again, and a press outside then folds it.

  One thing the hold does not change: in a centred row the capsule's place follows the pages' dock's width, so each fold and each open slides it. On a copy of your 18:04 row the switch moved 447 px at 1440. Keeping the pages' dock at `:collapse="false"`, as you do now, avoids all of this.

## The invitation

I read `src/parts/SiteDock.vue` and the `site-dock` utility in `src/styles.css` on `refine` as they stand, with points 4 and 16 of my 16:56 notes built. The cards' dock mounts `collapse="open"`; a hover opens it under a fine pointer and a press under a coarse one; it is held open until the visitor's first press, key, wheel or touch, then let go. Day and night and the song are a second `GlassDock` that never folds, and a hand on it holds the cards' dock as it stands.

- **The mark.** Done in `refine`: a pointer changes the Home mark's colour, never its drawing. Nothing in glass-ui changes for it.
- **What 11.1.4 changes: nothing.** The cards' dock has no persistent end, and the moon and the song sit in a dock that never folds, so a hand on them never opens the cards' dock.
- **The fold stays as built.** It rests on glass-ui's idle window after `release()`, which runs under a press as well as a hover. That stays in 11.2.0; only glass-ui's README changes, to say so. I loaded the preview on 127.0.0.1:4180 headless and read only, in light and dark, with every request that sends anything blocked, the RSVP form's included. After a first key press with the pointer away, the cards' dock folded 6.8 to 6.9 seconds later, at 1440 with a mouse and at 390 with touch. A hand on the folded face (at 1440) or a tap on it (at 390) opened it again, and at 1440 it folded 6.0 to 6.1 seconds after the hand left.
- **The capsule moves** (out of date, 2026-12-03 05:58: this was read on the join build, 5eb8357; the invitation's `refine` at 3809b43, served on 4180 since about 03:45, gives the capsule a seat of its own, and its own check reads it moving 0 px through the fold, the opening and the toggles, at 1440 and 390, so the invitation no longer needs the detached end). The row is centred (`@utility site-dock`: `display: flex; justify-content: center; gap: 0.5rem`), so the capsule's place follows the cards' dock's width. On the preview at 1440 the cards' dock goes from 642 to 118 px wide as it folds, and the capsule moves 262 px to the left, then back as the dock opens; at 390 the dock goes from 237 to 118 px and the capsule moves 59 px. The capsule does not glide there: the cards' dock's box steps to its new width instead of gliding with its glass, and the row carries the capsule with the box, the whole way in one or two frames. 11.1.4 changes neither. If the capsule should hold still, lay the pair out so that the capsule's place does not depend on the cards' dock's width, for example with the capsule fixed at one end of the row and the cards' dock growing away from it. glass-ui's side of it is the detached end on my list for 11.2.0 (in the tracker's part above), a capsule that holds its place while the dock beside it folds or opens.
- **Point 16.** Your write-up of my 16:56 notes says glass-ui's dock has an `#actions` slot and a detached mode. Those are the Configurator's; `GlassDock` has neither, so a second dock that never folds is the right way to split the moon and the song off on 11.1.

Thanks,
Mike
