// MEASURE-14 part H.4: gregg's figure dock on its own page beside a tree (m14/gpage/mounts/g.vue), over the tree's src.
import "../demo/demo.css";
import { createApp, h, nextTick } from "vue";
import G from "./mounts/g.vue";
createApp({ render: () => h(G) }).mount(document.getElementById("app")!);
void nextTick().then(() => requestAnimationFrame(() => requestAnimationFrame(() => ((window as unknown as { __animReady: boolean }).__animReady = true))));
