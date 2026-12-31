#!/usr/bin/env python3
"""Generate the LAUNCXY guide diagrams.

Edit the colors, labels or grid maps below, then run this file.
SVG files are always written to guide-assets/. PNG copies are written too
when Google Chrome is available for headless rendering.
"""
from __future__ import annotations

import html
import re
import shutil
import subprocess
import textwrap
from pathlib import Path

OUT = Path(__file__).resolve().parent / "guide-assets"
OUT.mkdir(exist_ok=True)

# Palette names follow the Launchpad Mini MK3 guide colors.
INK = "#1b2430"
MUTED = "#586574"
CARD = "#f4f6f9"
BORDER = "#d6dce5"
BODY = "#151b24"
OFF = "#232a35"
OFF_LINE = "#35404e"
OFF_TEXT = "#9aa5b5"
BLUE = "#00a6ff"
MINT = "#00ff96"
DIMMINT = "#14735a"
GREEN = "#12c46b"
AMBER = "#ff5a1f"
PURPLE = "#6c46f5"
DARKPURPLE = "#3d2ab5"
DIMPINK = "#6e2047"
DIMBLUE = "#0b3f5c"
PINK = "#c12686"
LIGHTPINK = "#ff4986"
DIMAMBER = "#8a3414"
RED = "#ff3d3d"
WHITE = "#f6f8fb"
DIM = "#8a94a3"
DIMRED = "#6e2929"
YELLOW = "#ffd84a"
LIT = "#d9dee6"
FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"


def esc(value):
    return html.escape(str(value), quote=True)


class SVG:
    def __init__(self, width, height, title, subtitle=""):
        self.width = width
        self.height = height
        self.parts = [
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
            f'viewBox="0 0 {width} {height}" font-family="{FONT}">',
            '<defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" '
            'orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="#586574"/>'
            '</marker></defs>',
            f'<rect width="{width}" height="{height}" fill="#ffffff"/>',
        ]
        self.text(36, 46, title, size=26, weight=800, fill=INK)
        if subtitle:
            self.text(36, 72, subtitle, size=14, fill=MUTED)

    def add(self, raw):
        self.parts.append(raw)

    def rect(self, x, y, w, h, fill="none", rx=0, stroke=None, sw=1, dash=None, opacity=None):
        attrs = [f'x="{x}"', f'y="{y}"', f'width="{w}"', f'height="{h}"', f'fill="{fill}"']
        if rx:
            attrs.append(f'rx="{rx}"')
        if stroke:
            attrs.append(f'stroke="{stroke}"')
            attrs.append(f'stroke-width="{sw}"')
        if dash:
            attrs.append(f'stroke-dasharray="{dash}"')
        if opacity is not None:
            attrs.append(f'opacity="{opacity}"')
        self.add("<rect " + " ".join(attrs) + "/>")

    def circle(self, cx, cy, r, fill, stroke=None, sw=1, dash=None):
        attrs = [f'cx="{cx}"', f'cy="{cy}"', f'r="{r}"', f'fill="{fill}"']
        if stroke:
            attrs.append(f'stroke="{stroke}"')
            attrs.append(f'stroke-width="{sw}"')
        if dash:
            attrs.append(f'stroke-dasharray="{dash}"')
        self.add("<circle " + " ".join(attrs) + "/>")

    def text(self, x, y, value, size=14, fill=INK, anchor="start", weight=500, opacity=None):
        attrs = [f'x="{x}"', f'y="{y}"', f'font-size="{size}"', f'fill="{fill}"',
                 f'text-anchor="{anchor}"', f'font-weight="{weight}"']
        if opacity is not None:
            attrs.append(f'opacity="{opacity}"')
        self.add("<text " + " ".join(attrs) + ">" + esc(value) + "</text>")

    def lines(self, cx, cy, lines, size=12, fill=INK, anchor="middle", weight=600, leading=1.15):
        if isinstance(lines, str):
            lines = lines.split("\n")
        total = leading * size * (len(lines) - 1)
        y = cy - total / 2 + size * 0.34
        for i, line in enumerate(lines):
            self.text(cx, y + i * leading * size, line, size=size, fill=fill,
                      anchor=anchor, weight=weight)

    def arrow(self, x1, y1, x2, y2, color=MUTED, sw=1.6, dash=None):
        attrs = [f'd="M{x1},{y1} L{x2},{y2}"', f'stroke="{color}"', f'stroke-width="{sw}"',
                 'fill="none"', 'marker-end="url(#arrow)"']
        if dash:
            attrs.append(f'stroke-dasharray="{dash}"')
        self.add("<path " + " ".join(attrs) + "/>")

    def label_line(self, x1, y1, x2, y2, color=BORDER, sw=1.5):
        self.add(f'<path d="M{x1},{y1} L{x2},{y2}" stroke="{color}" stroke-width="{sw}" fill="none"/>')

    def save(self, name):
        path = OUT / name
        path.write_text("\n".join(self.parts + ["</svg>"]), encoding="utf-8")
        return path


def text_for_fill(fill):
    if fill in (WHITE, LIT, YELLOW):
        return INK
    if fill == OFF:
        return OFF_TEXT
    if fill == DIM:
        return "#101820"
    return "#ffffff"


def draw_grid(svg, x, y, cols=8, rows=8, cell=48, gap=7, fills=None, labels=None,
              shape="rect", r=9, border=None, font=13, weight=700, outline=None):
    fills = fills or {}
    labels = labels or {}
    outline = outline or {}
    for row in range(rows):
        for col in range(cols):
            px = x + col * (cell + gap)
            py = y + row * (cell + gap)
            fill = fills.get((col, row), OFF) if isinstance(fills, dict) else fills(col, row)
            label = labels.get((col, row), "") if isinstance(labels, dict) else labels(col, row)
            stroke = outline.get((col, row), border or (OFF_LINE if fill == OFF else None))
            if shape == "circle":
                svg.circle(px + cell / 2, py + cell / 2, cell / 2, fill, stroke=stroke, sw=1.5)
            else:
                svg.rect(px, py, cell, cell, fill=fill, rx=r, stroke=stroke, sw=1.5)
            if label:
                svg.lines(px + cell / 2, py + cell / 2, label, size=font,
                          fill=text_for_fill(fill), weight=weight)


def button(svg, x, y, w, h, label, fill=OFF, text_fill=None, size=12,
           stroke=OFF_LINE, rx=None, weight=700):
    rx = h / 2 if rx is None else rx
    if text_fill is None:
        text_fill = "#f4f6fa" if fill == OFF else text_for_fill(fill)
    svg.rect(x, y, w, h, fill=fill, rx=rx, stroke=stroke, sw=1.5)
    if label:
        svg.lines(x + w / 2, y + h / 2, label, size=size, fill=text_fill, weight=weight)


def panel(svg, x, y, w, h, title=None):
    svg.rect(x, y, w, h, fill=CARD, rx=18, stroke=BORDER, sw=1.5)
    if title:
        svg.text(x + 22, y + 34, title, size=17, weight=800, fill=INK)


def chip(svg, x, y, fill, label, text_fill=None, size=12, width=None):
    width = width or (len(label) * size * 0.54 + 28)
    svg.rect(x, y, width, 24, fill=fill, rx=12, stroke=OFF_LINE if fill == OFF else None)
    svg.text(x + width / 2, y + 16.5, label, size=size, fill=text_fill or text_for_fill(fill),
             anchor="middle", weight=700)
    return width


def bullets(svg, x, y, items, size=13.5, fill=INK, weight=500, bullet_color=BLUE,
            width=None, line_gap=1.32, item_gap=8, gap=None):
    if gap is not None:
        item_gap = max(3, gap - size * line_gap)
    cy = y
    for item in items:
        wrapped = []
        for raw in item.split("\n"):
            if width:
                chars = max(12, int(width / (size * 0.52)))
                wrapped.extend(textwrap.wrap(raw, width=chars) or [""])
            else:
                wrapped.append(raw)
        svg.circle(x + 4, cy - 4, 3, bullet_color)
        for line in wrapped:
            svg.text(x + 16, cy, line, size=size, fill=fill, weight=weight)
            cy += size * line_gap
        cy += item_gap
    return cy


def controller_shell(svg, x, y, grid_x, grid_y, cell=48, gap=8):
    """Draw top buttons, 8x8 grid and right button column inside one body."""
    svg.rect(x, y, 900, 590, fill=BODY, rx=28, stroke="#090c11", sw=2)
    # top row buttons
    top_labels = ["Up\narrow", "Down\narrow", "Left\narrow", "Right\narrow",
                  "Session", "Scene /\nDrums", "Keys", "User"]
    bx = x + 48
    top_y = y + 30
    for label in top_labels:
        button(svg, bx, top_y, 94, 44, label, fill=OFF, text_fill="#f4f6fa", size=11)
        bx += 105
    # grid
    draw_grid(svg, grid_x, grid_y, cell=cell, gap=gap)
    # right column buttons
    rx = grid_x + 8 * (cell + gap) + 28
    for i in range(8):
        button(svg, rx, grid_y + i * 53, 94, 42, f"R{i + 1}", fill=OFF, text_fill="#f4f6fa", size=12)
    return rx


# ---------------------------------------------------------------- diagrams

