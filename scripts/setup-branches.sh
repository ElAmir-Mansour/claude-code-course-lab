#!/usr/bin/env bash
# Pre-creates the -start branches that begin identical to main.
set -e
for n in 02 03 04 05 06; do
  git branch -f "module-${n}-start" main
done
echo "created module-02..06-start (== main). Later branches snapshot during recording — see BRANCHES.md."
