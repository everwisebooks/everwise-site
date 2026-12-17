#!/bin/bash
# Double-click to preview the EverWise website on a Mac.
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo ""
  echo "  Node.js is not installed. Install the LTS version from https://nodejs.org and try again."
  read -n 1 -s -r -p "  Press any key to close..."
  exit 1
fi
if [ ! -d node_modules ]; then
  echo ""
  echo "  First-time setup: installing the EverWise website. This takes a few minutes..."
  npm install || { read -n 1 -s -r -p "  Setup failed. Press any key to close..."; exit 1; }
fi
echo ""
echo "  Starting the EverWise website. Your browser will open at http://localhost:8000"
echo "  Edits you save to books, blog posts or pages show up automatically."
echo "  Close this window to stop the site."
echo ""
GATSBY_TELEMETRY_DISABLED=1 npx gatsby develop --open
