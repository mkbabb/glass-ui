import "./harness.css";
import { createApp } from "vue";
import Tracker from "./Tracker.vue";
import Invite from "./Invite.vue";
import Pair from "./Pair.vue";

const page = new URLSearchParams(location.search).get("page");
createApp(page === "invite" ? Invite : page === "pair" ? Pair : Tracker).mount("#app");
