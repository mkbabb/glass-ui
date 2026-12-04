// c9b-leave.mjs (critic, round 9, second round): an opener that leaves the page while the plate
// waits for its body, on ?am=c9-zero (the c7-zero plate: no padding, border or gap, its body the
// probe's to render; wide=1 renders a body of atlas's plate size into it).
//   node c9b-leave.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [cells]
// Cells (each timed in the page from the press):
//   leave-small  the opener leaves 40 ms after the press; the body at 200 ms; rest; the close at
//                1,600 ms; rest.
//   stay-small   the same with the opener on the page throughout (the row the open's rect gives).
//   leave-wide, stay-wide  the same with wide=1 (a plate half the window or more each way).
// Read on every frame after its rendering update: the plate's rect and opacity, the scrim's
// opacity. The summary: the opener's rect at the press; the plate's rest rect (read 1,500 ms
// after the press); the first visible frame's centre and size as a share of the way from the
// opener's rect to the rest rect; the entrance from that frame: when the width first covers 50 %
// and 95 % of its travel, and its largest width over the rest width (the rebound, px); the close:
// its length to leave-finished, and the last frame with the plate in the page against the
// opener's rect at the press. One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, portArg, out, cellArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const cells = cellArg ? cellArg.split(",") : ["leave-small", "stay-small", "leave-wide", "stay-wide"];
const launcher = engine === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SAMPLER = `(() => {
  window.__cs = []; window.__cOn = true; let fc = 0;
  const read = (n) => {
    const el = document.querySelector('[data-slot="dialog-content"]');
    const sc = document.querySelector('.bg-overlay-scrim');
    const r = el ? el.getBoundingClientRect() : null;
    window.__cs.push({ n, t: performance.now(), so: sc ? Number(getComputedStyle(sc).opacity) : null,
      o: el ? Number(getComputedStyle(el).opacity) : null,
      r: r ? [r.x, r.y, r.width, r.height] : null });
  };
  const loop = () => { const n = ++fc; setTimeout(() => read(n), 0); if (window.__cOn) requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})()`;

async function run(browser, port, cell) {
    const leave = cell.startsWith("leave");
    const wide = cell.endsWith("wide");
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`http://127.0.0.1:${port}/?am=c9-zero&body0=0&ox=40&oy=60&wide=${wide ? 1 : 0}`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        await page.evaluate(SAMPLER);
        await sleep(100);
        const opener = await page.evaluate((leave) => {
            const button = document.getElementById("opener");
            const r = button.getBoundingClientRect();
            const t0 = performance.now();
            window.__cm = [["open", t0]];
            const steps = [[200, "body"], [1500, "rest"], [1600, "close"]];
            if (leave) steps.unshift([40, "leave"]);
            const act = {
                leave: () => window.__c9Leave(),
                body: () => window.__c9Body(true),
                rest: () => {},
                close: () => window.__c9Close(),
            };
            button.click();
            for (const [ms, what] of steps)
                setTimeout(() => { window.__cm.push([what, performance.now()]); act[what](); }, Math.max(0, t0 + ms - performance.now()));
            return [r.x, r.y, r.width, r.height];
        }, leave);
        await sleep(2400);
        const got = await page.evaluate(() => {
            window.__cOn = false;
            return { samples: window.__cs, marks: window.__cm, leaves: window.__c9LeaveAt, openerNow: !!document.getElementById("opener") };
        });
        return summarize(cell, opener, got, errors);
    } finally {
        await context.close();
    }
}

const centre = (r) => [r[0] + r[2] / 2, r[1] + r[3] / 2];

function summarize(cell, opener, { samples, marks, leaves, openerNow }, errors) {
    samples.sort((a, b) => a.n - b.n);
    const t0 = marks[0][1];
    const at = Object.fromEntries(marks.map(([l, t]) => [l, Math.round(t - t0)]));
    const T = (l) => marks.find(([m]) => m === l)?.[1];
    const restS = samples.filter((s) => s.t <= T("close") && s.r).at(-1);
    const rest = restS?.r ?? null;
    const opened = samples.filter((s) => s.t >= t0 && s.t < T("close"));
    const first = opened.find((s) => (s.o ?? 0) > 0.002 && s.r);
    const share = (s) => {
        if (!s || !rest) return null;
        const [oc, rc, sc] = [centre(opener), centre(rest), centre(s.r)];
        const along = (a, b, x) => (Math.abs(b - a) < 1e-6 ? 0 : (x - a) / (b - a));
        return {
            centre: [+along(oc[0], rc[0], sc[0]).toFixed(3), +along(oc[1], rc[1], sc[1]).toFixed(3)],
            size: [+along(opener[2], rest[2], s.r[2]).toFixed(3), +along(opener[3], rest[3], s.r[3]).toFixed(3)],
            opacity: +s.o.toFixed(3),
        };
    };
    let t50 = null, t95 = null, over = 0;
    if (first && rest) {
        for (const s of opened.filter((s) => s.n >= first.n && s.r)) {
            const k = (s.r[2] - opener[2]) / (rest[2] - opener[2]);
            if (t50 == null && k >= 0.5) t50 = Math.round(s.t - first.t);
            if (t95 == null && k >= 0.95) t95 = Math.round(s.t - first.t);
            over = Math.max(over, s.r[2] - rest[2]);
        }
    }
    const closeT = T("close");
    const leaveT = (leaves ?? []).find((t) => t >= closeT);
    const lastIn = samples.filter((s) => s.t >= closeT && s.r && (leaveT == null || s.t <= leaveT)).at(-1);
    const end = lastIn
        ? {
              t: Math.round(lastIn.t - closeT),
              centreOff: centre(lastIn.r).map((v, i) => +(v - centre(opener)[i]).toFixed(1)),
              size: lastIn.r.slice(2).map((v) => +v.toFixed(1)),
              opacity: lastIn.o == null ? null : +lastIn.o.toFixed(3),
          }
        : null;
    return {
        cell,
        marks: at,
        opener: opener.map((v) => +v.toFixed(1)),
        openerOnPageAfter: openerNow,
        rest: rest?.map((v) => +v.toFixed(1)) ?? null,
        firstVisible: first ? { t: Math.round(first.t - t0), ...share(first) } : null,
        entrance: { t50, t95, reboundPx: +over.toFixed(2) },
        close: { toLeaveFinished: leaveT == null ? null : Math.round(leaveT - closeT), lastFrame: end },
        errors,
    };
}

const result = { engine, cells: {} };
const browser = await launcher.launch({ headless: true });
try {
    result.version = browser.version();
    for (const [tree, port] of Object.entries(trees)) {
        for (const cell of cells) {
            const key = `${cell}@${tree}`;
            try {
                const r = await run(browser, port, cell);
                result.cells[key] = r;
                const { marks, ...rest } = r;
                console.log(key, JSON.stringify(rest));
            } catch (err) {
                result.cells[key] = { error: String(err?.stack ?? err) };
                console.log(key, "ERROR", String(err));
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result));
    console.log("wrote", out);
}
