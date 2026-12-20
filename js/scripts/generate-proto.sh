#!/usr/bin/env bash
# Regenerates src/generated from ../proto with the ts-proto that package.json
# pins. Needs protoc on PATH and `npm install` first; run it as
# `npm run generate` (on Windows: `PLUGIN_EXT=.cmd npm run generate`).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
PROTO_DIR="$(cd "$ROOT/../proto" && pwd)"
OUT_DIR="$ROOT/src/generated"

mkdir -p "$OUT_DIR"

protoc \
  --plugin="protoc-gen-ts_proto=$ROOT/node_modules/.bin/protoc-gen-ts_proto${PLUGIN_EXT:-}" \
  --ts_proto_out="$OUT_DIR" \
  --ts_proto_opt=outputServices=grpc-js \
  --ts_proto_opt=esModuleInterop=true \
  --ts_proto_opt=forceLong=bigint \
  --ts_proto_opt=useDate=false \
  --ts_proto_opt=useExactTypes=false \
  --proto_path="$PROTO_DIR" \
  "$PROTO_DIR/gql_types.proto" \
  "$PROTO_DIR/gql_service.proto"

echo "Generated TypeScript stubs in $OUT_DIR"
