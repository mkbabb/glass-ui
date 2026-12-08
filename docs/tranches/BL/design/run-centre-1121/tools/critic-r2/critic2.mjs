// critic2.mjs <chromium|webkit> <out.json> [context,...]: the round-2 critic's own cells, on the
// critic page (tools/critic-r2/page) built over each tree (trees/k2/kpage-dist-<tree>).
// Scenes (SCENES, comma list):
//   shadow  the witness mounted in a shadow root with its sheet adopted there (Home Assistant's
//           shape) and in the document; aria-current moves from the first page to the middle
//           one; the run's offset frame by frame: the travel, the largest one-frame step, the
//           frames that move, the current seat's end. Full motion and Reduce Motion, by context.
//   pix     the dock's pixels at rest, base against the row: a run that fits (cell=fit), a plain
//           run (plain=1) with a middle page current, each loaded twice on the base (the noise).
//   rapid   aria-current moves three times 90 ms apart; the frames: largest step, reversals, end.
//   swipecur (Chromium, coarse) aria-current moves while a finger drags the run; where the
//           current seat rests after the finger lifts.
//   refold  the dock folds and reopens 120 ms later, while its run is leaving, after the reader
//           wheeled away from the current seat; the frames while the run shows.
//   keys    four ArrowRight presses 60 ms apart from the current seat; the frames and the end.
//   capsmove aria-current moves from the middle page to the first, then to the last (the page's
//           carousel); the current seat's centre and the caps at each rest.
//   wordtab word tabs (words=1) in a phone's run, the middle page current: the open tab's
//           length against its words, and how far the words run past the tab's padding box.
//   intocur aria-current enters a run that had none (Home was current), on the middle page and
//           on the first; the open seat's length, the neighbours' peek, the centre, the caps.
// Served through route; no server. One browser per run, a context per cell, each closed in a
// finally; the browser closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { PNG } from "pngjs";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/k2";
const TREES = (process.env.TREES ?? "base,row").split(",");
const SCENES = (process.env.SCENES ?? "shadow,pix,rapid,swipecur,refold,keys,capsmove,intocur,wordtab").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "light-390-fine-reduce,light-390-fine-full").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        reduce: motion === "reduce",
        ctx: {
            viewport: { width: Number(width), height: Number(width) < 1000 ? 844 : 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: engine === "chromium" } : {}),
        },
    };
}

const READER = () => {
    const R = () => window.__root ?? document;
    window.__read = () => {
        const d = R().querySelector('[data-testid="dock"]');
        const run = d.querySelector(".dock-run");
        const v = d.classList.contains("vertical");
        const rb = run.getBoundingClientRect();
        const portC = v ? rb.top + rb.height / 2 : rb.left + rb.width / 2;
        const seats = [...run.querySelectorAll("[data-page]")];
        const centre = (s) => {
            const b = s.getBoundingClientRect();
            return +((v ? b.top + b.height / 2 : b.left + b.width / 2) - portC).toFixed(2);
        };
        const len = (s) => +(v ? s.getBoundingClientRect().height : s.getBoundingClientRect().width).toFixed(2);
        const focused = seats.findIndex((s) => s === R().activeElement || s.contains(R().activeElement));
        return {
            t: +performance.now().toFixed(1),
            pos: +(v ? run.scrollTop : run.scrollLeft).toFixed(2),
            max: v ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth,
            port: v ? run.clientHeight : run.clientWidth,
            off: seats.map(centre),
            len: seats.map(len),
            cur: seats.findIndex((s) => s.getAttribute("aria-current") === "true"),
            focused,
            open: run.classList.contains("is-active"),
            leaving: run.classList.contains("is-leaving"),
            opacity: +getComputedStyle(run).opacity,
            snap: run.style.scrollSnapType || "",
            shows: seats.map((s) => {
                const b = s.getBoundingClientRect();
                const lo = Math.max(v ? b.top : b.left, v ? rb.top : rb.left);
                const hi = Math.min(v ? b.bottom : b.right, v ? rb.bottom : rb.right);
                return +Math.max(0, hi - lo).toFixed(2);
            }),
            caps: Object.fromEntries(
                document
                    .getAnimations()
                    .filter((a) => /^gl-dock-(cap|clip)-/.test(a.animationName ?? ""))
                    .map((a) => [a.animationName.replace("gl-dock-", ""), +(a.effect?.getComputedTiming().progress ?? -1).toFixed(3)]),
            ),
        };
    };
    window.__rec = (ms) =>
        new Promise((resolve) => {
            const frames = [];
            const t0 = performance.now();
            const step = () => {
                const r = window.__read();
                frames.push({ t: r.t, pos: r.pos, off: r.off, len: r.len, open: r.open, leaving: r.leaving, opacity: r.opacity, cur: r.cur, focused: r.focused });
                if (performance.now() - t0 < ms) requestAnimationFrame(step);
                else resolve(frames);
            };
            requestAnimationFrame(step);
        });
};

