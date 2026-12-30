// The page the run-status witness reads: a dock whose second child is a dock of its own. Each
// holds seats that rename themselves when pressed, as a player's Play and Pause do, and the
// inner one holds a seat that leaves the page when pressed. `window.said` lists what each
// dock's status node was given, the outer dock's first.

import "../../presentations/presentations.fixture.css";
import { createApp, h, ref } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";

export function mount(dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    const host = document.body.appendChild(document.createElement("main"));
    const seat = (id: string, names: readonly [string, string]) => {
        const on = ref(false);
        return () => h(DockControl, { key: id, id, "aria-label": names[on.value ? 1 : 0], onClick: () => (on.value = !on.value) }, () => id[0]);
    };
    const [mute, play, next] = [seat("mute", ["Mute", "Unmute"]), seat("play", ["Play", "Pause"]), seat("next", ["Next", "Next"])];
    const shown = ref(true);
    createApp(() =>
        h("div", { style: "padding: 48px" }, [
            h(GlassDock, { collapse: "open" }, () => [
                mute(),
                h(GlassDock, { collapse: "open" }, () => [
                    play(),
                    next(),
                    shown.value ? h(DockControl, { key: "leave", id: "leave", "aria-label": "Leave", onClick: () => (shown.value = false) }, () => "l") : null,
                ]),
            ]),
        ]),
    ).mount(host);
    const said: string[] = ((window as unknown as { said: string[] }).said = []);
    [...document.querySelectorAll(".dock-run-status")].forEach((node) => {
        const whose = node.closest(".glass-dock")!.parentElement!.closest(".glass-dock") ? "inner" : "outer";
        new MutationObserver((records) => {
            // Each write of the node is one record, whatever it holds.
            for (const _ of records) said.push(`${whose}: ${node.textContent}`);
        }).observe(node, { childList: true });
    });
}
