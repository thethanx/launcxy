# Launchpad Pro MK3 layout

The launchpad extension supports the Launchpad Mini MK3 (USB product ID
`0x0113`) and the Launchpad Pro MK3 (product IDs `0x0123` to `0x0132`). It
detects the model from the USB product ID and keeps the Mini layout when a
Mini is connected. The Pro runs in Programmer mode (`F0 00 20 29 02 0E 0E 01
F7`, USB-MIDI packets `04 F0 00 20`, `04 29 02 0E`, `07 0E 01 F7`).

The Pro uses the same 8x8 pad notes and the same LAUNCXY modes, faders,
views, scenes, Keys pages (BAR, ARP and the combined SNAPSHOT page), custom
Keys pages for tracks 9–16 (track 9 keyboard/Brain mask, track 10 punch-in FX,
track 11 Keys/Drums, track 13 tape keys and tape mix, tracks 14–15 FX I/II
send faders, track 16 menu only) and snapshot features (7 parameter, 7 filter,
7 tape mix, 7 FX I send and 7 FX II send snapshots with their bank
modulators). Its extra physical buttons replace the Mini Shift + pad
combinations where a labelled button matches an existing function. All
mappings are physical Pro CCs; the firmware translates them to the same
logical functions as the Mini. Sequencer step LEDs use the same rounded step
matching as the Mini, including pickup positions clamped to the first step and
pattern-end positions clamped to the last step.

## Buttons

### Top row (CC 90 to 99)

| Physical button | CC | Function |
| --- | ---: | --- |
| Shift | 90 | Shift modifier (white in every mode). This is the only Shift button on the Pro. |
| Left arrow | 91 | Same as Mini Left arrow: track bank in Pattern view; scene page in Scene mode; top-corner page in Keys mode (BAR, ARP, SNAPSHOT). Shift + Left opens the row launcher (Pattern view) or Keys track selector. |
| Right arrow | 92 | Same as Mini Right arrow: track bank, scene page or Keys page; closes an alternative right-column mode. Shift + Right cycles column 8 views in Keys mode. |
| Session | 93 | Pattern view. |
| Keys | 94 | Keys mode; press again in Keys mode for Expanded view. |
| Chord | 95 | Unused (dark, consumed). |
| Custom | 96 | Performance page (same as the right-column Pattern/Performance pad). Amber 9 while Performance is open, dim white otherwise. |
| Sequencer | 97 | Opens or closes the 64-step page in Pattern view and Keys mode (bright green 21 while open, dim green 23 idle). Unused in other modes. |
| Projects | 98 | Scene mode. |
| Logo | 99 | Unused (dark, consumed). |

### Left column (CC 80 to 10)

| Physical button | CC | Function |
| --- | ---: | --- |
| Up | 80 | Mini Up arrow: pattern page, scene bars, Keys octave, 64-step bars, alternative-mode page. |
| Down | 70 | Mini Down arrow: same controls in the other direction. |
| Clear, Duplicate, Quantise, Fixed | 60, 50, 40, 30 | Unused (dark, consumed). |
| Play | 20 | Stock transport Play (stock key 51). Green 21 while the transport plays, dim white otherwise. |
| Record | 10 | Stock Record: key 50 pressed while held and released on pad release. Red 5 while recording, dim red 7 otherwise. |

### Right column (CC 89 to 19)

| Physical button | CC | Primary function |
| --- | ---: | --- |
| Pattern | 89 | Performance (hold or tap, same as Mini CC 89). |
| Steps | 79 | 64-step page in Pattern view and Keys mode (same as Mini CC 69). Unused in Scene mode. |
| View | 69 | Mini View: bar view in Pattern/Scene, pattern launch overlay in Keys mode. |
| Vel | 59 | Scene mode: held Label modifier. Keys mode: toggles the column 8 Velocity view (closes launch/fader overlays). Pattern view: unused. |
| Send 1 (Prob) | 49 | Removed: inert and dark (Use bottom Track Controls Sends instead). |
| Send 2 (Mutate) | 39 | Removed: inert and dark (Use bottom Track Controls Device/Tempo instead). |
| Mixer (Micro) | 29 | Removed: inert and dark (Use bottom Track Controls Volume instead). |
| Print | 19 | Unused in the primary right column. It does not toggle Shift. |

In the alternative right-column mode (Shift + Left, Pattern view row launcher
or Keys track selector), the physical right column stays raw: Pattern, Steps,
View, Vel, Send 1, Send 2, Mixer and Print act as pads 1 to 8. Right arrow
closes the mode. The top-left Shift button also maps to the logical Shift
pad in that mode and acts as pad 8, as on the Mini.

### Bottom Track Select row (CC 101 to 108)

