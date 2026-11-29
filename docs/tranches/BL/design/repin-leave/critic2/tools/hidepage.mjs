// hidepage.mjs: the cure's hidePage walk (PopoverContent.vue, copied verbatim) on a page
// with a live region whose text sits in an element, read against the aria-hidden
// package's rule (a live region is kept whole). Run from the main checkout's node_modules.
import { Window } from "happy-dom";
const window = new Window();
const document = window.document;
globalThis.document = document;
document.body.innerHTML = `
  <div id="app"><main><p id="other">Page</p>
    <div id="live" aria-live="polite"><span id="count">12 results</span></div></main></div>
  <div id="portal"><div id="plate">Filters</div></div>`;
function hidePage(plate) {
    const keep = new Set();
    for (const el of [plate, ...document.querySelectorAll("[aria-live], script")])
        for (let node = el; node && !keep.has(node); node = node.parentElement)
            keep.add(node);
    const hidden = [];
    const walk = (parent) => {
        for (const child of parent.children) {
            if (child === plate) continue;
            if (keep.has(child)) walk(child);
            else if (!child.hasAttribute("aria-hidden")) {
                child.setAttribute("aria-hidden", "true");
                hidden.push(child);
            }
        }
    };
    walk(document.body);
    return () => hidden.forEach((node) => node.removeAttribute("aria-hidden"));
}
const show = hidePage(document.getElementById("plate"));
const read = (id) => `${id}=${document.getElementById(id).getAttribute("aria-hidden")}`;
console.log("while open:", ["other", "live", "count", "plate"].map(read).join(" "));
show();
console.log("after close:", ["other", "live", "count"].map(read).join(" "));
await window.happyDOM.close();
