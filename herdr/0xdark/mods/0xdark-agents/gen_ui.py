"""0xdark interface icons: sharp replacements for Herdr's stock UI glyphs.

Same style as the 25 agent marks: 24x24, 2px strokes, square caps, miter joins,
drawn in currentColor so mods tint them. Usage: python3 -I gen_ui.py <out dir>
"""
import os, sys

S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"'
F = 'fill="currentColor"'

ICONS = {
    "plus": f'<path {S} d="M12 5v14M5 12h14"/>',
    "minus": f'<path {S} d="M5 12h14"/>',
    "close": f'<path {S} d="M6 6l12 12M18 6L6 18"/>',
    "chevron-down": f'<path {S} d="M6 9l6 6 6-6"/>',
    "chevron-right": f'<path {S} d="M9 6l6 6-6 6"/>',
    "chevron-left": f'<path {S} d="M15 6l-6 6 6 6"/>',
    "check": f'<path {S} d="M5 12.5l4.5 4.5L19 7"/>',
    "pin": f'<path {S} d="M9 3h6v7l3 4H6l3-4zM12 14v7"/>',
    "pin-off": f'<path {S} d="M9 3h6v7l3 4H6l3-4zM12 14v7M3 3l18 18"/>',
    "search": f'<rect {S} x="4" y="4" width="11" height="11"/><path {S} d="M15 15l5 5"/>',
    "clock": f'<rect {S} x="3" y="3" width="18" height="18"/><path {S} d="M12 7v5h4"/>',
    "layers": f'<path {S} d="M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>',
    "branch": f'<rect {S} x="4" y="2" width="4" height="4"/><rect {S} x="4" y="18" width="4" height="4"/>'
              f'<rect {S} x="16" y="5" width="4" height="4"/><path {S} d="M6 6v12M18 9v3l-12 5"/>',
    "server": f'<rect {S} x="3" y="4" width="18" height="7"/><rect {S} x="3" y="13" width="18" height="7"/>'
              f'<rect {F} x="6" y="6.5" width="2" height="2"/><rect {F} x="6" y="15.5" width="2" height="2"/>',
    "monitor": f'<rect {S} x="3" y="4" width="18" height="12"/><path {S} d="M8 21h8M12 16v5"/>',
    "folder": f'<path {S} d="M3 5h7l2 3h9v12H3z"/>',
    "file": f'<path {S} d="M6 3h8l5 5v13H6zM14 3v5h5"/>',
    "split-right": f'<rect {S} x="3" y="4" width="18" height="16"/><path {S} d="M12 4v16"/>',
    "split-down": f'<rect {S} x="3" y="4" width="18" height="16"/><path {S} d="M3 12h18"/>',
    "zoom": f'<path {S} d="M14 4h6v6M10 20H4v-6M20 4l-6 6M4 20l6-6"/>',
    "unzoom": f'<path {S} d="M20 10h-6V4M4 14h6v6M14 10l6-6M10 14l-6 6"/>',
    "changes": f'<rect {S} x="3" y="3" width="5" height="5"/><rect {S} x="16" y="16" width="5" height="5"/>'
               f'<path {S} d="M5.5 8v6l4 4h6M13 15l3 3-3 3"/>',
    # Changes panel status marks.
    "diff-add": f'<rect {S} x="4" y="4" width="16" height="16"/><path {S} d="M12 8v8M8 12h8"/>',
    "diff-mod": f'<rect {S} x="4" y="4" width="16" height="16"/><rect {F} x="9" y="9" width="6" height="6"/>',
    "diff-del": f'<rect {S} x="4" y="4" width="16" height="16"/><path {S} d="M8 12h8"/>',
    "diff-conflict": f'<rect {S} x="4" y="4" width="16" height="16"/><path {S} d="M9 9l6 6M15 9l-6 6"/>',
}


def main(out):
    os.makedirs(out, exist_ok=True)
    for name, body in ICONS.items():
        with open(os.path.join(out, f"{name}.svg"), "w") as f:
            f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">{body}</svg>\n')
    print(f"wrote {len(ICONS)} icons to {out}")


if __name__ == "__main__":
    main(sys.argv[1])
