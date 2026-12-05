#!/usr/bin/env bash
# focus.sh <tree> [source-stem]: writes a scratch reading into trees/<tree> beside the trigger-press test:
# for each surface and place, a mouse opens it, a press on its trigger closes it, and 700 ms
# on the reading logs where focus stands (through open shadow roots). Records, asserts
# nothing. Not part of the patch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
D="$L/trees/$1/tests/components/_shared"
SRC="${2:-trigger-press}"
test -f "$D/$SRC.browser.test.ts"
python3 - "$D" "$SRC" <<'PY'
import sys
d=sys.argv[1]; src=sys.argv[2]
s=open(d+"/"+src+".browser.test.ts").read()
head=s[:s.index('describe.each(SURFACES)')]
body='''
const focusAt = (page: Page) =>
    page.evaluate(() => {
        let el: Element | null = document.activeElement;
        while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
        return el?.getAttribute("data-testid") ?? el?.getAttribute("data-slot") ?? el?.tagName ?? "none";
    });

describe("focus after its own trigger closes it", () => {
    for (const kind of SURFACES)
        for (const where of PLACES)
            test(`${kind}, ${where}`, () =>
                onPage(kind, where, false, async (page) => {
                    await press(page, "trigger");
                    const open = await focusAt(page);
                    await press(page, "trigger");
                    await page.waitForTimeout(400);
                    console.log(`FOCUS ${kind} | ${where} | open: ${open} | after: ${await focusAt(page)} | expanded: ${await isOpen(page)}`);
                }),
            );
});
'''
out=d+"/"+src+"-focus.browser.test.ts"
open(out,"w").write(head+body)
print(out)
PY