def diagram_overview():
    svg = SVG(1320, 780, "LAUNCXY controller map",
              "Launchpad Mini MK3 connected to the OP-XY USB-C port. No computer is needed.")
    gx, gy = 130, 225
    rcol = controller_shell(svg, 40, 100, gx, gy, cell=48, gap=8)
    # simple column/row labels
    for c in range(8):
        svg.text(gx + c * 56 + 24, 214, str(c + 1), size=11, fill=MUTED, anchor="middle", weight=700)
    for r in range(8):
        svg.text(gx - 14, gy + r * 56 + 28, str(r + 1), size=11, fill=MUTED, anchor="end", weight=700)
    svg.text(gx + 3 * 56, 194, "8 × 8 pad grid", size=13, fill="#dce4ee", anchor="middle", weight=700)
    svg.text(rcol + 47, 214, "Right button column", size=11, fill="#dce4ee", anchor="middle", weight=700)
    # highlight grid column 8
    x8 = gx + 7 * 56
    svg.rect(x8 - 4, gy - 4, 48 + 8, 8 * 48 + 7 * 8 + 8, fill="none", rx=12, stroke=YELLOW, sw=3)
    # callouts: headings use the same names as the labels on the device map
    cx = 985
    svg.text(cx, 155, "Top row", size=17, weight=800)
    svg.lines(cx, 208, ["8 buttons: Up, Down, Left, Right,", "Session, Scene, Keys and User.",
                        "They choose the mode and change", "pattern page, track bank, octave", "or grid column 8 view."],
              size=13, fill=INK, anchor="start", weight=500, leading=1.35)

    svg.text(cx, 315, "8 × 8 pad grid", size=17, weight=800)
    svg.lines(cx, 364, ["Columns 1 to 8 run left to right.", "Rows 1 to 8 run top to bottom.",
                        "This is the note grid, pattern grid,", "scene grid or settings grid."],
              size=13, fill=INK, anchor="start", weight=500, leading=1.35)

    svg.text(cx, 475, "Grid column 8", size=17, weight=800, fill="#a46500")
    svg.lines(cx, 523, ["The rightmost pad column.", "In Keys mode all eight rows", "show the column 8 view (blank", "by default; Shift+Right cycles)."],
              size=13, fill=INK, anchor="start", weight=500, leading=1.35)

    svg.text(cx, 615, "Right button column", size=17, weight=800)
    svg.lines(cx, 688, ["8 buttons beside the grid.", "Top to bottom: Performance, View,", "64-step/Label (CC 69), Mute, Send 1,", "Send 2, Mixer, white Shift. Shift+Left", "opens row launcher / track selector."],
              size=13, fill=INK, anchor="start", weight=500, leading=1.35)
    svg.save("01-controller-map.svg")


def diagram_pattern_view():
    svg = SVG(1320, 800, "Pattern view",
              "Press a pattern pad to launch it. Columns are tracks. Rows are patterns.")
    gx, gy, cell, gap = 78, 190, 47, 7
    fills = {}
    for c in range(8):
        fills[(c, 0)] = BLUE
        fills[(c, 1)] = BLUE
    # selected track 1 column: playing pattern purple (has notes); its other
    # pattern pads keep their normal light blue
    fills[(0, 0)] = PURPLE
    fills[(0, 1)] = BLUE
    # muted track column 3: lit pads are dimmed, never red
    fills[(2, 0)] = DIMBLUE
    fills[(2, 1)] = DIMBLUE
    for r in range(2, 8):
        fills[(2, r)] = OFF
    # existing empty pattern on track 1, and an empty pattern on another track
    fills[(0, 2)] = DIM
    fills[(3, 1)] = LIT
    labels = {(0, 0): "playing", (0, 2): "empty", (3, 1): "empty", (0, 1): "notes"}
    outline = {(0, 0): YELLOW}
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, outline=outline, font=10)
    # column headers
    for c in range(8):
        svg.text(gx + c * (cell + gap) + cell / 2, gy - 12,
                 "T3 muted" if c == 2 else f"T{c + 1}", size=11,
                 fill=MUTED, anchor="middle", weight=700)
    for r in range(8):
        svg.text(gx - 12, gy + r * (cell + gap) + cell / 2 + 4, str(r + 1), size=11,
                 fill=MUTED, anchor="end", weight=700)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 25, "Rows: patterns 1–8 on page 1; patterns 9–16 on page 2",
             size=13, fill=INK, weight=600)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 48, "Columns: tracks 1–8 on bank 1; tracks 9–16 on bank 2",
             size=13, fill=INK, weight=600)
    # arrows callout
    svg.text(gx + 2, 145, "Up / Down: pattern page", size=12.5, fill=INK, weight=700)
    svg.text(gx + 245, 145, "Left / Right: track bank", size=12.5, fill=INK, weight=700)

    # right button column
    panel(svg, 590, 115, 370, 610, "Right button column (Pattern view)")
    rows = [
        ("1", "Performance  (CC 89)", DIMAMBER, "tap keeps · hold temporary"),
        ("2", "View  (CC 79)", DIM, "bottom-row bars 1–8 · tap latches"),
        ("3", "64-step page (CC 69)", PINK, "pink while open · tap latches · hold temporary"),
        ("4", "Mute  (CC 59)", DIMRED, "bottom-row mute pads · pulses red if muted"),
        ("5", "Send 1 (FX I)", LIGHTPINK, "pulses when active · press: fader page"),
        ("6", "Send 2 (FX II)", DARKPURPLE, "pulses when active · press: fader page"),
        ("7", "Mixer", AMBER, "pulses when active · press: mixer page"),
        ("8", "Shift pad", WHITE, "white in every mode"),
    ]
    for i, (num, name, color, sub) in enumerate(rows):
        y = 160 + i * 69
        button(svg, 612, y, 46, 42, num, fill=color, size=13)
        svg.text(674, y + 17, name, size=14, weight=800, fill=INK)
        svg.text(674, y + 36, sub, size=11.5, fill=MUTED, weight=500)

    # notes panel
    panel(svg, 990, 115, 290, 610)
    svg.text(1012, 151, "Pad colors", size=17, weight=800)
    y = 178
    for color, label in [
        (PURPLE, "Selected track: playing pattern (notes)"),
        (DIMPINK, "Selected track: playing pattern (empty)"),
        (BLUE, "Pattern with notes (tracks 1–8)"),
        (PURPLE, "Pattern with notes (tracks 9–16)"),
        (DIM, "Existing empty pattern"),
        (DIMBLUE, "Muted track (lit pads dimmed)"),
        (GREEN, "Next create pad (with Shift)"),
        (OFF, "Missing pattern"),
    ]:
        chip(svg, 1012, y, color, label, size=10.5)
        y += 26
    svg.text(1012, 408, "Launch and create", size=17, weight=800)
    bullets(svg, 1012, 435, [
        "Press a pattern pad to launch it.",
        "Only the pattern playing on the selected track changes colour: purple (49) with notes, dim pink (58) empty.",
        "CC 69 opens the 64-step page; Shift+Left opens the row launcher.",
        "Hold Shift: only the next pattern pad turns green; press it to create and launch it.",
        "Hold a used pad, then press an empty pad or the green next-pattern pad to copy it.",
    ], size=11.3, width=242)
    svg.text(1012, 648, "Active pattern", size=17, weight=800)
    svg.lines(1028, 676, ["Last pattern triggered on the pad, or", "the current pattern of the selected track.", "Selecting a track highlights its column."],
              size=12, fill=INK, anchor="start", weight=500, leading=1.35)
    svg.save("02-pattern-view.svg")


def diagram_fader_pages():
    svg = SVG(1320, 760, "Pattern view fader pages",
              "Pattern view: Send 1, Send 2 and Mixer show a fader page for all track columns. Keys view: they turn column 8 into that fader for the active track.")
    # left: send
    panel(svg, 36, 100, 610, 610, "Send fader page  ·  button 5 or 6")
    gx, gy, cell, gap = 80, 210, 36, 5
    fills = {}
    for row in range(8):
        for col in range(8):
            row_up = 7 - row
            if row_up == 5:
                fills[(col, row)] = LIGHTPINK
            elif row_up < 5:
                fills[(col, row)] = LIT
            else:
                fills[(col, row)] = OFF
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, font=10)
    for c in range(8):
        svg.text(gx + c * (cell + gap) + cell / 2, gy - 12, f"T{c + 1}", size=10,
                 fill=MUTED, anchor="middle", weight=700)
    svg.text(gx - 14, gy + 10, "100%", size=11, fill=MUTED, anchor="end")
    svg.text(gx - 14, gy + 8 * (cell + gap) - 14, "0%", size=11, fill=MUTED, anchor="end", weight=700)
    svg.lines(430, 255, ["Columns = tracks", "in the current bank", "", "Current level:", "light pink for Send 1,",
                         "dark purple for Send 2"], size=11.5, fill=INK, anchor="start", weight=500, leading=1.35)
    bullets(svg, 74, 595, [
        "Press a row to set that track's send level.",
        "Bottom row = off. Top row = 100%.",
        "Press the button to show the page; release without changing to latch it.",
        "Change a value while holding: release restores all previous values.",
        "Tap the same button or another Send/Mixer button to close.",
    ], size=11.5, width=520)
    # right: mixer
    panel(svg, 674, 100, 610, 610, "Mixer page  ·  button 7")
    gx2, gy2 = 718, 210
    fills2 = {}
    for row in range(8):
        for col in range(8):
            row_up = 7 - row
            if row_up == 5:
                fills2[(col, row)] = BLUE
            elif row_up in (0, 1, 2, 3, 4):
                fills2[(col, row)] = LIT
            else:
                fills2[(col, row)] = OFF
    draw_grid(svg, gx2, gy2, cell=cell, gap=gap, fills=fills2, font=10)
    for c in range(8):
        svg.text(gx2 + c * (cell + gap) + cell / 2, gy2 - 12, f"T{c + 1}", size=10,
                 fill=MUTED, anchor="middle", weight=700)
    svg.text(gx2 - 14, gy2 + 8, "max", size=11, fill=MUTED, anchor="end")
    svg.text(gx2 - 2, gy2 + 8 * (cell + gap) - 14, "row 0 = off", size=11, fill=MUTED, anchor="end", weight=700)
    svg.lines(1068, 255, ["Columns = tracks", "in the current bank", "", "All 8 rows =", "volume steps.", "Row 0 = off;", "default =", "third from top"], size=11.5, fill=INK, anchor="start",
              weight=500, leading=1.35)
    bullets(svg, 712, 595, [
        "Press a row to set that track's volume. Light blue marks the current level.",
        "All eight rows set volume: row 0 (bottom) turns the volume off (0 gain), row 7 is maximum. Track mute is on the Mute pad (CC 59).",
        "Muted track: lit pads are dimmed and keep their pulse; off pads stay off. The mute stays on pattern change.",
        "Same hold/latch rules as the send fader page.",
    ], size=11.5, width=520)
    svg.save("03-fader-pages.svg")


