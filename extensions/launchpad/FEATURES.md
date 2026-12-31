# LAUNCXY features

LAUNCXY runs a Launchpad Mini MK3 or Launchpad Pro MK3 from the OP-XY USB-C
port. No computer is needed. The extension detects the model by USB product ID;
the Mini layout is unchanged. On the Pro MK3, top-row Custom (CC 96) opens
Performance and bottom Track Controls Setup (CC 1) opens User settings; Mute
(CC 2), Volume (CC 4), Sends (CC 6 = Send 1) and Device/Tempo (CC 7 = Send 2)
replace the Mini right-column Mute, Send and Mixer buttons; right-column Send
1 (CC 49), Send 2 (CC 39) and Mixer (CC 29) are inert and dark; Play (CC 20)
and Record (CC 10) drive the stock transport and record; the right column is
Pattern, Steps, View, Vel, Send 1, Send 2, Mixer and Print (unused); Sequencer
opens the 64-step page; Track Select 1-8 is the mute row in mute view (the
grid bottom row stays unchanged) and selects Keys tracks in Keys mode; Keys
notes and Performance tape keys use live pad velocity (the Keys column 8
Velocity view fixes the selected row as on the Mini); drum hits use the
selected five-pad drum velocity level on both models. See
[PRO_MK3.md](PRO_MK3.md) for the full Pro map, velocity behavior and hardware
notes.

## Top buttons

- **Session**: selects Pattern view on release from every mode. A second
  Session press does not open Performance; use the right-column Performance pad
  (CC 89).
- **Scene** (Drums button, green when active): top 32 pads are the 32 song
  slots and bottom 32 pads are 32 scenes per page (Left/Right step the scene
  page, 0..3). A used scene pad plays and loops that scene; a used song slot
  cues and plays from that slot; the playhead slot pulses white. Scene and song
  cues follow the Scene launch quantization. Hold a scene pad and press a song
  slot to append it. The right column matches Pattern view: Performance, View,
  Label (CC 69), Mute (CC 59), Send 1, Send 2, Mixer and Shift. Hold Scene and
  tap an empty scene to save the active scene there; hold Scene and tap Session
  to save it to the next empty scene. Releasing Scene after a save returns to
  Pattern view.
- **Keys**: isomorphic note grid. Always starts on the keys page on an instrument
  track; press Keys a second time for expanded view (just the 8x8 grid). `loopview` tracks
  use the same normal Keys view.
- **User**: root, scale, Brain, custom scale and seven save slots, launch
  quantization, new pattern length 1 to 8, long press time, scene launch
  quantization, scene order and Auto Capture Settings (default off).
- **Arrows**: page and track bank in Pattern view; octave of the active track
  in Keys mode; Left/Right cycle the three top-corner pages (BAR, ARP,
  SNAPSHOT) and show the exact page name on screen. The top subpage stays the
  same when the active track changes on tracks 1-8 (custom tracks 9-16 have fixed
  pages).
  Shift+Right cycles column 8 views forward in Keys mode (Blank default,
  Velocity, Volume, Send 1, Send 2). Shift+Left opens the alternative
  right-column mode in Pattern view (row launcher) and Keys mode (track
  selector); Up/Down and a second Shift+Left in the selector change the pattern
  page or the track page (tracks 1-8 and 9-16), and Right closes the mode.
  Page 0 is dim blue (39) with the selected Keys track pad light blue (37);
  page 1 is dim purple (51) with the selected track purple (49). View,
  Mute, Send 1, Send 2 and Mixer are dark in Expanded view (Performance and
  Shift stay active).

## Pattern view

- Columns are the current bank's tracks; rows are the current page's patterns.
- Tap a pad to launch it. With Shift held, only the next pattern pad turns
  green and creates and launches the next pattern: it copies the last pattern,
  clears its notes and sets the new pattern length. Pads after it are dark.
  Without Shift those pads are dark.
- Hold a used pattern pad, then press an empty pad in the same track (or the
  green Shift next-pattern pad) to copy it there without launching. A non-empty
  target launches normally.
- An existing empty pattern is dim white and pulses when it plays. A
  missing pattern is dark and does nothing.
