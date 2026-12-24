
# Round 1

Critic: `claude-opus-5-6`, from its own system identity, 2026-12-24 00:58 to 01:36. Verdict: **holds after fixes**, six of them.

I applied `cure.patch` to my own archive of `v11.4.0`, and the eight row patches to a second; both give the tree `c5f55cf2`. I built the library from the base and from the cure. The two scripts written for this round are `witness/layer2.mjs` and `witness/lazy.mjs`, with their readings in `readings/critic-1/`.

## Blocking

**1. In Safari a closing `.glass-top-layer` jumps, fully opaque, before it fades (row 4).** The block for engines without `overlay` sets `position: fixed` on a shut surface. Read in Playwright WebKit with `layer2.mjs`, one frame after the close, at opacity 1:
- a popover inside a parent with a `transform` goes from (80, 80) to (304, 330);
- a dialog opened with `show()` goes from (24, 50) to (0, 0).

Both also happen under Reduce Motion. Neither moves in Chromium. On 11.4.0 the surface vanished where it stood, so the jump is new. `layer.mjs` misses it because its popover has no transformed ancestor and its dialog is always modal.

No site uses the class (LANDING says so, and I found no use in the seven sites I searched), and PLAN's W-C.4 row (line 332) removes it in 12.0.0. The smaller cure is to keep the gate on `transition-behavior`, which gives Safari and Firefox the fade in, and drop the closing block. If the block stays, it needs both cells above. Either way, take the `glass-top-layer` paragraph out of the keyframes.js letter: it offers a class that leaves in the next major.

**2. On a dark page the hydration cure throws a lazy part's server markup away, and the record calls that no fault (row 2).** Vue logs "Skipping lazy hydration for component 'Aurora': it was updated before lazy hydration performed". `lazy.mjs` reads the page frame by frame. On `/containers`, `/containers/dialog`, `/motion`, `/navigation/tabs` and `/feedback`, dark, with and without Reduce Motion, the Aurora's five server nodes leave the page and a new one mounts 30 to 85 ms later. 11.4.0 keeps the nodes on every one of those pages. The seat's own readings say the same: 116 on the cure and 0 on the base. LANDING gives the 116 and not the 0.

The cause is `isDark` turning at mount while the lazy part's chunk is still loading, so any site that passes a theme value to a lazy part gets it. value.js hydrates its shell and lazy panes and calls `useGlobalDark` throughout, and its letter doesn't mention hydration. Cure it, or rule on it with the base's figure beside it, count it in the witness, and tell the CHANGELOG and value.js.

**3. `useHydrating` is true on a page no server drew (row 2).** Its comment says "always false for a component made on the page" and "Vue sets a vnode's `el` before setup only when it is hydrating". Vue's `cloneVNode` copies `el`, so a component vnode that is kept and shown again also has one. In a plain `createApp`, one vnode shown, hidden and shown again reads `[false, true, false]`. On its second mount that part draws light on a dark page, and with motion under Reduce Motion, for one render. Tell the two apart, and add this case to `useHydrating.test.ts`.

**4. `--shadow-card` needs a ruling on its release (row 5).** PLAN calls it a cure because "the role reads `--shadow-md` today". On the base it reads `--glass-shadow-resting`, and 11.4.0's own MIGRATION table publishes that. After this row `--glass-shadow-resting` no longer reaches a Card. PLAN 1.1 puts "a prop or token whose behaviour ends" in 12.0.0, and the CHANGELOG tells a page that sets the token to add a line. LANDING notes the false premise in a table cell and then says no row stopped for 12.0.0. The computed shadow is unchanged where nothing is set: I read it in Chromium, WebKit and Firefox. Get the orchestrator's ruling, minor or 12.0.0, and record it.

**5. The class merge covers part of the rule (row 8).** The brief's rule is that a shorthand after a longhand of its family overrides it, as Tailwind's merge does. I ran every ordered pair of 90 classes through `cn` and `tailwind-merge`. These still keep both, and the longhand still wins on the page:
- `border-t-0 border`, `border-b-2 border-0`
- `top-1 inset-0`, `inset-x-1 inset-0`
- `shrink-0 flex-1`, `grow flex-1`
- `leading-6 text-lg`
- `translate-x-1 translate-1`, `scroll-mt-1 scroll-m-1`, `overscroll-y-none overscroll-none`

