import re
S='''accordion/AccordionTrigger RekaAccordionTrigger disclosed
alert/Alert div static
aurora/Aurora div ambient
avatar/Avatar AvatarRoot static
badge/Badge div static
blob/Blob div ambient
button/Button Primitive pressed
card/Card Surface card
carousel/Carousel div dragged
checkbox/Checkbox CheckboxRoot chosen
chip/Chip Toggle chosen
chip/Chip button pressed
chip/Chip span static
collapsible/CollapsibleTrigger RekaCollapsibleTrigger disclosed
command/Command RekaComboboxRoot field
command/CommandItem RekaComboboxItem pressed
configurator/Configurator component static
configurator/ConfiguratorLayer button disclosed
constellation/Constellation div ambient
constellation/StillConstellation svg static
dark-mode-toggle/DarkModeToggle button chosen
data-table/DataTable div static
deck/DeckStage div dragged
dialog/DialogContent RekaDialogContent presented
_shared/feedback/DotRing span static
easing/EasingPicker div static
expandable-container/ExpandableContainer div disclosed
fading-scroll/FadingScroll div static
fourier-field/FourierField div ambient
handmark/HandMark span static
infinite-scroll/InfiniteScroll div static
input/Input input field
label/Label RekaLabel static
labeled-field/LabeledField div static
menu/DropdownMenuTrigger component disclosed
menu/DropdownMenuItem component pressed
menu/DropdownMenuCheckboxItem component chosen
menu/DropdownMenuRadioItem component chosen
menu/DropdownMenuSubTrigger component disclosed
metric/Metric span static
music-staff/MusicStaff figure static
number-field/NumberField NumberFieldRoot held
pager-dots/PagerDots div static
pager-dots/PagerDots button chosen
popover/PopoverTrigger RekaHoverCardTrigger disclosed
popover/PopoverTrigger RekaPopoverTrigger disclosed
popover/PopoverContent component presented
progress/Progress ProgressRoot static
radio-group/RadioGroupItem RadioGroupItem chosen
scroll-progress-rim/ScrollProgressRim div static
select/SelectTrigger RekaSelectTrigger disclosed
select/SelectItem RekaSelectItem chosen
separator/Separator div static
separator/Separator RekaSeparator static
sheet/SheetContent RekaDialogContent presented
skeleton/Skeleton div static
slider/Slider SliderRoot held
sortable-list/SortableList ul dragged
status-dot/StatusDot span static
surface/Surface Primitive static
switch/Switch SwitchRoot chosen
table/Table div static
tabs/SegmentedTabs button chosen
text-mark/TextMark component static
textarea/Textarea textarea field
timeline/Timeline div static
timeline/Timeline button pressed
toast/Toast ToastRoot presented
toast/ToastAction RekaToastAction pressed
toast/ToastClose RekaToastClose pressed
toggle-group/ToggleGroupItem button chosen
tooltip/TooltipContent RekaTooltipContent presented
typewriter/TypewriterText span static'''
PRESS='''accordion/Accordion button/Button checkbox/Checkbox chip/Chip collapsible/Collapsible command/Command configurator/ConfiguratorLayer
dark-mode-toggle/DarkModeToggle menu/DropdownMenu menu/ContextMenu pager-dots/PagerDots popover/Popover radio-group/RadioGroup select/Select
switch/Switch tabs/SegmentedTabs timeline/Timeline toast/Toaster toggle-group/ToggleGroup'''.split()
miss=[]
def tmpl(s):
    m=re.search(r'^<template>',s,re.M); return m.end() if m else -1
for l in S.split('\n'):
    f,tag,c=l.split(); p=f'src/components/{f}.vue'; s=open(p).read(); i=tmpl(s); body=s[i:]
    # comments keep their text; look only outside them
    masked=re.sub(r'<!--.*?-->',lambda m:' '*len(m.group()),body,flags=re.S)
    m=re.search(r'<'+tag+r'(?=[\s>/])(?!\s*\n?\s*data-engagement)',masked)
    if i<0 or not m: miss.append(l); continue
    a=i+m.end(); ind=re.match(r'\n(\s*)',s[a:]);
    val=''':data-engagement="selectable ? 'chosen' : 'static'"''' if c=='card' else f'data-engagement="{c}"'
    s=s[:a]+(ind.group(0) if ind else ' ')+val+s[a:]; open(p,'w').write(s)
for f in PRESS:
    p=f'src/components/{f}.vue'; s=open(p).read(); m=re.search(r'<script setup[^>]*>\n',s); e=s.index('</script>',m.end()); body=s[m.end():e]
    im=[x for x in re.finditer(r'^import [^;]*;\n',body,re.M|re.S)]
    if not im: miss.append('press '+f); continue
    k=im[-1].end(); body=body[:k]+'import { installPress } from "../../composables/motion/engage/engageMarks";\n'+body[k:].rstrip('\n')+'\n\ninstallPress();\n'
    open(p,'w').write(s[:m.end()]+body+s[e:])
print('MISSED',miss)
