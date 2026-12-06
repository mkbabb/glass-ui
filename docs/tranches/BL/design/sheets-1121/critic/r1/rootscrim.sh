#!/usr/bin/env bash
# rootscrim.sh: on a scratch branch of trees/k1, ModalOverlay keeps no keyframe fade for a scrim
# with no live opacity; then a sheet and a Dialog with motion off are read. The tree ends on rel.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
T=$R/trees/k1
test -d "$T/.git" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
K=tests/components/sheet/k-rootscrim.test.ts
trap 'rm -f "$T/$K"; git -C "$T" checkout -q -f rel; git -C "$T" status --short | head -3' EXIT
git -C "$T" checkout -q -f -B rootscrim rel
python3 -I - "$T/src/components/dialog/ModalOverlay.vue" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = "                    props.opacity == null ? 'sheet-animate' : '',\n"
assert s.count(old) == 1
open(p, "w").write(s.replace(old, ""))
PY
git -C "$T" diff --stat
cat > "$T/$K" <<'TS'
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const scrim = () => document.querySelector<HTMLElement>('[data-slot="modal-scrim"]');
describe.each([
    ["a Dialog", `<DialogContent motion="off"><DialogTitle>T</DialogTitle></DialogContent>`],
    ["a side sheet", `<SheetContent side="right" motion="off"><DialogTitle>T</DialogTitle></SheetContent>`],
    ["a detented sheet", `<SheetContent side="bottom" :detents="[0.5, 1]" motion="off"><DialogTitle>T</DialogTitle></SheetContent>`],
])("%s with motion off", (_n, inner) => {
    it("shows its scrim with no fade and takes it away at once", async () => {
        const open = ref(false);
        const H = defineComponent({ components: { Dialog, DialogContent, SheetContent, DialogTitle }, setup: () => ({ open }), template: `<Dialog :open="open">${inner}</Dialog>` });
        const w = mount(H, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick(); await nextTick();
        const a = [scrim() !== null, scrim()?.classList.contains("sheet-animate"), getComputedStyle(scrim()!).opacity];
        open.value = false;
        for (let i = 0; i < 3; i += 1) await nextTick();
        const b = scrim();
        w.unmount();
        expect([...a, b]).toEqual([true, false, "1", null]);
    });
});
TS
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$K" tests/components/sheet tests/components/dialog 2>&1 | grep -E "×|FAIL|Test Files|Tests |AssertionError|expected" | sort -u | tail -20 || true
git -C "$T" checkout -q -f rel
echo "== the same cells on rel"
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$K" 2>&1 | grep -E "×|Test Files|Tests |AssertionError" | tail -8 || true
