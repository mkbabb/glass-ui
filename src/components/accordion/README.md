# Accordion

`@mkbabb/glass-ui/accordion` (also on the package root): a stack of sections, each opened
by its trigger.

- `Accordion` takes `type`: `"single"` keeps one section open (`collapsible` lets it
  close), `"multiple"` any number. `v-model` holds the open value, or the open values.
- Each `AccordionItem` has a `value` and holds an `AccordionTrigger` and an
  `AccordionContent`.
- The types `AccordionProps`, `AccordionEmits`, `AccordionSlotProps`, `AccordionValue`,
  `AccordionItemProps`, `AccordionTriggerProps` and `AccordionContentProps` come from the
  same door.
