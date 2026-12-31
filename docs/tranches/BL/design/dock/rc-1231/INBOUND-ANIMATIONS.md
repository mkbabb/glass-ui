# A page-wide animation call that can crash WebKit (2026-12-31 07:35, from the orchestrator)

Take this into 11.5.0; it does not hold the tag. Another site's page crashed Playwright's WebKit 26.5 in 2 runs of 2, with a null read inside `Document::getAnimations()` while it sorts the page's CSS animations. Safari itself is not read. Glass makes the same call in three files on release/11.5.0:

1. `src/components/slider/Slider.vue`, `moving()` (about 955): it reads the whole page and keeps the animations of the slider's own ancestors. Ask those elements instead: `lineage.flatMap(([el]) => el.getAnimations?.() ?? [])`, the element's own and no `subtree`. Check that a page without Web Animations still passes, and that a pseudo-element's animation on an ancestor, which the page-wide list holds with the same `target`, is not wanted (it does not move the box).
2. `src/components/_shared/disclosure/found.ts:39`: ask the panel it is about.
3. `src/composables/dark/useGlobalDark.ts` (431, 446, 518, and 466 near them): it looks for the view transition's own animations, which stand on pseudo-elements of the root, so the root's `getAnimations({ subtree: true })` is the nearest narrower call. Whether that goes through the same sort is not known. Read WebKit's source for it if you can find it in a few minutes; if it is no safer, leave the calls, wrap nothing, and say so in LANDING.md. A crash of the page's process cannot be caught in script.

A unit test that the Slider makes no page-wide call. No crash has been seen in glass itself: the changelog says what changed and claims no cure of a crash.

For the new dock's branch: the same two calls in the Slider and useGlobalDark; take the Slider's cure from release/11.5.0 when it is there.
