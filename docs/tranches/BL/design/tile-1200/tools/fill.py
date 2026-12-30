import sys
p="LANDING.md"; s=open(p).read()
wk=open("trees/x/wk.txt").read().strip().split("|")
R=f"""| Run | Base | This lane | On the lanes ahead |
| --- | --- | --- | --- |
| `witness.mjs`, Chromium | red, 266 of 680 | **680 of 680** | **680 of 680** |
| `witness.mjs`, WebKit | {wk[0]} | {wk[1]} | {wk[2]} |
| `tile-probe.mjs`, Chromium | | 674 of 674 | 674 of 674 |
| `tile-probe.mjs`, WebKit | | {wk[3]} | {wk[4]} |
| types, package check, library and demo builds | | clean | clean |
| unit suite | 3,858 of 3,859 | 3,867 of 3,868 | see below |
| browser unit suite | | 556 of 556 | @@AB@@ |

The least contrast of the chosen perimeter, over every theme, width and ground in Chromium:

| | Base | This lane | On the lanes ahead |
| --- | --- | --- | --- |
| on a Card | 1px at 5.6 | 2px at 13.0 | 2px at 11.2 |
| toned red, the weakest hue read | 1px at 5.6 | 2px at 6.7 | 2px at 5.8 |
| under a Tooltip's trigger | 1px at 4.1, an unchosen item's look | 2px at 13.0 | 2px at 11.2 |
| a site's clear background | 1px at 3.8 | 2px at 13.0 | 2px at 11.2 |
| a site's clear background and border | nothing | 1px at 13.0 | 1px at 11.2 |
| the words, at their least | 5.2 | 5.2 | 6.0 |

The one red unit test is the base's own: the demo's first load is 584,575 B over its ceiling of 577,536, the same number with this lane and without it. On the lanes ahead it is 586,319. There the unit suite's other 27 failures were files of `docs/` the stack doesn't carry. With the branch's `docs/` beside it all but one pass, and that one (`tests/styles/dissolve.test.ts`) reads a line of `docs/` from restraint-1200's own `docs.patch`."""
B="""gzipped, by `npm run payload`, over the base:

| | Base | This lane | |
| --- | --- | --- | --- |
| `card` | 6,641 | 6,071 | −570 |
| `styles/card` | 1,765 | 1,301 | −464 |
| the whole entry | 138,934 | 138,620 | −314 |
| `chip` | 8,029 | 7,963 | −66, and 539 past its bound |
| `styles/chip` | 2,193 | 2,131 | −62, and 83 past |
| `styles/toggle-group` | 1,148 | 1,143 | −5, and 119 past |
| `styles` (the foundation) | 31,527 | 31,523 | −4 |
| `tabs`, and `easing` that draws it | 31,536 and 62,380 | 31,583 and 62,418 | +47 and +38, inside their bounds |

**A page with one Button gives back 17 B**: 34,497 to 34,480 of CSS by `tools/bytes.mjs`, whose page reads 244 B more than land-1200's 34,253 on the same commit. The page stays over W-G.7's bound. No bound was moved."""
s=s.replace("@@READINGS@@",R).replace("@@BYTES@@",B[0].upper()+B[1:]).replace("@@AB@@",sys.argv[1]); open(p,"w").write(s)
