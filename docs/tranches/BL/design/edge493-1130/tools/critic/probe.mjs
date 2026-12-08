// probe.mjs <chromium|webkit|webkit-2311> <label>@<origin>...: critic round 1. Run INSIDE a
// guarded run (WebKit under `guarded --exclusive webkit`). On the edge page of each build,
// light and dark, reads a static dock's edge at both ends (t = 0, 1) with: no host token,
// the host's --glass-border-floating, the host's --glass-border-dock, and the end knobs
// set one at a time (with and without a host --glass-border-floating beside them). One
// browser per run, a new context per cell, each closed in a finally. One JSON line per cell.
import { chromium, webkit } from "@playwright/test";

const [engine, ...targets] = process.argv.slice(2);
const exe = {
    webkit: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`,
    "webkit-2311": `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2311/pw_run.sh`,
};
const HOST = "rgb(200 0 0 / 0.5)";
const KNOB = "rgb(0 0 200 / 0.6)";
const browser = engine === "chromium" ? await chromium.launch() : await webkit.launch({ executablePath: exe[engine] });
try {
    for (const target of targets) {
        const at = target.indexOf("@");
        const label = target.slice(0, at), origin = target.slice(at + 1);
        for (const dark of [false, true]) {
            const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
            try {
                const page = await context.newPage();
                let crashed = false;
                page.on("crash", () => (crashed = true));
                await page.goto(`${origin}/tests-visual/release-11-0-2/press-harness.html`);
                await page.locator(".press-dock .dock-plate").waitFor();
                await page.waitForTimeout(400);
                const r = await page.evaluate(([dark, HOST, KNOB]) => {
                    const host = document.querySelector(".press-dock");
                    const plate = host.querySelector(".dock-plate");
                    plate.style.setProperty("transition", "none");
                    document.documentElement.classList.toggle("dark", dark);
                    const t = (v) => { plate.style.setProperty("--dock-expand-t", String(v)); return getComputedStyle(plate).borderTopColor; };
                    const col = (c) => { const s = document.createElement("span"); s.style.color = c; host.append(s); const v = getComputedStyle(s).color; s.remove(); return v; };
                    const ends = (mode, props) => {
                        for (const [k, v] of Object.entries(props)) host.style.setProperty(k, v);
                        if (mode) host.setAttribute(mode[0], mode[1]);
                        const e = [t(0), t(1)];
                        if (mode) host.removeAttribute(mode[0]);
                        for (const k of Object.keys(props)) host.style.removeProperty(k);
                        return e;
                    };
                    const S = ["data-backdrop-mode", "static"], H = ["data-held", ""];
                    const out = {
                        fg: getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim(),
                        dockToken: col("var(--glass-border-dock)"),
                        floatingToken: col("var(--glass-border-floating)"),
                        host: col(HOST), knob: col(KNOB),
                        live: ends(null, {}),
                        static: ends(S, {}),
                        staticHostFloating: ends(S, { "--glass-border-floating": HOST }),
                        staticHostDock: ends(S, { "--glass-border-dock": HOST }),
                        staticExpandedKnob: ends(S, { "--dock-plate-expanded-border": KNOB }),
                        staticExpandedKnobHostFloating: ends(S, { "--dock-plate-expanded-border": KNOB, "--glass-border-floating": HOST }),
                        staticCollapsedKnob: ends(S, { "--dock-plate-collapsed-border": KNOB }),
                        heldExpandedKnob: ends(H, { "--dock-plate-expanded-border": KNOB }),
                    };
                    plate.style.removeProperty("--dock-expand-t");
                    plate.style.removeProperty("transition");
                    return out;
                }, [dark, HOST, KNOB]);
                console.log(JSON.stringify({ engine, build: label, scheme: dark ? "dark" : "light", crashed, ...r }));
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
