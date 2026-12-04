# Atlas's stopgaps at 11.2.0-rc.4

Read on atlas's `u/o45-atlas` at `df36993` (2026-12-04 10:32), against release/11.2.0 at `a3a53575b`, the commits rc.4 carries. Sent to atlas when rc.4 publishes. Drawn from the lanes' SITES notes (sheet-rows, phone-register, dock-rail), each line number checked again on `df36993`.

## Can go with rc.4

1. **Clear N's press stop.** `src/filter/ui/FilterPanel.vue`: delete `@pointerdown.stop` on the Clear N button (line 503) and the HF-8 comment above it (lines 495 to 497). A button, link or field in a detented sheet's header now takes its own press; the grip and the rest of the header still drag (`121063eec`).
2. **`containWheel` on the two glass sheets.** Delete `@wheel="containWheel"` and its import on the Filters sheet (`FilterPanel.vue` lines 486 and 25) and on the entity sheet (`src/interaction/EntityDetail.vue` lines 465 and 20). Every glass sheet now keeps a wheel that nothing in it can scroll (`b3939cbb8`). Keep `scrollsWithin` and `containWheel` in `usePageHold.ts` (lines 67 to 93): `SelectionDrilldownPanel.vue` binds it at line 357 and is not a glass sheet. If both stay a while, nothing breaks; the two listeners cancel the same wheels.
3. **The page hold.** `useRootScrollLock` from `@mkbabb/glass-ui/dom` (`a40a378e9`) does what `usePageHold` does, on the one counted lock glass's own surfaces take, and waits for the finger's lift the same way.
   - Delete the hold from `src/platform/chrome/surfaces/usePageHold.ts` (lines 1 to 65: the comment, the state and listeners, `holdPage`, `releasePage` and `usePageHold`).
   - Delete `html[data-page-held]` and its comment in `src/design/foundations/base.css` (lines 40 to 48).
   - Point `SelectionDrilldownPanel.vue` (line 161) and `src/platform/chrome/surfaces/useSurfaceSeat.ts` (line 21) at `useRootScrollLock`, dropping the owner strings.
   - `page-hold.coarse.browser.spec.ts` reads the attribute (line 105); read the root's inline `overflow` instead.
   - Differences: each call is its own count; glass hears touches only while it holds, so a hold taken and given back within one touch lets go at once.
4. **The phone sheet's action size.** `EntityDetail.vue` lines 181 to 184 (`actionSize`, `md` on the bottom seat): under a coarse pointer glass's `-sm` control rung is now the 14 px caption step (`11c92fbc3`), so `size="sm"` reads 14 px on the phone. The carry can go.
5. **The 22 caption floors** `max(0.875rem, var(--type-caption))` (in `PlateReading.vue`, `ReadoutFacts.vue`, `recipes.css`, `EntityDetail.vue`, `HoverCard.vue`, `SelectionDrilldownPanel.vue` and `VizAppendixDock.vue`) do nothing more under a touch screen (`11c92fbc3`). Under a mouse at 390 the caption is still 12.2 px. Atlas's choice: run the tap-card phone-words spec under a coarse pointer and delete them, or keep them for a narrow desktop window.

## New to adopt (optional)

- **The arrival clock.** `--spring-dock-arrival-duration` (`2f2050b53`): a wait for the dock to land can end at 1 % of the travel instead of 0.1 %. The route transition's own animation stays on `--spring-dock-duration`.
- **The scroll ring** glides a jump where it cut (`49cc730ea`); atlas's o29 port is `dock-rail/o29/GM-5.patch`, already sound.

## Stays past rc.4

- `LEAVE_WAIT_CAP_MS = 400` (`src/platform/chrome/dock/site-transition.ts` line 92). rc.4 carries 11.1.4's leave fix: `leave-finished` fires after the last painted frame on every surface. The cap stays a ceiling (a close reversed by a reopen sends nothing). With rc.5 the phone sheet slides out at its size (MB-08), its leave runs to about 435 ms, and the cap should rise to about 500.
- The HF-9 spec lines 563 and 565 in `FilterPanel.drawer.browser.spec.ts` change with rc.5 (MB-08), to read the sheet's top instead of its height.
- `DockSearchPalette.vue` lines 38 and 39 (the document `leave-finished` listener): CommandDialog's re-emit is 11.2.x and not in rc.4.
- `useRailResize` (`composables/useRailResize.ts`, `Dock.vue` lines 286 to 288, `Dock.css` lines 179 to 190): until the dock minor ships the resize morph.
- `useLinger.ts` (the dwell linger): glass has no linger yet.
