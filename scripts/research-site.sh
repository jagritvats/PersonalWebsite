#!/usr/bin/env bash
# Assembles _research/, the root of research.jagritvats.com, from the Eleventy build in _site/.
# The research page is built at /research/ like any other page; on the subdomain it becomes the
# root, next to copies of the shared assets it links from "/" (CSS, JS, fonts, icons).
# Run after `npm run build`, or run `npm run build:research` for both: that is the build command of
# the jagritvats-research Cloudflare Pages project, whose output directory is _research.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -f _site/research/index.html ] || { echo "Run npm run build first: _site/research/ is missing" >&2; exit 1; }

rm -rf _research
mkdir -p _research
cp -R _site/research/. _research/
cp -R _site/fonts _research/
cp _site/style.css _site/research.css _site/writing.css _site/script.js _research/
cp _site/favicon.ico _site/favicon.svg _site/favicon-48x48.png _site/favicon-96x96.png \
	_site/icon-192.png _site/icon-512.png _site/icon-maskable-512.png _site/apple-touch-icon.png \
	_site/site.webmanifest _research/
echo "Assembled _research/ ($(find _research -type f | wc -l | tr -d ' ') files)"
