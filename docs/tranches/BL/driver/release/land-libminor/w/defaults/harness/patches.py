"""Writes cure.patch over the tag, and rows/*.patch, one a row, stacked in this order."""
import subprocess, fnmatch, os
F='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults'; T=F+'/trees/w'
git=lambda *a,**k: subprocess.run(['git','-C',T,*a],capture_output=True,text=True,check=True,**k).stdout
files=git('diff','--name-only','base','master').split()
R=[('01-weight',['DESIGN.md','src/styles/typography/*','src/styles/tokens/sizing-config.css','src/components/_shared/disclosure/disclosure.css','src/components/alert/AlertTitle.vue','src/components/toast/ToastTitle.vue','src/styles/glass/overlay-plate.css','src/components/select/SelectLabel.vue','src/components/card/styles.css','src/components/button/styles.css','src/components/data-table/styles.css','src/components/avatar/styles.css','src/components/badge/index.ts','src/components/metric/styles.css','src/components/configurator/styles.css']),
('02-status-tone',['src/components/status-dot/*','tests/styles/mark-register.test.ts']),
('03-enter',['src/styles/glass/liquid-enter.css','src/styles/animations.css','src/styles/tokens/scroll-tokens.css','src/styles/transitions.css']),
('04-route',['src/styles/view-transition.css','src/styles/tokens/motion-registers.css','src/composables/motion/route/*','tests/composables/useRouteTransition.test.ts','tests/styles/route-motion.test.ts']),
('05-landing',['src/composables/motion/spring/landing.ts','src/composables/motion/morph/useDragMorph.ts','src/components/sortable-list/motion.ts','src/components/sheet/detents/use.ts','tests/composables/motion/landing.test.ts','tests/composables/motion/hard-throws.test.ts']),
('06-easing-picker',['src/components/easing/*','tests/components/easing.contract.test.ts']),
('07-toggle-group-ink',['src/components/toggle-group/styles.css']),
('09-budgets',['tests/styles/gradient-fills.test.ts','tests/styles/radius-budget.browser.test.ts']),
('08-engagement',['*'])]
seen=set(); os.makedirs(F+'/rows',exist_ok=True)
own={}
for f in files:
    own[f]=next(n for n,g in R if any(fnmatch.fnmatch(f,p) for p in g))
for n,_ in R:
    fs=[f for f in files if own[f]==n]; open(f'{F}/rows/{n}.patch','w').write(git('diff','base','master','--',*fs)); print(n,len(fs))
    if n=='08-engagement': print('  '+'\n  '.join(fs))
open(F+'/cure.patch','w').write(git('diff','base','master'))
