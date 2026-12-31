# Launchpad colors

The Launchpad Mini MK3 and Launchpad Pro MK3 share the same 128-entry Programmer mode palette, numbered 0 to 127. LAUNCXY sends one palette number for each pad or button. It sends the color as static (channel 1) or pulsing (channel 3); it does not use flashing (channel 2). The tables below use the Mini button names; on the Pro MK3 the same colors apply to the mapped physical buttons (see [PRO_MK3.md](PRO_MK3.md)).

Use the number when you ask for a color. The names and hex values below are guides for the screen. The real LEDs can look different.

## Palette

![Launchpad Mini MK3 color palette](launchpad-palette.png)

The hex values are converted from Novation's 6-bit RGB palette (0 to 63 per channel) to 8-bit hex for preview. The palette numbers and layout match the Launchpad Mini [MK3] Programmer's Reference Manual, page 11.

## Colors used now

| Area | Item | Current color |
| --- | --- | --- |
| Top buttons | Active Session, Scene, Keys or User button | Green (21) |
| Top buttons | Session in Performance page | Amber (9) |
| Top buttons | Other mode buttons | Dim white (1) |
| Top buttons | Active arrow | Green (21) |
| Top buttons | Other arrow | Dim white (1) |
| Pattern grid | Existing empty pattern | Dim white (1); pulses when playing |
| Pattern grid | Missing pattern, or slot below the last pattern without Shift | Off (0) |
| Pattern grid | Next pattern pad only, Shift held | Green (21) |
| Pattern grid | Pattern with notes, tracks 1 to 8 | Light blue (37); pulses when queued or playing |
| Pattern grid | Pattern with notes, tracks 9 to 16 | Purple (49); pulses when queued or playing |
| Pattern grid | Actively playing pattern on the selected track, with notes | Purple (49), pulsing |
| Pattern grid | Actively playing pattern on the selected track, empty | Dim pink (58), pulsing |
| Pattern grid | Muted track column | Every lit pad is dimmed (37 to 39, 49 to 51, 58 to 59, 21 to 23, 3 to 1) and keeps its pulse; off pads stay off |
| Pattern delete (Shift + long press) | Armed pattern delete target | Red (5), pulsing; second press deletes it |
| Pattern, Scene and Keys right column | Performance button (CC 89, top): idle / Performance page open | Dim amber (10) / Amber (9) |
| Pattern, Scene and Keys right column | View button (CC 79): Pattern/Scene idle / bar view open / Keys idle / Keys launch overlay open | Dim white (1) / White (3) / Dim white (1) / Light blue (37) |
| Pattern, Scene and Keys right column | CC 69: Pattern/Keys 64-step page closed / open (tap latches, hold is temporary) / Scene Label held | Dim green (23) / Green (21) / Bright pink (95) |
| Pattern and Keys right column | Shift+Left alternative right column mode, page 1-8 / page 9-16: every pad in the column (including Shift) is dim blue / dim purple | Page 0 Dim blue (39) with the selected Keys track pad Light blue (37); page 1 Dim purple (51) with the selected track Purple (49) |
| Pattern and Keys top arrows | Alternative right column mode: Right (close) / Left / Up, Down page arrows | Green (21) / Off (0) / Green (21) for the active page, dim white (1) otherwise |
| Pattern, Scene and Keys right column | Mute button (CC 59, Pattern and Scene views): no track muted / any track muted | Dim red (7) / Red (5), pulsing |
| Keys mode | Keys Mute button (CC 59, drum page only): idle / latched or held active / any drum pad muted / instrument grid or Expanded view | Dim red (7) / Red (5) / Red (5), pulsing / Off (0) |
| Pattern, Scene and Keys right column | Send 1 button (Keys Expanded view: Off) | Light pink (56); pulses while its fader view is active |
| Pattern, Scene and Keys right column | Send 2 button (Keys Expanded view: Off) | Dark purple (51); pulses while its fader view is active |
| Pattern, Scene and Keys right column | Mixer button (Keys Expanded view: Off) | Amber (9); pulses while its fader view is active |
| Pattern, Scene and Keys right column | Shift pad (every mode) | White (3) |
| Pro MK3 only | Top Custom (CC 96): Performance open / otherwise | Amber (9) / Dim white (1) |
| Pro MK3 only | Bottom Setup (CC 1): User settings open / otherwise (including LAUNCXY off) | Green (21) / Dim white (1) |
| Pro MK3 only | Left Play (CC 20): playing / stopped | Green (21) / Dim white (1) |
| Pro MK3 only | Left Record (CC 10): recording / not recording | Red (5) / Dim red (7) |
| Pro MK3 only | Right-column Send 1 (CC 49), Send 2 (CC 39) and Mixer (CC 29) | Off (0), inert |
| Pro MK3 only | Bottom Sends (CC 6 = Send 1): active / otherwise; Device/Tempo (CC 7 = Send 2): active / otherwise | Light pink (56), pulsing / Dim white (1); Dark purple (51), pulsing / Dim white (1) |
| Pro MK3 only | Track Select in mute view: unmuted / muted | Dim red (7) / Red (5); the grid bottom row is unchanged |
| 64-step page | Step with notes / empty / held / playing / note length span | Green (21) / Off (0) / Yellow (13), pulsing / White (3), pulsing / Dim white (1) |
| Pattern view | Bottom-row bar view, bar inside length / playing bar / past length | White (3) / Green (21), pulsing / Off (0); tap sets the active pattern length |
| Pattern view | Bottom-row mute view (Mini), track unmuted / muted | Dim red (7) / Red (5) |
| Performance page | Percussion punch-in FX pads | Red (5); pulse while held; white while sounding |
| Performance page | Melodic punch-in FX pads | Amber (9); pulse while held; white while sounding |
| Performance page | Tape keys | Light blue (37); pulse while held; white while sounding |
| Performance page | Send hold rows: top (Send 1 max) / lower (Send 2 max) | Pink (82) / Purple (49) |
| Performance page | Right column Performance / Shift pad / other buttons | Amber (9) / White (3) / Off (0) |
| Mixer faders | Lit range below the level | Dim white (1) |
| Mixer faders | Current volume level (all 8 rows; row 0 = off/0 gain) | Light blue (37) |
| Send faders | Lit range below the level | Dim white (1) |
| Send faders | Send 1 level / Send 2 level | Light pink (56) / Dark purple (51) |
| Scene mode | Used current scene, default / with colour label | Green (21) / label colour |
| Scene mode | Other used scene, default / with colour label | Purple (49) / label colour |
| Scene mode | Scene colour labels (Label cycles) | 0 default, 1 light blue (37), 2 green (21), 3 yellow (13), 4 amber (9), 5 pink (82), 6 bright magenta (53), 7 bright orange (96) |
| Scene mode | Queued scene or queued song slot | Scene colour, pulsing |
| Scene mode | Label hold on a scene or song slot | Scene colour, pulsing on the scene pad and all its song instances |
| Scene mode | Scene or song slot armed for delete (Shift + long press) | Red (5), pulsing; second press deletes it |
| Scene mode | Unused scene | Off (0) |
| Scene mode | Song slot, used / empty | Scene colour, purple (49) by default / Off (0) |
| Scene mode | Song playhead slot | White (3), pulsing |
| Scene mode | Next append slot while a scene pad is held | Dim white (1) |
| Scene mode | Right column: Performance / View (idle/active) / Label held / Mute (idle/any muted) / Send 1 / Send 2 / Mixer / Shift | Dim amber (10) / Dim white (1), white (3) / Bright pink (95) / Dim red (7), red (5) pulsing / Light pink (56) / Dark purple (51) / Amber (9) / White (3) |
| Scene mode | Left / Right scene page arrows | Purple (49) |
| Keys mode | Root pitch class | Light blue (37) |
| Keys mode | Other note | White (3) |
| Keys mode | Note playing now / playing while recording | Green (21) / Red (5) |
| Keys mode | Note outside Brain scale (chromatic) | Off (0) |
| Keys mode | Drum pad / drum pad playing / muted drum pad | Light blue (37) / White (3) / Red (5) |
| Keys mode | Drum pad without a sample | Off (0) |
| Keys mode | Pitch bend up or down pad (column 7 rows 7 and 8 only; no centre pad) / held | Green (21); pulse while held |
| Keys mode | Drum velocity pads (column 7 rows 4-8, levels 127, 96, 64, 32, 1 from top to bottom) / selected | Green (21); selected pad pulses |
| Keys mode custom | Track 9 keyboard: white key / purple key / held or playing note | White (3) / Purple (49) / Green (21), pulsing when held |
| Keys mode custom | Track 9 Brain track mask row (row 4): on / off | Green (21) / Dim red (7) |
| Keys mode custom | Track 10 punch-in FX pads: percussion / instrument / held or sounding | Red (5) / Amber (9) / White (3), pulsing |
| Keys mode custom | Track 14 tape keys / tape mix fader marker / 0% marker / lit range | Light blue (37) (white pulsing while held) / Light blue (37) / Red (5) / Dim white (1) |
| Keys mode custom | Tracks 15–16 FX I/II send fader marker / 0% marker / lit range | Light blue (37) / Red (5) / Dim white (1) |
| Keys mode | Undo pad (column 7 row 3, row_up 5, every Keys subpage), undo available / undo not available / long press armed | Red (5) / Dim red (7) / Red (5), pulsing |
| Keys mode | Double pad (row 2 column 5, row_up 6 column 4, BAR page only): pattern 4 bars or less / over 4 bars or none / long press armed | Light blue-green (33) / Off (0) / Red (5), pulsing; second press doubles the loop |
| Keys mode | Keys page and Drum Keys Clear notes / Clear parameters pads (row 2 columns 6 and 7, row_up 6 columns 5 and 6, BAR page only), idle / long press armed | Dim amber (10) / Dim amber (10), pulsing; Off (0) on other top-corner pages |
| Keys mode | Top-corner BAR page (2x4: rows 1 and 2, columns 1 to 4): bar inside length / playing bar / bar past length | White (3) / Green (21), pulsing / Off (0); long press sets the length to that bar |
| Pattern view and Keys mode | 64-step page (CC 69, whole 8x8 grid, four bars at a time): step with notes / empty step / held step / playing step / step past the pattern length | Green (21) / Off (0) / Yellow (13), pulsing / White (3), pulsing / Off (0), inert. Live-recorded notes round to the nearest step; pickup before the loop start clamps to step 1 and positions at or past the pattern end clamp to the last step |
| Keys mode | SNAPSHOT page modulators, always bright in their bank colour and pulsing while held or while their transition runs: parameter (row 2 column 4, row_up 6 col 3, note 74) / filter (row 2 column 8, row_up 6 col 7, note 78) | Yellow (13) / Light blue-green (33) |
| Keys mode | ARP page toggle, off / on | Purple (49) / Green (21) |
| Keys mode | ARP page Hold pad, arp off / arp on, hold off / hold on | Off (0) / Dim white (1) / Purple (49) |
| Keys mode | ARP page rate, type and range option pads, arp off / arp on | Off (0) / Purple (49) |
| Keys mode | SNAPSHOT page parameter snapshot pads (left group: row 1 cols 1-4 = S1-S4, row 2 cols 1-3 = S5-S7): empty / stored / armed to store / armed to delete | Dim yellow (14) / Amber (9) / White (3), pulsing / Red (5), pulsing |
| Keys mode | SNAPSHOT page filter snapshot pads (right group, tracks 1-8: row 1 cols 5-8 = S1-S4, row 2 cols 5-7 = S5-S7): empty / stored / armed to store / armed to delete | Dim pink (58) / Purple (49) / White (3), pulsing / Red (5), pulsing |
| Keys mode | SNAPSHOT page level snapshot pads (right group, track 14 tape mix / track 15 FX I / track 16 FX II): empty / stored | Dim white (1) / Light blue (37) |
| Keys mode | Settings Track 11 mode pad: Keys / Drums | Light blue (37) / Green (21) |
| Keys mode | Snapshot active slot / modulation target | Green (21) always / Red (5), pulsing while modulating |
| Keys mode | Bend pads (column 7 rows 7 and 8): row 7 up / row 8 down; no centre pad and no mod-wheel mode | Green (21), pulsing while held |
| Keys mode | Column 8 velocity / volume / FX I / FX II fader current row (all 8 rows; volume row 0 = off) | Light blue-green (33) / Light blue (37) / Light pink (56) / Dark purple (51) |
| Keys mode | Column 8 fader rows below current level / rows above | Dim white (1) / Off (0) |
| Keys mode | Column 8 default view (all eight rows) | Off (0), inert (no pattern LEDs) |
| Keys mode | View pad column 8 pattern launch overlay (all eight rows, patterns 1 to 8 or 9 to 16 for the active pattern); only place patterns show in Keys | Light blue (37) with notes on tracks 1 to 8, purple (49) on tracks 9 to 16, pulsing while playing or queued; empty dim white (1), pulsing while playing; next pattern pad green (21) while Shift is held; missing off (0) |
| Keys mode | Column 8 launch overlay on a muted track | Every lit pad is dimmed (37 to 39, 49 to 51, 21 to 23) and keeps its pulse; off pads stay off |
| Keys mode | Left / Right arrows for the top-corner page: BAR / ARP / SNAPSHOT | White (3) / Purple (49) / Yellow (13) |
| Keys mode | Left / Right arrows outside a top-corner page | Off (0) |
| User settings | White key / Black key | White (3) / Purple (49) |
| User settings | White key / Black key outside chosen key/scale | Dim white (1) / Dim purple (51) |
| User settings | Scale pad / Quantization buttons | Light blue (37) / Dim white (1) |
| User settings | New pattern length, 1 / 2 / 3 / 4 / 5 / 6 / 7 / 8 bars | Green (21) / Light blue (37) / Purple (49) / Amber (9) / Pink (82) / Bright pink (95) / Bright magenta (53) / Bright orange (96) |
| User settings | Long press time, short / medium / long | Light blue (37) / Green (21) / Purple (49) |
| User settings | Selected root, scale or active quantization button | Green (21) |
| User settings | Brain pad, off / on | Amber (9) / Green (21) |
| User settings | Custom scale edit: root / included note / off note | Green (21) / White (3), pulsing / Dim red (7) |
| User settings | Custom scale slots: empty / stored / selected / armed save / armed delete | Dim white (1) / Dim light blue-green (35) / Light blue-green (33) / White (3), pulsing / Red (5), pulsing |
| User settings | Scene order, descending / ascending | Purple (49) / Light blue (37) |
| User settings | Auto Capture Settings pad, off / on | Dim white (1) / Green (21) |
| User settings | Right column: Shift pad / other buttons (Performance, View, Mute, sends, mixer) | White (3) / Off (0) |

