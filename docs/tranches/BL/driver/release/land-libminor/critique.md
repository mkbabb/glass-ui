# 11.5.0, part 1 of 2: the critic's record

## Round 1

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 11:13 to 11:18.
- Verdict: **holds after fixes**. No fault found in the code. Two rows block, and both are in the record.
- Tree: `trees/critic1`, a `git archive` of `release/11.5.0` at `517321067` without `docs/`.
- **No browser ran in this round.** The low-disk flag has been up since 11:02 (27 GB free; it clears above 40), and the guard refused my first heavy run, the whole unit suite. I didn't try it again. So everything painted below is read from the seat's logs and code, and not taken again.

### Blocking

1. **The words LANDING gives part 2 for `--focus-ring-reach` are wrong twice** ("For part 2", item 1, the tile and upkeep line).
   - "Set it yourself only to give another room." A ToggleGroup with a `shape` now declares the token on itself (`toggle-group/styles.css`, 51), so a value set on `:root` or on any box round the group no longer reaches it. On the tile lane's patch it did. Only a value on the group itself, by a utility or an unlayered rule, gives it another room.
   - "`--focus-ring-reach` follows `--focus-ring-offset` on the page, on a group or round it." The group does. The token on any other box follows the page's offset alone, as the README and `scale-paper.css` say. A site that clips and follows this line pads too little.
   - The fix: write that a group with a `shape` works out its own room from the offset it sees; that the token elsewhere follows the page's; that another room for a group is set on the group. Put the same sentence in the group's README, which doesn't say that a value set round the group is not read.
2. **"Every lane's witnesses pass on the head in both engines" is more than was read.** Parts' `routes` (60 cells) was never run in WebKit, here or in its lane. The table leaves it out without a word. Upkeep's `hydrate` is 48 cells of 320 there. `edge` can't run there, since that engine doesn't emulate forced colours, and `render` needs no engine, but LANDING says neither. The brief asks for each lane's witnesses in both engines. Run `routes.mjs --eng webkit` on the head, which the script already takes, or name it as unread in State and give it to part 2. Say why the other two are absent.

### Notes, not blocking

1. LANDING's row for `90de32718` says the page's level doesn't reach a *dark* shadow root in WebKit 2370. The log shows that it reaches neither: `material-r4-2370.log`, "on the page, no line", has a blur of 16 in light and in dark. Ruling 3 has it right.
2. The primary Button now takes 58% of the house warm in light, where the lane had 24%, and 50% in dark, where 11.4.1 had 16%. I found no site that sets `--glass-capsule-warm` on the refs I searched, so each one gets the honey and the brown over its own colours. The readings are over the demo's grounds only. Fourier has about ten primary Buttons, value.js four and keyframes.js two. Part 2's site builds should capture one for each, and their letters should say it even where they name no fill today.
3. In dark the primary and the secondary are 0.017 apart at the closest place on the page. It was 0.006 on 11.4.1. The rule asked for is met; the two still look alike there.
4. A bare `isLive` stops at a shadow root: `closest("[inert]")` doesn't see an inert box round the host. No site is known to do that.
5. `perf:count` rounds, so half a pass a frame can hide under a budget. That is what the brief asked for.
6. The whole browser suite last ran before `537580540` and `517321067`; the two files that failed were run again. Part 2's exit gate has to run it whole, in both engines.
7. gaggle's `origin/master` is from May and holds no site, so the branches the seat read are the right ones. LANDING could say so.

### What held

- **The merge drops nothing.** I took every line each lane's patch adds (upkeep, material, accessibility, tile `cure.patch`; defaults, parts `cure-on-lanes.patch`) and looked for it at the head. 49 of 7,455 are absent, and each one is replaced by a later lane's ruling or by one of the cures. The resolutions in LANDING's table account for the source lines.
- **It removes nothing.** No custom property declared on 11.4.1 is gone from the sheets, and the only line `package.json` loses is the private script `profile:bundle`.
- **The witnesses bite.** With one source file at a time put back to its state before the cure, the unit files read: the drag 6 red of 15, the link 2 of 15, `useHydrating` 1 of 6, the crowd 4 of 10, the route 1 of 19, the demo's server render 1 of 1. On the head all of them pass.
- **The entry names and the types** pass on the head, with the seat's own `dist` beside my tree. The seat's scratch tree equals the branch in `src`, `demo`, `tests`, `scripts` and `package.json`.
- **The drag's order is right.** The speed is held while the drag is on, the flag falls, and `commitIfSettled` runs once after it, so a release that has already settled still reports. The early return with no spring clears the flag.
- **The place of the Buttons**, from the seat's JSON: 60 of 60 and 6 of 6 in each theme, as LANDING says. The hovered destructive label in dark, 4.02 and 3.86, is the same on 11.4.1. In the captures of the Buttons page the primary stands out, in light and in dark.
- **The chosen row under more contrast**: the inset edge takes no room, the keyboard's ring is an outline and still draws, and forced colours keep their own rule.
- **The counts**: 53 commits; `perf:count` 13 of 13; 3,832 units pass and one fails, the boot ceiling; the material lane's sixteen reds are all `one-field`, and its second reading with the width back has none.
- LANDING, ROOT and `sites.txt` pass the register lint.

