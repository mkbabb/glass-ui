// cell.mjs <chromium|webkit|webkit-2311> <label>@<origin>...: run INSIDE a guarded run (WebKit under
// `guarded --exclusive webkit`). Row 53's own cell, the ports lane's `dock-static` reading
// (ports-1112/harness/r2/probe.mjs: a static plate's edge against the `--glass-border-dock`
// and `--glass-border-floating` tokens, GREEN on the dock token, RED on the floating one),
// read on the edge page of each build at both ends (t = 0 and 1), light and dark, with the
// two host forms beside it: the static edge with a host's `--glass-border-floating` (the
// 11.0.2 spec's static clause) and with a host's `--glass-border-dock` (the restated
// clause). One browser per run, a new context per cell, each closed in a finally.
// Prints one JSON line per build and scheme.
import { chromium, webkit } from "@playwright/test";

const [engine, ...targets] = process.argv.slice(2);
// WebKit builds by project name: `webkit` is 2287, `webkit-2311` the build the repo's
// Playwright resolves.
const WEBKIT = {
    webkit: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`,
    "webkit-2311": `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2311/pw_run.sh`,
};
const HOST = "rgb(200 0 0 / 0.5)";

const rgba = (c) => {
    const n = (c.match(/-?[\d.]+(e-?\d+)?/g) ?? []).map(Number);
    const k = c.startsWith("color(") ? 255 : 1;
    return [n[0] * k, n[1] * k, n[2] * k, n[3] ?? 1];
};
// The spec's own tolerance: under 1.5 on 0 to 255 per channel, alpha scaled by 255.
const same = (a, b) => {
    const x = rgba(a), y = rgba(b);
    return Math.max(...[0, 1, 2].map((i) => Math.abs(x[i] - y[i])), Math.abs(x[3] - y[3]) * 255) < 1.5;
};
const both = (ends, c) => ends.every((e) => same(e, c));

const browser =
    engine in WEBKIT ? await webkit.launch({ executablePath: WEBKIT[engine] }) : await chromium.launch();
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
                const r = await page.evaluate(
                    ([dark, value]) => {
                        const host = document.querySelector(".press-dock");
                        const plate = host.querySelector(".dock-plate");
                        plate.style.setProperty("transition", "none");
                        document.documentElement.classList.toggle("dark", dark);
                        const at = (t) => {
                            plate.style.setProperty("--dock-expand-t", String(t));
                            return getComputedStyle(plate).borderTopColor;
                        };
                        const token = (name) => {
                            const s = document.createElement("span");
                            s.style.color = `var(${name})`;
                            host.append(s);
                            const v = getComputedStyle(s).color;
                            s.remove();
                            return v;
                        };
                        const statik = () => {
                            host.setAttribute("data-backdrop-mode", "static");
                            const ends = [at(0), at(1)];
                            host.removeAttribute("data-backdrop-mode");
                            return ends;
                        };
                        const withHost = (name) => {
                            host.style.setProperty(name, value);
                            const ends = statik();
                            host.style.removeProperty(name);
                            return ends;
                        };
                        const out = {
                            live: [at(0), at(1)],
                            static: statik(),
                            dockToken: token("--glass-border-dock"),
                            floatingToken: token("--glass-border-floating"),
                            hostFloating: withHost("--glass-border-floating"),
                            hostDock: withHost("--glass-border-dock"),
                            hostColour: (() => {
                                const s = document.createElement("span");
                                s.style.color = value;
                                host.append(s);
                                const v = getComputedStyle(s).color;
                                s.remove();
                                return v;
                            })(),
                        };
                        plate.style.removeProperty("--dock-expand-t");
                        plate.style.removeProperty("transition");
                        return out;
                    },
                    [dark, HOST],
                );
                const row53 = both(r.static, r.dockToken) ? "GREEN" : both(r.static, r.floatingToken) ? "RED" : "OTHER";
                console.log(
                    JSON.stringify({
                        engine,
                        build: label,
                        scheme: dark ? "dark" : "light",
                        crashed,
                        row53,
                        "11.0.2 static clause (host floating)": both(r.hostFloating, r.hostColour) ? "GREEN" : "RED",
                        "restated static clause (host dock)": both(r.hostDock, r.hostColour) ? "GREEN" : "RED",
                        ...r,
                    }),
                );
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
