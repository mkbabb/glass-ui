# The grounds' patches on v11.5.0, for 11.6.0

They were cut on d049dc7f2. The tag stands on 5fd06aea8 now, one size bound later (`scripts/data/payload.json`), and all of them apply there too.

Take them in this order with `git apply`: `1-the-field`, `4-link-reach`, `5-data-theme`, `6-the-pages-pointer`, `7-less-a-frame`, `8-warm-inks`, `9-prototype`, then `changelog` and `payload`. All or none: the six rows without `9-prototype` draw links that can hardly be seen (`../ROWS.md`). `tools/cut-1150.py patches` writes them and applies them again to a bare copy of the tag; the result is `trees/v1150/whole`, file for file.

| Patch | Files | Its test |
|---|---|---|
| `1-the-field` | 10 | `evenField.test.ts`, `constellationField.test.ts`, `Constellation.rerender.test.ts` |
| `4-link-reach`, `5-data-theme`, `6-the-pages-pointer`, `7-less-a-frame`, `8-warm-inks` | 5, 2, 4, 3, 4 | `Constellation.ground.test.ts`, which each row adds to |
| `9-prototype` | 39 | `tests/components/grounds/` (five files), `tests/components/constellation/places.test.ts` and `resume.test.ts` |
| `changelog` | `CHANGELOG.md` | none |
| `payload` | `scripts/data/payload.json` | `npm run payload` |

Numbers 2 and 3 are inside row 1. Every line of the CHANGELOG is in `changelog.patch`, under a heading "11.6.0": another part of 11.6.0 that adds that heading first will clash there and nowhere else, and then the text goes in by hand, under the one heading.

`package.json` gains the entry `./grounds`, and `scripts/data/surface.json` and `scripts/lib/subpath-policy.mjs` go with it. The version is not touched.

`payload.patch` raises Constellation's size bound from 20,224 to 31,488 bytes and gives `./grounds` one of 11,776: they read 28,599 and 10,698 gzipped (`npm run payload` on `trees/v1150/whole`). Without it that gate fails. The other parts of 11.6.0 may move the readings, so run it again on the assembled head.

What was read on them: `PROTOTYPE.md`, "The closing round".
