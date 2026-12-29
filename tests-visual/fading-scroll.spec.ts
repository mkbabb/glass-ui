// FadingScroll's fixed feather, read off the page: content at rest at an end is whole, a
// port that fits is untouched, and scrolling writes nothing and runs no animation.

import { test, expect } from "@playwright/test";

for (const axis of ["x", "y"] as const) {
    test(`a feathering port on ${axis} keeps its content's place and whole ends`, async ({ page }) => {
        await page.goto("/", { waitUntil: "networkidle" });
        const read = await page.evaluate(async (ax) => {
            const x = ax === "x";
            const host = document.createElement("div");
            host.style.cssText = "position:fixed;top:100px;left:100px;width:300px;height:300px;display:flex;flex-direction:column;align-items:stretch;";
            const mk = (n: number, feather: boolean) => {
                const port = document.createElement("div");
                port.className = `fading-scroll fading-scroll--${ax}`;
                if (feather) port.toggleAttribute("data-fade-start", true), port.toggleAttribute("data-fade-end", true);
                port.style.cssText = `display:flex;flex-direction:${x ? "row" : "column"};min-height:0;`;
                for (let i = 0; i < n; i++) {
                    const c = document.createElement("div");
                    c.style.cssText = "flex:0 0 120px;min-width:40px;min-height:40px;background:#888;";
                    port.append(c);
                }
                host.replaceChildren(port);
                document.body.append(host);
                return port;
            };
            const near = (el: Element) => (x ? el.getBoundingClientRect().left : el.getBoundingClientRect().top) - 100;
            const far = (el: Element) => (x ? el.getBoundingClientRect().right : el.getBoundingClientRect().bottom) - 100;
            const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

            const plain = near(mk(12, false).firstElementChild!);
            const port = mk(12, true);
            const atStart = near(port.firstElementChild!);
            let writes = 0;
            const watch = new MutationObserver((l) => (writes += l.length));
            watch.observe(port, { attributes: true, subtree: true });
            const mask = getComputedStyle(port).maskImage;
            for (let i = 1; i <= 20; i++) {
                if (x) port.scrollLeft = (port.scrollWidth * i) / 20;
                else port.scrollTop = (port.scrollHeight * i) / 20;
                await frame();
            }
            watch.disconnect();
            const out = {
                plain,
                atStart,
                atEnd: far(port.lastElementChild!),
                writes,
                sameMask: getComputedStyle(port).maskImage === mask,
                animations: port.getAnimations({ subtree: true }).length,
            };
            host.remove();
            return out;
        }, axis);
        expect(read.atStart).toBeCloseTo(read.plain, 1);
        expect(read.atEnd).toBeCloseTo(300, 0);
        expect(read).toMatchObject({ writes: 0, sameMask: true, animations: 0 });
    });
}
