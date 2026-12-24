// The design read: what the platform's top layer does for a zero-size `popover="manual"` layer that
// holds fixed children, before any glass is changed. No glass on the page.
//   guarded -- node top-layer.mjs chromium ; guarded --exclusive webkit -- node top-layer.mjs webkit
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire(new URL("../trees/w/package.json", import.meta.url));
const pw = require("playwright");
const eng = process.argv[2] ?? "chromium";
const browser = await pw[eng].launch();
const out = { eng, version: browser.version(), at: new Date().toString(), facts: {} };
const PAGE = `<!doctype html><html><head><style>
body{margin:0;background:repeating-linear-gradient(90deg,#000 0 4px,#fff 4px 8px);height:3000px}
#bar{position:fixed;inset:0 0 auto 0;height:64px;background:teal;z-index:2147483647}
@keyframes k{from{translate:0 0}to{translate:100px 0}}
</style></head><body><div id="bar"></div><div id="host" style="position:relative;z-index:1;transform:translate(40px,30px) scale(.9);overflow:hidden;width:300px;height:200px"></div></body></html>`;
try {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 } });
    const page = await ctx.newPage();
    await page.setContent(PAGE);
    out.facts = await page.evaluate(async () => {
        const f = {};
        f.supported = typeof HTMLElement.prototype.showPopover === "function";
        const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const a = document.getElementById("host").attachShadow({ mode: "open" });
        const inner = document.createElement("div"); a.append(inner);
        const b = inner.attachShadow({ mode: "open" });
        const layer = (root, id) => {
            const el = document.createElement("div"); el.id = id;
            el.style.cssText = "position:fixed;inset:0 auto auto 0;width:0;height:0;margin:0;padding:0;border:0;overflow:visible;background:none;color:inherit;z-index:5";
            el.innerHTML = '<div class="scrim" style="position:fixed;inset:0;background:rgb(0 0 0/.2)"></div><div class="plate" style="position:fixed;left:50%;top:0;width:200px;height:120px;translate:-50% 0;background:rgb(255 0 0/.01);backdrop-filter:blur(20px)"><input class="i"></div>';
            root.append(el); return el;
        };
        const l = layer(b, "one");
        const box = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); };
        const deep = (x, y) => { let e = document.elementFromPoint(x, y); while (e?.shadowRoot) { const n = e.shadowRoot.elementFromPoint(x, y); if (!n || n === e) break; e = n; } return e?.className || e?.id || e?.tagName; };
        f.rungOnly = { scrim: box(l.querySelector(".scrim")), hitUnderBar: deep(500, 40) };
        l.setAttribute("popover", "manual"); l.showPopover();
        f.top = { scrim: box(l.querySelector(".scrim")), plate: box(l.querySelector(".plate")), hitUnderBar: deep(500, 40), scrimOverBar: deep(100, 40) };
        // The same layer sized to the viewport and made the containing block of what it holds.
        l.style.cssText = "position:fixed;inset:0;width:auto;height:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:visible;background:none;color:inherit;contain:layout;pointer-events:none;z-index:5";
        for (const c of l.children) c.style.pointerEvents = "auto";
        f.holding = { layer: box(l), scrim: box(l.querySelector(".scrim")), plate: box(l.querySelector(".plate")), hitUnderBar: deep(500, 40), scrimOverBar: deep(100, 40) };
        scrollTo(0, 900); await frame(); f.holdingScrolled = { scrim: box(l.querySelector(".scrim")), plate: box(l.querySelector(".plate")), hit: deep(500, 40) }; scrollTo(0, 0); await frame();
        // A second layer, a toast, raised over the first again and again in one task.
        const t = document.createElement("div"); t.id = "toast"; t.setAttribute("popover", "manual");
        t.style.cssText = l.style.cssText;
        t.innerHTML = '<div class="t" style="pointer-events:auto;position:fixed;right:0;bottom:0;width:100px;height:300px;overflow:auto;animation:k 4s linear both"><input class="ti"><div style="height:900px"></div></div>';
        document.body.append(t); t.showPopover();
        const ti = t.querySelector(".ti"), box2 = t.querySelector(".t"); ti.focus(); box2.scrollTop = 120; await frame();
        const anim = box2.getAnimations()[0]; const before = anim?.currentTime; let blurs = 0; ti.addEventListener("blur", () => blurs++);
        const l2 = layer(document.body, "two"); l2.setAttribute("popover", "manual"); l2.showPopover();
        f.underSecond = deep(990, 690);
        t.hidePopover(); t.showPopover();
        f.raised = { hit: deep(960, 690), focusKept: document.activeElement === ti, blurs, scrollTop: box2.scrollTop, sameAnimation: box2.getAnimations()[0] === anim, before, after: anim?.currentTime };
        await frame(); f.raisedLater = { focusKept: document.activeElement === ti, blurs, scrollTop: box2.scrollTop, sameAnimation: box2.getAnimations()[0] === anim, state: anim?.playState };
        // Taking the attribute off returns it to the page's own order.
        t.removeAttribute("popover"); f.dropped = { open: t.matches(":popover-open"), display: getComputedStyle(t).display };
        l2.remove();
        // body's pointer lock reaches a layer by inheritance.
        document.body.style.pointerEvents = "none"; f.bodyLock = { siteDialog: getComputedStyle(t).pointerEvents };
        document.body.style.pointerEvents = "";
        // A native popover shown afterwards stands above; showing a manual layer closes no auto popover.
        const auto = document.createElement("div"); auto.setAttribute("popover", ""); auto.id = "auto"; auto.style.cssText = "inset:0 auto auto 0;margin:0;width:300px;height:300px"; document.body.append(auto); auto.showPopover();
        const l3 = layer(document.body, "three"); l3.setAttribute("popover", "manual"); l3.showPopover();
        f.autoStaysOpen = auto.matches(":popover-open"); f.overAuto = deep(100, 200); auto.hidePopover(); l3.remove();
        // A native modal dialog: a layer outside it is inert, one inside it is live.
        const d = document.createElement("dialog"); d.innerHTML = "<p>host</p>"; document.body.append(d); d.showModal();
        const o = layer(document.body, "out"); o.setAttribute("popover", "manual"); o.showPopover(); o.querySelector(".i").focus();
        f.besideNativeModal = { focusable: document.activeElement === o.querySelector(".i"), hit: deep(500, 60) };
        const n = layer(d, "in"); n.setAttribute("popover", "manual"); n.showPopover(); n.querySelector(".i").focus();
        f.insideNativeModal = { focusable: document.activeElement === n.querySelector(".i"), hit: deep(500, 90) };
        d.close(); d.remove(); o.remove();
        return f;
    });
    const shot = await page.screenshot({ clip: { x: 420, y: 70, width: 160, height: 40 } });
    out.blur = await page.evaluate(async (b64) => {
        const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
        const c = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height }); const g = c.getContext("2d"); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 20, 160, 1).data; const v = []; for (let i = 0; i < d.length; i += 4) v.push(d[i]);
        return { min: Math.min(...v), max: Math.max(...v) };
    }, shot.toString("base64"));
} finally { await browser.close(); }
writeFileSync(new URL(`../readings/top-layer-${eng}.json`, import.meta.url), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
