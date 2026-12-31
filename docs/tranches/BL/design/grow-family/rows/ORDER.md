# The growing, for the lane that joins 11.6.0

2026-12-31 15:32 EST. Over release/11.6.0 at 551e81916, from the root of the tree, in this order, each with `patch -p1 -F0`:

| | Patch | sha256 |
|---|---|---|
| 1 | `grow-1150.patch`: `grow` on Popover and DropdownMenu, and the shared piece | cae0a4cbecf6dcb8522053da13ca762e3b3e5dcd7a7f5fb6edb189de25d5991c |
| 2 | `family-1160.patch`: Dialog, Sheet, Select, ExpandableContainer | 5d5e6db1e3a10c551d471aef1ec9c6f02a019f2a5cd081f7a8ba4c1e78c34319 |
| 3 | `changelog-1160.patch`: "Growing", before "GlassDock" in 11.6.0's section (`growing.md` is its text) | bfed2fdce6c4e7da408e9bf1efcdd0927f4b430d304322df430ba33969c70607 |

- `dock/grow-1231/grow-1150.patch` and its changelog patch are replaced by 1 and 3. That changelog patch writes into 11.5.0's section, which is tagged.
- `family.patch` is the same change on the tag v11.5.0 (5fd06aea8). On 11.6.0 one hunk of `SheetContent.vue` fails, because the floating sheet added lines there; `family-1160.patch` is cut with that hunk placed.
- Bounds to measure again after the build: the demo's boot ceiling (`tests/gates/boot-graph.test.ts`; the new dock's graph went up by 26,697 B, from 574,478), the bytes in `payload.json`, and `.bundle-ratchet` (up by 67,297 on the new dock).
- A Dialog or an ExpandableContainer that has an `origin` today changes with no line written; `growing.md` says how.
- Types of `src` and the suites of the parts passed on 95b645d84 with patches 1 and 2, but for two cases of `dialog-ssr.test.ts` that failed there without them; f9a6da569 cures those by its message. The whole suite was not run on 11.6.0.
- 1 and 3 were cut again after 15:04: a short menu from a button at its left had its line 20 px off its glass (`GrowPlate.vue`, `go()`). A copy of either taken earlier, with sum 37b0adf4 or 6fb4a17e, is out of date. `family-1160.patch` is unchanged. All three apply on 551e81916 with no fuzz, and `tests/components/grow.contract.test.ts` passes there, 11 of 11.
- `tools/rows.sh` cuts every patch from `trees/` and tries it.
