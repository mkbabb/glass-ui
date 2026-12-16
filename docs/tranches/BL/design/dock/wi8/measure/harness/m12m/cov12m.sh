#!/usr/bin/env bash
# cov12m.sh: MEASURE-12 part M, m12/cov12.sh on the twelfth tip, its outputs as logs/m12m-cov-*. cov12.sh units | tour | map | clean: MEASURE-12 part H.4, the resume (RU-268 (c) as amended M10), the coverage table.
#   units  the 45 dock unit files (tests/components/custom/dock, the browser files aside) under Vitest in the current
#          tree, forks pool, two workers, with NODE_V8_COVERAGE (raw V8 coverage per process, written at its exit) and
#          --enable-source-maps (each transformed module's map kept in the file's source-map-cache). Run INSIDE a guarded
#          run. Raw coverage in .m10-tip/m12-cov/unit (regenerable; removed by `clean`).
#   tour   m12/covtour12.mjs on the measure page's build (dist-tip, source maps), Chromium, inside a guarded browser run.
#   map    m12/covmap12.mjs: the table, logs/m12-cov-table.{txt,json}.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
case "$1" in
  units)
    rm -rf "${T:?}/m12-cov/unit" "${T:?}/m12-cov/fscache"; mkdir -p "$T/m12-cov/unit"
    # Vitest ends its fork workers by a signal, so Node never writes their coverage at exit; a setup file takes it
    # after each file (v8.takeCoverage writes it to NODE_V8_COVERAGE and resets the counts). The config and the setup
    # file are written into the tree's m12-cov (regenerable), the tree's own config merged in unchanged. Node keeps no
    # source map for code Vitest evaluates through `vm`, and Vitest 4's VITEST_DEBUG_DUMP writes only its metadata, so
    # Vitest's own module cache (`experimental.fsModuleCache`, its path in m12-cov) keeps each module's code as the
    # worker ran it, its inline map included, and the mapper reads it from there.
    printf '%s\n' 'import { afterAll } from "vitest";' 'import v8 from "node:v8";' 'afterAll(() => { v8.takeCoverage(); });' > "$T/m12-cov/take.ts"
    printf '%s\n' 'import { mergeConfig } from "vitest/config";' 'import base from "../vitest.config";' 'export default mergeConfig(base, { test: { setupFiles: ["./m12-cov/take.ts"], experimental: { fsModuleCache: true, fsModuleCachePath: "./m12-cov/fscache" } } });' > "$T/m12-cov/vitest.cov.config.ts"
    (cd "$T" && NODE_V8_COVERAGE="$T/m12-cov/unit" NODE_OPTIONS="--enable-source-maps" node node_modules/vitest/vitest.mjs run tests/components/custom/dock --config m12-cov/vitest.cov.config.ts --pool=forks --maxWorkers=2 --reporter=dot) > "$L/m12m-cov-units.txt" 2>&1
    echo "units rc=$? files $(ls "$T/m12-cov/unit" | wc -l)";;
  tour)
    mkdir -p "$T/m12-cov"; bash "$H/m12/serve12.sh" "$T" dist-tip 5615 -- node m12/covtour12.mjs 5615 "$T/m12-cov/tour.json" "$L/m12-cov-selectors.json" > "$L/m12m-cov-tour.txt" 2>&1; echo "tour rc=$?";;
  map)
    COV_CACHE="$T/m12-cov/fscache" node "$H/m12/covmap12.mjs" map "$T" "$T/m12-cov/unit" "$T/m12-cov/tour.json" "$T/dist-tip" "$L/m12-cov-selectors.json" "$L/m12m-cov-table";;
  clean) rm -rf "${T:?}/m12-cov" && echo "$(date '+%F %T') removed $T/m12-cov (RU-268 (c) mapped)" >> "$L/m12-disk.log";;
esac
