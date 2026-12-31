# The prototype: BUILD.md built on 11.5.0's head, and its gates

31 December 2026. Build seat, round 3, claude-opus-5-6. Base: release/11.5.0 at 4da7093f5, still its head at 03:43. Round 3 cures the four items of `critique-build.md`, round 2, the owner's clipped field and atlas's two rulings; `rows/ROWS.md` has each with its root and what was read after.

| What | Where |
|---|---|
| The page | `ready/`: `/` is the rows, `/today/` is the head. The switch at the top moves between them. Serve the folder: `python3 -m http.server 5641 --bind 127.0.0.1 -d ready` |
| The patches | `rows/`, twenty-six, and `rows/ROWS.md` with each one's witness. `held/row10-slider.patch` waits for the owner. `prototype.patch` is all of them as one |
| What painted light, and what stays | `SHADING-GLASS.md` |
| The tree | `trees/proto`, written by `tools/rows.py` |
| Pictures, not in git | `shots/rows/page-{390,1440}-{light,dark}.png`, the head on the left; `over-*`, each overlay open |
| The owner's three | `shots/rows/owner-1-dark-card.png`, `owner-2-on.png`, `owner-3-wide.png`. The law's: `owner-4-list-*` and `owner-4-menu-*`, open over a light Card. A dark Card over a picture: `owner-5-card-over-picture.png`. The controls over nine grounds: `grounds.png`. Round 3's: `owner-6-find-field.png`, `number-field.png`, `buttons-on-peach.png`, `chips-in-plain-colours.png`, `badge-pager-table.png` |
| Readings | `gates/gates-chromium.log`, `gates/marks-chromium.log`, `gates/law-chromium.log`, `gates/round3-chromium.log`; glass's demo pages are `gates/demo.log`, and what a clipping box cuts on them `gates/clip.log`; earlier logs are in `gates/r1/` |
| For 12.0.0 and after the tag | `later/`, written on the morning's rows and not made again |

The gates' readings are in `rows/ROWS.md`. Every gate BUILD.md names for Chromium holds, with gate 9's three exceptions as it expects them.

## What the pictures and the first run showed

1. **Grown Chips had a larger corner on a wide screen**, 35.9 on 183 px. A `var()` fallback is pasted in as it is written, so `1lh + 2 * pad / 2` halved only the pad. It is in brackets now.
2. **The Configurator's focus ring was cut by its frame.** The `focus-ring` utility outranks the row's `outline-offset`, so the row sets `--focus-ring-offset`.
3. **An Avatar in the smallest Button grew it by 6 px**, by the new block pad. It stands in the pad now.
4. **A pressed Chip or item in dark lost its word**: 3.94, 3.66 and 3.93 where 4.5 is owed. 6.86, 6.42 and 6.07 now.
5. **The chosen Chip read brown and heavy** at BUILD.md's figures. It is lighter, L 0.851 for 0.790.
6. **A text field still had a soft shade inside its top edge.** It was held in `--control-edge-inner` and the first search missed it.
7. **A menu and a Dialog were lost against a dark page** once their lit rim was gone. A floating plate's hairline is 14% in light and 16% in dark.
8. **The frost behind a Dialog faded out over 112 px.** Made even over the page it blurred everything, which the Sheet does not do, so it is cut to the plate. In the first 50 ms, while the plate grows, 5 px of it shows round the plate; at 125 ms it does not (`shots/rows/opening-light.png`).

## Where the build differs from BUILD.md

- Row 13 sets the Card's plate and not the ink and the tier, which a Chip inside the Card inherits.
- Row 7's tone is lighter, above.
- Row 12: in dark a chosen Chip steps toward the page.
- Row 15 is new, the owner's at 13:46.

- INBOUND-LAW.md, 19:31, added nine patches, 15 to 23, and its later notes 25 and 26. The offset stamps are back, a Card in dark is at 97%, the dock's edge is the head's, and the Blob keeps the head's shadows.

## WebKit and the simulator

One hold with round 3's cures in, 31 December 03:40 to 03:50. `rows/ROWS.md`, Readings, has what passed. No frame time here is a phone's.

## Open

- **Gate 16.** No tarball was packed and neither atlas nor /eddiediff was built.
- **A dark Chip over a bright ground** reads 1.34 to 3.72, as on the head. No row touches it.
- **Two greys left in light**, as on the head: a dock's chosen fill and the Configurator's chosen preset.
- **A dark Card shows nothing of a picture behind it**: `owner-5-card-over-picture.png`.
- **Light over light.** A menu over a light Card is told by its line alone, 1.53:1.
- **`later/`** was written before today's changes and has not been applied to them.
- The precept's check line in `docs/precepts/restraint.md:114-115` is the owner's.

## Left on disk

Read with `du -sh`, 31 December: `critic/shots` 169M and `critic/trees` 74M, the critic's; `shots` 71M; `trees` 43M, where `trees/proto` is remade by `tools/rows.py` and `trees/builds` by `tools/all-proto.sh`; `ready` 2.6M; `gates` 2.5M. Nothing was deleted this round.
