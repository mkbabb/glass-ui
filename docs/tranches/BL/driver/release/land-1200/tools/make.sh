#!/bin/bash
# make.sh <label> [steps]: the library build, the types, the package check and the demo build of trees/t, each logged in readings/<label>-*.log.
source "$(dirname "$0")/env.sh"
n=$1; shift; mkdir -p "$L/readings"; cd "$T"; [ "$(pwd)" = "$T" ]
run() { local k=$1; shift; local s=$(date +%H:%M:%S); if "$GD" $([ "$k" = unit ] || echo --light) --timeout 30 -- "$@" > "$L/readings/$n-$k.log" 2>&1; then echo "$s $k ok"; else echo "$s $k FAILED"; tail -${TAILN:-25} "$L/readings/$n-$k.log" | cut -c1-600; fi; }
for k in ${@:-build types package demo}; do case $k in
  build) run build npx vite build ;;
  types) run types npm run -s typecheck ;;
  package) run package npm run -s verify:package ;;
  payload) run payload npm run -s payload ;;
  demo) run demo npx vite build --config demo/vite.demo-dist.config.ts ;;
  unit) run unit npx vitest run --maxWorkers=2 --reporter=dot ;;
esac; done
