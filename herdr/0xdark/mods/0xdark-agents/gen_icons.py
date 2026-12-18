"""25 original minimalist agent marks for 0xdark: sharp, geometric, one color.

Each is a 24x24 SVG drawn in #ffffff (Herdr tints it with svg().text_color()),
2px strokes with square caps and miter joins so edges stay crisp.
Usage: python3 -I gen_icons.py <out dir>   -> a01.svg .. a25.svg
"""
import os, sys

S = 'fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"'
F = 'fill="#ffffff"'

ICONS = [
    f'<polygon {S} points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"/>',                       # hexagon
    f'<polygon {S} points="12,4 21,20 3,20"/>',                                              # triangle
    f'<polygon {S} points="12,3 21,12 12,21 3,12"/>',                                        # diamond
    f'<rect {S} x="4" y="4" width="16" height="16"/><rect {F} x="9" y="9" width="6" height="6"/>',  # square in square
    f'<circle {S} cx="12" cy="12" r="8"/><circle {F} cx="12" cy="12" r="2.5"/>',            # ring + dot
    f'<path {S} d="M12 4v16M4 12h16"/>',                                                     # plus
    f'<path {S} d="M5 5l14 14M19 5L5 19"/>',                                                 # cross
    f'<path {S} d="M5 5l6 7-6 7M13 5l6 7-6 7"/>',                                            # double chevron
    f'<path {S} d="M14 3L6 13h6l-2 8 8-10h-6z"/>',                                           # bolt
    f'<path {S} d="M6 20V12M12 20V4M18 20v-6"/>',                                            # bars
    f'<rect {F} x="4" y="4" width="7" height="7"/><rect {S} x="14" y="5" width="5" height="5"/>'
    f'<rect {S} x="5" y="14" width="5" height="5"/><rect {F} x="13" y="13" width="7" height="7"/>',  # checker grid
    f'<circle {S} cx="12" cy="12" r="8"/><path {F} d="M12 4a8 8 0 0 1 0 16z"/>',            # half moon
    f'<circle {S} cx="12" cy="12" r="9"/><circle {S} cx="12" cy="12" r="4.5"/>',            # target
    f'<path {S} d="M7 17L17 7M9 7h8v8"/>',                                                   # arrow up-right
    f'<circle {S} cx="12" cy="12" r="6"/><circle {F} cx="19.5" cy="6.5" r="2"/>',            # orbit
    f'<polygon {S} points="12,3 21,10 17.5,20 6.5,20 3,10"/>',                               # pentagon
    f'<path {F} d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',            # sparkle
    f'<path {S} d="M8 4H4v16h4M16 4h4v16h-4"/>',                                             # brackets
    f'<path {S} d="M10 4L5 20M19 4l-5 16"/>',                                                # double slash
    f'<path {S} d="M3 12l3-5 3 10 3-10 3 10 3-10 3 5"/>',                                    # zigzag wave
    f'<path {S} d="M4 18l8-5 8 5M4 13l8-5 8 5M4 8l8-5 8 5"/>',                               # stacked chevrons
    f'<path {S} d="M6 3h12L6 21h12z"/>',                                                     # hourglass
    f'<path {S} d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',      # cube
    f'<path {S} d="M6 18L12 6l6 12"/><rect {F} x="10" y="4" width="4" height="4"/>'
    f'<rect {F} x="4" y="16" width="4" height="4"/><rect {F} x="16" y="16" width="4" height="4"/>',  # node graph
    f'<circle {S} cx="12" cy="12" r="7"/><path {S} d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',   # crosshair
]


def main(out):
    assert len(ICONS) == 25
    os.makedirs(out, exist_ok=True)
    for i, body in enumerate(ICONS, 1):
        with open(os.path.join(out, f"a{i:02d}.svg"), "w") as f:
            f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48">{body}</svg>\n')
    print(f"wrote {len(ICONS)} icons to {out}")


if __name__ == "__main__":
    main(sys.argv[1])
