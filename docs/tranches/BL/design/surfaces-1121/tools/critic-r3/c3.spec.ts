// The 11.2.1 surfaces lane, round 3's critic: the cells. Each prints one "C3 <cell> {json}"
// line to the run's log, then asserts what it names. A "(read)" cell asserts nothing.
import { expect, test, type Page } from "@playwright/test";

const at = (q: string) => `/tests-visual/surfaces1121/c3.html?${q}`;
async function ready(page: Page, q: string) {
    await page.goto(at(q));
    await page.waitForFunction(() => (window as any).__read?.().ready === true);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
const frame = (page: Page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
const settle = async (page: Page, n = 8) => {
    for (let i = 0; i < n; i++) await frame(page);
};
const log = (cell: string, v: unknown) => console.log(`C3 ${cell} ${JSON.stringify(v)}`);

/* The header's geometry, read character by character: each text part's lines as strings,
   whether a line ends inside a word, what of it shows (a part that clips shows only the
   characters inside its box), whether a shown character overlaps the actions or the
   chevron or runs past the heading, and the centres of the actions and the chevron. */
const headerRead = (page: Page) =>
    page.evaluate(() => {
        const q = (s: string) => document.querySelector(s) as HTMLElement | null;
        const round = (n: number) => Math.round(n * 10) / 10;
        const header = q('[data-slot="configurator-layer-header"]')!;
        const heading = q(".configurator-layer-heading")!;
        const chevron = q(".configurator-layer-chevron")!;
        const actions = q('[data-slot="configurator-layer-actions"]');
        const hb = heading.getBoundingClientRect();
        const boxes = [chevron, ...(actions ? [...actions.children] : [])].map((e) => e.getBoundingClientRect());
        const hit = (a: DOMRect, b: DOMRect) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
        const part = (el: HTMLElement) => {
            const cs = getComputedStyle(el);
            const clips = cs.overflowX !== "visible";
            const box = el.getBoundingClientRect();
            const chars: { c: string; top: number; r: DOMRect }[] = [];
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                const t = n.textContent ?? "";
                for (let i = 0; i < t.length; i++) {
                    const range = document.createRange();
                    range.setStart(n, i);
                    range.setEnd(n, i + 1);
                    const r = range.getClientRects()[0];
                    if (!r || !t[i]!.trim()) {
                        if (t[i] === " " && chars.length) chars.push({ c: " ", top: chars[chars.length - 1]!.top, r: chars[chars.length - 1]!.r });
                        continue;
                    }
                    chars.push({ c: t[i]!, top: Math.round(r.top), r });
                }
            }
            const lines: string[] = [];
            let midWord = false;
            let last = Number.NaN;
            chars.forEach((ch, i) => {
                if (lines.length === 0 || Math.abs(ch.top - last) > 2) {
                    if (i > 0 && ch.c !== " " && chars[i - 1]!.c !== " ") midWord = true;
                    lines.push("");
                    last = ch.top;
                }
                lines[lines.length - 1] += ch.c;
            });
            const shown = chars.filter((ch) => !clips || ch.r.right <= box.right + 0.5);
            return {
                lines: lines.map((l) => l.trim()),
                midWord,
                ellipsis: cs.textOverflow === "ellipsis" && el.scrollWidth > el.clientWidth + 0.5,
                shows: shown.map((ch) => ch.c).join("").trim(),
                overlap: shown.some((ch) => ch.c !== " " && boxes.some((b) => hit(ch.r, b))),
                pastHeading: shown.some((ch) => ch.r.right > hb.right + 0.5),
                lineHeight: parseFloat(cs.lineHeight),
                top: round(box.top),
            };
        };
        const label = part(q(".configurator-section-label")!);
        const subEl = heading.children[1] as HTMLElement | undefined;
        const sub = subEl ? part(subEl) : null;
        const centre = (b: DOMRect) => round((b.top + b.bottom) / 2);
        const a = actions?.querySelector('[data-testid="action"]') as HTMLElement | null;
        return {
            header: [round(header.getBoundingClientRect().width), round(header.getBoundingClientRect().height)],
            labelTrack: round(hb.width),
            label,
            sub,
            line1: [label.top, round(label.top + label.lineHeight)],
            chevron: centre(chevron.getBoundingClientRect()),
            action: a
                ? {
                      centre: centre(a.getBoundingClientRect()),
                      width: round(a.getBoundingClientRect().width),
                      height: round(a.getBoundingClientRect().height),
                      lines: part(a).lines,
                      clipped: a.scrollWidth > a.clientWidth + 0.5,
                  }
                : null,
        };
    });

/* Row 225 at the sites the row names: keyframes' side sheet at 844 x 390 holds a header
   about 260 px wide (220 of content, read off the frame O-138 cites), and its upright
   phone sheet rebinds the label to the subheading rung. The lane's own criteria are
   asserted (no ellipsis, nothing shown overlaps the actions or the chevron, the actions
   and the chevron on line 1); the lines, and whether one ends inside a word, are logged. */
const KF = [
    { label: "Physics", act: "bake", width: 260, size: "", note: "kf Physics today" },
    { label: "Physics", act: "to", width: 260, size: "", note: "kf Physics in O-138's frame" },
    { label: "Stagger", act: "reel", width: 260, size: "", note: "kf Stagger" },
    { label: "Transform matrix", act: "icon", width: 260, size: "", note: "kf matrix" },
    { label: "Spring Keyframes", act: "to", width: 260, size: "", note: "O-138's third title" },
    { label: "Physics", act: "bake", width: 358, size: "sub", note: "kf upright phone sheet" },
] as const;
for (const k of KF)
    for (const fix of [false, true])
        test(`kf · ${k.note}: "${k.label}" beside ${k.act} in a ${k.width} px header${k.size ? " at the subheading rung" : ""}${fix ? ", the candidate" : ""}`, async ({ page }) => {
            if ((page.viewportSize()?.width ?? 0) < 800) await page.setViewportSize({ width: 844, height: 390 });
            await ready(page, `case=kf&label=${encodeURIComponent(k.label)}&act=${k.act}&width=${k.width}&size=${k.size}&fix=${fix ? 1 : 0}`);
            await settle(page, 6);
            const g = await headerRead(page);
            log(`kf ${k.label} ${k.act} ${k.width}${k.size ? " sub" : ""}${fix ? " fix" : ""}`, g);
            expect(g.label.ellipsis, "label ellipsis").toBe(false);
            expect(g.label.overlap, "label overlaps the actions or chevron").toBe(false);
            expect(g.label.pastHeading, "label runs past its track").toBe(false);
            for (const c of [g.chevron, ...(g.action ? [g.action.centre] : [])]) {
                expect(c).toBeGreaterThanOrEqual(g.line1[0]!);
                expect(c).toBeLessThanOrEqual(g.line1[1]!);
            }
        });

/* The lane's layer case (label, mono sub-label, "To keyframes") with the overlap read
   the lane's `hidden` criterion cannot make on the cure, where nothing clips. */
for (const width of [800, 340, 220])
    test(`overlap · the lane's layer in a ${width} px column: nothing shown overlaps the action or chevron or runs past its track`, async ({ page }) => {
        await ready(page, `case=kf&label=${encodeURIComponent("Spring Keyframes")}&sub=--keyframes-spring-stiffness&act=to&width=${width}`);
        await settle(page, 6);
        const g = await headerRead(page);
        log(`overlap ${width}`, g);
        for (const p of [g.label, g.sub!]) {
            expect(p.ellipsis).toBe(false);
            expect(p.overlap).toBe(false);
            expect(p.pastHeading).toBe(false);
        }
    });

/* Row 225's literal chip against the picker's own rule (EasingPicker.vue: "the picker
   keeps one height in both modes"): the picker's height in Bezier, then in Steps, and the
   chip's height on each frame after the switch. */
for (const width of [358, 240])
    test(`picker · the picker in a ${width} px column keeps one height in both modes`, async ({ page }) => {
        await ready(page, `case=picker&width=${width}`);
        await settle(page, 6);
        const m = () =>
            page.evaluate(() => {
                const col = document.querySelector('[data-testid="column"]')!;
                const picker = col.firstElementChild as HTMLElement;
                const chip = picker.querySelector("button[aria-label]:has(code)") as HTMLElement;
                const r = (n: number) => Math.round(n * 10) / 10;
                return {
                    picker: r(picker.getBoundingClientRect().height),
                    controls: r((picker.querySelector('[data-slot="easing-controls"]') as HTMLElement).getBoundingClientRect().height),
                    chip: r(chip.getBoundingClientRect().height),
                    below: r(document.querySelector('[data-testid="below"]')!.getBoundingClientRect().top),
                    literal: chip.querySelector("code")!.textContent,
                    shape: chip.getAttribute("data-shape"),
                };
            });
        const bezier = await m();
        await page.getByText("Steps", { exact: true }).first().click();
        const frames: number[] = [];
        for (let i = 0; i < 6; i++) {
            await frame(page);
            frames.push((await m()).below);
        }
        await settle(page, 20);
        const steps = await m();
        log(`picker ${width}`, { bezier, steps, belowFrames: frames });
        expect(steps.picker, "the picker's height in Steps").toBe(bezier.picker);
    });

/* keyframes' desktop sidebar hides the literal chip with `button:has(> code)`
   (EasingSidebar.vue:369 at fae4b7c4). The chip must stay hidden there. */
test(`kfhide · keyframes' rule still hides the literal chip`, async ({ page }) => {
    await ready(page, `case=kfhide&width=381`);
    await settle(page, 4);
    const chip = await page.evaluate(() => {
        const b = [...document.querySelectorAll('[data-slot="easing-controls"] > button')].find((e) => e.querySelector("code")) as HTMLElement;
        return { display: getComputedStyle(b).display, width: Math.round(b.getBoundingClientRect().width), codeIsChild: b.querySelector(":scope > code") !== null };
    });
    log("kfhide", chip);
    expect(chip.display).toBe("none");
});