def diagram_delete_views():
    svg = SVG(1240, 620, "Delete gestures",
              "Hold Shift and long press a pattern, scene or saved custom scale slot until it pulses red, then press it again to delete it.")
    panel(svg, 36, 100, 580, 470, "Delete a pattern")
    svg.text(58, 158, "Pattern view: Shift + long press a pattern pad", size=12.5, fill=MUTED)
    fills = {}
    for c, r, v in [(0, 0, RED), (0, 1, RED), (0, 2, AMBER), (1, 0, RED), (1, 2, AMBER),
                    (2, 1, RED), (3, 0, RED), (3, 1, AMBER)]:
        fills[(c, r)] = v
    draw_grid(svg, 78, 190, cols=4, rows=4, cell=44, gap=7, fills=fills, font=11)
    y = 405
    chip(svg, 78, y, RED, "Armed delete: pulsing red", size=11)
    chip(svg, 270, y, WHITE, "Second press deletes", size=11)
    chip(svg, 440, y, OFF, "Other pad cancels", size=11)
    svg.text(78, 458, "Press the same pad again: it deletes the pattern. Later patterns shift down.", size=12.5, fill=INK)
    svg.text(78, 482, "Scene references are remapped to match.", size=12.5, fill=INK)
    svg.text(78, 530, "The pad stays in the normal Pattern view and pulses red.", size=12, fill=MUTED)

    panel(svg, 640, 100, 580, 470, "Delete a scene or custom scale slot")
    svg.text(662, 158, "Scene mode: Shift + long press a used scene pad", size=12.5, fill=MUTED)
    fills = {(0, 0): RED, (2, 0): RED, (3, 1): RED, (1, 2): RED, (2, 3): RED}
    draw_grid(svg, 682, 190, cols=4, rows=4, cell=44, gap=7, fills=fills, font=11)
    chip(svg, 682, 405, RED, "Armed delete: pulsing red", size=11)
    chip(svg, 908, 405, OFF, "Unused scene", size=11)
    svg.text(682, 458, "Press the same pad again to delete the scene.", size=12.5, fill=INK)
    svg.text(682, 482, "In User settings: Shift + long press a saved custom slot, then press again.", size=12.5, fill=INK)
    svg.text(682, 530, "Any other pad cancels the armed delete.", size=12, fill=MUTED)
    svg.save("04-delete-views.svg")


def diagram_scene_mode():
    svg = SVG(1320, 790, "Scene mode",
              "Top four rows: 32 song slots. Bottom four rows: 32 scenes per page.")
    gx, gy, cell, gap = 80, 185, 49, 7
    fills = {}
    labels = {}
    for i in range(64):
        col, row = i % 8, i // 8
        if row < 4:
            slot = (3 - row) * 8 + col
            fills[(col, row)] = WHITE if slot == 1 else (PURPLE if slot in (0, 2, 3, 4) else OFF)
            labels[(col, row)] = "S%d" % (slot + 1)
        else:
            scene = (row - 4) * 8 + col
            fills[(col, row)] = GREEN if scene == 0 else (PURPLE if scene in (3, 10, 18, 31) else OFF)
            labels[(col, row)] = str(scene + 1)
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=9.5)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 28,
             "Top 4 rows: song slots (playhead pulses white, used slots purple by default). Bottom 4 rows: scenes 1-32 of the page.", size=12.5, fill=INK, weight=600)
    # Side panel
    panel(svg, 570, 120, 710, 610, "Scene mode controls")
    bullets(svg, 594, 176, [
        "Top 4 rows: 32 song slots. Tap a used slot to cue and play from there; hold Shift + long press to delete it.",
        "Playhead slot pulses white; used slots show the scene colour label (purple default, never blue for a purple scene); next append slot is dim white. Cues follow Scene quant.",
        "Bottom 4 rows: 32 scenes per page. Left / Right step scenes 1-32, 33-64, 65-96, 97-99.",
        "Tap a used scene pad to play and loop it. Hold a scene pad and press a song slot to append it.",
        "Right column matches Pattern view: Performance (89), View (79: bar lengths), Label (69, held), Mute (59), Send 1 (49), Send 2 (39), Mixer (29), Shift (19).",
        "Hold Label (CC 69) to block play: tap a scene or song slot to cycle its colour; hold to pulse all its song instances. Shift+Left/Right switches track bank.",
        "Hold Scene and tap an empty scene pad or Session to save the active scene.",
        "Delete: Shift + long press a used scene or song slot until it pulses red, then press it again.",
    ], size=12, gap=25)
    # color chips
    y = 390
    for color, label in [
        (GREEN, "Current scene (used)"),
        (PURPLE, "Other used scene"),
        (PURPLE, "Song slot (used, default)"),
        (WHITE, "Playhead slot (pulsing)"),
        (PINK, "Label hold / scene colour"),
        (OFF, "Unused scene / empty slot"),
    ]:
        chip(svg, 594, y, color, label, size=11)
        y += 32
    # order examples
    svg.text(594, 582, "Scene order setting", size=16, weight=800)
    # descending 3x3
    for row in range(3):
        for col in range(3):
            button(svg, 600 + col * 40, 598 + row * 34, 34, 28, str(row * 3 + col + 1),
                   fill=OFF, size=10)
    svg.text(730, 618, "Descending (default)", size=12, fill=INK, weight=700)
    svg.text(730, 636, "scene 1 top-left", size=11, fill=MUTED)
    # ascending 3x3
    for row in range(3):
        for col in range(3):
            value = (2 - row) * 3 + col + 1
            button(svg, 900 + col * 40, 598 + row * 34, 34, 28, str(value),
                   fill=OFF, size=10)
    svg.text(1030, 618, "Ascending", size=12, fill=INK, weight=700)
    svg.text(1030, 636, "scene 1 bottom-left", size=11, fill=MUTED)
    svg.save("05-scene-mode.svg")


def diagram_performance():
    svg = SVG(1320, 760, "Performance page",
              "Open with the top right-column Performance pad (CC 89): tap keeps it, hold is temporary. Tap again to return. Session always selects Pattern view.")
    gx, gy, cell, gap = 80, 180, 47, 7
    fills = {}
    labels = {}
    for col in range(8):
        fills[(col, 0)] = PINK
        fills[(col, 1)] = PURPLE
        labels[(col, 0)] = "S1 max"
        labels[(col, 1)] = "S2 max"
    for row in (2, 3, 4):
        for col in range(8):
            fills[(col, row)] = BLUE
    for row in (5, 6, 7):
        for col in range(8):
            fills[(col, row)] = RED if col < 4 else AMBER
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=10)
    # row labels at left
    svg.text(gx - 12, gy + 0 * (cell + gap) + 22, "Sends", size=11, fill=MUTED, anchor="end", weight=700)
    svg.text(gx - 12, gy + 1 * (cell + gap) + 22, "Sends", size=11, fill=MUTED, anchor="end", weight=700)
    svg.text(gx - 12, gy + 3 * (cell + gap) + 10, "Tape keys", size=11, fill=MUTED, anchor="end", weight=700)
    svg.text(gx - 12, gy + 6 * (cell + gap) + 10, "FX", size=11, fill=MUTED, anchor="end", weight=700)
    # column labels
    for c in range(8):
        svg.text(gx + c * (cell + gap) + cell / 2, gy - 12, f"Track {c + 1}", size=10,
                 fill=MUTED, anchor="middle", weight=700)

    panel(svg, 650, 120, 630, 610, "How the page works")
    end = bullets(svg, 676, 178, [
        "Bottom three rows: 24 punch-in FX. Bottom-left 4×3 = 12 percussion effects (red); bottom-right 4×3 = 12 melodic effects (amber). Hold a pad to run its effect; combinations work.",
        "Next three rows up: 24 tape keys (light blue 37). Lowest note is bottom-left; pads rise left to right, then up. Pads pulse while held and turn white while sounding.",
        "Top two rows: send holds for tracks 1 to 8. Each column is one track. Top row (pink 82): hold to set Send 1 maximum. Second row (purple 49): hold to set Send 2 maximum. Release restores the previous level.",
        "Right column: Performance pad amber, Shift pad white, other buttons dark.",
    ], size=12.5, width=570)
    # legend chips
    y = max(455, end + 18)
    for color, label in [(RED, "Percussion FX"), (AMBER, "Melodic FX"), (BLUE, "Tape keys"),
                         (PURPLE, "Send 2 max"), (PINK, "Send 1 max")]:
        chip(svg, 676, y, color, label, size=11)
        y += 33
    svg.save("06-performance-page.svg")


