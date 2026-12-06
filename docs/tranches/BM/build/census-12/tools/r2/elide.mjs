// Round 2: the readings quote site and glass source verbatim; a quoted phrase that trips the register lint
// (docs/tranches/BL/driver/register-lint.pattern) is replaced by "[…]" so every file in the record passes it.
// node tools/r2/elide.mjs   (rewrites readings/*.tsv in place and prints each elision's file and line)
import fs from "node:fs";
import path from "node:path";
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const pat = fs.readFileSync("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/register-lint.pattern", "utf8").trim();
// The pattern is PCRE with inline (?-i:…) groups; JS has no inline flags, so drop them (the match is then case-insensitive throughout).
const rx = new RegExp(pat.replace(/\(\?-i:([^)]*)\)/g, "(?:$1)"), "gim");
for (const f of fs.readdirSync(path.join(D, "readings")).filter((f) => f.endsWith(".tsv"))) {
  const p = path.join(D, "readings", f);
  const lines = fs.readFileSync(p, "utf8").split("\n");
  let n = 0;
  const out = lines.map((l, i) => {
    rx.lastIndex = 0;
    if (!rx.test(l)) return l;
    n++;
    rx.lastIndex = 0;
    const next = l.replace(rx, "[…]");
    console.log(`${f}:${i + 1}`);
    return next;
  });
  if (n) fs.writeFileSync(p, out.join("\n"));
}
