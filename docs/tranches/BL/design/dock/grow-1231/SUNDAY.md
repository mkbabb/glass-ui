# The Menu that grows: what to write now

For atlas and any site on published glass-ui 11.4.2. 2026-12-31 14:29 EST. The three blocks below are a whole component: `python3 tools/sunday-md.py` takes them out of this file and builds them over 11.4.2 as npm serves it, and that page is the one that was read (`gates/sunday-md.log`). A larger page with the same parts is `ready/sunday/index.html`.

## The component

```vue
<script setup lang="ts">
import { ref, watchEffect } from "vue";
import { Menu, X } from "@lucide/vue";
import { Button } from "@mkbabb/glass-ui/button";
import { GlassDock } from "@mkbabb/glass-ui/dock";
import { DockTrigger } from "@mkbabb/glass-ui/dock-trigger";
import { Input } from "@mkbabb/glass-ui/input";
import { Popover, PopoverContent } from "@mkbabb/glass-ui/popover";
import { ToggleGroup, ToggleGroupItem } from "@mkbabb/glass-ui/toggle-group";
import "./menu.css";
import "./menu-1142.css";

const open = ref(false);
const find = ref("");
const theme = ref("dark");
const THEMES = { white: "White", paper: "Paper", dark: "Dark" };
const PAGES = ["Overview", "Map", "Every school", "Districts", "Growth", "Achievement", "Grades by year", "Compare schools", "Reading", "Mathematics", "Science", "Graduation", "Notes", "Copy a link", "Download the data", "About"];
watchEffect(() => {
    const page = document.documentElement.classList;
    page.toggle("dark", theme.value === "dark");
    for (const t in THEMES) page.toggle(`t-${t}`, t === theme.value);
});
</script>

<template>
    <div class="corner">
        <GlassDock :collapse="false" class="menu-dock">
            <Popover v-model:open="open" grow keep-dock-open>
                <DockTrigger for="popover" aria-label="Menu"><Menu /></DockTrigger>
                <PopoverContent side="bottom" align="end" :side-offset="-52" :align-offset="-8" aria-label="Menu" class="menu-panel panel">
                    <header>
                        <h2>Menu</h2>
                        <Button variant="ghost" icon-only class="close" aria-label="Close menu" @click="open = false"><X /></Button>
                    </header>
                    <div class="find"><Input v-model="find" type="search" placeholder="Find a page" aria-label="Find a page" /></div>
                    <div class="list">
                        <div class="themes">
                            <p id="theme">Theme</p>
                            <ToggleGroup :model-value="theme" type="single" aria-labelledby="theme" class="three" @update:model-value="(v) => v && (theme = String(v))">
                                <ToggleGroupItem v-for="(name, t) in THEMES" :key="t" :value="t" class="theme">
                                    <span :class="['theme-page', `t-${t}`]" aria-hidden="true">
                                        <svg viewBox="0 0 100 58" preserveAspectRatio="xMidYMid slice"><text x="11" y="26" font-size="19" font-weight="700" fill="currentColor">Aa</text><path d="M11 45 29 39 46 42 64 31 89 22" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                                    </span>
                                    <span>{{ name }}</span>
                                </ToggleGroupItem>
                            </ToggleGroup>
                        </div>
                        <a v-for="page in PAGES.filter((p) => p.toLowerCase().includes(find.trim().toLowerCase()))" :key="page" href="#" class="row">{{ page }}</a>
                    </div>
                </PopoverContent>
            </Popover>
        </GlassDock>
    </div>
</template>
```

- `.corner` is the site's own place for the dock: here `position: fixed`, 16 px from the top right.
- The offsets are the seat and its pad: -(44 + 8) and -8. The close is 44 px and 8 px in from the panel's top and right, so it stands where the bars were.
- From a bottom corner write `side="top"`, from a left one `align="start"`.
- A panel with a field or a theme row is a `Popover`. A list of commands alone is a `DropdownMenu`, which takes `grow` in the same place. When glass brings `grow`, that menu keeps a line with its name and a close where the button was, so a second press closes it; on 11.4.2 it opens beside its button as it does now.
- A mark beside the dock that the panel covers fades out while the panel is open (`.corner:has([aria-expanded="true"]) > .brick { opacity: 0; }`), or its colour shows through the glass.