def diagram_keys_full():
    svg = SVG(1320, 760, "Keys mode  ·  Expanded view",
              "8 × 8 isomorphic note grid. Shown by pressing Keys a second time on an instrument track in Keys mode.")
    gx, gy, cell, gap = 80, 185, 48, 7
    # simple scale map: root bottom-left, mostly white notes with some dark for visual
    fills = {}
    for row in range(8):
        for col in range(8):
            fills[(col, row)] = WHITE
    fills[(0, 7)] = BLUE
    for c, r in [(2, 7), (4, 7), (6, 7), (1, 6), (3, 6), (5, 6), (7, 6), (0, 5), (2, 5), (4, 5),
                 (6, 5), (1, 4), (3, 4), (5, 4), (7, 4), (0, 3), (2, 3), (4, 3), (6, 3)]:
        fills[(c, r)] = OFF
    fills[(1, 7)] = GREEN
    labels = {(0, 7): "root", (1, 7): "playing"}
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=9)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 26,
             "Root = bottom-left (light blue). Scale notes = white. Playing = green",
             size=12.5, fill=INK, weight=600)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 46,
             "(red while recording). Dark = outside Brain scale or MIDI 0–127.",
             size=12.5, fill=MUTED, weight=500)
    # right column
    panel(svg, 590, 130, 330, 530, "Right button column")
    rows = [("Performance", DIMAMBER), ("View (CC 79)", OFF), ("64-step (CC 69)", DIMMINT),
            ("Mute (CC 59)", OFF), ("Send 1 (FX I)", OFF), ("Send 2 (FX II)", OFF),
            ("Mixer", OFF), ("Shift pad", WHITE)]
    for i, (label, color) in enumerate(rows):
        y = 178 + i * 50
        button(svg, 614, y, 150, 38, label, fill=color, size=12)
    svg.text(614, 590, "Shift+Left selects a Keys track; CC 69", size=11.5, fill=MUTED)
    svg.text(614, 610, "opens the 64-step page. Performance and", size=11.5, fill=MUTED)
    svg.text(614, 630, "white Shift work; View, Mute, sends, mixer dark.", size=11.5, fill=MUTED)
    # notes panel
    panel(svg, 950, 130, 330, 530)
    svg.text(972, 166, "Controls", size=17, weight=800)
    end = bullets(svg, 972, 204, [
        "Press a pad to play its note.",
        "Release to release it.",
        "Up / Down arrows: shift the active XY track's octave.",
        "Press Keys a second time on an instrument track to return to Keys page.",
        "Expanded view ignores Left / Right.",
    ], size=12, width=265)
    ny = max(400, end + 20)
    svg.text(972, ny, "Notes stay clear", size=17, weight=800)
    bullets(svg, 972, ny + 32, [
        "Holding several pads with the same note keeps the note playing until the last one is released. Duplicate messages are ignored."
    ], size=12, width=265)
    svg.save("07-keys-full.svg")