- The white bottom button (CC 19) is the Shift pad. Hold it for alternate
  functions; it is white in every mode.
- Light blue: notes on tracks 1 to 8. Purple: tracks 9 to 16. Only the pattern
  actively playing on the XY's selected track changes colour: purple (49) when
  it has notes, dim pink (58) when it is empty, pulsing while it plays. All
  other patterns keep their normal track colours. Pulsing: queued or playing.
  Existing empty patterns are dim white; missing patterns are dark. Muted
  track: every lit pad is dimmed (light blue 37 to 39, purple 49 to 51, dim
  pink 58 to 59, green 21 to 23, white 3 to 1) and keeps its pulse, off pads
  stay off; the mute stays on pattern change.
- Delete a pattern: hold Shift and long press an existing pattern pad until it
  pulses red, then press it again. Any other pad cancels. Later patterns shift
  down and scene references are remapped. Deleting the last pattern empties it.
- Right column, top to bottom:
  - Performance (CC 89, top): a tap opens Performance and keeps it; a hold
    opens it only while held. Scene mode uses the same Performance pad; User
    settings ignores it.
  - View (CC 79): turns the bottom row into bars 1 to 8 for the active pattern
    (white inside the length, the playing bar pulsing green, dark past the
    length); tap a bar pad to set that pattern's length. A tap toggles the view
    and a hold shows it only while held.
  - CC 69: opens the 64-step page in Pattern view and Keys mode (tap
    latches, hold is temporary; bright green 21 while open, dim green 23 when
    idle). In Scene mode it is the held Label modifier (bright pink while held).
  - Mute (CC 59): turns the bottom row into track mute pads (dim red 7 when
    unmuted, red 5 when muted); tap a bottom pad to toggle that track's mute. A
    tap toggles the view and a hold shows it only while held. The Mute pad is
    dim red (7) when no track is muted and pulses red when any track is muted.
    This is the same in Scene mode (and on the Keys drum page it is Keys Mute).
    On the Pro only the Track Select 1-8 row becomes mute pads; the grid bottom
    row keeps its normal pattern or scene LEDs and presses.
  - FX I (light pink), FX II (dark purple) and mixer (amber): pressing one
    shows a temporary fader page on every track column, and the active page's
    button pulses in its colour. A short release without changing a value
    latches the page. The page stays until the same button is tapped again or
    another send/mixer button is tapped. Values on a latched page are saved and
    persist. Changing a value while holding, or holding past the long press
    time, restores all previous values and hides the page on release. On the
    Pro the right-column Send 1, Send 2 and Mixer are inert and dark; bottom
    Track Controls Sends (CC 6 = Send 1), Device/Tempo (CC 7 = Send 2) and
    Volume (CC 4) replace them, and each send button toggles only its own page.
  - Mixer page: each column is a track volume fader using all eight rows, with
    row 0 off (0 gain) and row 7 maximum (default volume on the third row from
    the top).
  - Bottom (white): Shift pad; does not close a latched fader page.

## Scene mode

- Top four rows: the 32 slots of Song mode. Used slots show their scene's
  colour label; purple is the default (a purple scene shows purple here, not
  blue). The playing slot pulses white as the playhead; the next append slot is
  dim white while a scene pad is held. Press a used slot to cue and play from
  that slot using the Scene launch quantization.
- Bottom four rows: 32 scenes per page. Left/Right step the page (1-32, 33-64,
  65-96, 97-99). Press a used scene pad to play and loop that scene. Green:
  used current scene. Purple: other used scenes. Dark: unused (unless queued).
  A queued scene pulses in its colour.
- Hold a scene pad and press a song slot to append the scene to the song at the
  next free slot.
- Right column matches Pattern view: Performance (CC 89), View (CC 79: bar
  lengths in the bottom row), Label (CC 69, held: bright pink), Mute (CC 59:
  track mute pads), Send 1 (CC 49), Send 2 (CC 39), Mixer (CC 29), and Shift
  (CC 19, white). On the Pro the right-column Send 1, Send 2 and Mixer are
  dark and the bottom Track Controls provide Mute, Volume, Sends and Device;
  only Track Select is the mute row. Hold Label to block play and edits: tap a scene or song slot
  to cycle its colour and all its song instances; hold past the long press time
  to pulse all its song instances. Shift+Left/Right switches the track bank.
