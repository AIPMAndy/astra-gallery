#!/bin/sh
# Optional. Use only where the full history of HEAD is public.
set -eu
cd "$(dirname "$0")/.."
test -f dist/source.zip
out=$PWD/dist/git/awesome-gpt-6.3-astra
mkdir -p "$out/info" "$out/objects"
# Export Git objects and read-only discovery files, never local config or hooks.
head=$(git rev-parse HEAD)
printf '%s\n' "$head" | git pack-objects --stdout --revs |
  GIT_OBJECT_DIRECTORY="$out/objects" git unpack-objects -q
printf 'ref: refs/heads/main\n' > "$out/HEAD"
printf '%s\trefs/heads/main\n' "$head" > "$out/info/refs"
printf '%s\n' '<!doctype html><html lang="en"><meta charset="utf-8"><title>Astra Gallery · Git</title><meta http-equiv="refresh" content="0; url=../../#about"><a href="../../#about">Astra Gallery · Source code</a></html>' > "$out/index.html"