def diagram_keys_hybrid():
    svg = SVG(1320, 1060, "Keys mode  ·  Keys page",
              "BAR and ARP: 2x7 (cols 1-7). SNAPSHOT: rows 1-2, all 8 cols. Keys again: expanded. CC 69: 64-step; Shift+Left: selector.")
    gx, gy, cell, gap = 80, 185, 48, 7
    fills = {}
    labels = {}
    # bottom-left 6x6 note grid (cols 1-6, rows 3-8)
    for col in range(6):
        for row in range(2, 8):
            fills[(col, row)] = WHITE
    fills[(0, 7)] = BLUE
    for c, r in [(2, 7), (4, 7), (1, 6), (3, 6), (5, 6), (0, 5), (2, 5), (4, 5), (1, 4), (3, 4), (5, 4),
                 (0, 3), (2, 3), (4, 3)]:
        fills[(c, r)] = OFF
    # Top 2x7 subpage (default Bars 2x4: rows 0-1 cols 0-3 = bars 1-8)
    for col in range(7):
        fills[(col, 0)] = OFF
        fills[(col, 1)] = OFF
    for col in range(4):
        fills[(col, 0)] = WHITE
    fills[(1, 0)] = GREEN       # bar 2 playing
    fills[(4, 1)] = MINT        # Double row 6 col 4
    fills[(5, 1)] = DIMAMBER    # Clear notes row 6 col 5
    fills[(6, 1)] = DIMAMBER    # Clear parameters row 6 col 6
    # Column 7: Undo at row 3 (index 2), two pitch bend pads rows 7-8
    for row in (0, 1, 3, 4):
        fills[(6, row)] = OFF
    fills[(6, 2)] = RED
    fills[(6, 6)] = GREEN
    fills[(6, 7)] = GREEN
    # Column 8 full height: pattern launch shows patterns 1-8 (top to bottom)
    col8 = [BLUE, DIM, BLUE, DIM, BLUE, DIM, OFF, OFF]
    for row, fill in enumerate(col8):
        fills[(7, row)] = fill
    labels[(0, 7)] = "root"
    for col in range(4):
        labels[(col, 0)] = f"B{col + 1}"
        labels[(col, 1)] = f"B{col + 5}"
    labels[(4, 1)] = "double"
    labels[(5, 1)] = "clr\nnotes"
    labels[(6, 1)] = "clr\nparams"
    labels[(6, 2)] = "undo"
    labels[(6, 6)] = "bend\nup"
    labels[(6, 7)] = "bend\ndown"
    for row in range(8):
        labels[(7, row)] = f"P{row + 1}"
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=8.5)
    # short column headers; the side panel explains each zone
    svg.text(gx + 3 * (cell + gap) - gap / 2, gy - 14, "Cols 1–6", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    svg.text(gx + 6 * (cell + gap) + cell / 2, gy - 14, "Col 7", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    svg.text(gx + 7 * (cell + gap) + cell / 2, gy - 14, "Col 8", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    svg.text(gx + 3 * (cell + gap) - gap / 2, gy - 30, "Top 2x7 subpage: BAR (default)", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    # right column
    panel(svg, 590, 130, 330, 890, "Right button column")
    rows = [("Performance (CC 89)", DIMAMBER), ("View (CC 79)", DIM),
            ("64-step (CC 69)", DIMMINT), ("Mute (CC 59)", OFF), ("Send 1 (FX I)", LIGHTPINK),
            ("Send 2 (FX II)", DARKPURPLE), ("Mixer", AMBER), ("Shift pad", WHITE)]
    for i, (label, color) in enumerate(rows):
        y = 178 + i * 49
        button(svg, 614, y, 150, 38, label, fill=color, size=11.5)
    svg.text(614, 606, "Top: Performance tap keeps / hold is", size=11, fill=MUTED)
    svg.text(614, 624, "temporary. View: all-row launch (1–8/9–16).", size=11, fill=MUTED)
    svg.text(614, 642, "CC 69: 64-step page (green open/idle); Shift+Left:", size=11, fill=MUTED)
    svg.text(614, 660, "track selector (blue 1-8 / purple 9-16).", size=11, fill=MUTED)
    # notes panel
    panel(svg, 950, 130, 330, 890)
    svg.text(972, 166, "Keys page controls", size=17, weight=800)
    bullets(svg, 972, 202, [
        "Three top-corner pages: Left / Right cycle BAR → ARP → SNAPSHOT → BAR and show the exact page name (`BAR`, `ARP`, `SNAPSHOT`) on screen as a popup (white, purple, yellow). The top subpage stays the same when the track changes. BAR and ARP are 2x7 in rows 1–2, cols 1–7; SNAPSHOT uses rows 1–2 of all eight columns while active column 8 faders and pattern launch cover its two column 8 pads. Shift+Left opens the track selector (page 1–8 blue 39/37, page 9–16 purple 51/49; Right closes).",
        "BAR page 2x4: row 1 cols 1–4 = bars 1–4, row 2 cols 1–4 = bars 5–8 (white inside length, playing bar green pulsing, dark past length; long press sets length). Double (row 2 col 5) and Clear notes / Clear parameters (row 2 cols 6–7) are BAR-only and dark elsewhere. Undo (col 7 row 3) works on every subpage.",
        "ARP page: cols 1–4 hold toggle/hold, rate up/down, type up/down and range up/down; other pads of the block are dark.",
        "SNAPSHOT page: two 2x4 groups across rows 1–2 of all eight columns. Left = 7 parameter snapshots (row 1 cols 1–4 = S1–S4, row 2 cols 1–3 = S5–S7, all 16 tracks) with the bright amber modulator at row 2 col 4 (note 74); empty dim yellow (14), stored amber (9). Right = 7 filter snapshots (row 1 cols 5–8 = S1–S4, row 2 cols 5–7 = S5–S7, tracks 1–8 only; tracks 9–16 dark) with the bright light blue-green modulator at row 2 col 8 (note 78); empty dim pink (58), stored purple (49). Active slot green (21), target pulsing red (5); modulators always bright in bank colour and pulsing while held or while their transition runs. Long press then press saves; tap recalls; Shift + long press then press deletes. Hold a group's modulator and press one stored snapshot in that group to modulate from current settings to it over the time left in the playing pattern (jump to target when stopped); transient colours reset on release. Auto Capture Settings (settings row 6 col 6, default off) saves the starting settings to the next empty snapshot when modulating from unsaved settings. Each bank keeps its own active slot and transition.",
        "64-step page (CC 69): tap latches, hold is temporary (pad bright green 21 open, dim green 23 idle); whole grid, four bars at a time, Up/Down switch bars 1–4 and 5–8. Green = notes, dark = empty, yellow pulsing = held, white pulsing = playing; steps past the pattern length are dark and inert. Hold an XY key and tap a step to place that note; tap with no key held toggles the last note; hold a step and press XY keys to toggle pitches; hold a step and tap a later step to sustain its notes until that step.",
        "Column 8 is blank by default (all eight rows). Shift+Right cycles views forward. View (CC 79) turns all eight rows into the launch overlay; Shift creates the next pattern.",
        "Bottom-left 6x6: note grid. Column 7 rows 7–8: green normal pitch bend up/down (no centre pad, no mod-wheel mode). Press Keys a second time for Expanded view. Tracks 9–16 use custom pages (track 9 keyboard/Brain mask, track 10 punch-in FX, track 14 tape keys and tape mix, tracks 11–12 and 15–16 blank, track 13 regular Keys page).",
    ], size=10.2, width=265)
    svg.save("08-keys-hybrid.svg")


def diagram_keys_drum():
    svg = SVG(1320, 1060, "Keys mode  ·  Drum layout",
              "Drum pads; BAR, ARP, SNAPSHOT pages; BAR-only Double/Clear; Undo everywhere; Keys Mute; velocity. CC 69: 64-step.")
    gx, gy, cell, gap = 80, 185, 48, 7
    fills = {}
    labels = {}
    # Top 2x7 subpage (default Bars 2x4: rows 0-1 cols 0-3 = bars 1-8)
    for col in range(7):
        fills[(col, 0)] = OFF
        fills[(col, 1)] = OFF
    for col in range(4):
        fills[(col, 0)] = WHITE
    fills[(1, 0)] = GREEN       # bar 2 playing
    fills[(4, 1)] = MINT        # Double
    fills[(5, 1)] = DIMAMBER    # Clear notes
    fills[(6, 1)] = DIMAMBER    # Clear parameters
    # column 7: Undo at row 3 (index 2), rows 4-8 five velocity pads
    for row in (0, 1):
        fills[(6, row)] = OFF
    fills[(6, 2)] = RED
    for row in (3, 4, 5, 6, 7):
        fills[(6, row)] = GREEN
    fills[(6, 4)] = MINT       # selected default velocity (96)
    # columns 1-6 rows 3-4 dark, bottom-left 6x4 drum pads light blue
    for col in range(6):
        fills[(col, 2)] = OFF
        fills[(col, 3)] = OFF
        for row in range(4, 8):
            fills[(col, row)] = BLUE
    # column 8 full height: pattern launch shows patterns 1-8
    col8 = [BLUE, DIM, BLUE, DIM, BLUE, DIM, OFF, OFF]
    for row, fill in enumerate(col8):
        fills[(7, row)] = fill
    for col in range(4):
        labels[(col, 0)] = f"B{col + 1}"
        labels[(col, 1)] = f"B{col + 5}"
    labels[(4, 1)] = "double"
    labels[(5, 1)] = "clr\nnotes"
    labels[(6, 1)] = "clr\nparams"
    labels[(6, 2)] = "undo"
    labels[(6, 3)] = "127"
    labels[(6, 4)] = "96"
    labels[(6, 5)] = "64"
    labels[(6, 6)] = "32"
    labels[(6, 7)] = "1"
    for row in range(8):
        labels[(7, row)] = f"P{row + 1}"
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=8.5)
    svg.text(gx + 3 * (cell + gap) - gap / 2, gy - 14, "Cols 1–6", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    svg.text(gx + 6 * (cell + gap) + cell / 2, gy - 14, "Col 7", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    svg.text(gx + 7 * (cell + gap) + cell / 2, gy - 14, "Col 8", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    svg.text(gx + 3 * (cell + gap) - gap / 2, gy - 30, "Top 2x7 subpage: BAR (default)", size=10.5, fill=MUTED,
             anchor="middle", weight=700)
    # right column: Keys Mute dim red idle on drum page
    panel(svg, 590, 130, 330, 890, "Right button column")
    rows = [("Performance (CC 89)", DIMAMBER), ("View (CC 79)", DIM),
            ("64-step (CC 69)", OFF), ("Mute: Keys Mute (CC 59)", DIMRED), ("Send 1 (FX I)", LIGHTPINK),
            ("Send 2 (FX II)", DARKPURPLE), ("Mixer", AMBER), ("Shift pad", WHITE)]
    for i, (label, color) in enumerate(rows):
        y = 178 + i * 49
        button(svg, 614, y, 150, 38, label, fill=color, size=11.0)
    svg.text(614, 606, "Top: Performance tap keeps / hold is", size=11, fill=MUTED)
    svg.text(614, 624, "temporary. View: all-row launch (1–8/9–16).", size=11, fill=MUTED)
    svg.text(614, 642, "Send/Mix: full-height col 8 fader (row 0 = off).", size=11, fill=MUTED)
    svg.text(614, 660, "Keys Mute: dim red idle, red active, pulsing red muted.", size=11, fill=MUTED)
    # notes panel
    panel(svg, 950, 130, 330, 890)
    svg.text(972, 166, "Drum controls", size=17, weight=800)
    bullets(svg, 972, 202, [
        "Three top-corner pages: Left / Right cycle BAR → ARP → SNAPSHOT → BAR and show the exact page name (`BAR`, `ARP`, `SNAPSHOT`) on screen as a popup. BAR and ARP are 2x7 (rows 1–2, cols 1–7); SNAPSHOT uses rows 1–2 of all eight columns. Default BAR 2x4: row 1 cols 1–4 = bars 1–4, row 2 cols 1–4 = bars 5–8; long press sets length. Shift+Left opens the track selector.",
        "Double (row 2 col 5) and Clear notes / Clear parameters (row 2 cols 6–7) work only on the BAR page and are dark elsewhere. Undo (col 7 row 3) works on every subpage.",
        "ARP page: cols 1–4 hold toggle/hold, rate up/down, type up/down and range up/down; other pads of the block are dark.",
        "SNAPSHOT page: two 2x4 groups across rows 1–2 of all eight columns. Left = 7 parameter snapshots (row 1 cols 1–4 = S1–S4, row 2 cols 1–3 = S5–S7, all 16 tracks) with the bright amber modulator at row 2 col 4 (note 74); empty dim yellow (14), stored amber (9). Right = 7 filter snapshots (row 1 cols 5–8 = S1–S4, row 2 cols 5–7 = S5–S7, tracks 1–8 only; tracks 9–16 dark) with the bright light blue-green modulator at row 2 col 8 (note 78); empty dim pink (58), stored purple (49). Active slot green (21), target pulsing red (5); modulators always bright in bank colour and pulsing while held or while their transition runs. Long press then press saves; tap recalls; Shift + long press then press deletes. Hold a group's modulator and press one stored snapshot in that group to modulate from current settings to it over the time left in the playing pattern (jump to target when stopped); transient colours reset on release. Auto Capture Settings (settings row 6 col 6, default off) saves the starting settings to the next empty snapshot when modulating from unsaved settings. Each bank keeps its own active slot and transition.",
        "64-step page (CC 69): tap latches, hold is temporary (pad bright green 21 open, dim green 23 idle); whole grid, four bars at a time, Up/Down switch bars 1–4 and 5–8. Green = notes, dark = empty, yellow pulsing = held, white pulsing = playing; steps past the pattern length are dark and inert. Last note per track fallback 60 instrument / 53 drum; hold a step and press XY keys to toggle pitches; tap toggles the last note; hold a step and tap a later step to sustain its notes until that step.",
        "Bottom-left 6x4: 24 drum pads (light blue; dark if no sample). Keys Mute (CC 59) replaces Shift + drum pad: tap to latch (bright red) or hold (temporary), then tap drum pads to mute/unmute them (red when muted). It is dim red idle, pulsing red while any drum pad is muted, and off/inert on the instrument grid and Expanded view. Shift + drum pad no longer mutes.",
        "Column 7 rows 4–8: five green drum velocity pads, levels 127, 96 (default), 64, 32, 1 from top to bottom; tap to select and the selected pad pulses.",
        "Column 8 is blank by default. View (CC 79) opens the all-row launch overlay; column 8 views and pattern launch cover the two column 8 snapshot pads while active; Shift creates the next pattern. Up / Down transpose the active track.",
    ], size=9.7, width=265)
    svg.save("09-keys-drum.svg")


def diagram_column8_views():
    svg = SVG(1400, 1320, "Grid column 8 views and top-corner pages",
              "Shift+Right: column 8 views. Left/Right: BAR, ARP, SNAPSHOT pages (SNAPSHOT uses rows 1-2 of col 8). CC 69: 64-step.")
    views = [
        ("Blank", "all 8 rows · default", [
            (OFF, "blank"), (OFF, "blank"), (OFF, "blank"), (OFF, "blank"),
            (OFF, "blank"), (OFF, "blank"), (OFF, "blank"), (OFF, "blank")]),
        ("Velocity", "all 8 rows · 16..127", [
            (MINT, "127 current"), (LIT, "112"), (LIT, "96"), (LIT, "80"),
            (LIT, "64"), (LIT, "48"), (LIT, "32"), (LIT, "16")]),
        ("General volume", "all 8 rows · row 0 = off", [
            (OFF, "above"), (OFF, "above"), (BLUE, "level"),
            (LIT, "below"), (LIT, "below"), (LIT, "below"), (LIT, "below"), (LIT, "row 0 = off")]),
        ("Send 1 volume", "FX I · all 8 rows", [
            (OFF, "above"), (OFF, "above"), (LIGHTPINK, "level"),
            (LIT, "below"), (LIT, "below"), (LIT, "below"), (LIT, "below"), (LIT, "row 0 = off")]),
        ("Send 2 volume", "FX II · all 8 rows", [
            (OFF, "above"), (OFF, "above"), (DARKPURPLE, "level"),
            (LIT, "below"), (LIT, "below"), (LIT, "below"), (LIT, "below"), (LIT, "row 0 = off")]),
    ]
    width = 190
    gap = 18
    x0 = 40
    for i, (title, sub, pads) in enumerate(views):
        x = x0 + i * (width + gap)
        panel(svg, x, 120, width, 520)
        svg.text(x + width / 2, 160, title, size=13.5, weight=800, anchor="middle")
        svg.text(x + width / 2, 182, sub, size=9.5, fill=MUTED, anchor="middle")
        for row, (color, label) in enumerate(pads):
            y = 210 + row * 46
            button(svg, x + 22, y, 146, 38, label, fill=color, size=9.5)
        if i < len(views) - 1:
            svg.arrow(x + width + 2, 350, x + width + gap - 2, 350, color=INK, sw=2)
    svg.text(54, 680, "Press behavior", size=17, weight=800)
    end = bullets(svg, 54, 716, [
        "Column 8 views fill all eight rows. Blank is the default (no pattern LEDs, inert). Shift+Right cycles forward: Blank, Velocity, General volume, Send 1 volume, Send 2 volume. The View pad (CC 79) turns all eight rows into the launch overlay for patterns 1–8 or 9–16 (following the active pattern); opening a Keys fader closes the overlay. Shift creates and launches the next pattern. Shift+Left opens the track selector (page 1-8 dim blue 39/37, page 9-16 dim purple 51/49).",
        "Pattern launch overlay: only the View pad shows patterns. All eight rows show patterns 1–8 or 9–16 following the active pattern. Pads use Pattern view colours: light blue with notes on tracks 1–8, purple on tracks 9–16 (pulsing while queued or playing), dim white existing empty (pulsing while playing), green only on the next pattern pad while Shift is held, dark otherwise. Press a pattern to launch it.",
        "Tapping Send 1, Send 2 or Mixer in the right column selects that column 8 view for the active XY track and makes that button pulse in its colour; tapping the same button returns to Blank and another switches. Holding the button and pressing column 8 pads changes the live value only; release restores it and the previous view.",
        "Velocity: all eight rows give 16, 32, 48, 64, 80, 96, 112 and 127 (rows 0 to 7). Keys tracks default to row 7 (127); drum tracks map rows to the nearest of five levels (1, 32, 64, 96, 127), default 96. The current row is light blue-green.",
        "General volume: all eight rows set active track volume; row 0 turns the volume off (0 gain). The current level is light blue, rows below dim white, rows above dark. Track mute is on the right-column Mute pad (CC 59) in Pattern view.",
        "Send 1 / Send 2: all eight rows set the active track's stored send level (row 0 off, row 7 100%). Current level is light pink (Send 1) or dark purple (Send 2); rows below are dim white.",
        "Plain Left / Right cycle the three top-corner pages: 2x7 BAR (default), ARP, and SNAPSHOT (rows 1–2 of all eight columns; rows 1–2 of column 8 belong to the right group and override column 8 views/overlays); each change shows the exact page name (`BAR`, `ARP`, `SNAPSHOT`) on screen as a popup. Arrows show the page colour: white BAR, purple ARP, yellow SNAPSHOT. BAR is a 2x4 grid: row 1 cols 1–4 = bars 1–4, row 2 cols 1–4 = bars 5–8 (white inside length, playing bar green pulsing, dark past length; long press sets length).",
        "Double (row 2 col 5) and Clear notes / Clear parameters (row 2 cols 6–7) work only on the BAR page and are dark and inert on every other page. Undo (col 7 row 3) works on every Keys subpage. ARP uses cols 1–4 for toggle/hold, rate, type and range. SNAPSHOT has two 2x4 groups of 7 snapshots: left parameter (S1–S4 row 1 cols 1–4, S5–S7 row 2 cols 1–3, amber modulator row 2 col 4, note 74; empty dim yellow 14, stored amber 9) and right filter (S1–S4 row 1 cols 5–8, S5–S7 row 2 cols 5–7, light blue-green modulator row 2 col 8, note 78; tracks 1–8 only; empty dim pink 58, stored purple 49; active slot green 21; target pulsing red 5). Hold a group's modulator and press one stored snapshot in that group to modulate from the current settings to it over the time left in the playing pattern (jump to target when stopped); transient colours reset on release; Auto Capture Settings (row 6 col 6, default off) saves the starting settings to the next empty snapshot when modulating from unsaved settings. Long press then tap saves, tap recalls, Shift + long press then tap deletes.",
        "64-step page: right-column CC 69 opens it in Pattern view and Keys mode (tap latches, hold is temporary; pad bright green 21 open, dim green 23 idle). Whole grid, four bars at a time: rows 1–2 = steps 1–8 and 9–16 of the first bar, then the next three bars; Up/Down switch bars 1–4 and 5–8; steps past the pattern length are dark and inert. Green = notes, dark = empty, yellow pulsing = held, white pulsing = playing. Live-recorded notes round to the nearest step; pickup before the loop start counts as step 1 and positions at or past the pattern end count as the last step. Hold an XY key and tap a step to place that note; tap with no key held toggles the last note (fallback 60 instrument / 53 drum); hold a step and press XY keys to toggle pitches; hold a step and tap a later step to sustain its notes until that step. Row launcher: Pattern view Shift+Left, right-column pads 1–8 launch that row's pattern on all eight tracks of the current bank; Right closes. Track selector: Keys mode Shift+Left, right-column pads select Keys tracks 1–8 or 9–16; Right closes; an XY active track change snaps back.",
        "The keys and drum pads keep their normal colours. On the Drum Keys page CC 59 is the Keys Mute modifier (dim red idle, bright red active, pulsing red while any drum pad is muted); it is off/inert on the instrument grid and Expanded view.",
    ], size=12.0, width=1280)
    footer_y = max(1030, end + 18)
    svg.text(54, footer_y,
             "Changing the XY active track keeps the top-corner page and resets column 8 to Blank, and snaps a manual Keys track selection back;",
             size=12, fill=MUTED)
    svg.text(54, footer_y + 20,
             "toggling Keys page/Expanded view or leaving Keys mode resets the top corner to BAR and column 8 to Blank. Expanded view ignores Left / Right.",
             size=12, fill=MUTED)
    svg.save("11-column8-views.svg")


def diagram_user_settings():
    svg = SVG(1320, 820, "User settings mode",
              "Press User to open. Pads set root, scale, Brain, custom scale, quantization, length and order.")
    gx, gy, cell, gap = 70, 175, 48, 7
    fills = {}
    labels = {}
    # row 0: black keys above their naturals + brain (physical row 1 top)
    labels[(0, 0)] = "C#"
    labels[(1, 0)] = "D#"
    labels[(3, 0)] = "F#"
    labels[(4, 0)] = "G#"
    labels[(5, 0)] = "A#"
    labels[(7, 0)] = "Brain"
    for c in (0, 1, 3, 4, 5):
        fills[(c, 0)] = PURPLE
    fills[(7, 0)] = AMBER
    # row1: white keys cols0..6
    for c, name in enumerate(["C", "D", "E", "F", "G", "A", "B"]):
        labels[(c, 1)] = name
        fills[(c, 1)] = WHITE
    # row2: scales cols0..7
    for c, name in enumerate(["chromatic", "major", "dorian", "phrygian", "lydian", "mixolydian", "minor", "locrian"]):
        labels[(c, 2)] = name
        fills[(c, 2)] = BLUE
    # row3: custom below chromatic + seven custom scale save slots
    labels[(0, 3)] = "custom"
    fills[(0, 3)] = GREEN
    for c in range(1, 8):
        labels[(c, 3)] = f"slot {c}"
        fills[(c, 3)] = DIM
    # row5: settings controls
    labels[(0, 5)] = "launch\nquant"
    labels[(1, 5)] = "new pat\nlength"
    labels[(2, 5)] = "long\npress"
    labels[(3, 5)] = "scene\nquant"
    labels[(4, 5)] = "scene\norder"
    labels[(5, 5)] = "auto\ncapture"
    fills[(2, 5)] = GREEN
    for c in (0, 1, 3, 4, 5):
        fills[(c, 5)] = DIM
    # blank/dark rows
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=8.5)
    svg.text(gx + 4 * (cell + gap) - gap / 2, gy - 12, "8 × 8 settings grid · rows 1 to 8 top to bottom",
             size=12, fill=MUTED, anchor="middle", weight=600)
    # row labels left
    for r, label in [(0, "Row 1"), (1, "Row 2"), (2, "Row 3"), (3, "Row 4"), (5, "Row 6")]:
        svg.text(gx - 12, gy + r * (cell + gap) + cell / 2 + 4, label, size=10.5,
                 fill=MUTED, anchor="end", weight=700)
    # notes panel
    panel(svg, 560, 120, 720, 650, "Settings")
    end = bullets(svg, 586, 178, [
        "Rows 1–2: root keys (sharps above their naturals) and Brain. Keys outside the chosen key/scale are dimmed. Press a key to set root; Brain replaces both root and scale.",
        "Row 3: scales — chromatic, major, dorian, phrygian, lydian, mixolydian, minor, locrian.",
        "Row 4, pad 1: custom scale, below chromatic. Tap to select; hold to edit the 12-note keyboard (root stays on).",
        "Row 4, pads 2–8: custom scale save slots. Hold for the long press time until it flashes, press again to save, any other pad cancels; tap a saved slot to recall. Shift + long press a saved slot until it pulses red, then press again to delete.",
        "Row 6, pad 1: launch quantization. Cycles off, 1/32, 1/16, 1/8, 1/4, 1/2, 1 bar, 2–8 bars, pattern.",
        "Row 6, pad 2: new pattern length. Cycles 1 to 8 bars (default 1).",
        "Row 6, pad 3: long press time. Cycles short 150 ms, medium 250 ms, long 350 ms (default).",
        "Row 6, pad 4: scene launch quantization. Uses the same choices as launch quantization, including 2–8 bars.",
        "Row 6, pad 5: scene order. Descending (default, purple) or ascending (light blue).",
        "Row 6, pad 6: Auto Capture Settings. Off (default, dim white) or on (green); saves the starting settings to the next empty snapshot when modulating from unsaved settings.",
        "Row 6, pad 7: dark. The old Keys layout setting is removed; Keys mode always starts on the Keys page.",
        "Other pads are dark. Settings save in the LAUNCXY settings on the OP-XY. A short popup on the OP-XY screen shows the new setting.",
    ], size=12.5, width=650)
    dy = max(520, end + 20)
    svg.text(586, dy, "Defaults", size=16, weight=800)
    svg.lines(602, dy + 30, [
        "Root C · scale chromatic · Brain off · launch quantization 1/32 · new pattern length 1 bar",
        "Long press long (350 ms) · scene launch quantization 1/32 · scene order descending",
        "LAUNCXY is on by default. The enable setting has no Launchpad pad now.",
    ], size=12, fill=INK, anchor="start", weight=500, leading=1.45)
    # mini legend chips
    cy = max(680, dy + 125)
    chip(svg, 586, cy, AMBER, "Brain on", size=11)
    chip(svg, 700, cy, GREEN, "Custom / selected", size=11)
    chip(svg, 884, cy, BLUE, "Scale / value pad", size=11)
    chip(svg, 1070, cy, PURPLE, "Black keys", size=11)
    svg.save("12-user-settings.svg")


# ---------------------------------------------------------- user guide diagrams

def _user_shell(svg, active_mode, right_labels, right_colours):
    """Clean controller shell with the active mode button highlighted."""
    svg.rect(40, 110, 690, 750, fill=BODY, rx=28, stroke="#090c11", sw=2)
    top = ["Up", "Down", "Left", "Right", "Session", "Scene", "Keys", "User"]
    bx, by = 66, 136
    for label in top:
        fill = GREEN if label == active_mode else OFF
        text_fill = INK if label == active_mode else "#f4f6fa"
        button(svg, bx, by, 72, 36, label, fill=fill, text_fill=text_fill, size=10.5)
        bx += 80
    gx, gy, cell, gap = 90, 260, 50, 7
    rx = gx + 8 * (cell + gap) + 18
    for i, (label, colour) in enumerate(zip(right_labels, right_colours)):
        fill = colour
        text_fill = INK if fill in (WHITE, LIT, YELLOW, GREEN) else (
            "#f4f6fa" if fill == OFF else text_for_fill(fill))
        button(svg, rx, gy + i * 54, 102, 42, label, fill=fill,
               text_fill=text_fill, size=9.5)
    return gx, gy, cell, gap, rx


def diagram_user_session():
    svg = SVG(1400, 900, "Session (Pattern view)",
              "Press Session. Tap a pattern pad to launch it.")
    right_labels = ["Performance", "View", "64-step", "Mute",
                    "Send 1", "Send 2", "Mixer", "Shift"]
    right_colours = [DIMAMBER, DIM, DIMMINT, DIMRED,
                     LIGHTPINK, DARKPURPLE, AMBER, WHITE]
    gx, gy, cell, gap, rx = _user_shell(svg, "Session", right_labels, right_colours)
    fills, labels = {}, {}
    for col in range(8):
        for row in range(8):
            fills[(col, row)] = OFF
    # Track columns hold a few patterns each.
    for col in range(8):
        fills[(col, 0)] = BLUE
        fills[(col, 1)] = BLUE if col != 2 else DIMBLUE
    fills[(0, 0)] = PURPLE        # selected track, playing pattern
    fills[(2, 0)] = DIMBLUE       # muted track
    fills[(2, 1)] = DIMBLUE
    fills[(3, 1)] = DIM          # existing empty pattern
    fills[(0, 2)] = DIM          # empty pattern on selected track
    labels[(0, 0)] = "play"
    labels[(0, 1)] = "notes"
    labels[(0, 2)] = "empty"
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=9)
    svg.text(gx + 2, gy - 62, "Columns = tracks (1–8 or 9–16)   Rows = patterns (1–8 or 9–16)",
             size=11.5, fill="#dce4ee", weight=700)
    for col in range(8):
        svg.text(gx + col * (cell + gap) + cell / 2, gy - 34, "T3 muted" if col == 2 else f"T{col + 1}",
                 size=10.5, fill="#9aa5b5", anchor="middle", weight=700)
    for row in range(8):
        svg.text(gx - 12, gy + row * (cell + gap) + cell / 2 + 4, str(row + 1),
                 size=10.5, fill="#9aa5b5", anchor="end", weight=700)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 28,
             "Up / Down change the pattern page. Left / Right change the track bank.",
             size=12.5, fill="#dce4ee", weight=600)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 52,
             "The selected track's playing pattern shows purple; other patterns show their track colour.",
             size=11.5, fill="#9aa5b5", weight=500)
    # right side panel
    panel(svg, 750, 110, 610, 750, "How to use Session")
    bullets(svg, 778, 172, [
        "Press Session to open the pattern grid.",
        "Tap a pattern pad to launch that pattern.",
        "Hold Shift, then tap the green pad to create and launch a new pattern.",
        "Hold a used pattern pad, then tap an empty pad in the same column to copy it.",
        "Tap View, then tap a bar pad to set the pattern length.",
        "Tap the 64-step pad to edit the track step by step. Tap it again to close.",
        "Tap Mute, Send 1, Send 2 or Mixer, then press a pad in a track column to change that track.",
        "Hold Shift and press Left to launch a whole pattern row on all tracks of the bank.",
        "Hold Shift and long press a pattern pad, then press it again to delete it.",
    ], size=14, width=540, item_gap=12)
    svg.save("user-session.svg")


def diagram_user_scene():
    svg = SVG(1400, 900, "Scene / Song",
              "Press Scene. Top four rows are the 32 song slots. Bottom four rows are the scenes.")
    right_labels = ["Performance", "View", "Label", "Mute",
                    "Send 1", "Send 2", "Mixer", "Shift"]
    right_colours = [DIMAMBER, DIM, PINK, DIMRED,
                     LIGHTPINK, DARKPURPLE, AMBER, WHITE]
    gx, gy, cell, gap, rx = _user_shell(svg, "Scene", right_labels, right_colours)
    fills, labels = {}, {}
    for col in range(8):
        for row in range(8):
            fills[(col, row)] = OFF
    # Song slots: top four rows, slot 1 at the top-left, left to right across rows.
    for slot in (0, 1, 2, 3):
        fills[(slot, 0)] = WHITE if slot == 0 else PURPLE
    # Scenes: bottom four rows, 1 at top-left of the scene half.
    fills[(0, 4)] = GREEN
    for col in (3, 6):
        fills[(col, 4)] = PURPLE
    fills[(2, 5)] = PURPLE
    for i in range(64):
        col, row = i % 8, i // 8
        if row < 4:
            labels[(col, row)] = f"S{row * 8 + col + 1}"
        else:
            labels[(col, row)] = str((row - 4) * 8 + col + 1)
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=8.5)
    svg.text(gx + 2, gy - 62, "Top 4 rows = song slots (slot 1 top-left, across rows)   Bottom 4 rows = scenes",
             size=11.5, fill="#dce4ee", weight=700)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 28,
             "Left / Right change the scene page. Song slots follow their scene's colour.",
             size=12.5, fill="#dce4ee", weight=600)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 52,
             "White pulsing slot = song playhead. Green = current scene. Purple = other used scenes.",
             size=11.5, fill="#9aa5b5", weight=500)
    panel(svg, 750, 110, 610, 750, "How to use Scene / Song")
    bullets(svg, 778, 172, [
        "Press Scene to open scenes and the song.",
        "Tap a used scene pad to play and loop it. Cues wait for the scene launch timing.",
        "Tap a used song slot to play the song from that slot.",
        "Hold a scene pad, then tap the next free song slot to add it to the song.",
        "Hold Scene and tap an empty scene pad to save the current scene there.",
        "Left / Right change the scene page (scenes 1–32, 33–64, 65–96, 97–99).",
        "Hold Label, then tap a scene or song slot to change its colour label.",
        "Hold Shift and long press a scene or song slot, then press it again to delete it.",
        "Scene order (ascending or descending) is set in User settings.",
    ], size=14, width=540, item_gap=12)
    svg.save("user-scene.svg")


