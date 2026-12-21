// MEASURE-14 part H.4 (RU-393): the theme toggle on a page's own top bar (m14/tpage/mounts/t.vue), over a tree's src.
import "../demo/demo.css";
import { createApp, h } from "vue";
import T from "./mounts/t.vue";
createApp({ render: () => h(T) }).mount(document.getElementById("app")!);
