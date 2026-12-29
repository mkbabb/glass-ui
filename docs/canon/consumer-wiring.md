# Consumer wiring (canon home)

Projects import styles via CSS, components and composables via JS.

## The CSS import block

```css
@import "tailwindcss";
@import "@mkbabb/glass-ui/styles";
@variant dark (&:where(.dark, .dark *));

/* then override tokens locally */
:root {
    --glass-opacity-resting: 0.82;
    /* the consumer-tunable radius primitive — the composed --glass-blur-resting
       threads --glass-level + saturate, never override it directly. The shipped
       resting/quiet default is 7px (the unified base material); re-pin here to retune. */
    --glass-blur-resting-radius: 7px;
}
```

## Override the PRIMITIVE the composite reads, never the composite

A consumer retunes a glass surface's blur by overriding the `--glass-blur-*-radius`
PRIMITIVE (which the composite `--glass-blur-*` reads through `* --glass-level` + its
`saturate()` companion), never the composed `--glass-blur-*` directly — the substitution-
vs-redeclaration discipline. The composed token is generated, never hand-set.

## The foundation and the parts

`@mkbabb/glass-ui/styles` is the foundation: tokens, theme, type, glass material, shared
utilities and accessibility. The script a part is imported from imports the part's stylesheet,
`dist/styles/<part>.css`, which opens with the layer order and carries every utility the part's
markup wears, compiled. The sheets may come in any order, before a site's own CSS or after it:
every rule of glass's sits in `@layer components.glass` or `@layer utilities.glass`, under a
site's `components`, its `utilities` and its rules in no layer.

A place a script's CSS does not reach (a shadow root, a sheet built by hand) imports the part's
sheet by name, `@mkbabb/glass-ui/styles/<part>`, and the sheet of each part drawn inside it.

Tailwind has nothing to scan in the package. The library's own build compiles each part's
utilities (`vite.utility-emit.ts`), one class a rule. No class string of glass's may hold two
utilities that set one property, and the build stops on one that does. A rule for a disabled or
an invalid control sits a layer up, in `utilities`, and weighs more than a class a site writes for
no state or for one other. A theme value that a sheet reads and no foundation file declares is written with
its default as the fallback, since a site's Tailwind emits only the theme values it sees used.

`scripts/lib/part-sheets.mjs` lists the parts and `vite.part-sheets.ts` writes their sheets.

**The `.scroll-gutter-stable` discipline (presets-in-consumers).** An app-shell route
scroller that HOSTS portaled picker/menu overlays (Select / DropdownMenu / any reka overlay
that locks body scroll on open) opts into `.scroll-gutter-stable` — `scrollbar-gutter: stable`
RESERVES the scrollbar gutter whether or not the scrollbar is present, so reka's lock-induced
scrollbar removal removes NO layout space and the centred content does not reflow / the
trigger does not twitch. The library ships the named discipline; the CONSUMER app-shell opts
its OWN scroller in (the demo `.demo-main-scroller` is the reference adoption). glass-ui does
NOT force `scrollbar-gutter` on every consumer's scroller.
