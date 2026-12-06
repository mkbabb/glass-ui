<script setup lang="ts">
// The colour site's floating ink over glass's menu plates, emulated. value.js (demo/styles/shell.css at
// origin/master) seats its own ink on `.glass-floating:not([data-surface="opaque"])`, unlayered, and solves
// that ink against a ROOT probe of `--glass-plate-floating` composited over the page's colour
// (demo/color-session/useContrastSafeColor.ts, `resolveLiveTintCached` / `tokenProbeEl`). The root probe
// bakes the root's `--glass-level`. Here the probe is the same root read, and the ink is the more
// contrasting of value.js's two producer poles against it (ink.ts PRODUCER_TINTS.foreground), which is
// the most generous solve. ?bg=<hex> sets the page colour; ?el=menu|pop|sel picks the overlay.
import { onMounted, ref } from "vue";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuTrigger } from "@glass/components/menu";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const q = new URLSearchParams(location.search);
const bg = q.get("bg") ?? "#1b2a6b";
const el = q.get("el") ?? "menu";
const open = ref(false);
const pick = ref("a");
document.body.style.background = bg;
const POLES = { light: "hsl(30 14% 90%)", dark: "hsl(24 10% 10%)" };
const probe = ref<HTMLElement>();
const solved = ref<Record<string, unknown>>({});
onMounted(() => {
    const w = window as unknown as Record<string, (...a: unknown[]) => unknown>;
    const p = probe.value!;
    const fill = getComputedStyle(p).backgroundColor;
    const page = getComputedStyle(document.body).backgroundColor;
    const parse = w.__parse as (c: string) => number[];
    const ground = (w.__over as (a: number[], b: number[]) => number[])(parse(fill), parse(page));
    const pole = (c: string) => {
        const s = document.createElement("span");
        s.style.color = c;
        document.body.append(s);
        const v = parse(getComputedStyle(s).color);
        s.remove();
        return v;
    };
    const cr = w.__cr as (a: number[], b: number[]) => number;
    const light = pole(POLES.light), dark = pole(POLES.dark);
    const ink = cr(light, ground) >= cr(dark, ground) ? POLES.light : POLES.dark;
    document.documentElement.style.setProperty("--ink-floating-primary", ink);
    document.documentElement.style.setProperty("--ink-floating-muted", ink);
    solved.value = { fill, page, ground, ink, crProbe: cr(ink === POLES.light ? light : dark, ground) };
    w.__m = { open: () => (open.value = true), solved: () => solved.value } as never;
});
</script>

<template>
    <div class="m-page m-center" data-ready>
        <component :is="'style'">
            .glass-floating:not([data-surface="opaque"]) { --foreground: var(--ink-floating-primary); --popover-foreground: var(--ink-floating-primary); --card-foreground: var(--ink-floating-primary); --accent-foreground: var(--ink-floating-primary); --muted-foreground: var(--ink-floating-muted); --muted-foreground-strong: var(--ink-floating-muted); --on-glass-muted: var(--ink-floating-muted); --on-glass-muted-strong: var(--ink-floating-muted); }
        </component>
        <div ref="probe" style="position: absolute; inset: 0 auto auto 0; inline-size: 1px; block-size: 1px; background: var(--glass-plate-floating)" aria-hidden="true"></div>
        <div class="m-front">
            <DropdownMenu v-if="el === 'menu'" v-model:open="open">
                <DropdownMenuTrigger as-child><button type="button" class="m-btn" data-t>Open</button></DropdownMenuTrigger>
                <DropdownMenuContent data-plate-under-test>
                    <DropdownMenuItem data-row="a">Space<DropdownMenuShortcut>⌘S</DropdownMenuShortcut></DropdownMenuItem>
                    <DropdownMenuItem data-row="b">Export</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <Popover v-else-if="el === 'pop'" v-model:open="open">
                <PopoverTrigger as-child><button type="button" class="m-btn" data-t>Open</button></PopoverTrigger>
                <PopoverContent data-plate-under-test><p data-row="a">A specimen line on the panel.</p></PopoverContent>
            </Popover>
            <Select v-else v-model="pick" v-model:open="open">
                <SelectTrigger aria-label="Space" data-t><SelectValue /></SelectTrigger>
                <SelectContent data-plate-under-test>
                    <SelectItem value="a" data-row="a">OKLCH</SelectItem>
                    <SelectItem value="b">Display P3</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
</template>
