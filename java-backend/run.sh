#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BUILD_DIR="$SCRIPT_DIR/build"

mkdir -p "$BUILD_DIR"
find "$BUILD_DIR" -type f -delete

pushd "$SCRIPT_DIR" > /dev/null
javac -d "$BUILD_DIR" $(find src -name "*.java" -print)
popd > /dev/null

java -cp "$BUILD_DIR" com.bookesh.backend.App
