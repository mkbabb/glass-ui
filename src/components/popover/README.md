# Popover

`Popover`, `PopoverTrigger` and `PopoverContent` at `@mkbabb/glass-ui/popover`. One sealed
root whose `trigger` picks the arm: `"click"` (default) is a command popover (reka's
Popover, `role="dialog"`, `modal` optional); `"hover"` is a preview on a fine pointer
(reka's HoverCard, `role="group"`, name it with `aria-label`) and a press-to-open popover
on a coarse pointer, closed by a press outside.

```vue
<Popover trigger="hover">
    <PopoverTrigger as-child><button class="figure">743.6 Gbps</button></PopoverTrigger>
    <PopoverContent aria-label="About this number">
        Total contracted bandwidth, all units. Source: E-Rate FRN line items.
        <a href="#rows">Open the rows</a>
    </PopoverContent>
</Popover>
```

## The hover arm is the note surface

Atlas uses `trigger="hover"` for the note on a number, a legend entry and an axis title.
The arm carries:

- **Motion.** The content enters from its anchor edge (`transform-origin` at the anchor)
  on the `present` clock (response 0.22, damping 1.0), scale 0.96 to 1 with opacity, and
  leaves by opacity with scale 0.98 in 120 ms. Reduced motion is opacity alone. The
  panel register's rebound and blur do not apply.
- **Pointer travel.** The content stays open while the pointer moves from the trigger
  into it, and while the pointer or focus is inside it.
- **Keyboard.** Focus on the trigger opens the note after `openDelay`. With it open, Tab
  enters the note's first control (a link inside is reachable); Tab past the last
  control goes on to what follows the trigger in the page; Shift+Tab before the first
  returns to the trigger. Escape closes the note and returns focus to the trigger.
- **Touch.** A coarse pointer opens the note by a press and closes it by a press
  outside; Escape closes it and returns focus to the trigger.