### Not taken

- Any cell in Chromium or WebKit, the whole unit suite, `npm run payload`, and a build.
- No site was built. I searched their refs for the names above.

### Left on disk

`trees/critic1` (32 MB) and five small `trees/critic1-*` files. The permission check refused their deletion, and I did not try another way, so `DELETED.tsv` has no line from me. Nothing reads them.


## Round 2

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 12:20 to 13:15.
- Verdict: **clean**. Both of round 1's blocking rows are cured, and nothing new blocks.
- Tree: `trees/critic2`, a `git archive` of `release/11.5.0` at `ef67abfac` without `docs/`. The disk flag was down, so browsers ran. Logs and the probe: `readings/critic-2/`.

### Round 1's two rows

1. **`--focus-ring-reach`: cured.** The three parts in "For part 2" match `toggle-group/styles.css` and `scale-paper.css`, and the group's README says the same. The commit changes the README alone.
2. **`routes` in WebKit: cured.** Its two logs give 26 of 28 and 31 of 32. The three failing cells and their counts of boxes (43, 12, 12) are Chromium's. The five `hydrate` logs add up to 320. LANDING names `edge` and `render` and says why each is absent.

### What I ran on the head

| run | Chromium | Playwright WebKit |
| --- | --- | --- |
| the whole browser suite | **554 of 554**, the first whole run since the last two cures | 181 of 181 in 8 of its files (the docks, the press, the Slider's touch target, the Sheet's flip, veil, presence) |
| a probe of my own | 72 of 72 | 68 of 72 on 2311; the four are my probe's, since that engine has no `Touch` constructor |
| the Buttons' place | read from the seat's log | 60 of 60 and 6 of 6 in each theme, on my own build, equal to the seat's figures |

- **The build is the seat's.** My library and demo match its `dist` and `dist-demo` file for file, so its readings are readings of this head.
- Types pass and `verify:package` is clean. In the unit suite the one real red is the boot ceiling. 30 more failed in my tree for want of `docs/` and a commit, and passed once it had them. `payload` names 29 entries, as LANDING says.
- The probe asks what the seat's cells don't, light and dark, 1440 and 390:
  - a link to a field two regions deep, both closed before, twice over, and one in a single Accordion with another item open above it;
  - a tab drag cancelled twice in a row, the second taken up while the first returns, then a release, from the first and the middle tab, in left-to-right and right-to-left pages;
  - a hidden neighbour that is shown later: the area is whole, and is cut at the next touch (Chromium);
  - the arrow keys of a line, a cell and a plain group, and of a Slider, in both directions;
  - a chosen Select row with and without more contrast: every row stays 32px tall, and the edge shows inside it.
- I looked at the primary Button in light, in dark, in a dark box on a light page, at a level of 0 and with more contrast. It stands out from the secondary in each.

### Notes, not blocking

1. fourier has 15 primary Buttons in 12 files on `origin/master`, not "about ten". Its letter should say 15.
2. "The browser suite last ran whole before `537580540`" is now out of date for Chromium. WebKit still owes the files I didn't take.
3. A link followed 90ms into a region's close, with the opt-in on, puts the focus on the trigger and the region stays shut. The region isn't findable until it has closed, so the browser announces nothing. No row claims otherwise.
4. `isLive` still reads `closest("[inert]")`, which stops at a shadow root. As in round 1, no site is known to need more.

### Not taken

- WebKit: my first run of its browser files, a larger set, was stopped by its own 9-minute limit before it printed a result. I ran 8 of them again with a line for each test, and they passed in 4.4 minutes. The rest are the exit gate's.
- The lanes' own witnesses, which I read from the seat's logs, and any site build.

### Left on disk

`trees/critic2` (593 MB), its `trees/critic2-*` logs, and `readings/place/critic2-webkit.json`. The permission check refused the deletion of the tree, and I did not try another way, so `DELETED.tsv` has no line from me. Nothing reads them.
