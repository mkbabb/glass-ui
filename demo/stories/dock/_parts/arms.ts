// The dock pages' one switch: what stands behind the dock. Kept in the browser across pages and
// visits; `?behind=text` sets it.
import { reactive, watch } from "vue";

export const ARMS = {
    behind: ["page", "text", "picture"],
} as const;
export type Arm = keyof typeof ARMS;

const KEY = "dock-behind";
// The pages are read on a server too (tests/demo/server-render.test.ts), which has no address.
const from = typeof location === "undefined" ? null : new URLSearchParams(location.search).get("behind");
let kept: string | null = null;
try {
    kept = localStorage.getItem(KEY);
} catch {
    // No storage: the switch lasts as long as the page.
}
const asked = from ?? kept ?? "";

export const arms = reactive<Record<Arm, string>>({
    behind: (ARMS.behind as readonly string[]).includes(asked) ? asked : ARMS.behind[0],
});

watch(
    () => arms.behind,
    (now) => {
        try {
            localStorage.setItem(KEY, now);
        } catch {
            // As above.
        }
    },
);
