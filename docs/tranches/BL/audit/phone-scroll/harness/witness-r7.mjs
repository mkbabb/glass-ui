// witness-r7.mjs — round 5 of the cure (the record's seventh pass): the detented sheet's
// open and close as a slide the compositor runs, and the root lock in a right-to-left page.
//
//   node witness-r7.mjs <chromium|webkit> <port> <out.json> <lane> [gpu]
//
// lane "frames": the round-4 critic's frames lane (VERIFY.md, "Round 4 of the cure", item 2)
//   at 1440 and at 390. Cells: the right detented sheet at 1440x900 with a mouse, modal and
//   not (`s=xdet&side=right&n=4`, `modal=0`), and at 390x844 by touch the bottom detented
//   sheet with the 760 px body (`s=xdet&side=bottom&tall=1&n=4`) and atlas's phone drawer
//   (`s=pdrawer&free=1&n=40`). Each run opens the sheet by its trigger, rests 1.2 s, closes
//   by Escape, and reads every animation frame: the plate's box, its size along the
//   anchored axis, the px of it on screen along that axis, and what is seen (opacity times
//   the area on screen, over the rest). Read per run: the open's first painted frame, the
//   smallest and largest box along the axis through the open and through the close (the
//   close shrinks the box on 11.1.1), the largest rise of the seen share between two frames
//   on the open and the largest fall on the close, each with its gap in ms, and the last
//   frame before the unmount. Three runs per cell. With `gpu`, Chromium runs the headless
//   shell on ANGLE Metal (`--use-angle=metal --enable-gpu --ignore-gpu-blocklist`); each
//   run records the renderer string.
//
// lane "stall": what the compositor paints while the page's thread is held. Chromium only
//   (CDP screencast frames are the compositor's frames). The plate is painted a flat
//   magenta and its frost layer hidden, so its edge can be read off the pixels. The same
//   cells as "frames", one run each, open and close: 60 ms after the trigger (or Escape) a
//   task on the page's thread holds it for 200 ms. Every screencast frame is decoded and
//   the plate's leading edge read along the anchored axis. Read: the screencast frames
//   delivered while the thread was held, and the largest move of the edge between two
//   delivered frames, with its gap. On 11.1.1 the box is moved by script, so nothing moves
//   while the thread is held and the box lands where the clock has got to in one frame;
//   on the cure the compositor keeps sliding it. With `gpu` as above.
//
// lane "video": the stall lane for both engines, read off the browser's own recorded video
//   (Playwright's `recordVideo`, the compositor's output, at the recorder's frame rate)
//   instead of screencast frames: each run is a context of its own, the video is split
//   into frames by ffmpeg, and the plate's edge is read off each. Read: the longest run of
//   consecutive frames whose edge stands still mid-travel (neither at rest nor gone), and
//   the largest move between two frames. One run per cell and leg.
//
// lane "rtl": the gutter lane's cells in a left-to-right and a right-to-left page.
//   1280x800 with a mouse, the root's bar styled (`?rootbar=styled`), Chromium started
//   without `--hide-scrollbars`; `dir` set on the root before the open; a modal Sheet with
//   `scroll` and a modal Dialog with `scroll`, opened and closed by Escape. Read before,
//   while open and after: a 200 px block centred in the page, the root's box (left, right,
//   width) and `clientLeft`, and its physical padding on each side.
//
// One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit, devices } from "playwright";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { PNG } from "pngjs";

const [engine, port, out, lane, gpuFlag] = process.argv.slice(2);
const gpu = gpuFlag === "gpu" && engine === "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = devices["iPhone 13"].userAgent;
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: UA };
const RTLDESK = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 };

const CELLS = [
    ["right-det-free", "desk", "s=xdet&side=right&modal=0&n=4", "right"],
    ["right-det", "desk", "s=xdet&side=right&n=4", "right"],
    ["det-tall", "phone", "s=xdet&side=bottom&tall=1&n=4", "bottom"],
    ["pdrawer", "phone", "s=pdrawer&free=1&n=40", "bottom"],
];

const r4 = (v) => Math.round(v * 10000) / 10000;