- Hold Scene and tap an empty scene to save the active scene there. Hold Scene
  and tap Session to save it to the next empty scene. Releasing Scene after a
  save returns to Pattern view.
- Delete a scene or song slot: hold Shift and long press a used scene pad or
  song slot until it pulses red, then press it again. Any other pad cancels.
  Deleting a scene also removes its song entries. The Shift pad stays visible
  in Scene mode.
- Descending (default) starts scene 1 at top-left of the scene grid; ascending
  starts scene 1 at bottom-left.

## Performance page

- Open with the right-column Performance pad (CC 89, top): a quick tap opens
  the page and keeps it; holding the pad opens it only while held. Tap it
  again to return to the previous mode, or press another mode button to leave.
  The Session button is amber while open. Session itself always selects Pattern
  view.
- Bottom three rows: 24 punch-in effects (bottom-left 4x3 percussion, red;
  bottom-right 4x3 melodic, amber). Hold a pad to run its effect; release to
  stop. It pulses while held and is white while sounding.
- Next three rows: 24 tape-track keys (track 14, MIDI 53 to 76), light blue
  (37), pulsing while held and white while sounding.
- Top two rows: send holds for tracks 1 to 8. The top row is pink (82) and
  holds that column's Send 1 at maximum; the row below is purple (49) and
  holds Send 2 at maximum. Releasing the last held pad restores the previous
  send level. The right column shows the amber Performance
  pad and the white Shift pad; the other buttons are dark.

## Keys mode

- Keys mode follows the XY's active track, tracks 1 to 16. Changing the active
  track on the XY changes the Keys track. The track selector (Shift+Left)
  selects a Keys track independently: it stays until another track is selected
  there, or until the XY active track changes, which snaps Keys mode back to
  the XY track and closes the track selector. Changing mode clears the manual
  selection. See "64-step page" and "Alternative right-column modes" below.
- Up/Down shift the active track's octave by 12 semitones per press. Each
  track keeps its own octave; track 3 starts one octave down.
- Right column, top to bottom: Performance (CC 89: tap opens and keeps
  Performance, hold opens only while held; inert in User settings),
  View (CC 79: tap or hold turns all of column 8 into the pattern launch
  overlay for the active track, showing patterns 1 to 8 or 9 to 16 to follow
  the active pattern; Shift creates and launches the next pattern), CC 69
  (opens the 64-step page for the Keys track), Mute (CC 59: on the drum page,
  the Keys Mute modifier; dark on the
  instrument grid and in Expanded view), FX I (light pink), FX II (dark purple)
  and mixer (amber), then the white Shift pad. The send and mixer buttons
  switch column 8 to that fader view for the active track (tap toggles or
  switches, hold previews live and restores on release) and the active button
  pulses in its colour. Opening a Keys fader button closes a latched or held
  launch overlay; closing the overlay returns to the column 8 view underneath.
  In Expanded view, View, Mute, Send 1, Send 2 and Mixer are dark and do
  nothing; Performance and Shift stay active. Shift acts as the create
  modifier in the column 8 pattern launch overlay.
- Keys page (always the starting layout on instrument tracks 1-8; press Keys a
  second time for Expanded view): 6x6 note grid bottom-left. There are three
  top-corner pages. BAR and ARP are 2x7 blocks (grid rows 1 and 2, columns 1
  to 7); SNAPSHOT uses rows 1 and 2 of all eight columns. Column 8 faders and
  the pattern-launch overlay cover the two snapshot pads in column 8 while
  active. Left/Right cycle the pages with wrap: BAR (default), ARP, SNAPSHOT,
  then BAR, and the exact page name appears on the XY screen as a popup (`BAR`,
  `ARP`, `SNAPSHOT`). The top subpage stays the same when the active track
  changes on tracks 1-8. The arrows show the page colour (BAR white, ARP purple,
  SNAPSHOT yellow).
