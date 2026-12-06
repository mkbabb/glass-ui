// Round 3: from readings/tags-<Comp>.tsv, every mount that passes a removed or changed prop, in any form
// (a literal attribute, a bound value, a v-bind object, a <component :is> tag or an h() mount).
// node tools/r3/props.mjs [rowId ...]   (reads readings/ only; prints, and writes readings/r3-props.tsv)
import fs from "node:fs";
import path from "node:path";

const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
export const ROWS = [
  ["keepDockOpen", ["Popover", "PopoverContent"], /keep-?dock-?open/i],
  ["side", ["Sheet", "SheetContent"], /(?:^|[\s:{,"'])side\b/],
  ["scroll", ["DialogContent"], /(?:^|[\s:{,"'])scroll\b/],
  ["chip-mode", ["Chip"], /(?:^|[\s:{,"'])mode\b|@remove|onRemove/],
  ["command-open", ["Command"], /(?:^|[\s:{,"'])open\b|default-?open|update:open|onUpdate:open/i],
  ["commandlist-emits", ["CommandList"], /escape-?key-?down|pointer-?down-?outside|focus-?outside|interact-?outside/i],
  ["commanddialog-open", ["CommandDialog"], /update:open|v-model:open|(?:^|\s):open\b|onUpdate:open/],
  ["disableTransitions", ["DarkModeToggle"], /disable-?transitions/i],
  ["layergroup", ["DockLayerGroup"], /show-?switcher|switcher-?position|(?:^|[\s:{,])motion\b|(?:^|[\s:{,])orientation\b/i],
  ["anchor", ["DockSeparator"], /(?:^|[\s:{,])anchor\b/],
  ["layout", ["LabeledField", "LabeledInput", "LabeledSwitch", "LabeledSlider"], /(?:^|[\s:{,])layout\b/],
  ["loupe", ["Slider", "LabeledSlider"], /(?:^|[\s:{,])loupe\b/],
  ["travel", ["EasingCurve"], /(?:^|[\s:{,])travel\b/],
  ["windowFit", ["PagerDots"], /window-?fit/i],
  ["tabs", ["SegmentedTabs"], /(?:^|[\s:{,])motion\b|draggable|responsive|breakpoint/],
  ["dock", ["GlassDock", "ControlsDock"], /(?:^|[\s:{,])collapse\b|fit-?content|(?:^|[\s:{,])shape\b|hover-?intent|background-?canvas|backdrop-?mode|expand-?on/i],
  ["dockcontrol", ["DockControl"], /(?:^|[\s:{,])as(?:-child)?\b|asChild|(?:^|[\s:{,])type\b/],
  ["handmark", ["HandMark"], /(?:^|[\s:{,])(?:color|weight|trigger|seed)\b/],
];
const want = process.argv.slice(2);
const out = [];
for (const [id, comps, rx] of ROWS) {
  if (want.length && !want.includes(id)) continue;
  console.log(`\n## ${id} (${comps.join(", ")})`);
  for (const comp of comps) {
    const f = path.join(D, `readings/tags-${comp}.tsv`);
    if (!fs.existsSync(f)) continue;
    const rows = fs.readFileSync(f, "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
    for (const [site, ref, sha, at, source, kind, attrs, resolved] of rows) {
      if (!rx.test(attrs) && !rx.test(resolved || "")) continue;
      const glass = /@mkbabb\/glass-ui/.test(source) ? "glass" : `NOT-GLASS(${source})`;
      out.push([id, comp, site, ref, sha, at, glass, kind, attrs, resolved || ""]);
      console.log(`${site}\t${ref}\t${at}\t${comp}\t${kind}\t${glass === "glass" ? "" : glass + "\t"}${attrs.slice(0, 260)}${resolved ? `\t[${resolved.slice(0, 220)}]` : ""}`);
    }
  }
}
fs.writeFileSync(path.join(D, "readings/r3-props.tsv"), ["row\tcomp\tsite\tref\tsha\tat\tglass\tkind\tattributes\tresolved", ...out.map((r) => r.join("\t"))].join("\n") + "\n");