Glass's own parts carry some of these: ToastAction has `shrink-0`, so a site's `flex-1` on it doesn't shrink. Cover the families, or name in LANDING and the CHANGELOG the ones left out. LANDING names only the border sides.

**6. `raster` is a public name the brief doesn't allow (row 2).** The brief allows one new name, `--focus-ring-offset`. `auroraFallbackGround`'s `raster` option is exported from `./aurora`, listed in the CHANGELOG and offered to atlas. Keep it internal, or get it a row.

## Read and holding

| claim | my reading |
| --- | --- |
| the load gate | 74 entries inside; the bounds equal what the script sets on my base build |
| the forced-colours edge, Chromium | 64 of 64 on the cure, 0 of 64 on the base. PagerDots, the Timeline's mark, a menu item with `aria-current` and the DarkModeToggle are on the witness page with no cell; I read them, and each takes the edge at its own size |
| the ring and the Card's shadow | 8 of 8 in Chromium, WebKit and Firefox |
| `layer.mjs` | 8 of 8 on the cure in Chromium, WebKit and Firefox; 0 of 8 on the base in WebKit and Firefox. The CHANGELOG's Firefox claim was unread until now |
| the class merge's test | 91 pass; 78 fail on the base. Glass's own classes are the same on every page rendered from both builds |
| types, and nine of the lane's test files | pass, 289 tests |
| the lanes' overlaps | as LANDING has them, against material's and parts' patches of 00:57 and 00:59 |
| the MIGRATION rows | I read 59 published versions: `useLiquidSpine` and `primitives.json` are in none, and 4.2.0 is the last with the other names |

I didn't re-run the site matrix, the 320 hydration cells or the whole unit suite.

## Notes

- `animations.css` says `transition-behavior` runs "in every engine glass targets". `vite.targets.ts` goes down to Safari 16.4 and Firefox 114, which don't have it.
- The load gate doesn't weigh packages kept external. An entry that starts importing keyframes.js reads almost the same. Say so beside the ruling on `import()`.
- A hook registered before `useReducedMotion()` in the same setup now reads `false` under Reduce Motion while hydrating; one registered after reads `true`. The CHANGELOG could say so.
- The critical split also shipped in 4.0.1. LANDING says 4.1.0 and 4.2.0. MIGRATION's text is right.
- `tests/public-surface.spec.ts` keeps a line of trailing spaces where a comment line left.
- Home Assistant's `master` has moved to `6cbfd7e2f` since its matrix row.

# Round 2

Critic: `claude-opus-5-6`, from its own system identity, 2026-12-24 02:57 to 03:21. Verdict: **holds after fixes**, three of them, all small.

I applied `cure.patch` (written 02:56:40) to my own archive of `v11.4.0`. The tree is the seat's `trees/t`, and my build of the library is byte for byte its `pkg-cure`. Round 1's six items are cured. New scripts: `witness/site-hydrate.mjs` and `witness/forced-more.mjs`; readings in `readings/critic-2/`.

## Blocking

**1. daraksha does not hydrate, and its letter says it does.** The letter credits the minor with a cure for `StopCard.vue` and `Gloss.vue`: glass "decided which while the page was still being taken over from the prerendered markup". `src/main.ts` (13) calls `ViteSSG` without `hydration: true`, and vite-ssg 28.3 then mounts with `createApp`. I served daraksha's built `/` on 11.4.0 and on this package: 0 of 89 server nodes stay on either, so `useHydrating` is never true there. Ruling 12 in LANDING says "value.js, daraksha and the invitation hydrate". Take the paragraph out of the letter and correct the ruling. The letter's first paragraph is right: in Node, `useGlobalDark({ initialValue: "dark" })` reads `true` here and throws on 11.4.0.

**2. The cure does not apply to `release/11.4.1`, and LANDING doesn't say so.** That branch is dated and ready to publish, and the minor lands on it. `git apply` stops at `.bundle-ratchet`, which 11.4.1 rebinds to 3428195 and this patch deletes from 3427117. With `--exclude=.bundle-ratchet` the rest applies, so the landing removes that file by hand. 11.4.1 also moves the boot ceiling to 565,248 B (552 KiB), where LANDING quotes 564,224. Add both to the overlaps.

