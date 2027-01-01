# Accordion

`@mkbabb/glass-ui/accordion` (also on the package root): a stack of sections, each opened
by its trigger.

- `Accordion` takes `type`: `"single"` keeps one section open (`collapsible` lets it
  close), `"multiple"` any number. `v-model` holds the open value, or the open values.
- Each `AccordionItem` has a `value` and holds an `AccordionTrigger` and an
  `AccordionContent`.
- What a closed item holds leaves the page. Give `:unmount-on-hide="false"`, on the
  `Accordion` or on one `AccordionItem`, and it stays, hidden: the browser's find, a link to
  an `id` inside it and a text fragment then open the item through `v-model`, a form counts
  the fields in it, and the arrow keys, Home and End go from header to header past whatever
  the items hold. A disabled item, and one inside a menu or a Command's list, leaves the
  page either way.
- The types `AccordionProps`, `AccordionEmits`, `AccordionSlotProps`, `AccordionValue`,
  `AccordionItemProps`, `AccordionTriggerProps` and `AccordionContentProps` come from the
  same door.
