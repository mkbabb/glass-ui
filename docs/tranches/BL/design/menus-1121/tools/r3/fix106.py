# fix106.py <tree>: round 3's 106, second part: the phone sheet opens without the hover scroll
# buttons (the overflowing sheet's first frame mounted them), with a test over the two forms.
import sys
T = sys.argv[1]
p = f"{T}/src/components/select/SelectContent.vue"
s = open(p).read()
old_up = '            <SelectScrollButton direction="up" />\n'
assert s.count(old_up) == 1
s = s.replace(old_up, '''            <!-- The scroll buttons serve a mouse resting over the anchored list. The phone
                 sheet scrolls by touch and wheel, and its fade edges show there is more, so it
                 opens without them: on an overflowing sheet they were a mount in its first
                 frame and a row of its room. -->
            <SelectScrollButton v-if="!sheet" direction="up" />
''')
old_down = '            <SelectScrollButton direction="down" />\n'
assert s.count(old_down) == 1
s = s.replace(old_down, '            <SelectScrollButton v-if="!sheet" direction="down" />\n')
open(p, "w").write(s)

p = f"{T}/tests/components/select/sheet-plate.test.ts"
s = open(p).read()
s = s.rstrip("\n") + '''

describe("the Select sheet form opens without the hover scroll buttons", () => {
    async function scrollButtons(phone: boolean) {
        narrow(phone);
        const open = ref(false);
        const Host = defineComponent(() => () =>
            h(Select, { modelValue: "a", open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [
                h(SelectTrigger, { "aria-label": "Pick" }, () => h(SelectValue)),
                h(SelectContent, {}, () => [h(SelectItem, { value: "a" }, () => "A")]),
            ]),
        );
        // A stub renders whether or not the list overflows, which jsdom cannot lay out.
        mounted.push(mount(Host, { attachTo: document.body, global: { stubs: { teleport: false, SelectScrollButton: true } } }));
        await settleOpen();
        open.value = true;
        await settleOpen();
        return document.querySelectorAll("select-scroll-button-stub").length;
    }

    it("renders none in the sheet form and both in the anchored form", async () => {
        expect(await scrollButtons(true)).toBe(0);
        for (const w of mounted.splice(0)) w.unmount();
        expect(await scrollButtons(false)).toBe(2);
    });
});
'''
open(p, "w").write(s)
print("106 sheet part applied")
