"""Home Assistant's copy on the base: its route check prints the @source block for a new glass release; this puts it in the sheet, as the site does. python3 ha-base.py"""
import os, re
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = F + '/../upkeep-minor/trees/site/hassio-master/frontend/src/core/sheet.css'
said = sorted(set(re.findall(r'^@source "[^"]+/glass-ui/dist/[^"]+";$', open(F + '/readings/sites-base/hassio-master-build.log').read(), re.M)))
t = open(S).read(); own = re.findall(r'^@source "[^"]+/glass-ui/dist/[^"]+";\n', t, re.M); assert said and own
i = t.index(own[0]); t = t.replace(own[0], '\0', 1)
for l in own[1:]: t = t.replace(l, '', 1)
open(S, 'w').write(t.replace('\0', '\n'.join(said) + '\n')); print(len(own), 'lines out,', len(said), 'in')
