#!/bin/sh
# Renders the link-preview card and raster icons from the HTML templates in
# this folder into public/. Needs Google Chrome (headless); the JPEG and ICO
# conversions use macOS `sips`. Run with: npm run og-image
set -eu

DIR="$(cd "$(dirname "$0")" && pwd)"
PUBLIC="$(cd "$DIR/../../public" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [ ! -x "$CHROME" ]; then
  echo "Google Chrome not found at: $CHROME (set CHROME=/path/to/chrome)" >&2
  exit 1
fi

# shot <url> <width> <height> <out.png> [extra Chrome flags...]
# A throwaway profile keeps this separate from your normal Chrome session.
shot() {
  url="$1" w="$2" h="$3" out="$4"
  shift 4
  "$CHROME" --headless --disable-gpu --hide-scrollbars \
    --force-device-scale-factor=1 --window-size="$w,$h" \
    --user-data-dir="$TMP/profile" --virtual-time-budget=10000 \
    "$@" --screenshot="$out" "$url" >/dev/null 2>&1
  [ -s "$out" ] || { echo "Render failed: $url" >&2; exit 1; }
}

# 1200×630 card. JPEG keeps it well under the ~300 KB some apps (WhatsApp) accept.
shot "file://$DIR/card.html" 1200 630 "$TMP/card.png"
sips -s format jpeg -s formatOptions 90 "$TMP/card.png" --out "$PUBLIC/og-image.jpg" >/dev/null

# Icons render at 600×600 and are scaled down: headless Chrome won't make a
# window narrower than ~500px, so rendering at the final size crops it.

# 180×180 Apple touch icon (also used by iMessage and some link unfurls).
shot "file://$DIR/icon.html?shape=square" 600 600 "$TMP/icon-square.png"
sips -Z 180 "$TMP/icon-square.png" --out "$PUBLIC/apple-touch-icon.png" >/dev/null

# 32×32 favicon.ico for apps and crawlers that don't read SVG icons.
shot "file://$DIR/icon.html?shape=rounded" 600 600 "$TMP/icon-rounded.png" --default-background-color=00000000
sips -Z 32 -s format ico "$TMP/icon-rounded.png" --out "$PUBLIC/favicon.ico" >/dev/null

echo "Wrote public/og-image.jpg, public/apple-touch-icon.png, public/favicon.ico"
