# LAUNCXY Instruction Manual

LAUNCXY turns a Launchpad Mini MK3 or Launchpad Pro MK3 into a controller for the OP-XY. You can launch patterns, scenes and notes from the pads. Plug the Launchpad into the USB-C port on the OP-XY. The OP-XY runs the pad directly. You do not need a computer. LAUNCXY is on by default.

The instructions in this manual use the Mini MK3 button names. On the Launchpad Pro MK3 the same functions move to labelled buttons: Shift is the top-left button (CC 90); Setup (CC 1) is User settings (moved from Custom); Custom (CC 96) is Performance; Mute is the bottom Track Controls Mute button (CC 2); Volume is Track Controls CC 4; Sends is Track Controls CC 6 and toggles Send 1 (FX I); Device/Tempo is Track Controls CC 7 and toggles Send 2 (FX II); Play (CC 20) and Record (CC 10) drive the stock transport and record; Track Select 1-8 is the mute row in mute view (the grid bottom row stays unchanged) and selects Keys tracks in Keys mode; the right column is Pattern, Steps, View, Vel, Send 1, Send 2, Mixer and Print (unused), and its Send 1, Send 2 and Mixer pads are inert and dark; Sequencer (CC 79) opens the 64-step page. Keys notes use live pad velocity, and the Vel button toggles the Keys column 8 Velocity view (fixed selected velocity row) or acts as Scene Label in Scene mode. See [PRO_MK3.md](PRO_MK3.md) for the full map.

## 1. The five views

| View | How to open | Main use |
| --- | --- | --- |
| Pattern view | Press and release Session. | Launch, create, copy and delete patterns. Set pattern length, sends, volume and mute. |
| Performance page | Tap the top button of the right column (Performance, CC 89); hold it to open only while held. | Play punch-in effects and tape keys, and hold sends at maximum. |
| Scene mode | Press Scene. | Play and loop scenes, cue and play song slots with scene launch quantization, build and edit the song, colour-label scenes, save and delete scenes and song slots, and step scene pages. |
| Keys mode | Press Keys. | Play notes and drums, use the top-corner BAR and ARP pages and the combined SNAPSHOT page with parameter and filter snapshot groups and their modulators, timed modulation, two-pad pitch bend and five drum velocity pads. Tracks 9–16 use custom pages. Shift+Left opens the Keys track selector and CC 69 opens the 64-step page. |
| User settings mode | Press User. | Set root, scale, Brain, custom scale, quantization, pattern length, long press time and scene order. |

The active mode button is green. Session is amber while the Performance page is open. The other mode buttons are dim white. Session always selects Pattern view on release; it no longer opens Performance.

## 2. Pattern view

Pattern view shows all 16 tracks and their patterns. The right column holds Performance, View, the 64-step page button (CC 69), Mute, the sends, the mixer and the white Shift pad. Pattern length can also be set from the View pad (bars 1 to 8 in the bottom row) or the Keys BAR page. The sends and mixer open their fader pages on every track column.

### Track banks and pages

Each track holds up to 16 patterns. The pad shows 8 tracks at once and 8 patterns per page.

- Columns are the tracks in the current bank. Bank 1 is tracks 1 to 8. Bank 2 is tracks 9 to 16.
- Rows are the patterns on the current page. Page 1 is patterns 1 to 8. Page 2 is patterns 9 to 16.
- Press Right to select bank 2 (tracks 9 to 16). Press Left to select bank 1 (tracks 1 to 8).
- Press Up to select page 1. Press Down to select page 2.
- The active bank arrow and the active page arrow are green. The other arrows are dim white.

### Pad colours

| Colour | Meaning |
| --- | --- |
| Dark | The track does not hold this pattern, or it is a slot below the last pattern without Shift held. A press on a missing pattern does nothing. |
| Dim white | The pattern exists and is empty. It pulses while it plays. |
| Light blue | The pattern has notes (tracks 1 to 8). |
| Purple | The pattern has notes (tracks 9 to 16). |
| Pulsing light blue or purple | The pattern is queued or playing now. |
| Purple (pulsing) | The pattern actively playing on the XY's selected track has notes. Its other patterns keep their normal track colours. |
| Dim pink (58, pulsing) | The pattern actively playing on the XY's selected track is empty. |
| Dimmed colour | The track is muted. Every pad that would be lit is dimmed (light blue 39, purple 51, dim pink 59, green 23, white 1) and keeps its pulse; off pads stay off. No pad turns red. |
| Green (with Shift held) | The next pattern pad only. Press it to create and launch the next pattern. |

### Launching a pattern

Press a pattern pad to launch that track's pattern. The launch uses the launch quantization setting, so it can start at once or wait for the next beat, bar or pattern end. See [Launch quantization](#launch-quantization) for the choices.

The XY screen does not change, and the transport does not stop. A launch also writes the current scene, so the change saves with the project. Pressing a playing pad does not mute it. The active pattern is the last pattern you launched on the pad, or the pattern that is playing on the XY's selected track.

### Adding a pattern

Hold the Shift pad. Only the next pattern pad turns green. Press it to create and launch the next pattern. The new pattern copies the last pattern, clears its notes, takes the new pattern length and raises the track's pattern count. Other slots below the last pattern stay dark and do nothing, with or without Shift held. No create pad shows when the track already holds 16 patterns.

### Cloning a pattern

Hold the pad of a used pattern, then press an empty pad in the same track. The empty pad can be an existing empty pattern or the green Shift next-pattern pad. The copy fills that slot without launching it. Release the held source pad to end the copy. A non-empty pad is not overwritten; it launches normally.

### Deleting patterns

Hold Shift and long press an existing pattern pad. The pad starts to pulse red. Press the same pad again to delete that pattern. Press any other pad to cancel. Later patterns on the track shift down, and scene references are updated to match. Deleting the last pattern empties it instead of removing the slot.

### Changing pattern length

In Pattern view, hold or tap the View pad (second right-column button, CC 79) to turn the bottom row into bars 1 to 8 for the active pattern. Bars inside the length are white, the playing bar pulses green and bars beyond the length are dark. Tap a bar pad to set the length to that bar. A quick tap latches the view; holding shows it only while held.