def diagram_user_keys():
    svg = SVG(1400, 920, "Keys mode",
              "Press Keys. Play notes on the pads. Left / Right choose the top page.")
    right_labels = ["Performance", "View", "64-step", "Mute",
                    "Send 1", "Send 2", "Mixer", "Shift"]
    right_colours = [DIMAMBER, DIM, DIMMINT, OFF,
                     LIGHTPINK, DARKPURPLE, AMBER, WHITE]
    gx, gy, cell, gap, rx = _user_shell(svg, "Keys", right_labels, right_colours)
    fills, labels = {}, {}
    for col in range(8):
        for row in range(8):
            fills[(col, row)] = OFF
    # Top BAR page: bars 1-4 on row 1, bars 5-8 on row 2, then Double and Clear pads.
    for col in range(4):
        fills[(col, 0)] = WHITE
    fills[(1, 0)] = GREEN
    fills[(4, 1)] = MINT
    fills[(5, 1)] = DIMAMBER
    fills[(6, 1)] = DIMAMBER
    labels[(0, 0)] = "B1"
    labels[(1, 0)] = "B2"
    labels[(2, 0)] = "B3"
    labels[(3, 0)] = "B4"
    for col in range(4):
        labels[(col, 1)] = f"B{col + 5}"
    labels[(4, 1)] = "double"
    labels[(5, 1)] = "clear\nnotes"
    labels[(6, 1)] = "clear\nparams"
    # Undo and pitch bend in column 7.
    fills[(6, 2)] = RED
    labels[(6, 2)] = "undo"
    fills[(6, 6)] = GREEN
    fills[(6, 7)] = GREEN
    labels[(6, 6)] = "bend\nup"
    labels[(6, 7)] = "bend\ndown"
    # Bottom-left 6x6 note grid.
    for col in range(6):
        for row in range(2, 8):
            fills[(col, row)] = WHITE
    fills[(0, 7)] = BLUE
    labels[(0, 7)] = "root"
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=8.5)
    svg.text(gx + 2, gy - 62,
             "Top pages (BAR shown): press Left / Right for BAR, ARP and SNAPSHOT",
             size=11.5, fill="#dce4ee", weight=700)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 28,
             "Bottom-left 6 × 6 = notes. Column 8 (rightmost pad column) is blank by default.",
             size=12.5, fill="#dce4ee", weight=600)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 52,
             "Pitch bend pads sit beside the notes. On a drum track they become velocity pads.",
             size=11.5, fill="#9aa5b5", weight=500)
    panel(svg, 750, 110, 610, 770, "How to use Keys")
    bullets(svg, 778, 172, [
        "Press Keys to play the active track.",
        "Press Keys again on an instrument track for the full 8 × 8 note grid (Expanded view).",
        "Up / Down change the octave.",
        "Left / Right choose the top page: BAR (default), ARP or SNAPSHOT.",
        "BAR: long press a bar pad to set the pattern length. Double and Clear notes / Clear parameters are on this page. Undo works on every page.",
        "ARP: switch the arpeggiator on or off, hold notes, and change rate, type and range.",
        "SNAPSHOT: tap a stored pad to recall it, long press then press again to save, hold Shift and long press then press again to delete. Hold the amber pad (parameters) or light blue-green pad (filters) and tap a stored snapshot to morph to it.",
        "Hold Shift and press Left to choose a track. Hold Shift and press Right to change the column 8 view.",
        "Tap View to launch patterns from column 8. Tap the 64-step pad to edit the track step by step.",
        "On a drum track the pads become drum pads. Tap a velocity pad in column 7 to set hit strength; tap Mute, then a drum pad to mute it.",
    ], size=12.6, width=540, item_gap=9)
    svg.save("user-keys.svg")


