#!/bin/bash
cd "$(dirname "$0")"
node attack3.mjs webkit --build=cure > attack3-cure-webkit.txt 2>&1
node attack3.mjs webkit --build=base1 > attack3-base1-webkit.txt 2>&1
echo done > wk.done
