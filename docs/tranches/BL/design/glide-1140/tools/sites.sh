#!/usr/bin/env bash
# sites.sh: the sites' slider writers, read-only (git log, git grep, git show) at the refs the
# SITES table names. Writes nothing outside stdout.
set -uo pipefail
P=/Users/mkbabb/Programming
row() { # repo ref pathspec...
    local d="$1" ref="$2"; shift 2
    echo "== $d $ref $(git -C "$d" log -1 --format='%h %cd' --date=iso "$ref" 2>/dev/null)"
    git -C "$d" grep -n -E '"@mkbabb/glass-ui"' "$ref" -- 'package.json' 'web/package.json' 'frontend/package.json' 'dashboards/package.json' 2>/dev/null | head -2
    git -C "$d" grep -n -E '<Slider\b|glass-ui/slider|h\(Slider' "$ref" -- "$@" 2>/dev/null | grep -v -E 'docs/|\.md:|test' | head -20
}
row $P/keyframes.js origin/master '*.vue' '*.ts'
row $P/fourier-analysis origin/master '*.vue' '*.ts'
row $P/value.js origin/master '*.vue' '*.ts'
row $P/daraksha origin/master '*.vue' '*.ts'
row $P/atlas u/o95-c-atlas 'src/*'
row $P/atlas u/lv-atlas 'src/*'
row $P/atlas origin/master 'src/*'
row $P/sci-report origin/master 'dashboards/*'
row $P/sci-report u/o95-c-sci 'dashboards/*'
row $P/hassio-config hassos/master 'frontend/src/*'
row $P/hassio-config origin/master '*.vue' '*.ts'
row $P/gaggle origin/master '*.vue' '*.ts'
row $P/gaggle origin/site-redesign '*.vue' '*.ts'
echo "== the writers"
git -C $P/keyframes.js show origin/master:demo/components/instrument/transport/TransportScrub.vue | sed -n '17p;50p;63,77p'
git -C $P/fourier-analysis show origin/master:web/src/components/shared/FourierTimeline.vue | sed -n '107,115p'
git -C $P/value.js show origin/master:demo/picker/controls/ComponentSliders/ComponentSliders.vue | sed -n '70p;140,150p'
git -C $P/daraksha show origin/master:src/shell/scrub.ts | sed -n '8,18p'
git -C $P/atlas show u/o95-c-atlas:src/filter/ui/RangeFacet.vue | sed -n '40,45p'
git -C $P/sci-report show u/o95-c-sci:dashboards/eddiediff/tool/docks/LevelSlider.vue | sed -n '20p;66p;87p;185,200p'
git -C $P/hassio-config show hassos/master:frontend/src/tiles/rails.ts | sed -n '176p;201p'