def _guide_top_right(svg, mode_labels, right_labels, right_colours, active_modes=(), gx=90):
    """Dark controller body with plain top and right buttons for user diagrams."""
    svg.rect(40, 110, 690, 750, fill=BODY, rx=28, stroke="#090c11", sw=2)
    top = ["Up", "Down", "Left", "Right", "Session", "Scene", "Keys", "User"]
    for i, label in enumerate(top):
        fill = GREEN if label in active_modes else OFF
        text_fill = INK if fill == GREEN else "#f4f6fa"
        button(svg, 66 + i * 80, 136, 72, 36, label, fill=fill,
               text_fill=text_fill, size=10.5)
    gy, cell, gap = 260, 50, 7
    rx = gx + 8 * (cell + gap) + 18
    for i, (label, colour) in enumerate(zip(right_labels, right_colours)):
        text_fill = INK if colour in (WHITE, LIT, YELLOW, GREEN) else (
            "#f4f6fa" if colour == OFF else text_for_fill(colour))
        button(svg, rx, gy + i * 54, 102, 42, label, fill=colour,
               text_fill=text_fill, size=9.5)
    return gx, gy, cell, gap, rx


def diagram_user_sequencer():
    svg = SVG(1400, 900, "64-step page (sequencer)",
              "Open it with the 64-step pad in Session or Keys mode. Tap the pad again to close.")
    right_labels = ["Performance", "View", "64-step", "Mute",
                    "Send 1", "Send 2", "Mixer", "Shift"]
    right_colours = [DIMAMBER, OFF, GREEN, OFF, OFF, OFF, OFF, WHITE]
    gx, gy, cell, gap, rx = _guide_top_right(
        svg, None, right_labels, right_colours, active_modes=("Up", "Down"))
    fills, labels = {}, {}
    for col in range(8):
        for row in range(8):
            fills[(col, row)] = OFF
    # Bar 1 and bar 2 have notes; bars 3 and 4 are past the pattern length.
    fills[(0, 0)] = GREEN
    fills[(2, 0)] = YELLOW
    fills[(3, 0)] = WHITE
    fills[(4, 0)] = LIT
    labels[(0, 0)] = "note"
    labels[(2, 0)] = "held"
    labels[(3, 0)] = "play"
    fills[(0, 1)] = GREEN
    for col in (0, 1, 5):
        fills[(col, 2)] = GREEN
    fills[(6, 3)] = GREEN
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=8.5)
    svg.text(gx + 2, gy - 62,
             "Each pad is one step. A bar takes two rows: steps 1–8, then 9–16.",
             size=11.5, fill="#dce4ee", weight=700)
    for col in range(8):
        svg.text(gx + col * (cell + gap) + cell / 2, gy - 26, f"Step {col + 1}",
                 size=9.5, fill="#9aa5b5", anchor="middle", weight=700)
    for row in range(0, 8, 2):
        svg.text(gx - 12, gy + row * (cell + gap) + cell + 4, f"Bar {row // 2 + 1}",
                 size=10, fill="#9aa5b5", anchor="end", weight=700)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 28,
             "Up / Down switch bars 1–4 and bars 5–8. Steps past the pattern length are dark.",
             size=12, fill="#dce4ee", weight=600)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 52,
             "Green = notes. Dark = empty. Yellow pulsing = held step. White pulsing = playing step.",
             size=11, fill="#9aa5b5", weight=500)
    panel(svg, 750, 110, 610, 750, "How to use the 64-step page")
    bullets(svg, 778, 172, [
        "Open it with the 64-step pad in Session or Keys mode. Tap the pad again to close.",
        "The grid shows four bars at a time. Up / Down switch between bars 1–4 and bars 5–8.",
        "Tap a step with notes to turn them off. Tap it again to put them back on.",
        "Tap an empty step to add the last note you played on the track.",
        "Hold a key on the OP-XY and tap a step to add or remove that note.",
        "Hold a step, then tap a later step to set how long its notes last.",
        "In Session it edits the track selected on the OP-XY. In Keys mode it edits the Keys track.",
        "Every edit can be undone.",
    ], size=13.4, width=540, item_gap=12)
    svg.save("user-sequencer.svg")


