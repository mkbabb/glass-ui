"""sites.py: the five lanes' letters gathered into SITES.md by site, each lane's own words under its heading, with the corrections the last critics asked for.
Also writes w/corners/SITES.md, the corners letters alone, which tools/letters.py and covered.py there read."""
import re, pathlib
L = pathlib.Path(__file__).resolve().parent.parent; D = L.parents[2] / "design"
A = {"Home Assistant": "Home Assistant", "fourier-analysis": "fourier", "the invitation": "The invitation", "Gregg": "gregg", "the wedding tracker": "The wedding tracker", "The wedding desk, for the tracker": "The wedding tracker",
     "The wedding tracker (by way of the wedding desk)": "The wedding tracker"}
def swap(t, a, b):
    if t.count(a) != 1: raise SystemExit(f"{t.count(a)} of: {a[:80]}")
    return t.replace(a, b)
T = {l: (D / f"{l}-1200/SITES.md").read_text() for l in ("paths", "names", "scroll", "corners", "overlay")}
T["scroll"] = swap(T["scroll"], "The `fadeStart` and `fadeEnd` you switch in `ControlsPaneWrapper.vue` move the padding and the margin together, so the rows hold still. Any probe",
"""

**Please leave both feathers on and delete the switching.** You bind `fadeEnd` and `fadeStart` to the landed edges at `ControlsPaneWrapper.vue:117-118` and `:176`, and at `demo/scenes/spring/SpringPhysicsFacet.vue:100-101`, and `useFoldLanding.ts`'s `onScroll` turns them off and on as the rail scrolls. A side's room now comes and goes with its feather, so each switch would jump the ribbon and the rows by 16px in one frame. There's nothing left to switch for: the feather lies outside the port's place, over empty padding at rest, so a row that lands on the fold's foot is whole with the feather on. Set both once (they're on by default) and drop the `footed` and `headed` sets that fed them. We tried a rail of your shape with both on, under a written cap with a ribbon below: nothing moves at the first scroll or at either end, and no row at rest is faded.

Any probe""".lstrip(" "))
T["scroll"] = T["scroll"].replace("gives up the room as well. \n\n", "gives up the room as well.\n\n")
T["names"] = swap(T["names"], "- `demo/picker/debug/PointerDebugOverlay.vue:219-220`. This one is inset, so its offset is `calc(-1 * var(--focus-ring-width))`.",
"- `demo/picker/debug/PointerDebugOverlay.vue:219-220`. This one is inset, so its offset is `calc(-1 * var(--focus-ring-width))`. The header is Glass's `CollapsibleTrigger`, which already carries a clear outline 2px outside its box at rest, so give the element the inset at rest as well, or the ring travels inwards as it appears: `.debug-header { outline-offset: calc(-1 * var(--focus-ring-width)); }`.")
T["overlay"] = swap(T["overlay"], """`src/platform/chrome/dock/components/DockControlSeat.vue:214` sets no width: a Popover is as
wide as its content from now on, up to 21rem.""", """`src/platform/chrome/dock/components/DockControlSeat.vue:214` sets no width: a Popover is as
wide as its content from now on, up to 21rem. Six more set none, or only a largest one:
`src/filter/ui/drawer/FacetRow.vue:183`, `src/filter/ui/RouteScopeLine.vue:54`,
`src/charts/legend/LegendTierSeat.vue:157`, `src/interaction/FigureNote.vue:66`, and
`src/charts/frame/PlateDock.vue:516` and `:567`. Look at `FacetRow.vue` first, since its list holds a
search field: a field is as wide as its plate, so the plate needs a `min-width`.""")
T["overlay"] = swap(T["overlay"], "glass's own value is now 24rem and lets it use the room it\nhas.", """glass's own value is now 24rem and lets it use the room it
has.

`frontend/src/tiles/css/sheet.css` keeps your sheets clear of HA's toolbar and the pinned dock,
because glass's modals stood under both (the note at `:29`). That reason ends with this release: a
modal is in the browser's top layer, over everything on the page. The room can go when you like, or
stay if you prefer the look.""")
T["corners"] = swap(T["corners"], "and at `:131` `mode: \"selectable\"` becomes `selectable: true`.", "at `:131` `mode: \"selectable\"` becomes `selectable: true`, and the call at `:155` passes `\"rounded\"` where it has `\"pill\"`.")
(L / "w/corners/SITES.md").write_text(T["corners"])
HEAD = {"paths": "Stylesheets, fonts and the package", "names": "Names that leave", "scroll": "The scroll edge, the bar and the strip", "corners": "Corners and the Chip", "overlay": "Overlays"}
S = {}
for l, t in T.items():
    h = "### " if l in ("names", "scroll") else "## "
    for part in re.split(rf"(?m)^{h}(?=\S)", t)[1:]:
        n, body = part.split("\n", 1); n = n.strip()
        if n in ("Letters",): continue
        body = re.sub(r"(?m)^---\s*$", "", body); body = re.sub(r"(?m)^Thanks,\nMike\s*$", "", body).strip()
        body = re.sub(r"\A((?:<!--.*?-->\s*)?)(?:Hi|Hello|Dear)[^\n]{0,40},\s*\n", r"\1", body).strip()
        S.setdefault(A.get(n, n), {})[l] = body
order = ["atlas", "sci-report", "value.js", "keyframes.js", "fourier", "daraksha", "gaggle", "Home Assistant", "The invitation", "speedtest", "parkway", "gregg", "slides", "The wedding tracker"]
if set(S) - set(order): raise SystemExit(set(S) - set(order))
out = [(L / "texts/sites-head.md").read_text().strip(), ""]
for s in order:
    if s not in S: continue
    out += [f"## {s}", ""]
    for l in ("paths", "names", "scroll", "corners", "overlay"):
        if l in S[s]: out += [f"### {HEAD[l]}", "", S[s][l], ""]
(L / "SITES.md").write_text("\n".join(out).rstrip() + "\n"); print({s: list(v) for s, v in S.items()})
