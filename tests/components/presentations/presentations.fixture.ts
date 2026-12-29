// The page the presentations witnesses drive: one overlay part at a time, opened from a
// trigger in the page, over a page of words so a blur has something to take. Each part is
// opened and closed through its own routes (a press, a key, a pick); the witnesses read
// what each frame paints.

import "./presentations.fixture.css";
import { createApp, h, ref } from "vue";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import {
    ContextMenu,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@glass/components/menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@glass/components/select";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";

export type Kind =
    | "popover"
    | "menu"
    | "select"
    | "select-long"
    | "context"
    | "dialog"
    | "dialog-origin"
    | "dialog-ring"
    | "dialog-tall"
    | "command"
    | "sheet"
    | "sheet-ring"
    | "expandable"
    | "expandable-flow"
    | "expandable-media";

const ROWS = ["Copy", "Paste", "Rename", "Move", "Delete"];
/** More than seven options, so on a phone the Select still rises as a sheet. */
const LONG_ROWS = [...ROWS, "Share", "Archive", "Print", "Close"];

/** What the last pick chose, read by the witnesses. */
export const picked: string[] = [];

const words = () =>
    h(
        "div",
        { class: "p-8 grid gap-3", "aria-label": "page" },
        Array.from({ length: 24 }, (_, i) =>
            h("p", { class: "text-sm" }, `Line ${i + 1}: the page behind the surface, with words for a blur to take.`),
        ),
    );

const trigger = (label: string) =>
    h("button", { type: "button", "data-testid": "trigger", class: "border rounded px-3 py-2" }, label);

/** A busy ring: an animation that never ends, inside the surface. */
const ring = () =>
    h("span", {
        "data-testid": "ring",
        style: "display:inline-block;width:16px;height:16px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:fixture-spin 0.8s linear infinite",
    });

function part(kind: Kind) {
    const open = ref(false);
    const value = ref<string | undefined>(undefined);
    const opener = ref<HTMLElement | null>(null);
    const body = () => [
        h(DialogTitle, null, () => "A dialog"),
        h(DialogDescription, null, () => "Its plate sits over the page."),
        kind === "dialog-ring" ? ring() : null,
    ];
    switch (kind) {
        case "popover":
            return () =>
                h(Popover, null, () => [
                    h(PopoverTrigger, { asChild: true }, () => trigger("Popover")),
                    h(PopoverContent, { side: "bottom", "data-testid": "surface" }, () => [
                        h("p", null, "A popover's panel."),
                        h("p", null, "Its second line."),
                    ]),
                ]);
        case "menu":
            return () =>
                h(DropdownMenu, null, () => [
                    h(DropdownMenuTrigger, { asChild: true }, () => trigger("Menu")),
                    h(DropdownMenuContent, { "data-testid": "surface" }, () =>
                        ROWS.map((row) =>
                            h(DropdownMenuItem, { onSelect: () => picked.push(row) }, () => row),
                        ),
                    ),
                ]);
        case "context":
            return () =>
                h(ContextMenu, null, () => [
                    h(DropdownMenuTrigger, { asChild: true }, () =>
                        h("div", { "data-testid": "region", class: "border rounded", style: "width:320px;height:200px" }, "Press here"),
                    ),
                    h(DropdownMenuContent, { "data-testid": "surface" }, () =>
                        ROWS.map((row) =>
                            h(DropdownMenuItem, { onSelect: () => picked.push(row) }, () => row),
                        ),
                    ),
                ]);
        case "select":
        case "select-long":
            return () =>
                h(
                    Select,
                    {
                        modelValue: value.value,
                        "onUpdate:modelValue": (v: unknown) => {
                            value.value = v as string;
                            picked.push(String(v));
                        },
                    },
                    () => [
                        h(SelectTrigger, { "data-testid": "trigger", class: "w-48" }, () =>
                            h(SelectValue, { placeholder: "Choose" }),
                        ),
                        h(SelectContent, { "data-testid": "surface" }, () =>
                            (kind === "select-long" ? LONG_ROWS : ROWS).map((row) =>
                                h(SelectItem, { value: row }, () => row),
                            ),
                        ),
                    ],
                );
        case "dialog":
        case "dialog-ring":
            return () =>
                h(Dialog, null, () => [
                    h(DialogTrigger, { asChild: true }, () => trigger("Dialog")),
                    h(DialogContent, { "data-testid": "surface" }, body),
                ]);
        case "dialog-tall":
            return () =>
                h(Dialog, null, () => [
                    h(DialogTrigger, { asChild: true }, () => trigger("Dialog")),
                    h(DialogContent, { "data-testid": "surface" }, () => [
                        h(DialogTitle, null, () => "A tall dialog"),
                        h(DialogDescription, null, () => "A form with many rows."),
                        ...Array.from({ length: 14 }, (_, i) => h("p", null, `Field ${i + 1}`)),
                    ]),
                ]);
        case "command":
            return () =>
                h("div", null, [
                    h(
                        "button",
                        { type: "button", "data-testid": "trigger", class: "border rounded px-3 py-2", onClick: () => (open.value = true) },
                        "Palette",
                    ),
                    h(
                        CommandDialog,
                        { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v), "data-testid": "surface" },
                        () => [
                            h(CommandInput, { placeholder: "Search" }),
                            h(CommandList, null, () => ROWS.map((row) => h(CommandItem, { value: row }, () => row))),
                        ],
                    ),
                ]);
        case "dialog-origin":
            return () =>
                h(
                    Dialog,
                    {
                        open: open.value,
                        origin: opener.value,
                        "onUpdate:open": (v: boolean) => (open.value = v),
                    },
                    () => [
                        h(
                            "button",
                            {
                                ref: opener,
                                type: "button",
                                "data-testid": "trigger",
                                class: "border rounded px-3 py-2",
                                onClick: () => (open.value = true),
                            },
                            "Dialog from here",
                        ),
                        h(DialogContent, { "data-testid": "surface" }, body),
                    ],
                );
        case "sheet":
            return () =>
                h(Dialog, null, () => [
                    h(DialogTrigger, { asChild: true }, () => trigger("Sheet")),
                    h(SheetContent, { side: "right", "data-testid": "surface" }, () => [
                        h(DialogTitle, null, () => "A sheet"),
                        h("p", null, "Its body."),
                    ]),
                ]);
        case "sheet-ring":
            return () =>
                h(Dialog, null, () => [
                    h(DialogTrigger, { asChild: true }, () => trigger("Sheet")),
                    h(SheetContent, { side: "bottom", "data-testid": "surface" }, () => [
                        h(DialogTitle, null, () => "A sheet"),
                        ring(),
                    ]),
                ]);
        case "expandable":
            // glass's own collapse button, and over the panel's corner a raised tool beside
            // the figure (a figure's open dock at z-index 1, as atlas lays one, in the
            // panel's own stacking).
            return () =>
                h(
                    "div",
                    { style: "width:360px;height:220px" },
                    h(
                        ExpandableContainer,
                        { "data-testid": "surface" },
                        {
                            default: ({ fullscreen }: { fullscreen: boolean }) => [
                                h("div", { "data-testid": "plate", class: "glass-floating rounded-card p-4", style: "height:100%" }, "A figure"),
                                fullscreen
                                    ? h("div", {
                                          "data-testid": "corner",
                                          class: "bg-card border rounded",
                                          style: "position:absolute;top:0;right:0;width:160px;height:72px;z-index:1",
                                      })
                                    : null,
                            ],
                        },
                    ),
                );
        case "expandable-flow":
            // A head row in flow above a figure that fills the panel.
            return () =>
                h(
                    "div",
                    { style: "width:360px;height:220px" },
                    h(
                        ExpandableContainer,
                        { "data-testid": "surface" },
                        {
                            default: () =>
                                h("div", { "data-testid": "plate", class: "glass-floating rounded-card p-4", style: "height:100%" }, "A figure"),
                            "fullscreen-chrome": ({ collapse }: { collapse: () => void }) =>
                                h("div", { "data-testid": "headrow", style: "height:48px;display:flex;align-items:center;padding-inline:16px" }, [
                                    h("button", { type: "button", "data-testid": "head", onClick: collapse }, "Close"),
                                ]),
                        },
                    ),
                );
        case "expandable-media":
            // glass's own collapse button over content sized by itself: an image, then two
            // paragraphs with margins.
            return () =>
                h(
                    "div",
                    { style: "width:360px;height:220px" },
                    h(
                        ExpandableContainer,
                        { "data-testid": "surface" },
                        {
                            default: () => [
                                h("img", {
                                    "data-testid": "media",
                                    alt: "",
                                    src:
                                        "data:image/svg+xml," +
                                        encodeURIComponent(
                                            '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="teal"/></svg>',
                                        ),
                                }),
                                h("p", { "data-testid": "first", style: "margin:24px 0" }, "A paragraph with a margin."),
                                h("p", { "data-testid": "second", style: "margin:24px 0" }, "A second one."),
                            ],
                        },
                    ),
                );
    }
}

export function mount(kind: Kind, dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    const style = document.createElement("style");
    style.textContent = "@keyframes fixture-spin { to { rotate: 1turn } }";
    document.head.append(style);
    const host = document.createElement("div");
    document.body.append(host);
    const render = part(kind);
    createApp({
        render: () =>
            h("main", { style: "position:relative" }, [
                h("div", { style: "position:absolute;top:96px;left:120px;z-index:1" }, render()),
                words(),
            ]),
    }).mount(host);
}
