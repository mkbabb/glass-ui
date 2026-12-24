#!/bin/bash
# g.sh <git args>: git in trees/tree alone, with a neutral author.
set -e
T=$(cd "$(dirname "$0")/../trees/tree" && pwd); [ -d "$T/.git" ]
git -C "$T" -c user.name=x -c user.email=x@x "$@"
