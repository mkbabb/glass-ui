// Row 85: the open modal found by role through nested shadow roots, the page and the card
// behind it not, nothing logged by aria-hidden, three opens and closes; both engines.
import { expect, test } from "@playwright/test";

for (const depth of [1, 2])
    for (const kind of ["dialog", "sheet"])
        test(`shadow modal · ${kind} ${depth} deep hides only what lies outside it`, async ({ page }, info) => {
            const logged: string[] = [];
            page.on("console", (m) => m.type() === "error" && m.text().startsWith("aria-hidden") && logged.push(m.text()));
            await page.goto(`/tests-visual/surfaces/shadow-modal.html?depth=${depth}&kind=${kind}`);
            await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
            await page.waitForTimeout(200);
            const rounds: Record<string, number>[] = [];
            for (let round = 1; round <= 3; round++) {
                await page.getByTestId("open").click();
                await page.locator('[role="dialog"][data-state="open"]').waitFor();
                await page.waitForTimeout(400);
                const read = {
                    dialog: await page.getByRole("dialog", { name: "People" }).count(),
                    done: await page.getByRole("button", { name: "Done" }).count(),
                    pageBehind: await page.getByRole("button", { name: "Page behind" }).count(),
                    cardBehind: await page.getByRole("button", { name: "Card behind" }).count(),
                };
                await page.keyboard.press("Escape");
                await page.locator('[role="dialog"]').waitFor({ state: "detached" });
                await page.waitForTimeout(100);
                rounds.push({
                    ...read,
                    pageAfter: await page.getByRole("button", { name: "Page behind" }).count(),
                    cardAfter: await page.getByRole("button", { name: "Card behind" }).count(),
                });
            }
            const at = JSON.stringify({ project: info.project.name, depth, kind, rounds, logged });
            console.log("READ shadow", at);
            for (const r of rounds) {
                expect(r.dialog, `the open ${kind} is in the accessibility tree ${at}`).toBe(1);
                expect(r.done, `and its button ${at}`).toBe(1);
                expect(r.pageBehind, `the page behind is not ${at}`).toBe(0);
                expect(r.cardBehind, `nor the card beside its layer ${at}`).toBe(0);
                expect(r.pageAfter + r.cardAfter, `after the close both are back ${at}`).toBe(2);
            }
            expect(logged, `aria-hidden logged nothing ${at}`).toEqual([]);
        });