| Physical button | CC | Function |
| --- | ---: | --- |
| Track 1 to 8 | 101 to 108 | Mute view open (Pattern or Scene mode): toggles mute for tracks 1 to 8 (bank 1) or 9 to 16 (bank 2). Keys mode: selects Keys tracks 1 to 8; hold Shift for tracks 9 to 16. Other states: unused. These buttons are the only mute pads on the Pro: the grid bottom row keeps its normal pattern or scene LEDs and presses. The buttons show mute pad colours in mute view and the Keys track selector colours in Keys mode: page 1–8 dim blue 39 with the selected track light blue 37; page 9–16 dim purple 51 with the selected track purple 49 (Shift selects tracks 9–16). |

### Bottom Track Controls row (CC 1 to 8)

| Physical button | CC | Function |
| --- | ---: | --- |
| Arm / Setup | 1 | User settings mode (moved from top-row Custom). Green 21 in settings mode, dim white otherwise; dim white when LAUNCXY is off so settings can turn it back on. |
| Mute | 2 | Mini Mute (CC 59): Pattern/Scene mute view (hold or tap-latch), Keys drum mute modifier. Dim red 7 idle, red 5 active, pulsing red while any track or drum pad is muted. |
| Solo | 3 | Unused. |
| Volume | 4 | Mini Mixer (CC 29): volume fader page / Keys volume view; pulses amber while active. |
| Pan | 5 | Unused. |
| Sends | 6 | Send 1 (FX I): tap toggles the FX I fader page; in Keys mode toggles the Send 1 column 8 view. Light pink pulsing while active, dim white otherwise. |
| Device / Tempo | 7 | Send 2 (FX II): tap toggles the FX II fader page; in Keys mode toggles the Send 2 column 8 view. Dark purple pulsing while active, dim white otherwise. |
| Stop | 8 | Unused. |

All physical Pro buttons are consumed by the extension. Non-button control
changes from other controllers still pass to stock. One exception is physical
CC 108 (Track Select 8), which the Pro layout consumes as a Pro button; a stock
`pattern_cc` CC 108 command from another controller does not pass through while
the Pro layout is active.

## Velocity sensitivity

- **Keys instrument notes:** play with the pad's live USB note velocity. When
  the column 8 **Velocity** view is open, the note uses the fixed selected
  velocity row (16, 32, 48, 64, 80, 96, 112, 127), as on the Mini.
- **Drum tracks:** hits use live pad velocity; the five green column 7 pads
  (rows 4–8, levels 127, 96, 64, 32, 1; selected pad pulses) set the fixed
  velocity used when the Velocity view is open.
- **Performance tape keys:** use live pad velocity on the Pro.
- **Mini MK3:** keeps fixed row velocity (Keys row 7 = 127, drums select one
  of five levels, default 96).
- **Custom Keys pages:** tracks 9–16 have fixed pages on the Pro too (track 9
  keyboard/Brain mask, track 10 punch-in FX, track 14 tape keys and tape mix
  faders; track 13 uses the regular Keys page; tracks 11–12 and 15–16 are
  blank). Keys tracks 9–16 are also selected by the Track Select row with
  Shift held.
- The fixed-velocity note path clears bit 0 of the stock note record byte
  `[P0 + 0x11]` so stock uses the written velocity. Live Pro velocity leaves
  the USB velocity in the record.

## LEDs

The Pro uses the same palette numbers as the Mini (the Programmer Reference
palette is equivalent). The extension adds LEDs for the Pro-only buttons:
Shift white; Up/Down arrows; Sequencer bright green 21 while the 64-step page
is open, dim green 23 idle in Pattern/Keys mode; Custom amber 9 in Performance mode
and dim white otherwise; Setup (CC 1) green 21 in settings mode and dim white
otherwise; Play green 21 while the transport plays and dim white otherwise;
Record red 5 while recording and dim red 7 otherwise; Mute, Volume, Sends and
Device/Tempo track controls; and the Track Select row. The right-column Send 1
(CC 49), Send 2 (CC 39) and Mixer (CC 29) LEDs are off, and the Chord, Logo,
Print, Clear/Duplicate/Quantise/Fixed, Solo, Pan and Stop buttons stay dark.

## Hardware notes

- Real Pro MK3 hardware has not been tested with this build. USB enumeration,
  product IDs, Programmer mode packet framing and LED palette behavior are
  from the Programmer's Reference and local tests only.
- The Pro MK3 can draw more current than the OP-XY USB host port supplies and
  may boot-loop. Use a powered USB-C hub between the OP-XY and the Pro if the
  Pro resets or does not enumerate.
- The Programmer's Reference has no LED brightness SysEx command. This build
  sends the Programmer mode layout SysEx only.
- The emulator in `emulator/` defaults to the Pro layout, has a model selector
  for Mini MK3, and has a Pro pad velocity slider. Web MIDI sends the physical
  Pro CCs and note velocity of the selected model. Web MIDI needs the OP-XY in
  normal USB mode (not MTP) and a secure browser page; the emulator shows
  troubleshooting hints when the OP-XY output is missing or permission is
  blocked.
