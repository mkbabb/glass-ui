#!/bin/bash
# Reads every site at its newest ref for the names this minor touches. One file a question.
set -e
OUT=$(cd "$(dirname "$0")/../readings/sites" && pwd)
cd ~/Programming
S="atlas:u/o95-r12-atlas sci-report:u/school-grades-sci sci-report:u/o95-r12-sci value.js:origin/master value.js:val-431 keyframes.js:origin/master keyframes.js:kf662 fourier-analysis:origin/master fourier-analysis:f62g daraksha:origin/master gaggle:tranche-c gaggle:site-r-w6 hassio-config:master slides:npig wedding:notes-1223 wedding:refine speedtest:glass-10.1 parkway:npig/v3"
q(){
  : > "$OUT/$1.txt"
  for s in $S; do r=${s%%:*}; b=${s#*:}
    echo "== $s $(git -C $r log -1 --format='%h %ci' $b)" >> "$OUT/$1.txt"
    git -C $r grep -nP "$2" $b -- '*.vue' '*.ts' '*.tsx' '*.css' ':!*/dist/*' ':!*node_modules*' ':!*.d.ts' ':!*docs/*' ':!*bench/*' 2>/dev/null | cut -c1-220 >> "$OUT/$1.txt" || true
  done
  echo "== gregg (working tree)" >> "$OUT/$1.txt"
  (cd gregg && git grep --no-index -nP "$2" -- '*.vue' '*.ts' '*.css' ':!.shots' 2>/dev/null | grep -v node_modules | cut -c1-220 >> "$OUT/$1.txt") || true
}
q disclosure '<(Accordion|AccordionItem|AccordionContent|Collapsible|CollapsibleContent|ConfiguratorLayer)\b'
q forms '<form\b|<fieldset\b|type="reset"|addEventListener\(.reset'
q fields '<(Checkbox|Switch|RadioGroup|NumberField|Select|Slider|Input|Textarea|LabeledInput|LabeledSwitch|LabeledSlider)\b[^>]*(name=|required)'
q titles 'document\.title *='
q transitions 'startViewTransition\(|routeTransition\(|\.transitioned\b|viewTransition\b'
q contextmenu '<ContextMenu\b|F10|@contextmenu'
q typewriter 'tw-(accessible|reserve|visual|tail|cursor|root)|<TypewriterText'
q caption '(type-caption-floor|type-caption|dropdown-text-secondary|control-text-sm) *:'
q toasts '<Toaster\b|useToast\('
q pager '<(CarouselPager|PagerDots)\b'
q slider-target 'slider-touch-target|slider-target-floor|slider-thumb::after'
q select-trigger 'select-trigger|<SelectTrigger\b'
q slider-label '\[role=.?slider|glass-slider\[aria|data-slot=.?slider'
q table '<(TableHead|TableCaption)\b'
q announcers '<(DeckStage|Carousel|PagerDots|CarouselPager)\b'
q select-height 'control-h-md *:|SelectTrigger[^>]*\b(h|min-h|size)-'