## menu.css, to keep

```css
/* The dock the Menu stands in: one round 44 px seat with 8 px round it, 60 by 60, at every width. */
.menu-dock.glass-dock { --dock-padding-block: 0.5rem; --dock-padding-inline: 0.5rem; margin: 0; }
.menu-dock .dock-trigger { inline-size: 44px; block-size: 44px; padding: 0; border-radius: 50%; }

/* The panel: a head and a field that stand still, and a list that scrolls. Its corner is 30px, so
   what lies 8px in from it is 22px round. */
.panel { display: flex; flex-direction: column; inline-size: min(22.375rem, calc(100vw - 2rem)); max-inline-size: none; padding: 7px 0 0; overflow: hidden; }
.panel > header { flex: none; display: flex; align-items: center; justify-content: space-between; block-size: 44px; padding-inline: 16px 8px; }
.panel h2 { font-size: 20px; font-weight: 650; }
.panel .close { min-inline-size: 0; min-block-size: 0; inline-size: 44px; block-size: 44px; padding: 0; border-radius: 50%; }
.panel .close svg { inline-size: 24px; block-size: 24px; }
.panel > .find { flex: none; padding: 8px 8px 10px; }
.panel .find input { font-size: 16px; block-size: 44px; padding-inline: 16px; border-radius: 22px; }
.panel > .list { flex: 1; min-block-size: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 8px 8px; scrollbar-width: none; }

/* A row under a hand keeps inside the panel's corner. */
.row { display: flex; align-items: center; gap: 12px; inline-size: 100%; block-size: 44px; padding-inline: 12px; border-radius: 22px; font-size: 16px; text-align: start; text-decoration: none; color: inherit; background: none; border: 0; transition: background-color 180ms; }
@media (hover: hover) { .row:hover { background: color-mix(in srgb, var(--ink) 7%, transparent); } }
.row:active { background: color-mix(in srgb, var(--ink) 11%, transparent); }
.row:focus-visible { outline: 2px solid var(--ink); outline-offset: -2px; }
.row svg { width: 22px; height: 22px; flex: none; stroke-width: 1.75; }

/* The three themes: a ground, an ink, an accent and the line the paper is ruled with. */
.t-white { --pg: #ffffff; --ink: #221a14; --accent: #b3261e; --rule: transparent; }
.t-paper { --pg: #fdf3ea; --ink: #2d1f16; --accent: #8a5a24; --rule: rgb(45 31 22 / 0.13); }
.t-dark { --pg: #1f150d; --ink: #e9e4da; --accent: #d9a866; --rule: rgb(217 168 102 / 0.13); }
/* The theme row: three small pages, each in its own paper, ink and accent, over its name. */
.themes { padding: 0 0 10px; }
.themes > p { margin: 0 12px 6px; font-size: 14px; }
.themes .three { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; inline-size: 100%; }
.themes .theme { flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 6px; min-inline-size: 0; block-size: auto; padding: 6px 6px 8px; border-color: transparent; border-radius: 22px; font-size: 15px; line-height: 1.3; text-align: center; }
.themes .theme[data-state="on"] { font-weight: 700; }
.theme-page { display: block; block-size: 60px; border-radius: 16px; overflow: hidden; color: var(--ink); background: linear-gradient(var(--rule) 1px, transparent 0) 0 9px / 100% 14px, linear-gradient(90deg, var(--rule) 1px, transparent 0) 9px 0 / 14px 100%, var(--pg); border: 1px solid color-mix(in srgb, var(--ink) 22%, var(--pg)); }
.theme-page svg { display: block; inline-size: 100%; block-size: 100%; }
.corner { position: fixed; z-index: var(--z-dock, 40); inset: max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) auto auto; }
```

## menu-1142.css, for 11.4.2 alone