In Keys mode, use the BAR page (the default 2x7 top-corner page): row 1 columns 1 to 4 are bars 1 to 4 and row 2 columns 1 to 4 are bars 5 to 8. Bars inside the length are white, the playing bar pulses green and bars beyond the length are dark. Long press a bar pad to set the length to that bar.

### Shift pad

The white bottom button of the right column is the Shift pad. Hold it while you press another button to use that button's other action. It gates the next-pattern create pad in the pattern launch overlay. The Shift pad is visible in every mode, is white in every mode, does nothing by itself and does not close an open fader page.

### 64-step page

Press the third right-column pad (CC 69) in Pattern view or Keys mode to open the 64-step page. A tap latches the page; holding shows it only while held. The pad is pink (82) while the page is open and dark when it is closed. In Pattern view the page edits the XY active track; in Keys mode it edits the Keys track.

The page replaces the whole 8x8 grid and shows four bars at a time. Rows 1 and 2 (top) are steps 1 to 8 and 9 to 16 of the first bar in the view. Rows 3 and 4 are the next bar, rows 5 and 6 the third, and rows 7 and 8 the fourth. Press Up for bars 1 to 4 and Down for bars 5 to 8. Left and Right do nothing on the page. Steps past the pattern length are dark and do nothing.

A step with notes is green, an empty step is dark, a held step pulses yellow, the playing step pulses white, and the note length span is dim white. The page remembers the last note played on each track (on the XY or on Launchpad keys). With no note played yet, the note is 60 on an instrument track and 53 on a drum track. Use the page in these ways:

- Hold a key on the XY and press a step to add that note to the step, or remove it if the step already has it. The XY highlights the notes on a held step.
- Tap a step with notes to turn the whole step off; the page remembers all its notes. Tap the empty step again to add all of them back. Tap an empty step with no saved notes to add the last note played on the track; other notes on the step stay.
- Hold a step for twice the long press time, then tap a later step to change the held step's note length; the note length is the target step start minus the held step start. The covered steps show dim white while changing the length.

Steps map to notes by rounding to the nearest step, so live-recorded notes light reliably on the first and last step; pickup positions just before the loop start count as step 1, and positions in the second half of the final step or past the pattern end count as the last step. A sustained note shows on every step it covers, including when recording starts slightly early. A hold past the long press time does not toggle the step on release. Each edit can be undone.

### Row launcher (Shift+Left in Pattern view)

Hold Shift and press Left in Pattern view. The whole right column becomes the row launcher and is dim blue (39). Right-column pads 1 to 8 (including the Shift pad) launch that row's pattern on all eight tracks of the current bank and skip tracks that do not have that pattern. The pattern is the current page times 8 plus the pad index: pads 1 to 8 launch patterns 1 to 8 on page 1 and patterns 9 to 16 on page 2. Up and Down change the pattern page. Right closes the row launcher and restores the normal right column; Left does nothing. The top arrows show the current page: green for the current page and dim white for the other. Opening the row launcher closes the 64-step page, views and faders.

### Sends (FX I and FX II)

The fifth right-column button (light pink) opens the Send 1 (FX I) fader page, and the sixth button (dark purple) opens the Send 2 (FX II) fader page. Press one to show its fader page on every track column at once. The button pulses in its colour while its fader page is active. In a send fader, the bottom pad is off and the top pad is 100%. The current level is light pink for FX I and dark purple for FX II.

A short release without changing a value keeps the page open. Tap the same button again, or tap another send or mixer button, to close or switch the page. If you change a value while you hold the button, or hold the button past the long press time, release restores all previous values and hides the page. Values you set on a kept-open page are saved and stay set.

### Mixer and mute

The seventh right-column button (amber) opens the mixer page and pulses amber while its page is active. Each track column becomes an eight-pad volume fader: row 0 (the bottom row) turns the volume off (0 gain), and rows 1 to 7 are equal steps up to maximum on row 7. The default volume is on the third row from the top. Send faders also use all eight rows with the bottom pad off and the top pad 100%.

Track mute is on its own Mute pad (fourth right-column button, CC 59, dim red when no track is muted and pulsing red when any track is muted). Hold or tap the Mute pad to turn the bottom grid row into mute pads for the current track bank: dim red when unmuted, red when muted. Tap a bottom-row pad to toggle that track's mute. A tap on the Mute pad latches the view; holding shows it only while held. On the Launchpad Pro the grid bottom row is not changed; only the Track Select 1-8 row becomes mute pads.

A mute applies to the whole track. Every pad in its grid column that would be lit is dimmed and keeps its pulse; off pads stay off. The mute stays on when the pattern changes. Only the Mute view changes it. The mixer page uses the same rule as the send pages: a short release without a change keeps it open, and changing a value while holding or holding past the long press time restores the previous values and hides the page on release.

### Right column reference

| Button from top | Colour | What it does |
| --- | --- | --- |
| 1 | Dim amber (amber in Performance) | Performance pad (CC 89): tap opens and keeps Performance; hold opens only while held. Scene mode uses the same pad; User settings ignores it. |
| 2 | Dim white (white/light blue when active) | View pad (CC 79): in Pattern view and Scene mode shows bars 1 to 8 in the bottom row (tap a bar to set the active pattern length); in Keys mode turns column 8 into the pattern launch overlay (patterns 1 to 8 or 9 to 16, following the active pattern). Tap latches, hold is temporary. |
| 3 | Dim green 23 (bright green 21 while the 64-step page is open; bright pink while held in Scene mode) | 64-step page in Pattern view and Keys mode (tap latches, hold is temporary); held Label modifier in Scene mode. |
| 4 | Dim red (pulsing red when any track is muted) | Mute pad (CC 59). Pattern view and Scene mode: hold or tap shows the bottom-row track mute pads. Drum Keys page: Keys Mute modifier (dim red idle, bright red latched/held, pulsing red while any drum pad is muted); dark and inert on the instrument grid and Expanded view. |
| 5 | Light pink | FX I (Send 1) fader page. |
| 6 | Dark purple | FX II (Send 2) fader page. |
| 7 | Amber | Mixer fader page (all eight rows; row 0 off/0 gain). |
| 8 (bottom) | White | Shift pad (every mode). |

