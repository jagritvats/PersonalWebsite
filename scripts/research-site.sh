#!/usr/bin/env bash
# Assembles _research/, the root of research.jagritvats.com, with the full research archive
# (RESEARCH_SITE=1 includes mathematics, LLM agent memory, and Gaia DR4 pre-registrations).
# Builds into a temporary directory so _site/ (the main jagritvats.com build) stays engineering-only.
# Run directly after `npm run build`, or run `npm run build:research`: that is the build command of
# the jagritvats-research Cloudflare Pages project, whose output directory is _research.
set -euo pipefail
cd "$(dirname "$0")/.."

tmp="_research_build"
trap 'rm -rf "$tmp"' EXIT
rm -rf "$tmp"
RESEARCH_SITE=1 npx eleventy --output="$tmp"

[ -f "$tmp/research/index.html" ] || { echo "Eleventy research build failed: $tmp/research/ is missing" >&2; exit 1; }

rm -rf _research
mkdir -p _research
cp -R "$tmp/research/." _research/
cp -R "$tmp/fonts" _research/
cp "$tmp/style.css" "$tmp/research.css" "$tmp/writing.css" "$tmp/script.js" _research/
cp "$tmp/favicon.ico" "$tmp/favicon.svg" "$tmp/favicon-48x48.png" "$tmp/favicon-96x96.png" \
	"$tmp/icon-192.png" "$tmp/icon-512.png" "$tmp/icon-maskable-512.png" "$tmp/apple-touch-icon.png" \
	"$tmp/site.webmanifest" _research/
echo "Assembled _research/ ($(find _research -type f | wc -l | tr -d ' ') files)"
