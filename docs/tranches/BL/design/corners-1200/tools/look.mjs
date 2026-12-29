// look.mjs <trees/dist-label>: pictures of the harness page and the Chip's demo page, into readings/look/.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";
const H = dirname(fileURLToPath(import.meta.url)), out = resolve(H, "../readings/look"); mkdirSync(out, { recursive: true });
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const server = await serve(resolve(H, "..", process.argv[2])), base = `http://127.0.0.1:${server.address().port}`;
const b = await pw.chromium.launch();
try {
    for (const [name, url, o] of [["fine", "/?c=corners&api=new&scheme=light", {}], ["coarse-dark", "/?c=corners&api=new&scheme=dark", { hasTouch: true, isMobile: true, colorScheme: "dark" }], ["demo", "/forms/chip", {}]]) {
        const c = await b.newContext({ viewport: { width: 900, height: 1000 }, ...o });
        try { const p = await c.newPage(); await p.goto(base + url); await p.waitForTimeout(1500);
            if (name === "fine") await p.locator(".glass-chip__toggle").first().focus(), await p.keyboard.press("Shift+Tab"), await p.keyboard.press("Tab");
            await p.waitForTimeout(300); await p.screenshot({ path: resolve(out, `${name}.png`) }); } finally { await c.close(); }
    }
} finally { await b.close(); server.close(); }
