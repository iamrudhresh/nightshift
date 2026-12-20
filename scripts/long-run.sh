#!/usr/bin/env bash
# Starts the unattended six-hour collection. Do not type into this session while it runs.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p runs
echo "{\"at\":\"$(date -u +%FT%TZ)\",\"event\":\"long-run-start\",\"detail\":{\"host\":\"$(hostname)\"}}" >> runs/collection.jsonl
WATCH_HOURS=${WATCH_HOURS:-6.5} exec npm run watch
