import "./harness.css";
import { createApp } from "vue";
import Tracker from "./Tracker.vue";
import Invite from "./Invite.vue";

const page = new URLSearchParams(location.search).get("page");
createApp(page === "invite" ? Invite : Tracker).mount("#app");