- Custom Keys pages (tracks 9-16, zero-based 8-15, except track 13) replace
  the note grid and Expanded view:
  - **Track 9:** two-octave F keyboard on the bottom four rows (rows 8 and 6
    white keys F G A B C D E F; rows 7 and 5 purple key pads at columns 2-4, 5
    and 7 for F#, G#, A#, C#, D#; MIDI 53 plus the track octave). The top two
    rows are the BAR submenu without page cycling. Row 4 is the Brain track
    mask, one pad per track 1-8: green (21) when Brain controls that track, dim
    red (7) when not. Undo is at column 7 row 3.
  - **Track 10:** Performance punch-in FX grid on the bottom three rows (left
    12 percussion, right 12 instrument); other pads dark.
  - **Tracks 11-12:** blank, including column 8 (unless a column 8 overlay is
    active).
  - **Track 13:** regular Keys page (6x6 note grid, Expanded view, top-corner
    BAR/ARP/SNAPSHOT pages, pitch bend and column 8 views).
  - **Track 14:** 24 tape keys on the bottom three rows (MIDI 53-76, light blue
    37, white pulsing while held) and five-step tape mix faders for tracks 1-8
    in columns 1-8 on rows 4-8 (marker light blue 37, lit range dim white 1).
  - **Tracks 15-16:** blank.
- Pitch bend uses two pads at column 7 rows 7 and 8 (row 7 up, row 8 down);
  there is no centre pad.
- BAR page: 2x4 bar grid: row 1 columns 1 to 4 are bars 1 to 4 and row 2
  columns 1 to 4 are bars 5 to 8. Bars inside the active pattern length are
  white, the playing bar pulses green and bars past the length are dark; a long
  press on a bar pad sets the length. Double (row 2 column 5) and Clear notes /
  Clear parameters (row 2 columns 6 and 7) work only on the BAR page and are
  dark and inert on every other top-corner page and in Expanded view. Undo is
  fixed at column 7 row 3 and works on every Keys subpage. Double is light
  blue-green when the active pattern is 4 bars or less and dark otherwise; long
  press until it pulses red, then press again to double the loop (bars 1 to N
  cloned into bars N+1 to 2N). Clear notes removes every note and keeps
  parameter locks; Clear parameters zeroes locks and lock-derived automation
  and keeps notes. Hold a Clear pad for the long press time until it pulses,
  then release; tap the same pad again to clear or the other Clear pad to
  cancel. The red Undo pad (bright red when undo is available, dim red when
  not) arms on a long press and applies on release; it is not tied to the bar
  page.
- ARP page: columns 1 to 4 of the 2x7 block hold the arpeggiator controls for
  the active XY track: column 1 row 1 toggle, column 1 row 2 Hold, column 2
  rows 1/2 rate up/down, column 3 rows 1/2 type up/down and column 4 rows 1/2
  range up/down (toggle purple when off and green when on; option pads dark
  when off and purple when on, with Hold dim white when on and off and purple
  when on). The other pads of the block are dark and inert. With arp Hold on,
  releasing a note latches it, including notes already sounding when Hold
  turned on; turning Hold off stops the latched notes that are not physically
  held, and arp off, track, mode or project changes clear the latch.
- SNAPSHOT page: two 2x4 groups across rows 1 and 2 of all eight columns.
  Left group = 7 parameter (synth) snapshots for all 16 tracks: row 1 columns
  1 to 4 = slots 1 to 4, row 2 columns 1 to 3 = slots 5 to 7, and row 2 column
  4 (row_up 6 column 3, note 74) = bright yellow modulator for parameters.
  Right group = 7 filter snapshots for tracks 1 to 8 only (tracks 9 to 16 show
  a dark group): row 1 columns 5 to 8 = slots 1 to 4, row 2 columns 5 to 7 =
  slots 5 to 7, and row 2 column 8 (row_up 6 column 7, note 78) = bright light
  blue-green modulator for filters. Empty parameter pads are dim yellow (14)
  and stored ones amber (9); empty filter pads are dim pink (58) and stored
  ones purple (49). The active snapshot slot is always green (21); a modulation
  target pulses red (5). Long press a snapshot until it pulses white, then
  press it again to save; tap to recall; Shift + long press until it pulses
  red, then press it again to delete (any other pad or button cancels). Filter
  snapshots save the filter on/off state, filter type and all four filter
  parameters; synth snapshots save the eight basic active synth parameters
  (the M1 screen). There is no filter value editing on any pad page. Hold a
  group's modulator pad (always bright in its bank colour and pulsing while
  held or while its transition runs), then press one stored snapshot in that
  group to modulate from the current settings to that snapshot over the time
  left in the playing pattern (jump straight to the target when stopped).
  Parameters ramp to the target and its filter type/on apply at the end;
  transient modulation colours reset when the modulator is released, while the
  transition keeps running. Each bank keeps its own active slot and can run its
  own transition; storing or deleting a slot clears the transition that refers
  to it, and leaving the SNAPSHOT page, mode, track or project cancels running
  transitions. With **Auto Capture Settings** on (User settings row 6 column 6,
  default off), modulating from live settings that are not already stored in
  that bank first saves the starting settings to the next empty snapshot.
  Snapshots are remembered per track and per project; turning the filter off
  does not clear them. Column 8 faders and the pattern-launch overlay cover the
  two snapshot pads in column 8 while active.