## 3. Scene mode

Scene mode (Scene/Song mode) shows the XY song and the scenes. Press Scene to enter it. The Scene button is green while Scene mode is active.

### Right column

The Scene mode right column matches Pattern view: Performance (CC 89), View (CC 79: bottom-row bar lengths), Label (CC 69, held: bright pink), Mute (CC 59: track mute pads), Send 1 (CC 49), Send 2 (CC 39), Mixer (CC 29) and the white Shift pad (CC 19). On the Pro the right-column Send 1, Send 2 and Mixer are dark and the bottom Track Controls provide Mute, Volume, Sends and Device; only the Track Select row is the mute row. Hold Label to block play, cue, save and delete: tap a used scene or used song slot to change that scene's colour and the colour of all its song instances. Hold a used scene or used song slot past the long press time to pulse all instances of that scene in the song half; releasing after a hold keeps the colour. Shift+Left/Right switches the track bank for mute and faders.

The scene colour labels cycle through light blue, green, yellow, amber, pink, bright magenta and bright orange, then back to the default colour. The colour is kept per project in RAM and follows the scene into the song slots; the default colour in the song half is purple (a purple scene shows purple there, not blue).

### Song slots (top four rows)

The top four rows are the 32 slots of Song mode (top-left is slot 1, left to right across rows). Used slots show their scene's colour label (purple by default) and empty slots are dark. The slot at the song playhead pulses white while the song plays; the next append slot is dim white while you hold a scene pad.

Press a used song slot to cue the song playhead there and start playing from that slot. Song cues and scene pads both follow the scene launch quantization setting, so a cue waits for the next grid line, Pattern end, or launches at once when stopped/off.

Hold a scene pad and press a song slot to append that scene to the song at the next free slot. Release the scene pad to stop; a scene that was appended to the song is not also selected.

### Scenes (bottom four rows)

The bottom four rows hold 32 scenes per page. Press Left or Right to step the scene page: scenes 1 to 32, 33 to 64, 65 to 96 and 97 to 99. Press a used scene pad to play and loop that scene on the XY, using the scene launch quantization setting. If the scene has a colour label, the scene pad and its song slots show that colour instead of the default.

The default current used scene is green and other used scenes are purple. Unused scenes are dark. A queued scene or song slot pulses in its colour. The Left and Right arrows show the scene page in purple.

### Saving (adding) a scene

Hold Scene and tap an empty scene pad to save the active scene there. Hold Scene and tap Session to save the active scene to the next empty scene. Release Scene after a save to return to Pattern view. A scene stays dark until you save something to it.

### Deleting a scene or song entry

Hold Shift and long press a used scene pad or a used song slot in the top four rows. It starts to pulse red. Press the same pad again to delete it. Press any other pad to cancel.

Deleting a song slot removes that entry and moves later entries down. Deleting a scene deletes the scene and removes all its entries from the song, so it does not come back.

### Scene order

The scene order setting chooses the layout. Descending is the default: scene 1 is the top-left pad of the scene grid and pages run in descending order. Ascending starts scene 1 at the bottom-left pad. Change it in User settings mode with the scene order pad.

## 4. Performance page

The Performance page is a live performance view. Tap the Performance pad (top right-column button, CC 89) to open it and keep it open; hold that pad to open the page only while held. Tap it again to return to the previous mode, or press another mode button to leave. The Session button is amber while the page is open. Session itself always selects Pattern view.

### Punch-in effects

The bottom three rows hold 24 punch-in effects on the punch-in FX track. The bottom-left 4x3 square holds the 12 percussion (drum) effects in red. The bottom-right 4x3 square holds the 12 melodic (instrument) effects in amber. Hold a pad to run its effect and release it to stop. You can hold several pads at once to combine effects. A held pad pulses; it turns white while its effect sounds.

### Tape keys

The three rows above the effects hold 24 chromatic keys for the tape track (track 14, MIDI notes 53 to 76). The bottom-left pad is the lowest note, and the notes rise left to right and upward row by row. The keys are light blue (37), pulse while held and turn white while sounding.

### Send holds

The top two rows are send holds for tracks 1 to 8. Each column is one track, from track 1 on the left to track 8 on the right. The top row is pink (82): hold a pad to set that track's Send 1 to maximum. The second row is purple (49): hold a pad to set Send 2 to maximum. Release restores the previous level. The right column is dark.

## 5. Keys mode

Keys mode plays notes and drums on the XY's active track. Press Keys to enter it.

### Active track and right column