async function load(page, query) {
    await page.goto(`http://127.0.0.1:${port}/?ps=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
    await page.evaluate(() => {
        const st = document.querySelector('[data-testid="stage"]');
        window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - 150);
    });
    await sleep(300);
}

async function centre(page, q) {
    return page.evaluate((q) => {
        const el = [...document.querySelectorAll(q)].find((e) => e.getBoundingClientRect().height > 0);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    }, q);
}

async function renderer(page) {
    return page.evaluate(() => {
        const gl = document.createElement("canvas").getContext("webgl");
        if (!gl) return "no webgl";
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    });
}

function samplerInit(side) {
    window.__frames = [];
    window.__mark = (label) => window.__frames.push({ mark: label, t: performance.now() });
    const eff = (el) => {
        let o = 1;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
            const c = getComputedStyle(n);
            if (c.display === "none" || c.visibility === "hidden") return 0;
            o *= Number(c.opacity);
        }
        return o;
    };
    const vertical = side === "bottom" || side === "top";
    const tick = (t) => {
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const f = { t };
        if (plate) {
            const r = plate.getBoundingClientRect();
            const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
            const h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
            f.op = eff(plate);
            f.area = w * h;
            f.size = Math.round(vertical ? r.height : r.width);
            f.on = Math.round(vertical ? h : w);
            f.box = [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];
        }
        window.__frames.push(f);
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

function analyse(frames) {
    const iOpen = frames.findIndex((f) => f.mark === "open");
    const iClose = frames.findIndex((f) => f.mark === "close");
    const tClose = frames[iClose].t;
    const seq = frames.filter((f) => f.mark === undefined);
    const before = seq.filter((f) => f.t < tClose);
    const after = seq.filter((f) => f.t >= tClose);
    const rest = [...before].reverse().find((f) => f.op !== undefined);
    if (!rest) return { error: "never opened" };
    const seen = (f) => (f.op === undefined ? 0 : (f.op * f.area) / rest.area);
    const iFirst = before.findIndex((f) => f.op !== undefined);
    const opening = before.slice(iFirst);
    const res = { rest: { box: rest.box, size: rest.size } };
    res.openFirst = { on: opening[0].on, size: opening[0].size, seen: r4(seen(opening[0])), at: Math.round(opening[0].t - frames[iOpen].t) };
    res.openSize = [Math.min(...opening.map((f) => f.size)), Math.max(...opening.map((f) => f.size))];
    let rise = { by: 0 };
    for (let i = 1; i < opening.length; i++) {
        const d = seen(opening[i]) - seen(opening[i - 1]);
        if (d > rise.by) rise = { by: r4(d), from: r4(seen(opening[i - 1])), dt: Math.round(opening[i].t - opening[i - 1].t) };
    }
    res.openRise = rise;
    let unmount = -1;
    for (let i = 0; i < after.length; i++) {
        if (after[i].op === undefined && after.slice(i).every((f) => f.op === undefined)) {
            unmount = i;
            break;
        }
    }
    res.closed = unmount >= 0;
    if (res.closed) {
        const exit = [rest, ...after.slice(0, unmount)];
        const last = exit[exit.length - 1];
        let fall = { by: 0 };
        for (let i = 1; i < exit.length; i++) {
            const d = seen(exit[i - 1]) - seen(exit[i]);
            if (d > fall.by) fall = { by: r4(d), from: r4(seen(exit[i - 1])), dt: Math.round(exit[i].t - exit[i - 1].t) };
        }
        const sized = exit.filter((f) => f.size !== undefined);
        res.closeSize = [Math.min(...sized.map((f) => f.size)), Math.max(...sized.map((f) => f.size))];
        res.closeFall = fall;
        res.lastFrame = { at: Math.round(last.t - tClose), on: last.on, seen: r4(seen(last)), box: last.box };
        res.exitFrames = exit.length - 1;
        let gaps = 0;
        for (let i = 1; i < exit.length; i++) if (exit[i].t - exit[i - 1].t > 40) gaps++;
        res.exitGaps = gaps;
    }
    return res;
}

async function framesRun(browser, id, dev, query, side, run) {
    const ctx = await browser.newContext(dev === "desk" ? DESK : PHONE);
    const page = await ctx.newPage();
    const res = { lane: "frames", id, run, query };
    try {
        await load(page, query);
        res.renderer = await renderer(page);
        await page.evaluate(samplerInit, side);
        const trig = await centre(page, '[data-testid="trigger"]');
        await page.evaluate(() => window.__mark("open"));
        if (dev === "desk") await page.mouse.click(...trig);
        else await page.touchscreen.tap(...trig);
        await sleep(1200);
        await page.evaluate(() => window.__mark("close"));
        await page.keyboard.press("Escape");
        await sleep(1400);
        Object.assign(res, analyse(await page.evaluate(() => window.__frames)));
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    return res;
}

// ── stall ──────────────────────────────────────────────────────────────────────────────
const MAGENTA = `[data-slot="sheet-content"]{background:rgb(255,0,255)!important;backdrop-filter:none!important}
[data-slot="sheet-content"]::before,[data-slot="sheet-content"]::after{display:none!important}
[data-slot="sheet-content"] *{visibility:hidden!important}
[data-slot="glass-graded-halo"]{visibility:hidden!important}`;

/** The plate's leading edge in a decoded frame, in CSS px from the edge it slides from
 *  (0 when none of it shows), read along the middle line of the anchored axis. */
function edgeOf(png, side, scale) {
    const { width, height, data } = png;
    const hit = (x, y) => {
        const i = (y * width + x) * 4;
        return data[i] > 200 && data[i + 1] < 90 && data[i + 2] > 200;
    };
    if (side === "bottom") {
        const x = Math.round(width / 2);
        for (let y = 0; y < height; y++) if (hit(x, y)) return (height - y) / scale;
        return 0;
    }
    const y = Math.round(height / 2);
    for (let x = 0; x < width; x++) if (hit(x, y)) return (width - x) / scale;
    return 0;
}

async function stallRun(browser, id, dev, query, side, leg) {
    const ctx = await browser.newContext(dev === "desk" ? DESK : PHONE);
    const page = await ctx.newPage();
    const res = { lane: "stall", id, leg, query };
    const shots = [];
    let cdp;
    try {
        await load(page, query);
        res.renderer = await renderer(page);
        await page.addStyleTag({ content: MAGENTA });
        const view = dev === "desk" ? DESK.viewport : PHONE.viewport;
        const maxWidth = Math.min(view.width, 720);
        const scale = maxWidth / view.width;
        cdp = await ctx.newCDPSession(page);
        cdp.on("Page.screencastFrame", async (f) => {
            shots.push({ ts: f.metadata.timestamp * 1000, data: f.data });
            cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
        });
        const trig = await centre(page, '[data-testid="trigger"]');
        const press = async () => (dev === "desk" ? page.mouse.click(...trig) : page.touchscreen.tap(...trig));
        if (leg === "close") {
            await press();
            await sleep(1200);
        }
        await cdp.send("Page.startScreencast", { format: "png", maxWidth, maxHeight: Math.round(view.height * scale), everyNthFrame: 1 });
        await sleep(400);
        // The hold: a task 60 ms after the leg starts keeps the page's thread for 200 ms.
        const startAt = await page.evaluate(() => {
            window.__hold = null;
            setTimeout(() => {
                const t0 = performance.now();
                while (performance.now() - t0 < 200);
                window.__hold = [t0 + performance.timeOrigin, performance.now() + performance.timeOrigin];
            }, 60);
            return performance.now() + performance.timeOrigin;
        });
        if (leg === "close") await page.keyboard.press("Escape");
        else await press();
        await sleep(1500);
        await cdp.send("Page.stopScreencast");
        res.hold = await page.evaluate(() => window.__hold);
        res.legStart = startAt;
        const series = shots.map((s) => ({ t: s.ts, edge: Math.round(edgeOf(PNG.sync.read(Buffer.from(s.data, "base64")), side, scale)) }));
        const [h0, h1] = res.hold || [0, 0];
        res.framesInHold = series.filter((s) => s.t > h0 + 1 && s.t < h1 - 1).length;
        res.edgesInHold = [...new Set(series.filter((s) => s.t > h0 + 1 && s.t < h1 - 1).map((s) => s.edge))].length;
        let jump = { by: 0 };
        for (let i = 1; i < series.length; i++) {
            const d = Math.abs(series[i].edge - series[i - 1].edge);
            if (d > jump.by) jump = { by: d, from: series[i - 1].edge, to: series[i].edge, dt: Math.round(series[i].t - series[i - 1].t), atMs: Math.round(series[i].t - startAt) };
        }
        res.largestMove = jump;
        res.frames = series.length;
        res.series = series.map((s) => [Math.round(s.t - startAt), s.edge]);
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    return res;
}

async function videoRun(browser, id, dev, query, side, leg) {
    const view = dev === "desk" ? DESK.viewport : PHONE.viewport;
    const size = { width: Math.min(view.width, 720), height: Math.round((view.height * Math.min(view.width, 720)) / view.width) };
    const dir = `${out}.video/${id}-${leg}`;
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const ctx = await browser.newContext({ ...(dev === "desk" ? DESK : PHONE), recordVideo: { dir, size } });
    const page = await ctx.newPage();
    const res = { lane: "video", id, leg, query };
    let video = null;
    try {
        await load(page, query);
        await page.addStyleTag({ content: MAGENTA });
        const trig = await centre(page, '[data-testid="trigger"]');
        const press = async () => (dev === "desk" ? page.mouse.click(...trig) : page.touchscreen.tap(...trig));
        if (leg === "close") {
            await press();
            await sleep(1200);
        }
        await page.evaluate(() =>
            setTimeout(() => {
                const t0 = performance.now();
                while (performance.now() - t0 < 200);
            }, 60),
        );
        if (leg === "close") await page.keyboard.press("Escape");
        else await press();
        await sleep(1500);
        video = page.video();
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    if (!video) return res;
    try {
        const file = await video.path();
        const frames = `${dir}/frames`;
        mkdirSync(frames, { recursive: true });
        execFileSync("ffmpeg", ["-v", "error", "-i", file, "-vsync", "0", `${frames}/%05d.png`]);
        const scale = size.width / view.width;
        const edges = readdirSync(frames)
            .filter((f) => f.endsWith(".png"))
            .sort()
            .map((f) => Math.round(edgeOf(PNG.sync.read(readFileSync(`${frames}/${f}`)), side, scale)));
        const full = Math.max(...edges);
        let still = { run: 0 };
        let move = { by: 0 };
        for (let i = 1, run = 1; i < edges.length; i++) {
            const mid = edges[i] > 2 && edges[i] < full - 2;
            run = mid && edges[i] === edges[i - 1] ? run + 1 : 1;
            if (mid && run > still.run) still = { run, edge: edges[i], at: i };
            const d = Math.abs(edges[i] - edges[i - 1]);
            if (d > move.by) move = { by: d, from: edges[i - 1], to: edges[i], at: i };
        }
        res.videoFrames = edges.length;
        res.fps = Number(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", file]).toString().trim().split("/").reduce((a, b) => a / b));
        res.full = full;
        res.longestStillMidTravel = still;
        res.largestMove = move;
        res.edges = edges;
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
    return res;
}

// ── rtl ────────────────────────────────────────────────────────────────────────────────
function rtlRead() {
    const html = document.documentElement;
    let probe = document.getElementById("rtl-probe");
    if (!probe) {
        probe = document.createElement("div");
        probe.id = "rtl-probe";
        probe.style.cssText = "width:200px;height:4px;margin:0 auto;";
        document.body.prepend(probe);
    }
    const p = probe.getBoundingClientRect();
    const box = html.getBoundingClientRect();
    const cs = getComputedStyle(html);
    const round = (v) => Math.round(v * 10) / 10;
    return {
        dir: html.dir,
        rootBox: [round(box.left), round(box.right), round(box.width)],
        clientWidth: html.clientWidth,
        clientLeft: html.clientLeft,
        centre: round(p.left + p.width / 2),
        padLeft: cs.paddingLeft,
        padRight: cs.paddingRight,
        overflow: cs.overflowY,
        open: !!document.querySelector('[data-slot="sheet-content"][data-state="open"], [data-slot="dialog-content"][data-state="open"]'),
    };
}

async function rtlCell(browser, dir, surface) {
    const ctx = await browser.newContext(RTLDESK);
    const page = await ctx.newPage();
    const res = { lane: "rtl", dir, surface };
    try {
        const query = surface === "sheet" ? "s=gl11&modal=1&n=40" : "s=dialog&n=40";
        await page.goto(`http://127.0.0.1:${port}/?ps=1&${query}&rootbar=styled`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
        await page.evaluate((dir) => {
            document.documentElement.dir = dir;
            window.scrollTo(0, 1000);
        }, dir);
        await sleep(500);
        res.before = await page.evaluate(rtlRead);
        await page.mouse.click(...(await centre(page, '[data-testid="trigger"]')));
        await sleep(1200);
        res.open = await page.evaluate(rtlRead);
        await page.keyboard.press("Escape");
        await sleep(1200);
        res.after = await page.evaluate(rtlRead);
    } catch (e) {
        res.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    return res;
}

const GPU_ARGS = ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"];
const browser =
    engine === "webkit"
        ? await webkit.launch({ headless: true })
        : await chromium.launch({
              headless: true,
              args: gpu ? GPU_ARGS : [],
              ignoreDefaultArgs: lane === "rtl" ? ["--hide-scrollbars"] : [],
          });
const results = [{ meta: { engine, lane, gpu, browser: browser.version(), date: new Date().toISOString() } }];
const log = (r) => {
    results.push(r);
    const { series, edges, ...short } = r;
    console.log(engine, JSON.stringify(short));
};
try {
    if (lane === "frames") {
        for (const [id, dev, query, side] of CELLS) for (let run = 1; run <= 3; run++) log(await framesRun(browser, id, dev, query, side, run));
    } else if (lane === "stall") {
        if (engine !== "chromium") throw new Error("the stall lane reads CDP screencast frames: Chromium only");
        for (const [id, dev, query, side] of CELLS) for (const leg of ["open", "close"]) log(await stallRun(browser, id, dev, query, side, leg));
    } else if (lane === "video") {
        for (const [id, dev, query, side] of CELLS) for (const leg of ["open", "close"]) log(await videoRun(browser, id, dev, query, side, leg));
    } else if (lane === "rtl") {
        for (const dir of ["ltr", "rtl"]) for (const surface of ["sheet", "dialog"]) log(await rtlCell(browser, dir, surface));
    } else throw new Error(`no lane ${lane}`);
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
