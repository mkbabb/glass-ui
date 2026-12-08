// A scrolling run rests every seat centred, its first and its last included, and its open
// seat leaves its neighbours a peek.
//
// The run is the engine's snap scroller (run.css), so where a seat can rest is the
// engine's reading of the stylesheet: each seat's snap position puts its centre on the
// port's, the room at each end lets the end seats reach it, and the open seat gives way to
// a pitch of its neighbours. A run that fits takes no room. A REAL ENGINE, because
// happy-dom lays nothing out. The page is run.css's source bytes on a bare open run
// (`is-active`; a folded one clips) with the readings the dock's measure writes: the
// shortest seat (`--_dock-run-seat`), the port (`--_dock-run-port`) and the seats beside
// the open one (`--_dock-run-beside`).

import { readFileSync } from "node:fs";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const RUN = readFileSync("src/components/dock/styles/run.css", "utf8");
const SEAT = 24;
const PITCH = 52;
const GAP = 8;
/** Seven seats, the fourth open (`aria-current`): three pitches, 148 px, by the stylesheet. */
const SEATS = 7;
const OPEN = 3;

let browser: Browser;
let page: Page;

beforeAll(async () => {
    browser = await engine.launch();
    page = await browser.newPage();
    const seats = Array.from({ length: SEATS }, (_, i) =>
        i === OPEN ? `<button aria-current="true"></button>` : `<button style="inline-size: ${SEAT}px"></button>`,
    ).join("");
    await page.setContent(
        `<style>${RUN}</style>` +
            `<style>.glass-dock { --dock-control-size: 44px; --dock-ring-reserve: 4px; }` +
            `.dock-layers { display: flex; }` +
            `.dock-run { display: flex; flex: 1 1 auto; }` +
            `.dock-run > button { flex: 0 0 auto; block-size: 44px; padding: 0; border: 0; }</style>` +
            `<div class="glass-dock"><div class="dock-layers"><div class="dock-run is-active">${seats}</div></div></div>`,
    );
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

/** Lays the run out in `dir` in a `port`-px phone port with the measure's readings, or as
 *  a run that fits. */
async function lay(dir: "ltr" | "rtl", port = 167, fits = false) {
    await page.evaluate(
        ({ dir, port, fits, seat, open }) => {
            const dock = document.querySelector<HTMLElement>(".glass-dock")!;
            const layers = dock.querySelector<HTMLElement>(".dock-layers")!;
            const run = dock.querySelector<HTMLElement>(".dock-run")!;
            dock.dir = dir;
            // The run hands its 4 px reserve back past its slot at each end (run.css), so its
            // port is the slot and the two reserves.
            layers.style.inlineSize = `${port - 8}px`;
            dock.toggleAttribute("data-run-fits", fits);
            for (const name of ["--_dock-run-seat", "--_dock-run-port", "--_dock-run-beside"]) {
                dock.style.removeProperty(name);
            }
            const seats = [...run.children] as HTMLElement[];
            const span =
                Math.max(...seats.map((s) => s.offsetLeft + s.offsetWidth)) - Math.min(...seats.map((s) => s.offsetLeft));
            const beside = span - seats[open]!.offsetWidth;
            dock.style.setProperty("--_dock-run-seat", `${seat}px`);
            dock.style.setProperty("--_dock-run-port", `${run.clientWidth}px`);
            dock.style.setProperty("--_dock-run-beside", `${Math.min(run.clientWidth, beside)}px`);
        },
        { dir, port, fits, seat: SEAT, open: OPEN },
    );
}

/** Writes seat `i`'s centred offset, plus `off`, to the run and reads, once the engine has
 *  snapped, where each seat's centre stands from the port's, and how much of each seat the
 *  port shows. */
async function restAt(i: number, off = 0) {
    return page.evaluate(async ({ i, off }) => {
        const run = document.querySelector<HTMLElement>(".dock-run")!;
        const port = run.getBoundingClientRect();
        const seats = [...run.children] as HTMLElement[];
        const centres = () =>
            seats.map((s) => {
                const b = s.getBoundingClientRect();
                return b.left + b.width / 2 - (port.left + port.width / 2);
            });
        // Where each seat would rest, from the offsets now.
        const at = centres().map((c) => run.scrollLeft + c);
        run.scrollLeft = at[i]! + off;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const shows = seats.map((s) => {
            const b = s.getBoundingClientRect();
            return Math.max(0, Math.min(b.right, port.right) - Math.max(b.left, port.left));
        });
        return { offsets: centres(), shows, open: seats[3]!.getBoundingClientRect().width, pos: run.scrollLeft };
    }, { i, off });
}

describe.each(["ltr", "rtl"] as const)("a run that scrolls, %s", (dir) => {
    it.each(Array.from({ length: SEATS }, (_, i) => i))("rests seat %i centred", async (i) => {
        await lay(dir);
        const r = await restAt(i);
        expect(Math.abs(r.offsets[i]!), `seat ${i} at ${r.offsets[i]}, pos ${r.pos}`).toBeLessThanOrEqual(1);
    });

    it("snaps a rest off the open seat back to a centred seat", async () => {
        await lay(dir);
        const r = await restAt(OPEN, 30);
        const nearest = Math.min(...r.offsets.map((o) => Math.abs(o)));
        expect(nearest, `offsets ${r.offsets.map((o) => o.toFixed(1))}`).toBeLessThanOrEqual(1);
    });

    // The open seat is the port less a pitch, so a centred open seat shows half a pitch
    // less the gap of each neighbour, on a 390 px phone's port and a 360 px one's.
    it.each([167, 137])("in a %i px port the open seat leaves its neighbours a peek", async (port) => {
        await lay(dir, port);
        const r = await restAt(OPEN);
        expect(r.open).toBeCloseTo(port - PITCH, 0);
        expect(Math.abs(r.offsets[OPEN]!)).toBeLessThanOrEqual(1);
        expect(r.shows[OPEN - 1]!).toBeGreaterThanOrEqual(PITCH / 2 - GAP - 1);
        expect(r.shows[OPEN + 1]!).toBeGreaterThanOrEqual(PITCH / 2 - GAP - 1);
    });
});

it("a run that fits takes no room at its ends", async () => {
    await lay("ltr", 600, true);
    const after = await page.evaluate(
        () => getComputedStyle(document.querySelector(".dock-run")!, "::after").inlineSize,
    );
    expect(after).toBe("4px");
});

// A run the measure has not read (its first layout, a dock rendered on the server) takes no
// room, whether or not its seats would scroll.
it("a run not yet read takes no room at its ends", async () => {
    await lay("ltr");
    const after = await page.evaluate(() => {
        const dock = document.querySelector<HTMLElement>(".glass-dock")!;
        const seat = dock.style.getPropertyValue("--_dock-run-seat");
        dock.style.removeProperty("--_dock-run-seat");
        try {
            return getComputedStyle(dock.querySelector(".dock-run")!, "::after").inlineSize;
        } finally {
            dock.style.setProperty("--_dock-run-seat", seat);
        }
    });
    expect(after).toBe("4px");
});

// A plain run (`run="plain"`) scrolls nothing: whatever the measure wrote, it takes no room
// and its open seat keeps its three pitches.
it("a plain run takes no room and keeps its open seat whole", async () => {
    await lay("ltr");
    const r = await page.evaluate(() => {
        const dock = document.querySelector<HTMLElement>(".glass-dock")!;
        const run = dock.querySelector<HTMLElement>(".dock-run")!;
        dock.dataset.run = "plain";
        try {
            return {
                after: getComputedStyle(run, "::after").inlineSize,
                open: run.children[3]!.getBoundingClientRect().width,
            };
        } finally {
            delete dock.dataset.run;
        }
    });
    expect(r.after).toBe("4px");
    expect(r.open).toBeCloseTo(3 * PITCH - GAP, 0);
});