def diagram_user_performance():
    svg = SVG(1400, 900, "Performance page",
              "Tap the Performance pad at the top of the right column to open it. Tap it again to leave.")
    right_labels = ["Performance", "View", "64-step", "Mute",
                    "Send 1", "Send 2", "Mixer", "Shift"]
    right_colours = [AMBER, OFF, OFF, OFF, OFF, OFF, OFF, WHITE]
    gx, gy, cell, gap, rx = _guide_top_right(
        svg, None, right_labels, right_colours, active_modes=(), gx=118)
    # Session shows amber while the Performance page is open.
    button(svg, 66 + 4 * 80, 136, 72, 36, "Session", fill=AMBER,
           text_fill="#ffffff", size=10.5)
    fills, labels = {}, {}
    for col in range(8):
        fills[(col, 0)] = PINK
        fills[(col, 1)] = PURPLE
        for row in (2, 3, 4):
            fills[(col, row)] = BLUE
        for row in (5, 6, 7):
            fills[(col, row)] = RED if col < 4 else AMBER
    draw_grid(svg, gx, gy, cell=cell, gap=gap, fills=fills, labels=labels, font=9)
    svg.text(gx + 2, gy - 62,
             "Each column is a track. Hold pads to play effects or keys.",
             size=11.5, fill="#dce4ee", weight=700)
    for col in range(8):
        svg.text(gx + col * (cell + gap) + cell / 2, gy - 26, f"T{col + 1}",
                 size=10, fill="#9aa5b5", anchor="middle", weight=700)
    for label, row in [("Sends", 1), ("Tape keys", 3), ("Punch-in FX", 6)]:
        svg.text(gx - 12, gy + row * (cell + gap) + cell / 2 + 4, label,
                 size=10, fill="#9aa5b5", anchor="end", weight=700)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 28,
             "Top 2 rows = send holds. Middle 3 rows = tape keys. Bottom 3 rows = punch-in effects.",
             size=12, fill="#dce4ee", weight=600)
    svg.text(gx + 2, gy + 8 * (cell + gap) + 52,
             "Punch-in effects: left 12 red for drums, right 12 amber for instruments.",
             size=11, fill="#9aa5b5", weight=500)
    panel(svg, 750, 110, 610, 750, "How to use the Performance page")
    bullets(svg, 778, 172, [
        "Tap the Performance pad at the top of the right column to keep the page open. Hold it to open only while held. Tap it again to leave.",
        "Bottom three rows: 24 punch-in effects. The left 12 are for drums (red). The right 12 are for instruments (amber). Hold pads to run them. Hold several pads at once to combine them.",
        "Middle three rows: 24 tape keys. Hold a pad to play its note.",
        "Top two rows: sends for tracks 1–8. Hold a pink pad to set that track's Send 1 to maximum. Hold a purple pad for Send 2. Release to restore the previous level.",
        "Held pads pulse and turn white while they sound.",
        "The Session button shows amber while the Performance page is open.",
    ], size=13.4, width=540, item_gap=13)
    svg.save("user-performance.svg")


def render_pngs():
    chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    if not chrome:
        for candidate in ("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
                          "/Applications/Chromium.app/Contents/MacOS/Chromium"):
            if Path(candidate).exists():
                chrome = candidate
                break
    if not chrome:
        print("No Chrome found; SVG files written, PNG copies skipped.")
        return
    for svg_path in sorted(OUT.glob("*.svg")):
        text = svg_path.read_text(encoding="utf-8")
        import re
        m = re.search(r'width="(\d+)" height="(\d+)"', text)
        w, h = (int(m.group(1)), int(m.group(2))) if m else (1320, 800)
        png_path = svg_path.with_suffix(".png")
        cmd = [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars",
               "--force-device-scale-factor=1", f"--window-size={w},{h}",
               f"--screenshot={png_path}", svg_path.as_uri()]
        try:
            subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
        except Exception as exc:
            print(f"PNG render failed for {svg_path.name}: {exc}")
    print(f"Wrote SVG and PNG diagrams to {OUT}")


def main():
    diagram_overview()
    diagram_pattern_view()
    diagram_fader_pages()
    diagram_delete_views()
    diagram_scene_mode()
    diagram_performance()
    diagram_keys_full()
    diagram_keys_hybrid()
    diagram_keys_drum()
    diagram_column8_views()
    diagram_user_settings()
    diagram_user_session()
    diagram_user_scene()
    diagram_user_keys()
    diagram_user_sequencer()
    diagram_user_performance()
    render_pngs()


if __name__ == "__main__":
    main()
