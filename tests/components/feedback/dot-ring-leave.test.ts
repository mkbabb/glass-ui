// DotRing on its own door, and its leave: a ring wrapped directly draws its mass home as it
// fades, as a ring inside a wrapped row does.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import postcss from "postcss";
import { afterEach, describe, expect, it } from "vitest";
import { DotRing } from "@glass/components/dot-ring";
import { DotRing as RootDotRing } from "@glass/index";

// The register's leave rules, lifted out of their cascade layer and the reduced-motion arm
// so the test window's cascade reads them as written.
const sheet = postcss.parse(
    readFileSync(resolve(__dirname, "../../../src/components/_shared/feedback/dot-ring.css"), "utf8"),
);
const rules: string[] = [];
sheet.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && (rule.parent as postcss.AtRule).name === "media") return;
    if (!rule.selector.includes("leave")) return;
    rules.push(rule.toString());
});

function extentAtLeaveTo(html: string, selector: string): string {
    const style = document.createElement("style");
    style.textContent = `.glass-dot-ring { --dot-ring-extent: 1; }\n${rules.join("\n")}`;
    document.head.append(style);
    document.body.innerHTML = html;
    return getComputedStyle(document.querySelector(selector)!).getPropertyValue("--dot-ring-extent").trim();
}

afterEach(() => {
    document.head.innerHTML = "";
    document.body.innerHTML = "";
});

describe("DotRing", () => {
    it("is one component on ./dot-ring and the root", () => {
        expect(DotRing).toBe(RootDotRing);
    });

    it("draws home in a wrapped row", () => {
        expect(
            extentAtLeaveTo(
                `<div class="glass-dot-ring-leave-active glass-dot-ring-leave-to"><span class="glass-dot-ring" id="r"></span></div>`,
                "#r",
            ),
        ).toBe("0");
    });

    it("draws home when it is the wrapped element itself", () => {
        expect(
            extentAtLeaveTo(
                `<span class="glass-dot-ring glass-dot-ring-leave-active glass-dot-ring-leave-to" id="r"></span>`,
                "#r",
            ),
        ).toBe("0");
    });
});