Keys mode follows the active track of the XY, tracks 1 to 16. Select the active track on the XY; the Keys view changes to that track. The Shift+Left track selector selects a Keys track independently: it stays until you select another track there, or until the XY active track changes, which snaps Keys mode back to the XY track and closes the selector. Changing mode clears the manual selection. See [Track selector](#64-step-page-and-track-selector) below.

The right column keeps its Pattern view controls for the active track:

- Performance (CC 89, top): tap opens and keeps Performance; hold opens it only while held. In Scene mode it is the same Performance pad; User settings ignores it.
- View (CC 79): hold or tap turns the whole of column 8 into the pattern launch overlay for the active track. It shows patterns 1 to 8 when the active pattern is in 1 to 8, and 9 to 16 when the active pattern is in 9 to 16. Shift + tap the next pattern pad creates and launches it. With 8 to 15 patterns and Shift held, the overlay shows patterns 9 to 16. Column 8 is blank by default; this overlay is the only place patterns show in Keys mode, except that the SNAPSHOT page keeps its right snapshot group on rows 6-7 of column 8.
- Opening a Keys fader button closes a latched or held launch overlay; closing the overlay returns to the column 8 view underneath.
- CC 69 opens the 64-step page for the Keys track (bright green 21 while open, dim green 23 idle). On the Drum Keys page Mute (CC 59) is the Keys Mute modifier: tap to latch (bright red) or hold (temporary), then tap drum pads to turn them off or on. It is dim red idle, pulsing red while any drum pad is muted, and dark and inert on the instrument grid and in Expanded view. It replaces Shift + drum pad mute.
- Send 1 (FX I, light pink), Send 2 (FX II, dark purple) and Mixer (amber) switch column 8 to that fader view for the active track. Tap the same button again to close the view (back to Blank), or tap another button to switch. The active send or mixer button pulses in its colour. On the Pro use bottom Track Controls Sends for Send 1, Device/Tempo for Send 2 and Volume for the Mixer; Sends and Device/Tempo toggle only their own view and never cycle.
- Hold Send 1, Send 2 or Mixer and press column 8 pads to change the live value only. Release the button to restore the live value and the previous column 8 view. Holding the button past the long press time hides the view on release; only a short tap latches it.
- The bottom white button is the Shift pad. Hold it for alternate functions, including the next-pattern create pad in the View pad column 8 overlay, Shift+Right to cycle column 8 views forward, and Shift+Left to open the track selector.

In Expanded view, column 8 is not a fader view. View, Mute, Send 1, Send 2 and Mixer are dark and do nothing there; Performance and the Shift pad still work.

### Keys page (instrument track)

On an instrument track, Keys mode always starts on the keys page. The keys page gives you a 6x6 note grid plus the pads around it.

#### Note grid

The bottom-left 6 columns and bottom 6 rows form a note grid. The bottom-left pad is the root note. Each pad to the right is the next scale step, and each row up starts 3 scale steps above the row below. With the chromatic scale, one pad right is one semitone. The root pad is light blue and other notes are white. With the chromatic scale, notes outside the Brain scale are off. A note that is playing turns green; a note that is playing while recording turns red. Notes outside MIDI 0 to 127 are dark.

Press a pad to play its note on the active XY track, and release it to release the note. Notes use the XY's normal live note path, so they sound on the active track and record when that track is armed. If two held pads play the same note, the note plays until you release the last one.

#### Top-corner pages

There are three top-corner pages. BAR and ARP are 2x7 blocks in grid rows 1 and 2, columns 1 to 7. SNAPSHOT uses rows 1 and 2 of all eight columns; active column 8 faders and the pattern launch overlay cover the two snapshot pads in column 8. Press Left or Right to cycle the pages with wrap: BAR (default), ARP, SNAPSHOT, then BAR. Each page change shows the exact page name on the XY screen as a popup (`BAR`, `ARP`, `SNAPSHOT`). Hold Shift and press Right to cycle the column 8 views forward. The top subpage stays the same when the XY active track changes. Switching between the keys page and expanded view, or leaving Keys mode, returns the top corner to BAR.

The Left and Right arrows show the current top-corner page colour: white for BAR, purple for ARP and yellow for SNAPSHOT.

**BAR page:** 2x4 bar grid: row 1 columns 1 to 4 are bars 1 to 4 and row 2 columns 1 to 4 are bars 5 to 8. Bars inside the active track's current pattern length are white, the playing bar pulses green and bars beyond the length are dark. A long press on a bar pad sets the pattern length to that bar.

**Double, Clear and Undo:** Double at row 2 column 5 and Clear notes / Clear parameters at row 2 columns 6 and 7 work only on the BAR page and are dark and inert on every other top-corner page. Undo at column 7 row 3 is fixed and works on every Keys subpage. Double is light blue-green when the active pattern is 4 bars or less and dark otherwise. Long press it until it pulses red, then press it again to double the loop: bars 1 to N are cloned into bars N+1 to 2N (replacing any notes there). Any other pad or button cancels.

Grid column 8 views fill all eight rows; the default view is Blank (no pattern LEDs, inert). Use the View pad overlay to launch patterns 1 to 8 or 9 to 16 according to the active pattern.

#### Clear pads

Row 2 columns 6 and 7 hold the dim amber Clear notes and Clear parameters pads (BAR page only). The red Undo pad is fixed at column 7 row 3 on every Keys subpage. The pitch bend pads are at column 7 rows 7 and 8 on an instrument track; the drum velocity pads are at rows 4 to 8 on a drum track. Hold a Clear pad for the long press time (Short 150 ms, Medium 250 ms or Long 350 ms; default Long); it starts to pulse when the action is armed. Release it, then press the same pad again to clear. Press the other Clear pad instead to cancel the armed action. A short press does nothing.

- **Clear notes** removes every note from the active track's current pattern. Parameter locks stay.
- **Clear parameters** zeroes the pattern's step locks, lock masks, union mask, slide and lock-derived automation lists. Notes stay.

Both actions mark the project changed.

The red Undo pad at column 7 row 3 is bright red when an undo is available and dim red when it is not. Long press it for the long press time until it pulses, then release to undo the last recorded playing; this works on every Keys subpage. A press or hold when the pad is dim does nothing.

#### ARP page

The ARP page uses columns 1 to 4 of the 2x7 block; the other pads of the block are dark and inert. The arpeggiator controls act on the active XY track.

- Column 1 row 1: arpeggiator toggle. It is purple when off and green when on. Turning it on selects the arpeggio player for the track and starts it; turning it off stops the sounding notes first.
- Column 1 row 2: Hold. It is purple when Hold is on and dim white when Hold is off while the arpeggiator is on. It is dark when the arpeggiator is off. Press it while the arpeggiator is on to toggle Hold.
- Column 2 rows 1 and 2: rate up and rate down.
- Column 3 rows 1 and 2: type up and type down.
- Column 4 rows 1 and 2: range up and range down.

While the arpeggiator is on, the option pads are purple (Hold is dim white when off) and cycle their settings with wrap. While it is off, the option pads and Hold are off (dark), and only the toggle has an effect.

With Hold on and the arpeggiator playing, released notes latch and keep playing, including notes that were already sounding when you turned Hold on. Turning Hold off stops the latched notes that are not physically held down. Turning the arpeggiator off, changing track or mode, or loading a project clears the latch.

#### SNAPSHOT page

The SNAPSHOT page has two 2x4 groups across rows 1 and 2 of all eight columns.

- **Parameter (synth) snapshots, left group (columns 1 to 4):** 7 slots on all 16 tracks. Row 1 columns 1 to 4 are slots 1 to 4 (S1 to S4); row 2 columns 1 to 3 are slots 5 to 7 (S5 to S7). Row 2 column 4 (row_up 6 column 3, note 74) is the **bright yellow modulator** for the parameters.
- **Filter snapshots, right group (columns 5 to 8):** 7 slots on tracks 1 to 8 only. Row 1 columns 5 to 8 are slots 1 to 4 (S1 to S4); row 2 columns 5 to 7 are slots 5 to 7 (S5 to S7). Row 2 column 8 (row_up 6 column 7, note 78) is the **bright light blue-green modulator** for the filters. On tracks 9 to 16 the whole filter group is dark and does nothing.

Empty parameter pads are dim yellow (14) and stored ones amber (9); empty filter pads are dim pink (58) and stored ones purple (49). The active slot is always green (21); a modulation target pulses red (5). The modulators are always bright in their bank colour and pulse while held or while their transition runs.

- **Save:** long press a snapshot pad in either group until it pulses white, then press it again. Any other pad cancels.
- **Recall:** tap a stored snapshot.
- **Delete:** Shift + long press a stored snapshot until it pulses red, then press it again. Any other pad or button cancels.
- **Modulate:** hold the group's modulator pad (yellow for parameters, light blue-green for filters), then press one stored snapshot in that group to start a timed modulation from the current settings to that snapshot. Releasing the modulator resets transient modulation colours, while the transition keeps running. Each bank keeps its own active slot and can run its own transition; storing or deleting a slot clears the transition that refers to it, and leaving the SNAPSHOT page, mode, track or project cancels running transitions.
- **Timed modulation:** the values ramp from the current settings to the target and finish by the end of the currently playing pattern, where the target's values and discrete filter type and on/off apply. If playback is stopped or no time remains in the pattern, it jumps directly to the target. With **Auto Capture Settings** on (User settings row 6 column 6, default off), modulating from unsaved settings saves the starting settings to the next empty snapshot first.

Filter snapshots store the filter on/off state, the filter type and all four filter parameters. Synth snapshots store the eight basic active synth parameters (the M1 screen). There is no filter value editing on any pad page. Snapshots are remembered per track and per project; turning the filter off does not clear them. Column 8 faders and the pattern launch overlay cover the two snapshot pads in column 8 while active; otherwise rows 1 and 2 of column 8 belong to the filter group.

#### 64-step page and track selector

Press CC 69 in Keys mode to open the 64-step page for the Keys track. The pad is bright green (21) while open and dim green (23) idle. The page, colours, step editing and note-length gesture are the same as the Pattern view 64-step page above. Press Left or Right on the page and nothing changes. Opening the track selector closes the page; the other right-column views stay underneath while it is open.

Hold Shift and press Left in Keys mode to open the track selector. On page 1–8 the right column is dim blue (39) with the selected track pad light blue (37); pads 1 to 8 select tracks 1 to 8. Press Up or Shift+Left again for page 9–16, where the column is dim purple (51) with the selected track pad purple (49); pads 1 to 8 select tracks 9 to 16. Right closes the selector and restores the normal right column; Left does nothing. The selector changes only the Keys track, not the XY active track. Opening the selector closes the 64-step page, views and faders. The Shift pad (index 7) selects track 8 or 16 in this mode.

#### Pitch bend and drum velocity

The two pads of column 7 rows 7 and 8 are pitch bend on an instrument track: row 7 bends up and row 8 bends down. Both are green and pulse while held. There is no centre pad and no mod-wheel mode. The bend moves at 600 cents per second up to 200 cents up or down, then returns to centre when you release the pad. Changing the XY active track stops the old track's bend at once.

On a drum track column 7 rows 4 to 8 are five green velocity pads. From top to bottom the levels are 127, 96 (default), 64, 32 and 1. Tap one to select it; the selected pad pulses. The column 8 velocity view sets the drum hit level separately from the Keys default of 127 and maps its rows to the nearest of those five levels.

#### Column 8

In the keys page and drum page, column 8 shows the selected column 8 view in all eight rows. The default view is Blank (no pattern LEDs, inert). Hold Shift and press Right to cycle the views forward. Tapping Send 1, Send 2 or Mixer in the right column selects that fader view for the active track; tapping it again returns to Blank (on the Pro use bottom Track Controls Volume, Sends for Send 1 and Device/Tempo for Send 2). Press the View pad (CC 79) to turn all eight rows of column 8 into the pattern launch overlay: patterns 1 to 8 when the active pattern is in 1 to 8, or 9 to 16 when it is in 9 to 16. A hold is temporary and a tap latches it. Opening a Keys fader button closes the overlay. See [Column 8 views](#column-8-views) below.

### Expanded view

Press Keys a second time while Keys mode is already open to switch to expanded view. Expanded view hides the pads around the grid and shows only the 8x8 note grid. Press Keys again to return to the keys page. Leaving Keys mode resets the toggle, so the next press of Keys starts on the keys page again. Changing to another instrument track also returns to the keys page. Left and Right do nothing in expanded view; they change neither the top-corner page nor column 8. View, Mute, Send 1, Send 2 and Mixer in the right column are dark and do nothing in expanded view; Performance and Shift still work. A drum track always keeps its drum layout.

### Custom Keys pages (tracks 9–16)

Tracks 9–16 use fixed custom pages instead of the instrument grid, except track 13, which uses the regular Keys page. Left and Right do not cycle top-corner pages on the custom pages. Column 8 views and the pattern launch overlay still work.

- **Track 9:** two-octave F keyboard on the bottom four rows (row_up 0 to 3). White keys are rows 8 and 6; purple key pads are rows 7 and 5 at columns 2, 3, 4, 5 and 7. The top two rows are a fixed BAR submenu with no page cycling. Row 4 is the Brain track mask: tap a pad to toggle Brain note mapping for that track (green on, dim red off; default all on). Undo is at column 7 row 3.
- **Track 10:** the bottom three rows hold the Performance punch-in FX grid; the other rows are blank except column 8 overlays.
- **Tracks 11–12 and 15–16:** blank except column 8 overlays.
- **Track 13:** regular Keys page: 6x6 note grid, BAR, ARP and SNAPSHOT top-corner pages, pitch bend, double/Clear/Undo, column 8 views and Expanded view.
- **Track 14:** bottom three rows are 24 tape keys (MIDI 53 to 76). The top five rows are tape mix faders for tracks 1 to 8: five steps from off to maximum along track parameter word 21, marker light blue and lit range dim white.

### Drum track

When the active track is a drum track, Keys mode shows a drum layout instead of the note grid.

- The bottom-left 6x4 box holds 24 light-blue drum pads (MIDI notes 53 to 76). Press a pad to play its drum sound. A drum pad with no sample stays dark and silent. A pad flashes white while its sound plays.
- The top corner uses the same BAR, ARP and SNAPSHOT pages as the keys page (SNAPSHOT again uses rows 1 and 2 of all eight columns). Left and Right switch the page, show the page colour and show the exact page name (`BAR`, `ARP`, `SNAPSHOT`) on screen as a popup. Double, Clear notes and Clear parameters work only on the BAR page; Undo works on every subpage.
- Column 7 rows 4 to 8 are five green drum velocity pads: levels 127, 96 (default), 64, 32 and 1 from top to bottom. Tap one to select it; the selected pad pulses.
- To mute a drum on the drum page, use Keys Mute (right-column CC 59): tap to latch it (bright red) or hold it (temporary), then tap drum pads to turn them off or on. Muted pads turn red and live hits are blocked. Keys Mute is dim red idle, pulsing red while any drum pad is muted, and off/inert on the instrument grid and in Expanded view. Shift + drum pad no longer mutes. Muting sets that drum note's pad level to muted (-30 dB); unmuting restores the saved level, or 0 dB after a project reload. The sample volume does not change.
- Column 8 shows the selected column 8 view in all eight rows (blank by default). Hold Shift and press Right to cycle the view forward.

### Column 8 views

On the keys page and the drum page, hold Shift and press Right to cycle the column 8 views forward. Without Shift, Left and Right cycle the top-corner page. The view order is:

1. Blank (default): no pattern LEDs; pad presses are inert
2. Velocity
3. Track volume
4. FX I send volume
5. FX II send volume

These views use all eight rows of column 8. On the SNAPSHOT page, active faders and the pattern launch overlay cover the two column 8 snapshot pads; otherwise rows 1 and 2 of column 8 belong to the filter snapshot group. The View pad overlay also uses all eight rows for patterns 1 to 8 or 9 to 16 according to the active pattern. The Left and Right arrows show the current top-corner page colour: white for BAR, purple for ARP and yellow for SNAPSHOT. Changing the XY active track keeps the top-corner page and returns column 8 to Blank; it also snaps a manual Keys track selection back to the XY active track and closes the track selector. Switching between keys page and expanded view, or leaving Keys mode, returns column 8 to Blank, the top corner to BAR and the manual Keys track selection.

- **Velocity:** all eight rows give velocities 16, 32, 48, 64, 80, 96, 112 and 127 (rows 0 to 7). On an instrument track the default is row 7 (127). A drum track maps its rows to the nearest of five levels (1, 32, 64, 96, 127), defaulting to 96. The current level is light blue-green, rows below are dim white and rows above are dark.
- **Volume:** all eight rows set the track volume; row 0 turns the volume off (0 gain). The current level is light blue, rows below are dim white and rows above are dark.
- **FX I and FX II:** all eight rows set the track's send level, from off on the bottom row to 100% on the top row. The current level is light pink for FX I and dark purple for FX II; rows below are dim white.
- **Pattern launch overlay:** only the View pad (CC 79) shows patterns. Column 8 shows all eight rows: patterns 1 to 8 or 9 to 16, following the active pattern. The pads use Pattern view colours: light blue for a pattern with notes on tracks 1 to 8, purple on tracks 9 to 16, pulsing while queued or playing; dim white for an existing empty pattern, pulsing while it plays; green only on the next pattern pad while Shift is held; dark for missing pads. Press a pad with an existing pattern to launch it. Hold Shift and press the green next-pattern pad to create and launch the next pattern; without Shift, the next slot and later pads stay dark and do nothing.

### Octave

Press Up and Down to shift the active track by one octave (12 semitones) for each press. Each track keeps its own octave when you change tracks. Track 3 starts one octave down; the other tracks start at the normal octave. The octave range is 4 octaves down to 6 octaves up from the normal octave. Notes that fall outside MIDI 0 to 127 turn dark.

## 6. User settings mode

Press User to open the settings grid. In this mode the top two rows are root keys, the third row is the scale list and the sixth row holds the rest of the settings.

### Settings grid

| Row | Pads |
| --- | --- |
| 1 (top) | Black keys: C# above C (column 1), D# above D (column 2), F# above F (column 4), G# above G (column 5), A# above A (column 6). Brain is at column 8. Other pads are dark. |
| 2 | White keys C D E F G A B in columns 1 to 7. Column 8 is dark. |
| 3 | Scales: chromatic, major, dorian, phrygian, lydian, mixolydian, minor, locrian in columns 1 to 8. |
| 4 | Custom scale pad in column 1, below chromatic. Seven custom scale save slots in columns 2 to 8. |
| 5 | Dark. |
| 6 | Launch quantization (column 1), new pattern length (column 2), long press time (column 3), scene launch quantization (column 4), scene order (column 5), Auto Capture Settings (column 6). Other pads are dark. |
| 7 and 8 | Dark. |

### Root and scale

Press a white or black key to set the root note. Press a scale pad to set the scale. Both choices turn Brain off. The scale list is chromatic, major, minor, dorian, phrygian, lydian, mixolydian, locrian and custom. Keys outside the chosen key and scale are dimmed on the root keyboard, so you can see which notes belong to the scale. The selected root key and scale pad are green.

Root and scale save per project when the build includes `pattern_cc`. They also save as the config defaults, so a project without that saved section uses the defaults. The default is root C with the chromatic scale.

### Brain

Press Brain to follow the XY Brain track. Brain replaces both root and scale with the Brain's current song key and mode, so Keys mode plays the same notes as the Brain. While Brain is on, the root and scale pads are not selected. If the Brain scale is not available, the saved root note is kept and only the root pads light up. Pressing a root key or scale pad turns Brain off.

### Custom scale

The custom pad sits below chromatic in row 4, column 1. Press it to select the custom scale. If Brain was on, it copies the Brain's last known key and note mask. Hold the custom pad to edit the scale: the 12-note keyboard turns white and pulses, the root stays green, notes in the scale pulse white and notes turned off show dim red. While holding, press a note pad to turn that note off or on. The root note cannot be turned off. Release the custom pad to end the edit. By default all 12 notes are on.

The seven pads in row 4, columns 2 to 8 are custom scale save slots. They start empty and show dim white. To save the current custom scale, hold an empty or filled slot for the long press time. It starts to pulse white. Press the same pad again to save the scale there. Press any other pad to cancel. A saved slot shows dim light blue-green, or light blue-green when it matches the selected custom scale. Tap a saved slot to recall that scale and select custom. To delete a saved slot, hold Shift and long press it: it pulses red, and a second press deletes it; any other pad cancels. A short tap on an empty slot does nothing. Saved scales stay in `user/launchpad.cfg`.

### Launch quantization

Press the launch quantization pad to cycle through the choices: off, 1/32 (default), 1/16, 1/8, 1/4, 1/2, 1 bar, 2, 3, 4, 5, 6, 7 and 8 bars, and pattern. `off` starts every pattern launch at once. Note divisions wait for the next point of that division. A 2 to 8 bar setting waits for that many bars, looping a shorter pattern until it reaches the set number of bars. `pattern` waits for the track's current pattern to end. A launch pressed while stopped starts at once. The current choice is green.

### Scene launch quantization

Press the scene launch quantization pad to cycle through the same choices: off, 1/32 (default), 1/16, 1/8, 1/4, 1/2, 1 bar, 2 to 8 bars, and pattern. Scene launches use this setting. A 2 to 8 bar setting loops shorter patterns until the set number of bars is reached. The current choice is green.

### New pattern length

Press the new pattern length pad to cycle from 1 to 8 bars (default 1 bar). The Shift next-pattern pad in Pattern view makes new patterns at this length.

### Long press time

Press the long press time pad (row 6, column 3) to cycle Short (150 ms), Medium (250 ms) and Long (350 ms, default). The pad is light blue, green or purple for Short, Medium or Long. Every long press in LAUNCXY uses this time, and a short popup shows `long press: short`, `long press: medium` or `long press: long`.

### Scene order

Press the scene order pad to switch between scenes descending and scenes ascending. Descending puts scene 1 at the top-left; ascending puts scene 1 at the bottom-left. The pad is purple for descending and light blue for ascending.

### Auto Capture Settings

Press the Auto Capture Settings pad (row 6, column 6) to toggle it on or off (default off). When on, modulating a snapshot from unsaved live settings first saves the starting settings to the next empty snapshot. The pad is green when on and dim white when off.

### Popups and saving

Each setting shows a short popup on the XY screen for about 2 seconds, such as `root note: C`, `scale: dorian`, `launch quantization: 1/8` or `scenes: ascending`. Quick presses apply in order. Leaving settings mode clears actions that are still waiting to apply.

All settings save in `user/launchpad.cfg` on the XY. Key and scale also save per project in the project companion (`open-xy.launchpad`) when the build includes `pattern_cc`. A project without that section uses the saved defaults in `launchpad.cfg`, and changing key or scale in User settings updates those defaults. LAUNCXY has no on/off pad key; its enable setting is on by default and is reserved for the COM menu. Snapshots and user settings are remembered per project (project companion `open-xy.launchpad` version 2) and between power cycles (settings in `user/launchpad.cfg`). Snapshots also live in the project companion, so each project keeps its own snapshot slots and settings.

## 7. Limits and notes

- Keys mode follows the XY's active track, tracks 1 to 16. The Shift+Left track selector can select a Keys track independently; an XY active track change snaps it back.
- While LAUNCXY is on, it takes any MIDI input on channel 1 that sends a grid note (MIDI 11 to 88) or a top-button control change (CC 91 to 98). This includes input from another controller, not only the Launchpad.
- With LAUNCXY off, MIDI behaves as stock, except User (CC 98) still opens settings mode.
- LAUNCXY settings are in the Launchpad's User button, not in the XY's COM or System menus.

## 8. Quick reference

| Goal | Action |
| --- | --- |
| Launch a pattern | Pattern view: press the pattern pad. |
| Create a pattern | Pattern view: hold Shift, then press the green next-pattern pad below the track's last pattern. |
| Copy a pattern | Pattern view: hold a used pattern pad, then press an empty pad or the green Shift next-pattern pad in the same track. |
| Delete a pattern | Pattern view: hold Shift and long press the pattern pad until it pulses red, then press it again. |
| Set pattern length | Pattern view: hold or tap the View pad and tap a bar pad in the bottom row. Keys mode BAR page: long press a bar pad (2x4: row 1 bars 1 to 4, row 2 bars 5 to 8) to set the active pattern length. |
| Mute a track | Pattern view: hold or tap the Mute pad and tap the track's pad in the bottom row. |
| Mute a drum pad | Drum Keys: tap or hold Mute (CC 59) as the Keys Mute modifier, then tap the drum pad to turn it off or on again. Shift + drum pad no longer mutes. |
| Open sends or mixer | Pattern view right column: FX I (light pink), FX II (light blue) or mixer (amber). |
| Save a scene | Hold Scene and tap an empty scene pad, or tap Session to use the next empty scene. |
| Play a scene | In Scene mode: press a used scene pad, or hold Play and press it. |
| Cue the song from a slot | In Scene mode: press a used song slot in the top four rows. The cue follows scene launch quantization. |
| Add a scene to the song | In Scene mode: hold a scene pad and press the next free slot in the top four rows. |
| Change a scene colour | Hold Label (CC 69) and tap a used scene or song slot. Hold Label and hold a pad to find all its song instances. |
| Step the scene page | In Scene mode: press Left or Right (1-32, 33-64, 65-96, 97-99). |
| Delete a scene or song entry | In Scene mode: hold Shift and long press the scene pad or song slot until it pulses red, then press it again. |
| Open Performance page | Tap the Performance pad (top right-column button, CC 89); hold to open only while held. Tap it again to return. |
| Open the active track fader in Keys mode | Keys mode: press Send 1, Send 2 or Mixer in the right column (on the Pro: bottom Track Controls Sends for Send 1, Device/Tempo for Send 2 and Volume for the Mixer). Column 8 shows that fader for the active track. |
| Switch keys page and expanded view | In Keys mode: press Keys again. |
| Change Keys octave | In Keys mode: press Up or Down (on track 15/16 send faders Up/Down switch tracks 1-8 / 9-16). |
| Change top-corner page | Keys page or drum page: press Left or Right. |
| Change column 8 view | Keys page or drum page: hold Shift and press Right to cycle forward. |
| Play pitch bend | Keys page on an instrument track: column 7 rows 7 and 8 are normal pitch bend (row 7 up, row 8 down). Hold a pad to bend. |
| Change drum hit velocity | Drum page: tap column 7 row 4 (127), row 5 (96, default), row 6 (64), row 7 (32) or row 8 (1). The selected pad pulses. |
| Turn the arpeggiator on or off | ARP page: press column 1 row 1. |
| Toggle arpeggiator Hold | ARP page: press column 1 row 2. |
| Change arpeggiator rate, type or range | ARP page: press column 2 (rate), column 3 (type) or column 4 (range), row 1 up or row 2 down. |
| Save, recall or delete a right-group snapshot | SNAPSHOT page, right group (cols 5-8): 7 slots, row 1 cols 5-8 = S1-S4, row 2 cols 5-7 = S5-S7. Long press until it pulses white, then press it again to save; tap to recall; Shift + long press until it pulses red, then press it again to delete. Any other pad cancels the delete. On tracks 1-8 this saves filter on/off, type and all four parameters. On track 14 it saves the 8 tape mix levels; on track 15 it saves the 8 FX I send levels; on track 16 it saves the 8 FX II send levels. |
| Save, recall or delete a synth snapshot | SNAPSHOT page, left group (cols 1-4): 7 slots, row 1 cols 1-4 = S1-S4, row 2 cols 1-3 = S5-S7; same gestures; saves the eight basic active synth parameters (M1 screen) on all 16 tracks. |
| Modulate to a snapshot | SNAPSHOT page: hold the group's modulator pad (yellow row 2 col 4 for parameters, light blue-green row 2 col 8 for filters, light blue row 2 col 8 for tape mix / FX send levels), then press one stored snapshot in that group. It starts the timed modulation from the current settings to that snapshot over the time left in the playing pattern (jump to target when stopped). The target pulses red (5) and the active slot is green (21). |
| Clear notes or parameters | Keys page or Drum Keys, BAR page: hold row 2 column 6 (notes) or row 2 column 7 (parameters) for the long press time until it pulses, then press the same pad again to clear or the other Clear pad to cancel. |
| Undo the last recorded playing | Keys page or Drum Keys, any subpage: long press the red Undo pad at column 7 row 3 for the long press time until it pulses, then release. It is bright red when undo is available and dim red when it is not. |
| Open the Keys pattern launch overlay | Keys mode: hold or tap the View pad (CC 79). Column 8 shows patterns 1 to 8 or 9 to 16 on all eight rows, following the active pattern; Shift + next pad creates a pattern. Column 8 is blank outside this overlay. |
| Open the 64-step page | Pattern view or Keys mode: tap or hold CC 69 (third right-column pad). Tap latches, hold is temporary; the pad is bright green 21 while open and dim green 23 idle. Up/Down switch bars 1-4 and 5-8; steps past the pattern length are dark and inert. |
| Edit on the 64-step page | Hold an XY key and press a step to add or remove that pitch. Tap a step with notes to turn it off and remember all its notes; tap the empty step again to restore them. Tap an empty step with no saved notes to add the last note played on the track. Hold a step for twice the long press time, then tap a later step to change the held notes' length. Green = notes, dark = empty, yellow pulsing = held, white pulsing = playing, dim white = note length span. Every edit can be undone. |
| Launch a whole pattern row (row launcher) | Pattern view: Shift+Left. Right-column pads 1-8 launch that row's pattern on all eight tracks of the current bank (missing patterns are skipped); Up/Down change the pattern page, Right closes. |
| Select a Keys track (track selector) | Keys mode: Shift+Left. Page 1–8: pads 1-8 select tracks 1-8, column dim blue 39, selected pad light blue 37. Up/Down or a second Shift+Left switches to page 9–16: dim purple 51, selected pad purple 49. Right closes. The selection stays until another track is selected there or the XY active track changes. |
| Set pattern length in Keys mode | Top-corner BAR page: long press the bar pad for the wanted length in the 2x4 grid (row 1 cols 1-4 = bars 1-4, row 2 cols 1-4 = bars 5-8). |
| Mute a drum note | Drum page: tap or hold Mute (CC 59) as the Keys Mute modifier, then tap the drum pad to mute or unmute it. Shift + drum pad no longer mutes. |
| Set Track 11 to Keys or Drums | User settings: press row 11 column 7 (row_up 2 column 6). Green = Drums, light blue = Keys. |
| Set root and scale | User settings: press a piano key and a scale pad. |
| Use Brain | User settings: press Brain. |
| Edit the custom scale | User settings: hold the custom pad and press note pads to turn notes off or on. |
| Save, recall or delete a custom scale | User settings: hold a row 4 slot until it flashes, press it again to save. Tap a saved slot to recall it. Hold Shift and long press a saved slot until it pulses red, then press it again to delete it. |
| Change scene order | User settings: press the scene order pad (row 6, column 5). |
| Toggle Auto Capture Settings | User settings: press row 6, column 6 (default off). |
