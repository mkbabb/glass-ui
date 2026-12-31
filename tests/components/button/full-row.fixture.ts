// The page the full-row witness reads: an icon Button beside a part that gives no room, and
// one whose width the site set.

import "../presentations/presentations.fixture.css";
import { createApp, h } from "vue";
import { Button } from "@glass/components/button";

export function mount(): void {
    const row = (id: string, style?: string) =>
        h("div", { style: "display: flex; inline-size: 155px" }, [
            h(Button, { id, style, iconOnly: true, size: "lg", "aria-label": "Move" }, () => "+"),
            h("div", { style: "flex: none; inline-size: 114px" }),
        ]);
    createApp(() => [row("full"), row("own", "inline-size: 28px")]).mount(
        document.body.appendChild(document.createElement("div")),
    );
}
