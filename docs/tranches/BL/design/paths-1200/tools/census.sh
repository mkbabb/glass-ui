#!/bin/bash
# Every line of a site's newest ref that names a glass sheet, its fonts, its dist, the sidebar entry or tw-animate.
P="$HOME/Programming"; RE='glass-ui/styles|glass-ui/dist|glass-ui/fonts|glass-ui/sidebar|tw-animate|Plus Jakarta Sans Fallback|component-styles|glass-ui/README|@source'
g() { local r="$1" ref="$2"; shift 2; [ -d "$P/$r" ] || { echo "== $r missing"; return; }; echo "== $r $ref $(git -C "$P/$r" log -1 --format='%h %cd' --date=format:'%m-%d %H:%M' "$ref" 2>&1 | head -1)"; git -C "$P/$r" grep -nE "$RE" "$ref" -- '*.css' '*.ts' '*.vue' '*.html' '*.mjs' '*.js' 'package.json' '*/package.json' "$@" ':!docs' ':!*/docs/*' ':!*.min.*' 2>/dev/null | sed "s#^$ref:##" | cut -c1-230; }
newest() { git -C "$P/$1" for-each-ref --sort=-committerdate --count=6 --format='%(refname:short) %(objectname:short) %(committerdate:format:%m-%d %H:%M)' refs/heads refs/remotes; }
if [ "$1" = newest ]; then for r in atlas sci-report value.js keyframes.js fourier-analysis daraksha gaggle hassio-config slides wedding speedtest parkway; do echo "== $r"; newest $r; done; exit; fi
g atlas u/o95-r12-atlas ':!node_modules'
g sci-report u/o95-r12-sci; g sci-report u/school-grades-sci
g value.js origin/master; g value.js val-431
g keyframes.js origin/master; g keyframes.js kf662
g fourier-analysis origin/master; g fourier-analysis f62g
g daraksha origin/master
g gaggle site-r-w6; g gaggle tranche-c
g hassio-config master ':!tests'
g slides npig; g wedding notes-1223; g wedding refine; g speedtest glass-10.1; g parkway npig/v3
echo "== gregg working tree"; (cd "$P/gregg" && git grep --no-index -nE "$RE" -- src index.html vite.config.ts package.json | cut -c1-230)
