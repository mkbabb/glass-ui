// A page with one Select at a given height, mounted in a frame by `framed.browser.test.ts`.
import { createApp, h } from "vue";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import "../presentations/presentations.fixture.css";

function mount(top: number, options: number): void {
    const root = document.body.appendChild(document.createElement("main"));
    createApp(() =>
        h("div", { style: `position:absolute;left:16px;top:${top}px;width:160px` }, [
            h(Select, { defaultValue: "o1" }, () => [
                h(SelectTrigger, { "aria-label": "Year" }, () => h(SelectValue)),
                h(SelectContent, () => Array.from({ length: options }, (_, i) => h(SelectItem, { value: `o${i}`, key: i }, () => `Option ${i}`))),
            ]),
        ]),
    ).mount(root);
}
(window as unknown as { fixture: unknown }).fixture = { mount };