## How to ask for a change

Name the pad or function, the palette number, and whether it should pulse. For example:

- "Make the Shift create pad green (21)."
- "Make the Shift pad light blue (37), pulsing when held."
- "Make the mute pad dim red (7)."

## Full palette

Approximate color names are for orientation only. The number is the exact palette entry.

| Index | Color | Preview hex | Index | Color | Preview hex |
| ---: | --- | --- | ---: | --- | --- |
| 0 | off | `#000000` | 1 | dim white | `#1c1c1c` |
| 2 | grey | `#7d7d7d` | 3 | white | `#ffffff` |
| 4 | bright red | `#ff4949` | 5 | red | `#ff0000` |
| 6 | dark red | `#550000` | 7 | dim red | `#180000` |
| 8 | bright orange | `#ffba69` | 9 | amber | `#ff5100` |
| 10 | dark orange | `#551c00` | 11 | very dark orange | `#241800` |
| 12 | bright yellow | `#ffff49` | 13 | bright yellow | `#ffff00` |
| 14 | dark yellow | `#555500` | 15 | very dark yellow | `#181800` |
| 16 | bright green | `#86ff49` | 17 | bright green | `#51ff00` |
| 18 | dark green | `#1c5500` | 19 | very dark green | `#102800` |
| 20 | bright green | `#49ff49` | 21 | green | `#00ff00` |
| 22 | dark green | `#005500` | 23 | very dark green | `#001800` |
| 24 | bright green | `#49ff5d` | 25 | bright green | `#00ff18` |
| 26 | dark green | `#00550c` | 27 | very dark green | `#001800` |
| 28 | bright green | `#49ff86` | 29 | bright green | `#00ff55` |
| 30 | dark green | `#00551c` | 31 | very dark green | `#001c10` |
| 32 | bright green | `#49ffb6` | 33 | bright green | `#00ff96` |
| 34 | dark green | `#005535` | 35 | very dark mint | `#001810` |
| 36 | bright light blue | `#49c2ff` | 37 | light blue | `#00a6ff` |
| 38 | dark light blue | `#004151` | 39 | very dark light blue | `#000c18` |
| 40 | bright light blue | `#4986ff` | 41 | bright light blue | `#0055ff` |
| 42 | dark light blue | `#001c55` | 43 | very dark blue | `#000418` |
| 44 | bright blue | `#4949ff` | 45 | bright blue | `#0000ff` |
| 46 | dark blue | `#000055` | 47 | very dark blue | `#000018` |
| 48 | bright purple | `#8649ff` | 49 | purple | `#5100ff` |
| 50 | dark purple | `#180061` | 51 | dim purple | `#0c002d` |
| 52 | bright magenta | `#ff49ff` | 53 | bright magenta | `#ff00ff` |
| 54 | dark magenta | `#550055` | 55 | very dark magenta | `#180018` |
| 56 | bright pink | `#ff4986` | 57 | bright pink | `#ff0051` |
| 58 | dark pink | `#55001c` | 59 | very dark pink | `#200010` |
| 60 | bright red | `#ff1400` | 61 | orange | `#963500` |
| 62 | orange | `#755100` | 63 | dark lime | `#416100` |
| 64 | dark green | `#003900` | 65 | dark green | `#005535` |
| 66 | light blue | `#00517d` | 67 | bright blue | `#0000ff` |
| 68 | dark mint | `#00454d` | 69 | purple | `#2400ca` |
| 70 | grey | `#7d7d7d` | 71 | dim white | `#1c1c1c` |
| 72 | bright red | `#ff0000` | 73 | bright lime | `#baff2d` |
| 74 | bright lime | `#aeeb04` | 75 | bright green | `#61ff08` |
| 76 | green | `#0c8a00` | 77 | bright green | `#00ff86` |
| 78 | bright light blue | `#00a6ff` | 79 | bright blue | `#0028ff` |
| 80 | bright purple | `#3d00ff` | 81 | bright purple | `#7900ff` |
| 82 | pink | `#ae1879` | 83 | dark orange | `#3d2000` |
| 84 | bright orange | `#ff4900` | 85 | bright lime | `#86df04` |
| 86 | bright green | `#71ff14` | 87 | bright green | `#00ff00` |
| 88 | bright green | `#39ff24` | 89 | bright green | `#55ff6d` |
| 90 | bright mint | `#35ffca` | 91 | bright light blue | `#598aff` |
| 92 | blue | `#3151c2` | 93 | bright blue | `#867de7` |
| 94 | bright magenta | `#d21cff` | 95 | bright pink | `#ff0059` |
| 96 | bright orange | `#ff7d00` | 97 | yellow | `#b6ae00` |
| 98 | bright lime | `#8eff00` | 99 | orange | `#825904` |
| 100 | dark yellow | `#392800` | 101 | dark green | `#10490c` |
| 102 | dark green | `#0c4d35` | 103 | very dark blue | `#141428` |
| 104 | dark blue | `#141c59` | 105 | orange | `#653918` |
| 106 | red | `#a60008` | 107 | red | `#db513d` |
| 108 | orange | `#d76918` | 109 | bright yellow | `#ffdf24` |
| 110 | bright lime | `#9edf2d` | 111 | lime | `#65b20c` |
| 112 | very dark blue | `#1c1c2d` | 113 | bright lime | `#dbff69` |
| 114 | bright green | `#7dffba` | 115 | bright blue | `#9a96ff` |
| 116 | bright purple | `#8e65ff` | 117 | dark grey | `#3d3d3d` |
| 118 | grey | `#717171` | 119 | mint | `#dfffff` |
| 120 | red | `#9e0000` | 121 | dark red | `#350000` |
| 122 | green | `#18ce00` | 123 | dark green | `#044100` |
| 124 | yellow | `#b6ae00` | 125 | dark yellow | `#3d3100` |
| 126 | orange | `#b25d00` | 127 | dark orange | `#491400` |

Source: Novation Launchpad Mini [MK3] Programmer's Reference Manual (color palette, page 11) and Novation RGB Palette color values.
