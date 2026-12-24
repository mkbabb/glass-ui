import re
p='SITES.md'; s=open(p).read()
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# sci-report: the number differs by branch
sub("""Two tests open glass files by path. In `tests/unit/school-grades/tokens.spec.ts` (336) `dist/components/button/styles.css` is `dist/styles/button.css`, and in `tests/unit/u-b8-demand-highlight-band.spec.ts` (16) `dist/handmark.css` is `dist/styles/handmark.css`. The Plex preload in `dashboards/index.html` (117) keeps its path.""",
"""Two tests open glass files by path:

- `tests/unit/school-grades/tokens.spec.ts` (336) reads `dist/components/button/styles.css`, now `dist/styles/button.css` (on `u/o95-r12-sci`)
- `tests/unit/school-grades/tokens.spec.ts` (346) is the same line (on `u/school-grades-sci`)
- `tests/unit/u-b8-demand-highlight-band.spec.ts` (16) reads `dist/handmark.css`, now `dist/styles/handmark.css`

The Plex preload in `dashboards/index.html` (117) keeps its path.""")
# keyframes
sub("""Keep `tw-animate-css` in your `package.json` (109) and in `demo/styles/style.css` (2). glass has stopped using it and won't ask for it, but your own `ChannelControls.vue` (321) wears `animate-in`.""",
"""Keep the animation package. glass has stopped using it and won't ask for it, but your own markup still does, in `demo/components/instrument/pane/channel-controls/ChannelControls.vue` (321): `class: "animate-in`. So two lines stay:

- `package.json` (109): `"tw-animate-css": "^1.4.0",`
- `demo/styles/style.css` (2): `@import "tw-animate-css";`""")
sub("""because `styles/fonts` in `demo/styles/fonts.css` (7) now points""","""because the sheet you import in `demo/styles/fonts.css` (7), `@mkbabb/glass-ui/styles/fonts`, now points""")
# daraksha
sub("""Three lines take daraksha to glass 12.0.0:""","""Four lines take daraksha to glass 12.0.0:""")
sub("""- `package.json` (38), delete: `"tw-animate-css": "1.4.0",`
- `src/pages""","""- `test/glass-repro/dock-cutcap.css` (4), delete the same line, `@import "tw-animate-css";`, and the note above it
- `package.json` (38), delete: `"tw-animate-css": "1.4.0",`
- `src/pages""")
sub("""add under the `DockControl` import: `import "@mkbabb/glass-ui/styles/card";`""","""under `import { DockControl } from "@mkbabb/glass-ui/dock";` add `import "@mkbabb/glass-ui/styles/card";`""")
sub("""Your font declarations in `src/fonts.css` (10, 19) already use the exported paths and don't move. You could change the text face's `font-display` from `optional` to `swap` there (9). glass has,""",
"""Your font declarations already use the exported paths, `@mkbabb/glass-ui/fonts/`, and don't move. You could change one thing there: in `src/fonts.css` (9) `font-display: optional;` becomes `font-display: swap;`. glass has,""")
# gaggle
sub("""- `dashboard/package.json`, delete: `"tw-animate-css": "1.4.0",` and make `"typescript": "5.9.3"` into `"typescript": "^6.0.3"`""",
"""- `dashboard/package.json`, delete `"tw-animate-css": "1.4.0",` and make `"typescript": "5.9.3"` into `"typescript": "^6.0.3"`. That's lines 30 and 31 on `site-r-w6`, 26 and 27 on `tranche-c`.""")
sub("""And on the site branch, `site-r-w6`:

- `dashboard/src/report/styles/kit.css` (2 and 9), delete the same two lines (the second is `@source "../../../node_modules/@mkbabb/glass-ui/dist";`)
- `dashboard/src/report/page/dock/ThemeButton.vue` (8), add under the icon import: `import "@mkbabb/glass-ui/styles/dark-mode-toggle";`""",
"""And three more on the site branch:

- `dashboard/src/report/styles/kit.css` (2), delete: `@import "tw-animate-css";` (on `site-r-w6`)
- `dashboard/src/report/styles/kit.css` (9), delete: `@source "../../../node_modules/@mkbabb/glass-ui/dist";` (on `site-r-w6`)
- `dashboard/src/report/page/dock/ThemeButton.vue` (8), under `import { Moon, Sun } from "@lucide/vue";` add `import "@mkbabb/glass-ui/styles/dark-mode-toggle";` (on `site-r-w6`)""")
# the invitation
sub("""- line 5, delete: `@import "tw-animate-css";`
- line 8, delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- the three font addresses (16, 24, 32) still work. If you'd like the public path, `../node_modules/@mkbabb/glass-ui/dist/fonts/` becomes `@mkbabb/glass-ui/fonts/`.""",
"""- `admin/style.css` (4), delete: `@import "tw-animate-css";`
- `admin/style.css` (7), delete: `@source "../node_modules/@mkbabb/glass-ui/dist";`
- `admin/style.css` (5) stays: `@import "@mkbabb/glass-ui/styles";` is what the page runs on

The three font addresses in `admin/style.css` (16, 24, 32), `../node_modules/@mkbabb/glass-ui/dist/fonts/`, still work. If you'd like the public path, that part becomes `@mkbabb/glass-ui/fonts/`.""")
sub("In the admin app, `admin/style.css`:","In the admin app:")
sub("""In `src/styles.css`, delete lines 11, 12 and 13:

```css
@import "../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css";
@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css";
@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";
```
""","""Three lines go:

- `src/styles.css` (11), delete: `@import "../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css";`
- `src/styles.css` (12), delete: `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css";`
- `src/styles.css` (13), delete: `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";`
""")
sub("""Call yours `--leaf-fill` in `src/tokens.css` (23), `src/styles.css` (1447 and 2160) and `src/parts/pictures.css` (25).""",
"""Call yours `--leaf-fill`:

- `src/tokens.css` (23): `--card-fill: color-mix`
- `src/styles.css` (1447 and 2160): `var(--card-fill)`
- `src/parts/pictures.css` (25): `var(--card-fill)`""")
# gregg
sub("""- `package.json`: `"typescript": "~5.9.0"` becomes""","""- `package.json` (34): `"typescript": "~5.9.0"` becomes""")
sub("""change `../node_modules/@mkbabb/glass-ui/dist/fonts/` to `@mkbabb/glass-ui/fonts/` on lines 19 and 27.""","""then in `src/style.css` (19 and 27) `../node_modules/@mkbabb/glass-ui/dist/fonts/` becomes `@mkbabb/glass-ui/fonts/`.""")
# Home Assistant
a=s.index("Two scripts follow the sheet:"); b=s.index("Thanks,", a)
s=s[:a]+"""Three scripts follow the sheet. In `frontend/src/core/glass_css_route.ts`, the half of the check that compares `@source` lines has nothing left to compare:

- (38), delete: `const SOURCE = /@source` and the rest of the line
- (75 to 77), delete `sheetSources`, and (112 to 138), `sourceProblems` and `sourceBlock`
- (177 to 192), all of it becomes one line: `const problems = routeProblems(kept, imported, whole ? componentCss() : undefined);`
- (193): `this.error([...problems, ...paste].join("\\n"))` becomes `this.error(problems.join("\\n"))`

Keep the `@import` half. It's what found the three missing files.

The other two:

- `frontend/scripts/codegen-scale.ts` (34), drop `sheetSources` from the import
- `frontend/scripts/codegen-scale.ts` (226): `...[...sheetSources(sheet)].map((name) => join(dist, ` and the rest becomes `...readdirSync(dist).filter((f) => f.endsWith(".js")).map((f) => join(dist, f)),`. Module names aren't listed anywhere now, so it reads them all.
- `frontend/scripts/residual_rem.ts` (50 to 62) names eleven parts by their old files. Each is now `files: ["styles/<part>.css"]`, with `styles/avatar.css` for the avatar and `styles/disclosure.css` for the collapsible. The tooltip's `styles/components.css` stays. `under` (43 to 47) has no caller after that, and `readdirSync` leaves the import on 18.

Then the tests, which is where most of the old paths are:

- `tests/frontend/unit/core/glass_css_route.test.ts` (20): `sheetSources,` and the two names under it leave the import
- `tests/frontend/unit/core/glass_css_route.test.ts` (37 to 44): `each @source line names a glass-ui module` turns around. Assert `expect(sheet).not.toMatch(/@source "[^"]*glass-ui/)` and keep line 43.
- `tests/frontend/unit/core/glass_css_route.test.ts` (50 to 53): `the Schedule's choice of form draws glass-ui's segmented tabs` goes. Nothing under `frontend/src` draws them today, and your route check refuses the tabs' sheet for that reason. If the Schedule gets them back, `styles/tabs.css` comes back with them.
- `tests/frontend/unit/core/glass_css_route.test.ts` (56): `["components/sheet/styles.css", "components/dialog/styles.css"]` becomes `["styles/sheet.css", "styles/dialog.css"]`
- `tests/frontend/unit/core/glass_css_route.test.ts` (60 to 65): `the root's own CSS (the avatar's) is in the sheet` keeps one assertion, `expect(imported.has("styles/avatar")).toBe(true);`, because the root loads no sheet of its own now
- `tests/frontend/unit/core/glass_css_route.test.ts` (90 to 112), delete both: `the scanned modules are exactly those shipped` and the one about pasting the block
- `tests/frontend/unit/core/glass_css_route.test.ts` (116): `components.has("switch")` becomes `components.has("styles/switch")`
- `tests/frontend/unit/core/glass_css_route.test.ts` (170): `(@(?:import|source) "[^"]+")` can be `(@import "[^"]+")`
- `tests/frontend/unit/core/glass_css_route.test.ts` (187): `/glass-ui's switch\\.css ships/` becomes `/glass-ui's styles\\/switch\\.css ships/`
- `tests/frontend/unit/core/sheet_sources.test.ts` (30 to 51): `the scanned sources are the package's src and glass-ui modules` becomes one assertion, that `@source ".."` is the only source
- `tests/frontend/unit/r14/lights.test.ts` (175): `dist/styles/glass/liquid-fill.css` becomes `dist/styles/progress.css`

And the probe sheet:

- `tests/frontend/e2e/witness/r11/u7/probe.css` (7): `dist/components/dock/styles/index.css` becomes `dist/styles/dock.css`
- `tests/frontend/e2e/witness/r11/u7/probe.css` (8), delete: `@import "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";`
- `tests/frontend/e2e/witness/r11/u7/probe.css` (11), delete: `@source "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/*.js";`

Last, `frontend/package.json` (39) loses `"tw-animate-css": "1.4.0",`.

HA_RESULT

"""+s[b:]
sub("""stop mattering to you. In exchange the part files have new paths, one file a part. I made the change in a copy of `master` and your own route check passed it both ways.""",
"""stop mattering to you. In exchange the part files have new paths, one file a part, and your tests and two of your scripts know the old ones by name, so this letter is long. I made every change below in a copy of `master` (`7fd65a64d`) and your own route check passed it both ways.""")
sub("""All your CSS together is 102 KB""","""All your CSS together is 102 KB""")
open(p,'w').write(s)
