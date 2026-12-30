#!/bin/bash
# The WebKit crops of the three builds, in one hold of the machine-wide lock.
cd "$(dirname "$0")"
export ENGINE=webkit
for x in 5613:wk-v1141 5611:wk-v12 5612:wk-wi8; do node cap.mjs "${x%:*}" "${x#*:}" canvas-tools,nav; done
