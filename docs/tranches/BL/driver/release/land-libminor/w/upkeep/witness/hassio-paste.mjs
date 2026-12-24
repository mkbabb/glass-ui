// The site's own build names the lines its sheet needs for a new glass-ui; this pastes them, as its
// maintainer does at each release. Run in <copy>/frontend.
import { spawnSync } from "node:child_process"; import { readFileSync, writeFileSync } from "node:fs";
const F = "src/core/sheet.css";
for (let i = 0; i < 3; i++) {
    const r = spawnSync("npx", ["vite", "build"], { encoding: "utf8" }); const out = r.stdout + r.stderr;
    if (r.status === 0) { console.log(`pasted in ${i} round(s)`); break; }
    let css = readFileSync(F, "utf8"); const block = /lines, for this bundle:\n((?:@source "[^"]+";\n?)+)/.exec(out)?.[1];
    const add = [...out.matchAll(/(@import "[^"]+")(?!.*remove)/g)].map((m) => m[1] + ";").filter((l) => !css.includes(l));
    const drop = [...out.matchAll(/@imports glass-ui's (\S+)\.css, whose component/g)].map((m) => m[1]);
    if (!block && !add.length && !drop.length) { console.log("another error"); break; }
    if (block) { let first = true; css = css.replace(/^@source "[^"]*glass-ui\/dist\/[^"]+";$\n?/gm, () => (first ? ((first = false), block.trim() + "\n") : "")); }
    for (const l of new Set(add)) { css = css.replace('@source "..";', `${l}\n@source "..";`); console.log("+ " + l); }
    for (const n of new Set(drop)) { css = css.replace(new RegExp(`^@import "[^"]*dist/${n}\\.css";\\n`, "m"), ""); console.log("- " + n + ".css"); }
    writeFileSync(F, css);
}