**3. An important class now loses in the families this patch adds, and the CHANGELOG says it holds.** Read through both builds' `cn`:

| given | 11.4.0 | here |
| --- | --- | --- |
| `!leading-6 leading-4` | keeps both, and the important one wins | `leading-4` |
| `!top-1 top-2` | the same | `top-2` |
| `!shrink-0 shrink` | the same | `shrink` |

`tailwind-merge` keeps both in each. The CHANGELOG says "An important class (`!px-2`) still holds against one that isn't", and `!px-2 px-4` gives `px-4`, as it did in 11.4.0. `merge-pairs.mjs` has no important class in its list, so its "drops nothing that it keeps" doesn't cover this. No part of glass's writes an important class in these families, and I found none in eleven sites' templates. Either leave an important class standing under a later one of its own bucket that isn't important, or limit that to the new families, or say in the CHANGELOG what happens. Add the cells to the test. In the same file, the comment on `cn` still lists `leading-*` among the families that fall through; it now has a bucket.

## Read and holding

| claim | my reading |
| --- | --- |
| the load gate | 74 entries inside their bounds on my build |
| hydration | Chromium 320 of 320, WebKit 48 of 48, 0 lazy parts drawn anew; 80 of 80 pages render in Node |
| the sites that hydrate, dark and light, with and without Reduce Motion (nobody had run one) | value.js keeps 148 of 148 server nodes and the invitation 882 of 882, on 11.4.0 and here, and the root's inline style is the same. value.js under Reduce Motion draws on the client by its own rule |
| the forced-colours edge | 64 of 64 here, 0 of 64 on the base |
| the ring | 8 of 8 in Chromium and WebKit; 4 of 8 on the base |
| `.glass-top-layer` | 32 of 32 in Chromium and WebKit. Round 1's jump is gone |
| the class merge | 150,000 random triples with variants, none important, against `tailwind-merge`: `cn` drops nothing that it keeps |
| glass under Reduce Motion while it hydrates | I read each use of `useReducedMotion` outside the dock. None takes the early `false` in setup and keeps it |
| units and types | types pass. 3,595 tests passed in my first run; the 30 failures were for `docs/` files and a demo build my tree lacked. With those in place the same files pass but for the boot ceiling, at the 566,193 B LANDING gives |
| the other lanes | tile and material conflict where LANDING says; accessibility, defaults and parts apply |
| `--shadow-card` held for 12.0.0 | I agree with ruling 11: 11.4.0's MIGRATION (86) publishes that it reads `--glass-shadow-resting`. The orchestrator still has to rule |

I didn't re-run the site matrix, Firefox, or the planted load.

## Notes

- **A slow `Suspense` holds the server's answer.** Vue runs no mounted hook inside a pending boundary, so a part beside a slow awaited one read `useHydrating` as true for the whole 300 ms I held it. `useReducedMotion` reads `false` for that time too. The invitation, value.js and daraksha use no `Suspense`. The CHANGELOG's paragraph on the first render could say it.
- **Forced colours, a marked element with no padding.** The edge now runs over the first and last letters of a bare inline link with `aria-current`. The old border made room for itself. Glass's own parts all have padding.
- **fourier's letter** offers `--focus-ring-offset` for `GalleryCard.vue` (259). That line is the outline of a batch-selected card, not a focus ring. Lines 284 and 150 of the letter are focus rings and right.
- **The accessibility lane's patch** no longer applies on 11.4.1 by itself (`Slider.vue`, 1241). That is the landing's to settle, and not this lane's doing.
- My base runs rewrote `edge`, `ring` and `layer-base-chromium.json` and `trees/out-base`, from the same scripts and package. I built value.js, the invitation and daraksha on 11.4.0 in the lane's copies, then put back the package and the built pages. My own trees are deleted and logged.

# Round 3

Critic: `claude-opus-5-6`, from its own system identity, 2026-12-24 03:48 to 04:15. Verdict: **holds after fixes**, one of them, of one condition.

I applied `cure.patch` (written 03:40:52) to my own archive of `v11.4.0`. The tree is the seat's `trees/t`, and my build is byte for byte its `pkg-cure` and the tarball the matrix ran on. I also applied it to `release/11.4.1` at its newest commit, `9898ed065`, which is later than the one LANDING read. Round 2's three items are cured. Readings are in `readings/critic-3/`.

