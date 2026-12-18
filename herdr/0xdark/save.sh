#!/bin/sh
# Copy the live 0xdark Herdr setup into this package, applying the packaging rules.
# Reads $HERDR_APP_HOME (default ~/.config/herdr-app) and never writes to it; writes only here.
# Review the result with `git diff`, update RECIPE.md if the behavior changed, then commit.
set -eu

SRC=${HERDR_APP_HOME:-$HOME/.config/herdr-app}
DEST=$(cd "$(dirname "$0")" && pwd)
NAME=0xdark

for tool in jq rsync herdr-app; do
  command -v "$tool" >/dev/null || { echo "save.sh: needs $tool" >&2; exit 1; }
done
[ -f "$SRC/layouts/$NAME.json" ] || { echo "save.sh: no $SRC/layouts/$NAME.json" >&2; exit 1; }

mkdir -p "$DEST/layouts" "$DEST/themes" "$DEST/mods"

# Theme as is.
cp "$SRC/themes/$NAME.json" "$DEST/themes/$NAME.json"

# Layout: embed every theme color a layout's root "colors" can set (all but the cursor),
# so the look holds even where only layouts/ and mods/ get installed. Drop clone metadata.
jq --slurpfile th "$SRC/themes/$NAME.json" '
  ($th[0]) as $t
  | .colors = ({background: $t.background, foreground: $t.foreground, selection: $t.selection}
      + ([range(0; 16)] | map({("ansi\(.)"): $t.ansi[.]}) | add)
      + ($t.colors // {}))
  | del(.cloned_from)' "$SRC/layouts/$NAME.json" > "$DEST/layouts/$NAME.json"

# Keys: only the bindings that open a 0xdark mod.
jq 'with_entries(.value |= (if type == "object"
      then with_entries(select(.value | tostring | startswith("mod.open:'"$NAME"'-"))) else empty end))
    | with_entries(select(.value | length > 0))' "$SRC/keys.json" > "$DEST/keys.json"

# Mods: every live 0xdark-* mod, without editor typings; drop package mods gone from the live setup.
for dir in "$DEST"/mods/"$NAME"-*/; do
  [ -d "$dir" ] || continue
  m=$(basename "$dir")
  [ -d "$SRC/mods/$m" ] || { rm -rf "$dir"; echo "removed mods/$m (no longer live)"; }
done
for dir in "$SRC"/mods/"$NAME"-*/; do
  m=$(basename "$dir")
  rsync -a --delete --exclude gpui-kit.d.ts --exclude jsconfig.json --exclude .DS_Store "$dir" "$DEST/mods/$m/"
done

# A mod's own top-level icons ship only if some mod still loads files from its folder by path
# (clones keep the stock icons they no longer use). Subfolders such as icons/ and ui/ always ship.
for dir in "$DEST"/mods/"$NAME"-*/; do
  m=$(basename "$dir")
  if ! grep -rqF "mods/$m/" "$DEST"/mods/*/*.js; then
    for svg in "$dir"*.svg; do [ -f "$svg" ] && rm "$svg" && echo "dropped unused mods/$m/$(basename "$svg")"; done
  fi
done

# Check each packaged mod, then remove the typings the check writes back.
failed=0
for dir in "$DEST"/mods/"$NAME"-*/; do
  out=$(herdr-app check "$dir" 2>&1) || { failed=1; echo "$out" >&2; continue; }
  echo "$out" | grep "check passed" | sed "s#$DEST/##"
done
find "$DEST/mods" \( -name gpui-kit.d.ts -o -name jsconfig.json -o -name .DS_Store \) -delete

# Personal data scan: the home folder, the user name, absolute user paths.
hits=$(grep -rIn -e "$HOME" -e "/Users/" -e "/home/" -e "$(id -un)" "$DEST" --exclude=LICENSE-HERDR --exclude=save.sh 2>/dev/null || true)
if [ -n "$hits" ]; then echo "save.sh: possible personal data:" >&2; echo "$hits" >&2; failed=1; fi

echo
git -C "$DEST" status --short -- . || true
echo "Update RECIPE.md if anything the person sees or the mods run has changed."
exit "$failed"
