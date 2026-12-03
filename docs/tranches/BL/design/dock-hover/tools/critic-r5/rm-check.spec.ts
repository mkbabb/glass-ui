import { expect, test } from "@playwright/test";

test("what the page reads", async ({ page }, info) => {
    await page.setContent("<p>x</p>");
    const read = await page.evaluate(() => ({
        reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
        dark: matchMedia("(prefers-color-scheme: dark)").matches,
    }));
    console.log(`${info.project.name}: ${JSON.stringify(read)}`);
    info.annotations.push({ type: "read", description: JSON.stringify(read) });
    expect(read.dark).toBe(true);
});
