#!/bin/sh
# Copy the canonical neon.js into every 0xdark mod (mods can't import from each other).
cd "$(dirname "$0")/.." || exit 1
for d in 0xdark-*/; do [ "$d" = "0xdark-agents/" ] || cp 0xdark-agents/neon.js "$d"; done
echo "synced neon.js into: $(ls -d 0xdark-*/ | tr '\n' ' ')"