async function load(browser, tree, name, query) {
    const o = optionsOf(name);
    const dist = join(TREE, `kpage-dist-${tree}`);
    const ctx = await browser.newContext(o.ctx);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?scheme=${o.scheme}&${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    await page.evaluate(() => window.__dock.keepOpen());
    await page.evaluate(READER);
    return { ctx, page, o };
}

/** Frames' motion: the travel, the largest one-frame step and its share of the travel, the
 *  frames that move, and the reversals of direction. */
function motion(frames) {
    let big = 0;
    let moving = 0;
    let reversals = 0;
    let dir = 0;
    for (let i = 1; i < frames.length; i++) {
        const d = frames[i].pos - frames[i - 1].pos;
        if (Math.abs(d) > 0.5) {
            moving++;
            const s = Math.sign(d);
            if (dir && s !== dir) reversals++;
            dir = s;
        }
        big = Math.max(big, Math.abs(d));
    }
    const travel = Math.abs(frames.at(-1).pos - frames[0].pos);
    return { travel: +travel.toFixed(2), bigStep: +big.toFixed(2), bigShare: travel > 0 ? +(big / travel).toFixed(3) : null, moving, reversals };
}

function diffPng(a, b) {
    const pa = PNG.sync.read(a);
    const pb = PNG.sync.read(b);
    if (pa.width !== pb.width || pa.height !== pb.height) return { size: [pa.width, pa.height, pb.width, pb.height] };
    let n = 0;
    let max = 0;
    for (let i = 0; i < pa.data.length; i += 4) {
        const d = Math.max(...[0, 1, 2, 3].map((k) => Math.abs(pa.data[i + k] - pb.data[i + k])));
        if (d > 0) n++;
        max = Math.max(max, d);
    }
    return { pixels: n, maxChannel: max, of: pa.width * pa.height };
}

const N = (name) => (name.includes("-1440-") ? 12 : 10);

async function scene(browser, tree, name, s, rows, shots) {
    const n = N(name);
    const mid = Math.ceil(n / 2);
    const run = async (query, body) => {
        const { ctx, page, o } = await load(browser, tree, name, `n=${n}&${query}`);
        try {
            await body(page, o);
            const errors = await page.evaluate(() => window.__errors);
            if (errors.length) rows.push({ tree, cell: `${s}-errors`, errors });
        } finally {
            await ctx.close();
        }
    };
    const read = (page) => page.evaluate(() => window.__read());
    if (s === "shadow") {
        for (const shadow of [0, 1]) {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}`, async (page) => {
                await sleep(1200);
                const r0 = await read(page);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.evaluate((i) => window.__setCur(i), mid);
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                // The open seat's length, frame by frame, from its first change: the exchange's
                // CSS clock, which the shadow sheet resolves.
                const lens = frames.map((f) => f.len[mid - 1]);
                const lenFrames = lens.filter((l, i) => i > 0 && Math.abs(l - lens[i - 1]) > 0.5).length;
                rows.push({ tree, cell: `shadow-${shadow}`, startDelta: r0.off[r0.cur], endDelta: r.off[r.cur], ...motion(frames), seatLenFrames: lenFrames, posFrames: frames.slice(0, 14).map((f) => f.pos) });
            });
        }
    }
    if (s === "pix") {
        const cells = [
            ["fit", name.includes("-1440-") ? `cell=fit&mount=open&cur=1&fitn=3` : `cell=fit&mount=open&cur=0&fitn=3`],
            ["plain", `cell=site&mount=open&cur=${mid}&plain=1`],
        ];
        for (const [label, q] of cells) {
            for (const pass of tree === TREES[0] ? [0, 1] : [0]) {
                await run(q, async (page) => {
                    await sleep(1800);
                    const dock = page.locator('[data-testid="dock"]');
                    const png = await dock.screenshot({ animations: "disabled" });
                    const r = await read(page);
                    shots[`${label}|${name}|${tree}|${pass}`] = png;
                    rows.push({ tree, cell: `pix-${label}-${pass}`, pos: r.pos, max: r.max, curDelta: r.off[r.cur], curLen: r.len[r.cur] });
                });
            }
        }
    }
    if (s === "rapid") {
        await run(`cell=site&mount=open&cur=1`, async (page) => {
            await sleep(1200);
            const rec = page.evaluate(() => window.__rec(1600));
            await sleep(60);
            for (const k of [3, 6, n - 1]) {
                await page.evaluate((i) => window.__setCur(i), k);
                await sleep(90);
            }
            const frames = await rec;
            await sleep(300);
            const r = await read(page);
            rows.push({ tree, cell: "rapid", endDelta: r.off[r.cur], snap: r.snap, ...motion(frames) });
        });
    }
    if (s === "swipecur" && engine === "chromium") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page, o) => {
            if (!o.coarse) return;
            await sleep(1200);
            const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
            const y = box.y + box.height / 2;
            let x = box.x + box.width / 2;
            const cdp = await page.context().newCDPSession(page);
            try {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y, id: 1 }] });
                for (let i = 0; i < 6; i++) {
                    x -= 8;
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y, id: 1 }] });
                    await sleep(16);
                }
                await page.evaluate((i) => window.__setCur(i), mid + 2);
                await sleep(200);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            } finally {
                await cdp.detach();
            }
            await sleep(1800);
            const r = await read(page);
            rows.push({ tree, cell: "swipecur", curDelta: r.off[r.cur], pos: r.pos, snap: r.snap });
        });
    }
    if (s === "refold") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page, o) => {
            await sleep(1200);
            // Away from the current seat, as a reader's wheel leaves it.
            await page.evaluate(() => {
                const run = (window.__root ?? document).querySelector('[data-testid="dock"] .dock-run');
                run.scrollLeft -= 104;
            });
            await sleep(600);
            const away = await read(page);
            const rec = page.evaluate(() => window.__rec(1500));
            await sleep(40);
            await page.evaluate(() => {
                window.__dock.release();
                window.__dock.collapse();
            });
            await sleep(120);
            await page.evaluate(() => {
                window.__dock.expand();
                window.__dock.keepOpen();
            });
            const frames = await rec;
            await sleep(300);
            const r = await read(page);
            // Steps taken while the run shows (open or leaving, opacity above 0.05).
            let big = 0;
            let bigAt = null;
            for (let i = 1; i < frames.length; i++) {
                const f = frames[i];
                const shown = (f.open || f.leaving) && f.opacity > 0.05 && (frames[i - 1].open || frames[i - 1].leaving);
                const d = Math.abs(f.pos - frames[i - 1].pos);
                if (shown && d > big) {
                    big = d;
                    bigAt = { i, opacity: f.opacity, open: f.open, leaving: f.leaving };
                }
            }
            rows.push({ tree, cell: "refold", awayDelta: away.off[away.cur], endDelta: r.off[r.cur], travel: +Math.abs(r.pos - away.pos).toFixed(2), bigShownStep: +big.toFixed(2), bigAt, states: frames.slice(0, 16).map((f) => [f.pos, f.open ? "o" : f.leaving ? "l" : "-", +f.opacity.toFixed(2)]) });
        });
    }
    if (s === "capsmove") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page) => {
            await sleep(1200);
            for (const k of [1, n]) {
                await page.evaluate((i) => window.__setCur(i), k);
                await sleep(1600);
                const r = await read(page);
                rows.push({ tree, cell: `capsmove-to${k}`, curDelta: r.off[r.cur], pos: r.pos, max: r.max, curLen: r.len[r.cur], caps: r.caps });
            }
        });
    }
    if (s === "intocur") {
        for (const k of [mid, 1]) {
            await run(`cell=site&mount=open&cur=0`, async (page) => {
                await sleep(1200);
                await page.evaluate((i) => window.__setCur(i), k);
                await sleep(1600);
                const r = await read(page);
                const c = r.cur;
                rows.push({ tree, cell: `intocur-${k}`, port: r.port, curLen: r.len[c], curDelta: r.off[c], before: c > 0 ? r.shows[c - 1] : null, after: c < r.shows.length - 1 ? r.shows[c + 1] : null, caps: r.caps });
            });
        }
    }
    if (s === "wordtab") {
        await run(`cell=site&mount=open&cur=${mid}&words=1`, async (page) => {
            await sleep(1400);
            const r = await read(page);
            const fit = await page.evaluate(() => {
                const R = window.__root ?? document;
                const seat = R.querySelector('[data-testid="dock"] .dock-run [aria-current="true"]');
                const word = seat.querySelector(".w-word");
                const s = seat.getBoundingClientRect();
                const w = word.getBoundingClientRect();
                const cs = getComputedStyle(seat);
                const inner = s.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
                return { seat: +s.width.toFixed(2), words: +w.width.toFixed(2), past: +Math.max(0, w.right - inner).toFixed(2), overflow: cs.overflowX, scroll: seat.scrollWidth - seat.clientWidth };
            });
            rows.push({ tree, cell: "wordtab", port: r.port, curDelta: r.off[r.cur], ...fit });
        });
    }
    if (s === "keys") {
        await run(`cell=site&mount=open&cur=3`, async (page) => {
            await sleep(1200);
            await page.evaluate(() => (window.__root ?? document).querySelector('[data-page="3"]').focus());
            await sleep(300);
            const rec = page.evaluate(() => window.__rec(1400));
            await sleep(40);
            for (let i = 0; i < 4; i++) {
                await page.keyboard.press("ArrowRight");
                await sleep(60);
            }
            const frames = await rec;
            await sleep(300);
            const r = await read(page);
            rows.push({ tree, cell: "keys", focused: r.focused + 1, focusedDelta: r.focused >= 0 ? r.off[r.focused] : null, curDelta: r.off[r.cur], snap: r.snap, ...motion(frames) });
        });
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), cells: {}, pix: {} };
const shots = {};
try {
    for (const name of contexts) {
        for (const s of SCENES) {
            const rows = [];
            for (const tree of TREES) {
                try {
                    await scene(browser, tree, name, s, rows, shots);
                } catch (e) {
                    rows.push({ tree, cell: "error", error: String(e).slice(0, 400) });
                }
            }
            result.cells[`${name}|${s}`] = rows;
            process.stdout.write(`${name}|${s} done\n`);
        }
    }
} finally {
    await browser.close();
}
// Pixels: each row tree against the base's first load, and the base's two loads against each other.
for (const key of Object.keys(shots)) {
    const [label, name, tree, pass] = key.split("|");
    if (tree === TREES[0] && pass === "0") continue;
    const base = shots[`${label}|${name}|${TREES[0]}|0`];
    if (base) result.pix[key] = diffPng(base, shots[key]);
}
writeFileSync(out, JSON.stringify(result, null, 1));