- 64-step page (Pattern view and Keys mode): right-column CC 69 (Pro: Steps
  CC 79). A tap latches the page and a hold shows it only while held; the pad
  is bright green (21) while the page is open and dim green (23) idle. The
  page replaces the whole 8x8 grid and
  shows four bars at a time: with rows counted from the top, rows 1 and 2 are
  steps 1 to 8 and 9 to 16 of the first bar in the view, then rows 3 and 4, 5
  and 6, and 7 and 8 for the next three bars. Up/Down switch bars 1-4 and 5-8;
  Left/Right are inert. Steps past the pattern length are dark and inert. A
  step with notes is green, an empty step is dark, a held step pulses yellow,
  a playing step pulses white and the note length span is dim white. In
  Pattern view the page edits the XY active track; in Keys mode it edits the
  Keys track. The page remembers the last note played per track (on the XY or
  on Launchpad keys; fallback 60 on an instrument track, 53 on drums). Hold an
  XY key and press a step to add or remove that pitch on the step. Tap a step
  with notes to turn it off and remember its notes; tap it again to restore
  them. Tap an empty step with no saved notes to add the last note played on
  the track. Hold a step for twice the long press time, then tap a later step
  to change the held notes' length (target step start minus held step start);
  the covered span shows dim white. Holding past the long press time does not
  toggle on release. Every edit can be undone. Live-recorded notes map to the
  nearest rounded step: negative pickup positions clamp to the first step,
  positions at or past the pattern end clamp to the last step, and positions in
  the second half of the final step round to the last step, so sustained notes
  on the first or last step light reliably.
- Alternative right-column modes: Shift+Left in Pattern view opens the row
  launcher. Right-column pads 1 to 8 launch that grid row's pattern
  (current page × 8 + index) on all eight tracks of the current bank, skipping
  tracks that do not have that pattern; Up/Down change the pattern page. In
  Keys mode Shift+Left opens the track selector: right-column pads select
  tracks 1 to 8 or, with Up/Down or a second Shift+Left, tracks 9 to 16, for
  Keys mode only. Page 0 is dim blue (39) with the selected track pad light
  blue (37); page 1 is dim purple (51) with the selected track pad purple (49).
  The top Left arrow is dark, the Right arrow is green and closes the mode, and
  Up/Down show the page. Opening the mode closes the 64-step page, views and
  faders. The Shift pad (index 7) is a row or track pad in these modes.
- Column 7 rows 7 and 8 are the two normal pitch bend pads on an instrument
  track: row 8 down, row 7 up (green, pulsing while held; 600 cents/s ramp to
  +/-200 cents). There is no centre pad and no mod-wheel mode. Column 8 is
  blank by default and shows the selected column 8 view in all eight rows;
  column 8 faders and pattern launch cover the two snapshot pads in column 8
  while active. Press Keys a second time on tracks 1-8 for expanded view.
