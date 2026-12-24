## Round 1

Critic `claude-opus-5-6` (from its own system identity), 2026-12-24. **Holds after fixes: five to make.**

I rebuilt the base (`v11.4.0` with upkeep-minor's patch, its one `docs/` file left out), applied the six rows in order, and got the same tree as `trees/t`. I read every patch, the letters and the record.

### Blocking

**1. A pair rule beats the site's own classes, inside glass and out.** `utilitySheet` (`vite.utility-emit.ts`) writes a part's two-class pairs, such as `.text-small.font-medium` and `.p-4.py-10`, in `@layer utilities`. They weigh two classes in the site's own layer, so they outrank any single utility of the site's on any element that wears both. Measured on one page, base against cure (`trees/crit1-pairs.mjs`), the same in Chromium and WebKit 2287:

| element | base | cure |
| --- | --- | --- |
| a site's `<p class="text-small font-medium sm:font-bold">` | 700 | 500 |
| a site's `<div class="p-4 py-10 sm:py-16">` | 64px | 40px |
| a site's `<p class="text-small font-semibold data-[on]:font-normal" data-on>` | 400 | 600 |
| `<Chip class="sm:font-mono">` | Fira Code | Plus Jakarta Sans |

The first three elements are not glass's. They change because a Toast or a Table is somewhere on the page. This also makes ruling 4, the CHANGELOG line and the MIGRATION line "a class you pass to a part beats the part's own utility" untrue. I scanned class strings in the 19 copies and found no site that wears a pair with such a variant today, so parity could not see it. Fourteen sheets carry pairs, and many of the pairs are two strings of one module that never meet on an element (`.sr-only.fixed`, `.sr-only.w-full`, `.size-4.w-36`).

Fix it at the class strings: a part that wears two classes for one property is the thing to change, and then no pair is needed. If a pair must stay, it has to match only glass's own element. Add the four rows above as a witness.

**2. A site's `@theme` value no longer reaches a part, and nothing says so.** The compiler's comment says "a site that sets the value still wins". It does so only when the site's own files also use the value, because Tailwind emits a plain `@theme` value only when it sees it used. Measured with Tailwind reading only the page's script:

| the site sets | read on | base | cure |
| --- | --- | --- | --- |
| `--font-weight-medium: 650` | TableHead | 650 | 500 |
| `--text-base: 2rem` | a large Chip | 32px | 16px |
| `--font-sans: Georgia, serif` | a Chip | Georgia | Plus Jakarta Sans |

The third fails even when the value is emitted, since `font-sans` compiled to `var(--font-stack-sans)`. fourier and speedtest both set `--font-sans` in `@theme`; neither draws a Chip that I found. Either make the value reach the part, or give MIGRATION its line (`@theme static`, or the glass token to set in place of a bridge name) and correct the comment.

**3. Nineteen entries stop loading in plain Node, and MIGRATION is silent.** I imported every script export of both packages in Node. On the base 35 load. On the cure 15 do. The nineteen that now throw `ERR_UNKNOWN_FILE_EXTENSION` are `./alert`, `./badge`, `./button`, `./card`, `./chip`, `./dark-mode-toggle`, `./dialog`, `./dock`, `./dock-trigger`, `./dot-ring`, `./easing`, `./infinite-scroll`, `./menu`, `./scroll-progress-rim`, `./select`, `./sheet`, `./slider`, `./tabs` and `./toast`; `./sidebar` is gone. W-G.7 section 11 rules that no script imports a stylesheet, for this reason; LANDING's ruling 1 departs from the plan without naming that ruling or its cost. 11.0.0 already broke it for other entries, so I accept the route, but the 12.0.0 section must name the entries and the remedy as `MIGRATION.md` (440 to 456) does, and LANDING must name the ruling it overrides.

**4. Home Assistant's letter leaves its tests and a third script behind, and MIGRATION's path table is short by two files.** With the letter's lines in the copy, 16 of its unit tests fail. On the base package with its own lines, 8 of the same files' tests fail. Red only with the letter:

- `tests/frontend/unit/r14/lights.test.ts` (175) reads `dist/styles/glass/liquid-fill.css`. That file and `dist/styles/glass/glass-chip.css` left the foundation, to `styles/progress.css` and `styles/chip.css`. MIGRATION says "the foundation's own files keep their paths" and lists neither.
- `frontend/scripts/residual_rem.ts` (50 to 62) names eleven parts by their old files. The letter says two scripts follow the sheet; this is a third, and its test goes red.
- `tests/frontend/unit/core/glass_css_route.test.ts`: the tabs, sheet and dialog paths, the avatar's sheet and the component list go red. Its `@source` tests (37, 90, 100) import the three functions the letter says to delete.
- `tests/frontend/e2e/witness/r11/u7/probe.css` (11) also has an `@source` over glass's `dist`.

The letter also says the kit draws no tabs, while its test at 50 says the Schedule does. My search of `frontend/src` agrees with the letter, so the letter should tell them that test goes.

**5. The invitation's letter names the wrong lines.** For `admin/style.css` it says delete line 5 and line 8. On both `refine` and `notes-1223`, `tw-animate-css` is line 4 and the `@source` is line 7. Line 5 is `@import "@mkbabb/glass-ui/styles";` and line 8 is the dark variant, so someone who goes by the numbers removes glass's stylesheet. LANDING's table has 4 and 7. Check every number in the letters by script against the refs.

### Smaller

- sci-report: the Button path in `tokens.spec.ts` is at 336 on `u/o95-r12-sci` and at 346 on `u/school-grades-sci`; the letter gives one number for both.
- daraksha: `test/glass-repro/dock-cutcap.css` (4) also imports `tw-animate-css`.
- "14 of 14" for the faces counts four rows that read "not on this machine" and pass. Ten were measured. W-E.11 asks for an absent face to be recorded as absent.
- LANDING's base line should say that upkeep-minor's patch holds one `docs/` file, so it applies to the archive only with `--exclude='docs/*'`.

### What held

- The build, `verify:package` (CLEAN, 262 claims, 475 declarations) and the load gate (125 entries) in my tree.
- `tests/styles` and `tests/gates`: 641 pass. The 27 that fail want `docs/` or a built demo, which my tree has not got.
- The one-Button page: 57,167 to 32,665 bytes gzipped, 103 under the bound.
- Unit suites on the cure: parkway 143, slides 43, fourier 252 and daraksha 552 pass. speedtest's 4, value.js's 13 and keyframes.js's 4 failures are the same on the base package. The invitation's one failure is a missing picture in the copy. gaggle's 10 read its version pin, its fixtures and its page switch; I did not run those on the base.
- The refs are still the newest. The other letters' line numbers that I read match them.

I did not re-run the demo and site parity, the moved-file check or the site builds. I read their scripts and readings.

### Left on disk

In `trees/`: `crit1` (the applied tree, built), `crit1-app-*`, `crit1-one-*` and `crit1-head-*` (pages), `crit1-pairs.mjs`, `crit1-theme.mjs`, `crit1-build.log`, `crit1-unit.log`. The two scripts are worth keeping for the next round; the rest can go. The copies of speedtest, value-431, keyframes-kf662 and hassio-master were put on the base package and back on this one; Home Assistant's four edited files are as I found them.

## Round 2

Critic `claude-opus-5-6` (from its own system identity), 2026-12-24, 10:58 to 11:17. **Holds after fixes: five to make.**

I built my own tree from the tag, upkeep-minor's patch and the six rows. It is the same tree as `trees/t` and as `cure.patch`, and its `dist` is byte for byte the package the readings name. Round 1's five items are cured as far as I could read them.

### Blocking

**1. A sortable list's handle and a dock's layer switcher lose their drag styles on a page with no tabs.** `.glass-drag-grabbable` (`cursor: grab; touch-action: none`) and `.glass-drag-lift` stand in `tabs/styles/drag.css`. The base's `styles/index.css` imported that file, so every page had it. Now it ships only in `styles/tabs.css`. `SortableHandle.vue` (27) wears the first class, and `DockLayerGroup.vue` (230, 270) wears both. Neither `sortable-list.js` nor `dock.js` loads the tabs' sheet, and neither part's own sheet sets the two properties. On a phone, a finger on the handle then scrolls the page and the browser cancels the drag.

`witness/parts.mjs` can't show it, because it draws the tabs and the list on one page. `trees/crit2-closure.py <dist>` reads each entry's loaded sheets against the classes its scripts wear. It finds these three and no others:

```
dock.js glass-drag-grabbable is only in tabs
dock.js glass-drag-lift is only in tabs
sortable-list.js glass-drag-grabbable is only in tabs
```

Put the two shared rules in the foundation, or in each wearer's sheet, and leave the tabs' own two rules where they are. Make the closure read a test, so that a later lane can't do it again. No site I read draws a `SortableList` or shows the switcher today.

**2. Atlas's letter turns one of its tests red and doesn't say so.** I ran atlas's unit suite in the copy, with the letter's lines on this package: 4 of 3,982 fail. Two read the version pin and one is the moved path the letter names. The fourth is `tests/unit/laws/styles-contract.spec.ts` (217), which now calls `zoom-in` and `zoom-out` dead classes. They are `data-action` names in `ZoomLens.vue` (100, 116), and until now `tw-animate-css` happened to have utilities by those names. With the import put back, that file passes 4 of 4. The letter should give the line: both names go in the test's `NOT_UTILITIES`, beside `zoom-reset`.

**3. A plain class of a site's now also beats glass's own states, and MIGRATION doesn't say so.** On the base, `aria-invalid:border-(--destructive)` outweighed a site's `border-border`, because it carries an attribute. In `utilities.glass` it loses, since the layer decides before weight does. So `<SelectTrigger class="border-border" aria-invalid="true">` loses its red edge, and `class="opacity-90"` keeps a disabled Select or Chip from dimming. The same goes for a menu row's disabled opacity and a ToastAction's hover ground. MIGRATION's bullet covers only the site's variants. I scanned the class attributes on these parts in 14 refs and found no site that does it. Either move the invalid and disabled states where a site's resting class can't silence them, or add the sentence and the remedy (write the state too, `aria-invalid:border-destructive`). Add one such row to `own-classes.mjs`.

**4. Every before-and-after comparison ran under Reduce Motion.** `demo-parity.mjs`, `parts.mjs`, `shuffle.mjs` and `site-parity.mjs` all set `reducedMotion: "reduce"`, and LANDING doesn't say so. The lane rewrote the transition rules of the Card, the menu's rows and trigger, and the easing curve, and reordered the rest. Nobody has read those lists with motion on. Run the parts and the demo once with `no-preference` in Chromium, and the parts in WebKit, and record it.

**5. Home Assistant, sci-report and atlas were never compared, and two of their sheet readings are empty.** LANDING says 11 sites were compared and doesn't name the three left out. `readings/sites/` has `css 0 files 0 B` for `hassio-master`, `sci-o95` and `sci-grades`, so "no built sheet names glass-ui, points at a file that isn't there…" was not read for them. I read sci-report's two `dist-ob11` folders and Home Assistant's bundle by hand, and they are clean. The look is still open. Home Assistant changes the most lines of any site and builds its sheet by hand for shadow roots. Draw its kit on both packages, or say in LANDING and in the letter that it was built and tested but not looked at. Do the same for the other two.

### Smaller

- `src/components/table/styles.css` (16) still says the rule is in the main cascade because a table that never imports `<Table>` uses it. That is no longer so. `CHANGELOG.md` (2693 to 2706) told sites to wear `table-container` on their own tables, so MIGRATION should name it with `@mkbabb/glass-ui/styles/table`.
- LANDING says two public class names now need their part's sheet when worn by hand. There are more: `table-container`, `card-scroll-host` and `dark-mode-toggle-button`, the last two of which its own letters handle.
- LANDING's table counts 81 `@source` lines for Home Assistant and the letter 80. The file has 80 over glass and one over the site's own source.
- `contention()` reads one string at a time. I put 2,590 joined lists through it (each Chip, Badge and Alert variant, and every template's strings merged). In the components it found nothing real, because `cn` drops the loser. `badgeVariants({ tone: "info" })` called by itself still returns both grounds, as it does on the base.
- MIGRATION's table of bridged names leaves out `--shadow-*`, `--spacing-icon-*` and `--ease-out-expo`. No site sets one.

### What held

- `verify:package` is CLEAN (262 claims, 475 declarations, 135 stylesheets).
- `tests/styles`, `tests/gates` and the two surface specs: 781 pass and 27 fail. The failures are in the three gate files that want `docs/` or a built demo, and in `dissolve.test.ts`, which opens a `docs/` file.
- `tools/letters.mjs` reads 518 lines with none wrong, and `tools/moved-paths.mjs` 74 sheets with none lost. Every ref is still the newest.
- The part sheets resolve by their exported names through `@tailwindcss/postcss`, and `@theme { --font-sans }` is declared.
- No keyframe or custom property that a part reads is left in a sheet it doesn't load. The one hit, `--sheet-enter-skew`, belongs to the Sheet.
- No public name was added but the part sheets, which the brief asks for. No rule in `utilities.glass` is `!important`.
- The register lint is clean on the patch and on the record.

### Not run

The guard refused sci-report's and gaggle's unit suites at 11:02 for disk (27 GB free). I waited until 11:15 and it had not cleared, so I ran no browser: the lane's own page readings (`own-classes`, `parts`, the parity runs, the faces) are read from its records, not repeated. Items 1 and 3 rest on the built sheets and the cascade. `trees/crit2-states.mjs` (`--eng webkit` for WebKit) reads both in a page on each package and has not been run. gaggle's config inlines only `aurora.js`, whose scripts still load no other stylesheet, so that test should hold.

### Left on disk

In `trees/`: `crit2` (the applied tree, built, with a scratch test `tests/styles/crit2-joined.test.ts`), `crit2-app`, `crit2-*.log` and `crit2-joined.txt` can go. Keep `crit2-closure.py` and `crit2-states.mjs` for the next round. Atlas's copy had one line of `dist/styles/index.css` changed for a test and put back.

## Round 3

Critic `claude-opus-5-6` (from its own system identity), 2026-12-24, 13:06 to 13:17. **Holds after fixes: two to make, both from one cause.**

I built my own tree from the tag, upkeep-minor's patch and the six rows. It is the same tree as `cure.patch`, and its `dist` is byte for byte the one in `trees/t` and in `trees/packed.tgz`. Round 2's five items are cured.

### Blocking

**1. sci-report's sliders go back to glass's own size, in Chromium and in WebKit 2287.** Its `styles/grades-controls.css` (135 to 151) draws a 4px track with 4px corners. On 12.0.0, `/school-grades/embed/growth-weight` draws it 20px tall with 10px corners, on both branches. This is the site's own build, with the letter's lines in it:

| | `--slider-track-height` | track | sheets, in order |
| --- | --- | --- | --- |
| base | 4px | 4px, corners 4px | index, grades-page |
| cure | 1.25rem | 20px, corners 10px | index, grades-page, **slider** |

`slider/styles.css` is the one part sheet outside every `@layer`: 118 of its rules. The base's `styles` held it, so it came before the site's own CSS, and a site's rule of the same weight won. Now it comes with the Slider's script, after the site's CSS. The site's selectors weigh the same as glass's (`:where(…) .glass-slider` against `.glass-slider`, `:where(…) .glass-slider:not([…])` against `.glass-slider[data-size=md]`), so glass's win. The site's own comment says the 4px track is there so the slider doesn't read as "a black slab", which is what it reads as now (`trees/crit3-slider-*-0.png`).

The letter to sci-report says its pages look the same, and LANDING's table says "all". The seven pages compared there draw no slider. `node trees/crit3-slider.mjs [--eng webkit]` reads both builds.

Put the slider's rules in `@layer components` like every other part's, with its track's rules weighing more than the shared groove's. That is the cure at the root: an unlayered rule of a site's then wins in any order. I have not built it. The README's "one named exception" goes with it. Add the page to `site-parity.mjs`.

**2. "The sheets may come in any order" is true of glass's sheets with one another and not of a site's.** The Button, the Card, the dock, the Slider and the rest of the fourteen moved from before the site's CSS to after it. A site that writes `import "./site.css"` and then its parts, which is the usual entry, now loses every override of equal weight in the same place. On one page, base against cure (`trees/crit3-own.mjs`):

| the site writes | base | cure |
| --- | --- | --- |
| `@layer components { .button { border-radius: 3px } }` | 3px | 6px |
| `@layer components { .card { --card-pad: 3px } }` | 3px | 0.75rem |
| `:root { --dock-search-shrink-start: 77px }`, unlayered | 77px | glass's |
| `.glass-slider { --slider-radius: 3px }`, unlayered | 3px | glass's |

Ruling 3, the CHANGELOG ("the sheets give the same look in any order") and MIGRATION say nothing of it, and the reversed-sheets run has no site sheet in it. I put every rule of 14 sites' sources beside the parts' (`trees/crit3/crit3-contend.mjs`): only sci-report's slider is hit today. So this needs either a cure or a line. The cure would be the one the utilities already have, a `components.glass` layer for the foundation and the parts alike, with the dock's and the Configurator's unlayered `:root` tokens in the foundation. The line would be: write the override outside a layer, or in `utilities`, and set a part's token below `:root`. Either way, put a site's sheet in a witness: these four rows fit `own-classes.mjs`.

### Smaller

- An invalid Select with `class="focus-visible:border-border"` loses its red edge while it has focus: red on the base, the site's colour on the cure. A guarded rule weighs one class and one element, so any class of the site's with a state on it wins. MIGRATION says "a disabled or an invalid control still shows it". Say "over a class with no variant", or give the state one class more.
- `src/components/slider/styles.css` (6 to 10) tells the reader to "keep this import outside every `@layer` block". Nothing imports it now.

### What held

- `npm run typecheck` 0 errors; `verify:package` CLEAN (262 claims, 475 declarations, 136 stylesheets).
- The unit suite: 3,645 pass. The 30 that fail, and two files that don't load, are in files that read `docs/` or a built demo, which my tree has not got. `ci-sparse-checkout` is among them; I did not trace its one failure further.
- `own-classes.mjs` 26 of 26 in Chromium. `plain-node.mjs` names the same nineteen, and the loader opens them all.
- The closure read finds no lost class, one-word classes in class strings included.
- `tools/letters.mjs` and `tools/moved-paths.mjs` pass. All eighteen refs are still the newest.
- The parts load with their sheets under Vite 7.3.7's dev server too (`trees/crit3-dev.mjs`), which the record didn't cover.
- No public name was added but the part sheets. The register lint is clean on the record; its one hit in the patch is an old comment in a context line.

### Not run

The demo's parity, the parts one by one, Home Assistant's dashboard, the faces and the nineteen builds: I read their scripts and readings and did not repeat them. No run was refused. WebKit waited a few minutes for its lock.

### Left on disk

In `trees/`: `crit3` (38M, the applied tree, built), `crit3-own` (17M), `crit3-pkg` (6M), `crit3-*.log`, `crit3-unit.json`, `crit3-contend.txt` and the pictures can go. Keep `crit3-slider.mjs`, `crit3-own.mjs`, `crit3-dev.mjs`, `crit3-unlayered.mjs` and `crit3/crit3-contend.mjs` for the next round. No site copy was changed, and the two readings my runs rewrote were put back.
