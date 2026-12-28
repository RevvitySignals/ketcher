#!/bin/bash
# Builds the patched indigo-ketcher package (charged radical rendering fix) on Linux/WSL
# with the same toolchain Indigo's own CI uses (emscripten/emsdk 5.0.7).
# Prerequisites: git, python3 with `pip install cmake ninja` (or system cmake + ninja).
# Usage: ./build-indigo-ketcher.sh [workdir]   (default: $HOME/indigo-ketcher-build)
set -euo pipefail

INDIGO_TAG=indigo-1.49.0
EMSDK_VERSION=5.0.7
WORKDIR="${1:-$HOME/indigo-ketcher-build}"
PATCH="$(cd "$(dirname "$0")" && pwd)/indigo-ketcher.patch"
OUT="$(cd "$(dirname "$0")/.." && pwd)/packages/indigo-ketcher-local"

mkdir -p "$WORKDIR"
cd "$WORKDIR"

[ -d emsdk ] || git clone https://github.com/emscripten-core/emsdk.git
./emsdk/emsdk install "$EMSDK_VERSION"
./emsdk/emsdk activate "$EMSDK_VERSION"
# shellcheck disable=SC1091
source ./emsdk/emsdk_env.sh

rm -rf Indigo
git clone --depth 1 --branch "$INDIGO_TAG" https://github.com/epam/Indigo.git
cd Indigo
git apply "$PATCH"

mkdir build && cd build
emcmake cmake .. -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build . --config Release --target indigo-ketcher-package

mkdir -p "$OUT"
tar -xzf ../dist/indigo-ketcher-*.tgz --strip-components=1 -C "$OUT"
echo "indigo-ketcher package unpacked to $OUT"