- Expanded view hides the extra controls and shows just the 8x8 note grid.
- Root notes are light blue; other notes white. With `chromatic`, notes outside
  the Brain scale are dim/off. A playing note is green; while recording it is
  red.
- Drum Keys: 6x4 light-blue drum pads bottom-left (MIDI 53 to 76); the same
  BAR, ARP and SNAPSHOT pages as Keys page (SNAPSHOT again uses rows 1 and 2
  of all eight columns; column 8 faders and launch overlay cover its column 8
  pads while active). Double, Clear notes and Clear parameters work only on
  the BAR page; Undo works on every subpage. Drum keys without a sample stay dark and silent. A playing
  drum pad flashes white. Keys Mute (right-column CC 59) replaces Shift + drum
  pad: tap to latch (bright red) or hold (temporary), then tap drum pads to
  mute or unmute them; the pad is dim red idle, pulsing red while any drum pad
  is muted, and off/inert on the instrument grid and in Expanded view. Muting
  sets that drum pitch's pad level to muted (-30 dB) and blocks live hits;
  unmuting restores the saved level, or 0 dB after a project reload. Column 7
  rows 4-8 are the five green drum velocity pads: bottom row 8 is very low
  (1) and top row 4 is maximum (127), with levels 1, 32, 64, 96, 127 from
  bottom to top (default row 5 = 96). Tap a pad to select it; the selected pad
  pulses. Column 8 velocity maps its rows to the
  nearest level. Column 8 shows the active view in all eight rows.
- Column 8 views (Shift+Right cycles forward): blank (default), velocity,
  volume, send 1, send 2. Blank shows no pattern LEDs and is inert. All views fill all
  eight rows of column 8; the View pad overlay uses all eight rows for the
  shown page (patterns 1 to 8 or 9 to 16, following the active pattern). A
  right-column send or mixer tap selects that view for the active track and
  makes that button pulse in its colour; holding the button previews live
  values and restores them on release; tap again to return to Blank. Every
  fader uses all eight pads of the column; volume row 0 turns the track volume
  off. The velocity rows 0 to 7 give 16, 32, 48, 64, 80, 96, 112 and 127; Keys
  notes default to row 7 (127); drum tracks use the five-level velocity (default
  96) and map column 8 rows to the nearest level. The current row is light
  blue-green. The View pad (CC 79) turns all eight rows of column 8 into
  the pattern launch overlay: existing patterns launch, and the single green
  next-pattern pad while Shift is held creates and launches the next pattern.
  Without Shift the next slot is dark and inert. Pattern pads use Pattern view
  colours: light blue with notes (purple on tracks 9 to 16), dim white existing
  empty, green only on the next pattern pad, pulsing while queued or playing.
  Changing the XY active track keeps the top-corner page and resets column 8 to
  Blank; a manual Keys track selection snaps back to the XY active track and
  closes the track selector. Toggling Keys view or leaving Keys resets column 8
  to Blank, the top corner to BAR and the manual Keys track selection.

## User settings and saving

- Row 6: launch quantization (col 1), new pattern length (col 2), long press
  time (col 3: Short 150 ms, Medium 250 ms, Long 350 ms, default Long), scene
  launch quantization (col 4), scene order (col 5), Auto Capture Settings
  (col 6, default off; green when on). Col 7 is dark.
- Rows 2 and 3: root piano keys, Brain; chromatic, major, dorian, phrygian,
  lydian, mixolydian, minor, locrian.
- Row 4: custom scale pad below chromatic, then seven custom scale save slots.
  Hold a slot for the long press time until it flashes white, press it again to
  save the current custom scale, and press any other pad to cancel. Saved slots
  are dim light blue-green; the selected one is light blue-green. Hold Shift and
  long press a saved slot until it pulses red, then press it again to delete it.
  Tap a saved slot to recall it.
- Key and scale save per project in the project companion (`open-xy.launchpad`)
  when the build includes `pattern_cc`. A project without that section uses the
  saved defaults in `user/launchpad.cfg`. Changing a setting in User mode also
  saves the config defaults.
- LAUNCXY is on by default. Its enable setting has no pad key and is reserved
  for the COM menu.
