#!/usr/bin/env bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
# Build the API for local air/dev (no CGO / tesseract).
set -euo pipefail

cd "$(dirname "$0")/.."

OUT="${1:-./tmp/server}"
mkdir -p "$(dirname "$OUT")"

CGO_ENABLED=0 go build -o "$OUT" ./cmd/server
echo "built $OUT"
