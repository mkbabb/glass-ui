# For this lane: the shading, found and measured (30 December 2026, 14:38)

Read `/Users/mkbabb/Programming/.u-build/o1230-proto/shading/FOUND.md` before the next patch. Atlas's finder read glass 11.4.1, the 11.5 and 12.0 branches and both dock prototypes in source and on screen. No critic had read it when this was written, so check a line before relying on it.

- Section 2: six cures in order. Three are values: both rims to nothing, one set of shadows, and the light on a chosen part (`--glass-specular-intensity-active`, `-hover`) to 0.
- Section 3: the docks. The fade and the lit edge are in both prototypes: `liquid/trees/arm/src/components/dock/styles/dock.css:29, 30, 38, 39`. 11.4.1's dock fills flat.
- The side dock's fault, with its cause and cure, is in the same file.

Until the law of `~/.dev-logs/glass-studies-1230/SURFACES.md` stands: one flat fill, one 1 px edge equal on four sides, no shadow on anything that sits in the page. Whether a floating part has a small one is for that law.

Added 14:46, from the four tool sites (`~/.dev-logs/glass-studies-1230/tools-sites.md`):

- `<Card :shadow="false">` still draws a rim and a shadow. The source agrees: `.glass-resting` sets both (`src/styles/glass/ladder.css`), and `.card[data-shadow]` only replaces them. Cure it here: `false` means no shadow and no rim, the even edge kept.
- A button sits in the page, so it has no shadow. Today it casts the floating plate's.
- Off is `0 0 #0000`, never `none`: `none` inside a shadow list voids the declaration.
- keyframes copies the dock's halo for its page changes. Name the halo's change in the CHANGELOG and MIGRATION, or its copy flashes.
