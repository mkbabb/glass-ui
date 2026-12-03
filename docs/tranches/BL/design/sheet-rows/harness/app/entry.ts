// The sheet-rows witness page boot: /?c=1&s=<scenario>. Copied into <tree>/demo/__c/ by
// tools/build-sr.sh; the tree demo/main.ts is wrapped so this runs only when ?c= is set.
// &nohas=1 deletes every rule whose selector holds `:has(` from every loaded sheet before
// the page mounts, as an engine without `:has()` drops them.
import "../demo.css";
import { createApp, nextTick } from "vue";
import Page from "./Page.vue";

declare global {
    interface Window {
        __cReady?: boolean;
        __cError?: string;
        __cDropped?: number;
    }
}

function dropHas(list: CSSRuleList): number {
    let n = 0;
    for (let i = list.length - 1; i >= 0; i -= 1) {
        const rule = list[i] as CSSRule & { selectorText?: string; cssRules?: CSSRuleList };
        if (rule.selectorText?.includes(":has(")) {
            const parent = rule.parentRule as CSSGroupingRule | null;
            if (parent) parent.deleteRule(i);
            else rule.parentStyleSheet?.deleteRule(i);
            n += 1;
        } else if (rule.cssRules) n += dropHas(rule.cssRules);
    }
    return n;
}

export async function boot(): Promise<void> {
    if (new URLSearchParams(window.location.search).get("nohas")) {
        let n = 0;
        for (const sheet of [...document.styleSheets]) {
            try {
                n += dropHas(sheet.cssRules);
            } catch {
                /* a sheet the page cannot read */
            }
        }
        window.__cDropped = n;
    }
    const app = createApp(Page);
    app.config.errorHandler = (err, _i, info) => {
        console.error("[c] app error", info, err);
        window.__cError = String(err);
    };
    app.mount("#app");
    await nextTick();
    await document.fonts?.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__cReady = true;
}