## Blocking

**1. `useHydrating` is still true on a plain page, under a component whose setup was awaited.** Its comment says "always false for a component made on the page", and LANDING says round 1's third item is cured. In a plain `createApp`, take a component with an `async setup` that shows a kept vnode, hides it and shows it again. The part inside reads `[false, true]`. The walk stops at any parent with an `asyncDep`, and that field stays set after the parent has mounted. On its second mount the part gives the server's answer for one render: light on a dark page, and motion under Reduce Motion for a hook registered before it.

The cure is one condition in `useHydrating.ts`: `if (at.vnode.el && !at.isMounted && (at as { asyncDep?: unknown }).asyncDep) return true;`. With it, my three cases and the file's own five tests pass, the lazy part and the awaited setup among them. Add the case to `useHydrating.test.ts`; it is in `readings/critic-3/kept-in-awaited.test.ts.txt`. I found no site that does this, so no letter changes, and the landing can take it without another round.

## Read and holding

| claim | my reading |
| --- | --- |
| the class merge | the seat's pairs again: 0 dropped that `tailwind-merge` keeps, 0 of 294,372 wrong with an important class. I also ran up to 400,000 random strings of four classes with variants and the mark at either end. In the differences I read, the drops are right by glass's own names or are 11.4.0's (first note below) |
| the cost of the merge | no measurable difference on a Button's class string, 0.2 to 0.4 us a call in both |
| `cn` called by a site | it is exported from the root. No site in `trees/refs.txt` calls it, so the census of classes handed to parts covers them |
| the load gate | 74 entries inside on 11.4.0 and on 11.4.1's newest commit. 2,000 random characters exported from `checkbox` fail both the bound and the name record |
| the cure on 11.4.1's newest commit | applies with `--exclude=.bundle-ratchet`; types pass; 3,646 tests pass and the boot ceiling fails, at 566,946 B |
| hydration on 11.4.1's newest commit, which nobody had read | 80 of 80 pages render in Node, and Chromium is 320 of 320 clean with 0 lazy parts drawn anew |
| the forced-colours edge, the ring, `.glass-top-layer`, Chromium | 64 of 64, 8 of 8, 32 of 32 on this round's build |
| the lanes | as LANDING has them on both bases, with the parts patch of 03:42, which is newer than the one LANDING read |
| the letters' line numbers | the ones I opened in daraksha, fourier and atlas are what the letters say |

**Not read:** WebKit on this round's build. My run of `ring` and `layer` waited from 03:49 to 04:14 for the machine's lock, and I withdrew it. Round 2 read both there at 8 of 8 and 32 of 32, and the seat records only `cn` and its test as changed since. I had no copy of round 2's package to check that against. I didn't build the site matrix again.

## Notes

- **`cn` drops `text-wrap`, `text-nowrap` and `text-balance` under a later text colour**, and `justify-center` under `justify-self-end`. 11.4.0 does the same. `merge-pairs.mjs` has none of these in its list, so "drops nothing that it keeps" is true of the list only. LANDING should say that.
- **Say why the hydration values ride the minor.** PLAN 1.1's kind M names "a value updated at another moment", and that is what `useGlobalDark`, `useReducedMotion` and `useBreakpoint` now do while a page hydrates. W-L.3's item 5 orders it, and PLAN 3.1 files the row as a cure for the minor, so I don't dispute the release. LANDING holds `--shadow-card` by the same table and is silent here; one line would settle it.
- **LANDING's 11.4.1 section is one commit set behind.** The branch is at `9898ed065` and its ratchet at 3428338. The two commands it gives still hold.
- **The tile lane's `--focus-ring-reach`** is computed on `:root` from `--focus-ring-offset`. The CHANGELOG says to set the offset "on `:root` or on one part". Set on one part, it moves the ring and not the reach. Put it with the overlaps.
- `gate-register.mjs`'s comment now says 46 seats and still adds up "13 bound + 2 arm-only + 45".
- Home Assistant's `master` has moved to `61b1722ef`. Its `frontend` is the same as `ui-w6`'s, which has a row.
