#!/bin/bash
cd "$(dirname "$0")"; F="type|into view|text ·|select"
node attack7.mjs webkit --build=cure "--only=$F" > attack7-cure-webkit.txt 2>&1
node attack7.mjs webkit --build=base1 "--only=$F" > attack7-base1-webkit.txt 2>&1
node attack8.mjs webkit --build=cure > attack8-cure-webkit.txt 2>&1; node attack8.mjs webkit --build=base1 > attack8-base1-webkit.txt 2>&1
