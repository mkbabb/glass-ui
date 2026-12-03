import "./harness.css";
import { createApp } from "vue";
import Tracker from "./Tracker.vue";
import Invite from "./Invite.vue";
import Pair from "./Pair.vue";
import Intent from "./Intent.vue";

const page = new URLSearchParams(location.search).get("page");
createApp(page === "invite" ? Invite : page === "pair" ? Pair : page === "intent" ? Intent : Tracker).mount("#app");
