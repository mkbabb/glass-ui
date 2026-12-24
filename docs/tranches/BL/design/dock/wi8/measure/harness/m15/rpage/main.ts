// MEASURE-15 part H.3: the fifteenth's cells on one page of its own beside a tree, over that tree's src, so the same
// cells build on the published tree (no name the redesign added) and on the branch's. ?cell= picks one mount.
import "../demo/demo.css";
import { createApp, defineAsyncComponent, h, nextTick } from "vue";
const cells = import.meta.glob("./mounts/r-*.vue");
const q = new URLSearchParams(location.search);
if (q.get("scheme") === "dark") { document.documentElement.classList.add("dark"); document.documentElement.style.colorScheme = "dark"; }
const load = cells[`./mounts/${q.get("cell") ?? "r-bare"}.vue`];
const C = defineAsyncComponent(load as () => Promise<{ default: object }>);
createApp({ render: () => h("main", { style: "display:flex;flex-direction:column;align-items:center;inline-size:100%;min-block-size:100vh;padding:120px 16px 0;box-sizing:border-box" }, [h(C)]) }).mount(document.getElementById("app")!);
void load().then(() => nextTick()).then(() => document.fonts.ready).then(() => requestAnimationFrame(() => requestAnimationFrame(() => ((window as unknown as { __animReady: boolean }).__animReady = true))));
