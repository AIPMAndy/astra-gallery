#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node scripts/build.mjs --check
node --check assets/app.js
node --check assets/studio.js
node --check assets/projection.js
git diff --quiet HEAD -- || { echo "Commit project changes before packaging." >&2; exit 1; }
if [ -d dist ] && [ -n "$(ls -A dist)" ]; then
  echo "Move the old dist directory before packaging a new version." >&2
  exit 1
fi
mkdir -p dist
# Only include the files that make up the gallery, even in a larger checkout.
git archive --format=zip --prefix=awesome-gpt-6.3-astra/ -o dist/source.zip HEAD -- \
  .gitignore .nojekyll .github/ISSUE_TEMPLATE LICENSE README.md \
  SOURCES.md CONTRIBUTING.md CATALOG.md EXERCISES.md RESOURCES.md assets data scripts index.html index.md en prints sitemap.xml robots.txt AGENTS.md llms.txt llms-full.txt .well-known
git archive HEAD -- index.html index.md en prints robots.txt sitemap.xml assets data CATALOG.md EXERCISES.md RESOURCES.md README.md LICENSE SOURCES.md CONTRIBUTING.md AGENTS.md llms.txt llms-full.txt .well-known .nojekyll | tar -xf - -C dist
