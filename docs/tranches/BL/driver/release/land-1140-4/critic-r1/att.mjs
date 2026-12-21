import fs from "node:fs";
const [file, title, name] = process.argv.slice(2);
const j = JSON.parse(fs.readFileSync(file, "utf8"));
const walk = (s) => [...(s.specs ?? []).flatMap((sp) => sp.tests.map((t) => ({ title: sp.title, t }))), ...(s.suites ?? []).flatMap(walk)];
for (const { title: tt, t } of j.suites.flatMap(walk)) {
  if (!tt.includes(title)) continue;
  for (const r of t.results) for (const a of r.attachments ?? []) if (a.name === name) {
    const body = JSON.parse(Buffer.from(a.body, "base64").toString());
    const rows = Array.isArray(body) ? body : [body];
    let prev = null;
    for (const s of rows) { const k = JSON.stringify({ p: s.plate, f: s.form, a: s.a, bf: s.bf, vw: s.vw, g: s.gone }); if (k !== prev) console.log(tt.slice(0, 50), JSON.stringify(s)); prev = k; }
  }
}