```css
/* The site's own rules on 11.4.2: the panel stands over its button and is cut to it, then opens.
   When `grow` works they stop by themselves: the class then sits on a box with no `data-state`,
   and the dock carries `data-lent`. */
.menu-panel[data-state] { border-radius: 30px; }
@media (prefers-reduced-motion: no-preference) {
    .menu-panel[data-state] {
        --button: inset(0 0 calc(100% - 60px) calc(100% - 60px) round 30px);
        translate: none;
        transition: clip-path var(--spring-bloom-duration) var(--spring-bloom), opacity calc(90ms * var(--motion-tempo, 1)) linear;
    }
    .menu-panel[data-state="open"] {
        clip-path: inset(0 round 30px);
        @starting-style { clip-path: var(--button); opacity: 1; translate: none; }
    }
    .menu-panel[data-state="closed"] {
        clip-path: var(--button);
        transition: clip-path var(--spring-dock-duration) var(--spring-dock), opacity calc(90ms * var(--motion-tempo, 1)) linear calc(200ms * var(--motion-tempo, 1));
        animation-duration: calc(300ms * var(--motion-tempo, 1));
    }
}
/* One glass: the dock's own steps aside once the panel stands over it, and is back before the
   panel fades from it, so no frame is without glass. */
.menu-dock:not([data-lent]) > .dock-plate { transition: opacity 0s calc(190ms * var(--motion-tempo, 1)); }
.menu-dock:not([data-lent]):has([aria-expanded="true"]) > .dock-plate { opacity: 0; transition-delay: calc(60ms * var(--motion-tempo, 1)); }
```

For another corner, `--button` keeps 60 px at that corner: from the bottom right it is `inset(calc(100% - 60px) 0 0 calc(100% - 60px) round 30px)`. The top right corner is the one that was drawn.

These rules stop by themselves when `grow` works: the class moves to a box with no `data-state`, and the dock gets `data-lent`. Delete the file then, or later.

## What it does on 11.4.2, and what glass brings

| | 11.4.2 with these sheets | when glass has `grow` |
|---|---|---|
| Open | the panel starts as the 60 px circle over the button and opens to its own box | the same, and it is the dock's own glass that grows |
| Corner | 30 px in every frame | up to 65 px while it is small, 30 px at rest |
| Edge line | on the top and the right until the panel is open | on all four sides in every frame |
| The bars | covered at once by the panel's glass | they fade out as the close comes in, on the same spot |
| The rows | uncovered as the box opens | they fade in as there is room |
| Close | back to the circle, then a 90 ms fade | back to the circle, and the dock's glass takes over with no fade |
| A press halfway | turns round from what is drawn | the same, at the speed it had |
| A theme pressed in it | the panel's glass changes with the page | the same: it crosses to the new theme in 180 ms, and goes back in it |
| Reduce Motion | glass's own fade | a 150 ms crossfade with the dock |

`grow` on 11.4.2 does nothing and writes no attribute: `Popover.vue` and `DropdownMenu.vue` set `inheritAttrs: false` there and bind no `$attrs` (`git show v11.4.2:src/components/popover/Popover.vue`).

## The theme row

Three small pages, each in its own paper, ink and accent, over its name: a `ToggleGroup type="single"` whose items the sheet stands in a column (`.themes`). It uses no `shape`: 11.4.2 has no `shape="cell"`, which came in 11.5.0. The picture wears its theme's class, so its colours are that theme's. White and Paper are 3.6 L* apart, too near for two small suns; as pages they differ by the ruled lines and the accent as well. Put the site's own four colours in `.t-white`, `.t-paper` and `.t-dark`.

## Read

On 11.4.2, on the page built from this file:

- Chromium, 390 and 1440 px (`gates/sunday-md.log`): the dock is 60 by 60; the panel shares its top right corner (`16 16 374 828`, `1066 16 1424 828`); the close stands 1 px from the bars' centre; focus goes to the close and back to Menu; no `grow` attribute and no console line. Round in 153 of 153 painted frames, out, back and turned round (`round2/read.py`).
- `vue-tsc` passes over the component against 11.4.2's own types (`sunday/from-md/tsconfig.json`).
- Playwright's WebKit, 390 px, dark: round in 52 of 52 frames, springs three times slower (`round2/readwk.py`), and the three pages whole (`round2/w3.png`).

Not read on 11.4.2: a phone's Safari, a bottom or a left corner.
