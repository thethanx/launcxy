# LAUNCXY

Plug a Launchpad Mini MK3 or Launchpad Pro MK3 into the OP-XY USB-C port.
The XY hosts the pad directly, with no computer. The extension detects the
model from its USB product ID and keeps the Mini layout for a Mini. See
[PRO_MK3.md](PRO_MK3.md) for the Pro MK3 physical button map, live velocity
behavior and hardware notes.

For a simple start, see [USER_GUIDE.md](USER_GUIDE.md) and the key reference
[key-combinations.xlsx](key-combinations.xlsx). The rest of this README is the
full technical reference.

LAUNCXY has five modes, selected by the top row buttons:

- **Pattern view** (Session): launch tracks' patterns with LED feedback.
- **Performance page** (top right-column Performance pad, CC 89): the 24
  punch-in effects in the bottom three rows. A quick tap opens the page and
  keeps it; holding the pad opens it only while held. Tap it again to return to
  the previous mode. The Session button always selects Pattern view.
- **Scene mode** (the Drums button between Session and Keys, green when
  active): the top four rows show the 32 song slots and the bottom four rows
  show 32 scenes per page; Left/Right step the scene page (0..3). Press a used
  scene pad to play and loop it, or press a used song slot to cue and play from
  that slot. Scene and song cues follow the Scene launch quantization. The right
  column matches Pattern view: Performance, View, Label (CC 69), Mute (CC 59),
  Send 1, Send 2, Mixer and Shift. Hold a scene pad and press a song slot to
  append it to the song. The playing slot shows a pulsing white playhead.
- **Keys mode** (Keys): play the isomorphic note grid. On an instrument track,
  Keys always starts on the keys page (6x6 grid with top-corner pages BAR and
  ARP as 2x7 blocks, and the combined SNAPSHOT page across rows 1-2 of all
  eight columns, plus pitch bend, drum velocity and column 8 controls); press
  Keys a second time for expanded view (just the 8x8 grid). Column 8 is blank by default. Shift+Left opens the
  Keys track selector, Shift+Right cycles column 8 forward, and CC 69 opens
  the 64-step page. `loopview` tracks use this same normal Keys view.
- **User settings mode** (User): set root note, scale, custom scales, launch
  quantization, new pattern length, long press time, scene launch quantization,
  scene order and Auto Capture Settings.

In User settings mode, the top two rows are root piano keys: row 2 has white
keys C to B, and the top row has C# above C and D# above D, then F#, G# and A#
above F, G and A, with `Brain` at the far top-right. Keys outside the chosen
key/scale are dimmed (dim white for white keys, dim purple for black keys).
Chromatic dims nothing; an unresolved Brain lights only the saved root.
Row 3 has `chromatic` first, then the seven Brain mode scales (`major`,
`dorian`, `phrygian`, `lydian`, `mixolydian`, `minor`, `locrian`). Row 6 has
launch quantization (column 1, cycles `off` to `pattern` including 2 to 8 bars), new pattern length
(column 2, 1 to 8 bars, default 1), long press time (column 3: Short 150 ms,
Medium 250 ms, Long 350 ms default), scene launch quantization (column 4, same
choices including 2 to 8 bars) and
scene order (column 5: `scenes descending` default or `scenes ascending`). Pad
7 of row 6 (the old Keys layout setting) is dark. A selection shows a short
popup such as `root note: C`, `scale: dorian` or `scene launch quantize: 1/4`. Quick presses apply in order; leaving settings
mode clears queued actions. LAUNCXY is on by default; its enable setting has
no pad key and is reserved for the COM menu.

`Brain` is one setting that replaces both root and scale and follows the XY
Brain track. Selecting a root key or scale pad turns Brain off. The `custom`
pad sits below `chromatic` (row 4, column 1): tap to use a custom scale, or
hold to edit the 12-note keyboard. While held, the root stays green, included
notes pulse white and notes turned off are dim red; press a note pad to turn
it off or on. The root cannot be turned off. Selecting `custom` while Brain is
on starts from the Brain's last known key and mask.

The seven pads to the right of `custom` (row 4, columns 2 to 8) are custom
scale save slots. Hold a slot for the long press time until it flashes white,
then press it again to save the current custom scale there. Press any other pad
to cancel. Tap a saved slot to recall that scale and select custom. Hold Shift
and long press a saved slot until it pulses red, then press it again to delete
it. Empty slots are dim white, saved slots dim light blue-green, the slot that
matches the selected scale light blue-green, a slot waiting to save flashes
white and a slot waiting to be deleted pulses red.

Key and scale save with the project in its companion (`open-xy.launchpad`) when
the build includes `pattern_cc`. A project without that section uses the saved
defaults from `user/launchpad.cfg`. Changing key or scale in User settings also
updates those defaults.

## Pattern view

- Columns are tracks 1 to 8, or tracks 9 to 16 with the Right arrow. The Left
  arrow returns to tracks 1 to 8. The active bank arrow is green; the other is
  dim white. The bank starts on tracks 1 to 8.
- Rows are patterns 1 to 8 on page 1, or 9 to 16 on page 2. Up selects page 1
  and Down selects page 2; the active page arrow is green. Page starts at 1.
- An existing empty pattern is dim white and pulses when it plays. A missing
  pattern is dark and does nothing. With Shift held, only the next pattern pad
  turns green and creates and launches the next pattern; pads after it stay dark.
- Light blue is a pattern with notes on tracks 1 to 8; purple for tracks 9 to
  16. Only the pattern actively playing on the XY's selected track changes
  colour: purple (49) when it has notes and dim pink (58) when it is empty,
  pulsing while it plays. All other patterns keep their normal track colours.
  A muted track dims every pad in its column that would be lit (light blue to
  39, purple to 51, dim pink to 59, green to 23, white to 1) and keeps its
  pulse; off pads stay off and no pad turns red.
- There is no always-visible create pad. Hold Shift to turn only the next
  pattern pad green; tap it to create and launch the next pattern (a copy of the
  last pattern with notes cleared, at the new pattern length).
- Hold a used pattern pad and press an existing empty pad (or the green Shift
  next-pattern pad) in the same track to copy the held pattern there without
  launching. Release the source to end the copy.
- Press a pad to launch that track's pattern. The XY screen does not change.
  The launch writes the current scene, so it saves with the project. A muted
  track stays muted when its pattern changes.
- The active pattern is the last pattern triggered here, or the selected
  track's current pattern. Selecting another track on the XY follows that
  track's current pattern.
- Delete a pattern: hold Shift and long press an existing pattern pad until it
  pulses red, then press it again. Any other pad cancels. Later patterns shift
  down and scene references are remapped. Deleting the last pattern empties it.
- The white bottom button (CC 19) is the Shift pad. Hold it while pressing
  another control for its alternate function. It is white in every mode.
- In Pattern view the right column is the track column. From top to bottom:
  Performance (CC 89: tap opens and keeps Performance, hold opens only while
  held), View (CC 79: hold or tap shows bars 1 to 8 for the active pattern in
  the bottom row, white inside the length, the playing bar pulsing green and
  bars past the length dark; tap a bar pad to set the length), CC 69 (64-step
  page: tap latches, hold is temporary, bright green 21 while open and dim
  green 23 idle),
  Mute (CC 59: hold or tap turns the bottom row into track mute pads, dim red
  when unmuted and red when muted; tap one to toggle that track's mute; the Mute
  pad is dim red when no track is muted and pulses red when any track is
  muted), Send 1 FX I (CC 49, light pink), Send 2 FX II (CC 39, dark purple)
  and Mixer (CC 29, amber). A View or Mute tap toggles its view; holding shows
  it only while held.
  The Send 1, Send 2 and Mixer buttons show temporary fader pages on every
  track column, and the active page's button pulses in its colour. A short
  release without changing a value latches the page; tap it again or another
  send/mixer button to close or switch it. Values sent on a latched page are
  saved. Changing a value while holding, or holding past the long press time,
  restores the previous values and hides the page on release. All faders use
  all eight rows of the column: the bottom pad is off (0 gain on volume) and
  the top pad is maximum/100%. Track mute is only on the Mute pad.
  On the Launchpad Pro the right-column Send 1 (CC 49), Send 2 (CC 39) and
  Mixer (CC 29) are inert and dark; bottom Track Controls Sends (CC 6 = Send 1)
  and Device/Tempo (CC 7 = Send 2) toggle only their own send page, Volume
  (CC 4) is the Mixer, Setup (CC 1) is User settings, Custom (CC 96) is
  Performance, Play (CC 20) and Record (CC 10) drive stock transport/record,
  and only the Track Select 1-8 row becomes mute pads in mute view.

### 64-step page (Pattern view and Keys mode)

Press the third right-column pad (CC 69) in Pattern view or Keys mode. A tap
latches the page; a hold shows it only while held. The pad is pink (82) while
the page is open. The page replaces the whole 8x8 grid and shows four bars at a
time: rows 1 and 2 (top) are steps 1 to 8 and 9 to 16 of the first bar in the
view, rows 3 and 4 the second, rows 5 and 6 the third and rows 7 and 8 the
fourth. Up shows bars 1 to 4, Down shows bars 5 to 8; Left and Right are inert.
Steps past the pattern length are dark and inert. A step with notes is green, an
empty step is dark, a held step pulses yellow, the playing step pulses white
and the note length span is dim white.

In Pattern view the page edits the XY active track; in Keys mode it edits the
Keys track. The page remembers the last note played per track (on the XY or on
Launchpad keys), with fallback 60 on an instrument track and 53 on drums. Hold
an XY key and press a step to add that pitch on the step or remove it if it is
already there. Tap a step with notes to turn the whole step off and remember
all its notes; tap the empty step again to restore them. Tap an empty step
with no saved notes to add the last note played on the track (other chord
notes stay). Hold a step for twice the long press time, then tap a later step
to change the held notes' length (target step start minus held step start); the
covered steps show dim white while changing length. Live-recorded notes map to
the nearest rounded step: pickup positions just before the loop start clamp to
step 1, and positions at or past the pattern end (including the second half of
the final step) clamp to the last step, so a sustained note on the first or
last step lights reliably while recording. A hold past the long press time
does not toggle the step on release. Every edit can be undone.

### Row launcher (Shift+Left in Pattern view)

Shift+Left turns the whole right column into the row launcher (dim blue 39).
Right-column pads 1 to 8, including the Shift pad, launch that row's pattern
(current page x 8 + pad index) on all eight tracks of the current bank and skip
tracks without that pattern. Up and Down change the pattern page. Right closes
the mode and restores the normal right column; Left is inert. The top Right
arrow is green, Left is dark and Up/Down show the page. Opening the mode closes
the 64-step page, views and faders.

## Scene mode

- The top four rows are the 32 slots of Song mode (top-left is slot 1). Used
  slots show their scene's colour label; purple is the default (never blue for
  a scene labelled purple). The playing slot pulses white as the song playhead;
  the next append slot is dim white while you hold a scene pad. Press a used
  slot to cue and play from that slot.
- The bottom four rows are 32 scenes per page. Left/Right step the page
  (1-32, 33-64, 65-96, 97-99); the arrows show the page colour. The scene order
  setting puts scene 1 at the top-left (descending, default) or bottom-left
  (ascending).
- Press a used scene pad to play and loop that scene. Cues follow the Scene
  launch quantization (the same grid choices as launch quantization, including
  Pattern end). Green: used current scene. Purple: other used scenes. Dark:
  unused (unless queued). A queued scene pulses in its colour.
- Hold a scene pad and press a song slot to append that scene to the song at
  the next free slot. Release the scene pad to stop.
- The right column matches Pattern view: Performance (CC 89), View (CC 79:
  bottom-row bar lengths), Label (CC 69, held modifier and bright pink while
  held), Mute (CC 59: track mute pads), Send 1 (CC 49), Send 2 (CC 39), Mixer
  (CC 29) and the white Shift pad (CC 19). Hold Label to block play and edits:
  tap a scene or song slot to cycle the scene colour and all its song
  instances; hold past the long press time to pulse every instance in that
  colour. Shift+Left/Right switches the track bank for mute and faders.
- Hold Scene and tap an empty scene to save the active scene there. Hold Scene
  and tap Session to save it to the next empty scene. Releasing Scene after a
  save returns to Pattern view.
- Delete a scene or song slot: hold Shift and long press a used scene pad or
  song slot until it pulses red, then press it again. Any other pad cancels.
  Deleting a scene also removes its song entries. The Shift pad stays visible
  in Scene mode.

## Keys mode

- Keys mode follows the XY's active (selected) track, tracks 1 to 16. Changing
  the active track on the XY changes the Keys track. Shift+Left opens the
  track selector: right-column pads 1 to 8 select tracks 1 to 8 (Up) or 9 to 16
  (Down) for Keys mode only. Page 1–8 is dim blue (39) with the selected track
  pad light blue (37); page 9–16 is dim purple (51) with the selected track pad
  purple (49), switched by Up/Down or a second Shift+Left. Right closes the
  selector. The selected track stays independent of the XY active track until
  another track is selected there, or the XY active track changes, which snaps
  Keys mode back to the XY track and closes the selector. Mode changes clear the
  manual selection.
- Up/Down shift the active track's octave by 12 semitones per press. Each
  track keeps its own octave; track 3 starts one octave down.
- The right column keeps the Performance, View, Send and Shift controls for
  the active track. From top to bottom: Performance (CC 89: tap opens and keeps
  Performance, hold opens only while held; inert in User settings),
  View (CC 79: tap or hold turns the whole of column 8 into the pattern launch
  overlay for the active track, showing patterns 1 to 8 or 9 to 16 to follow
  the active pattern; Shift creates and launches the next pattern), CC 69
  (opens the 64-step page for the Keys track), Mute (CC 59: Keys drum-page mute
  modifier only; dark on the instrument grid), Send 1
  (FX I, light pink), Send 2 (FX II, dark purple), Mixer (amber) and the white
  Shift pad. Send 1, Send 2 and Mixer switch grid column 8 to that fader for
  the active track; tap again to close or tap another to switch, and the active
  send or mixer button pulses in its colour (on the Pro use bottom Track
  Controls Volume, Sends for Send 1 and Device/Tempo for Send 2; the right
  column pads are inert and dark). Hold a send or mixer button and press
  column 8 pads to change the live value only; release restores it and returns
  to the previous column 8 view. Holding past the long press time hides the
  view on release instead of latching it; a short tap latches. Opening a Keys fader button closes a
  latched or held launch overlay; closing the overlay returns to the column 8
  view underneath. In Expanded view Keys page, column 8 is not a fader view, so
  View, Mute, Send 1, Send 2 and Mixer are dark and do nothing; Performance and
  Shift still work. Hold Shift and press Right to cycle the column 8 view
  forward.
- Keys page (always the starting layout on instrument tracks) has the 6x6 note grid bottom-left. Press Keys a second time in Keys mode for Expanded view.
  There are three top-corner pages. BAR and ARP take 2x7 of the top rows (grid
  rows 1 and 2, columns 1 to 7); SNAPSHOT uses rows 1 and 2 of all eight
  columns; active column 8 faders and pattern launch cover the two snapshot
  pads in column 8 while active.
  Left/Right cycle the pages with wrap: BAR (default), ARP, SNAPSHOT, then BAR,
  and the exact page name (`BAR`, `ARP`, `SNAPSHOT`) appears on the XY screen as
  a popup. The top subpage stays the same when the active track changes. The
  arrows show the page colour (BAR white, ARP purple, SNAPSHOT yellow).
  The BAR page is a 2x4 grid: row 1 columns 1 to 4 are bars 1 to 4 and row 2
  columns 1 to 4 are bars 5 to 8. Bars inside the active pattern length are
  white, the playing bar pulses green and bars past the length are dark; a long
  press on a bar pad sets the active pattern length. Double (row 2 column 5),
  Clear notes (row 2 column 6) and Clear parameters (row 2 column 7) work only
  on the BAR page and are dark and inert on every other top-corner page.
  Undo is fixed at column 7 row 3 and works on every Keys subpage (hold for the
  long press time until it pulses, then release to undo the last recorded
  playing). Double is light blue-green when the active pattern is 4 bars or
  less and dark otherwise; long press until it pulses red, then press it again
  to double the loop (bars 1 to N cloned into bars N+1 to 2N). Clear notes
  removes every note and keeps parameter locks; Clear parameters zeroes locks
  and lock-derived automation and keeps notes. Hold a Clear pad for the long
  press time until it pulses, then release; press the same pad again to clear
  or the other Clear pad to cancel. The red Undo pad is bright red when undo is
  available and dim red when not.
  The ARP page uses columns 1 to 4 of the 2x7 block for the active XY track:
  column 1 row 1 toggle, column 1 row 2 Hold, column 2 rows 1/2 rate up/down,
  column 3 rows 1/2 type up/down and column 4 rows 1/2 range up/down (toggle
  purple when off and green when on, option pads purple while the arp is on
  and dark when off, Hold dim white when on and off; presses do nothing while
  the arp is off except the toggle). With arp Hold on, releasing a note latches
  it, including notes already playing when Hold turned on; turning Hold off
  stops the latched notes that are not physically held, and arp off, track,
  mode or project changes clear the latch. The other pads of the 2x7 block on
  the ARP page are dark and inert.
  The SNAPSHOT page has two 2x4 groups across rows 1 and 2 of all eight
  columns. Left group = 7 parameter (synth) snapshots for all 16 tracks: row 1
  columns 1 to 4 are slots 1 to 4, row 2 columns 1 to 3 are slots 5 to 7, and
  row 2 column 4 (row_up 6 column 3, note 74) is the bright amber modulator
  for parameters. Empty parameter pads are dim yellow (14) and stored ones
  amber (9). Right group = 7 filter snapshots for tracks 1-8, 7 tape mix level
  snapshots for track 14, 7 FX I send level snapshots for track 15 and 7 FX II
  send level snapshots for track 16: row 1 columns 5 to 8 are slots 1 to 4, row
  2 columns 5 to 7 are slots 5 to 7, and row 2 column 8 (row_up 6 column 7,
  note 78) is the bright modulator (light blue-green for filters, light blue
  for level snapshots). Empty filter pads are dim pink (58) and stored ones
  purple (49); empty level pads are dim white (1) and stored ones light blue
  (37). The active snapshot slot is always green
  (21); a modulation target pulses red (5). Long press a snapshot until it
  pulses white, then press it again to save; tap to recall; Shift + long press
  until it pulses red, then press it again to delete (any other pad or button
  cancels). Filter snapshots save the filter on/off state, filter type and all
  four filter parameters; synth snapshots save the eight basic active synth
  parameters (the M1 screen). There is no filter value editing on any pad page.
  Hold a group's modulator pad (always bright in its bank colour; pulses while
  held or while its transition runs), then press one stored snapshot in that
  group to start a timed modulation from the current settings to that snapshot:
  values ramp to the target, and its filter type and on/off apply at the end,
  finishing by the end of the currently playing pattern. If playback is stopped
  or no time remains, it jumps directly to the target. Transient modulation
  colours reset when the modulator is released while the transition keeps
  running. Each bank keeps its own active slot and can run its own transition;
  storing or deleting a slot clears the transition that refers to it, and
  leaving the SNAPSHOT page, mode, track or project cancels running
  transitions. With Auto Capture Settings on (User settings row 6 column 6,
  default off), modulating from unsaved live settings saves the starting
  settings to the next empty snapshot first. Snapshots are remembered per
  track and per project; turning the filter off does not clear them. Column 8
  faders and pattern launch cover the two column 8 snapshot pads while active.
  The 64-step page (CC 69) opens over the whole grid in Pattern view and Keys
  mode as described above. In Keys mode it edits the Keys track. The track
  selector (Shift+Left) selects a Keys track independently and closes the page.
  Column 7 rows 7 and 8 are normal pitch bend on an instrument track: row 7
  up and row 8 down (green, pulsing while held; 600 cents/s ramp to +/-200
  cents). There is no centre pad and no mod-wheel mode. On a drum track rows
  4 to 8 are five green velocity pads (127 top, 96, 64, 32, 1 bottom; selected
  pad pulses). Keys mode tracks 9–16 show custom or regular pages: track 9 has a
  two-octave F keyboard (purple key pads at pad columns 2–4, 6 and 7), fixed BAR
  submenu, Brain track mask on row 4 (green on, dim red off) and Undo; track 10
  has Performance punch-in FX on the bottom three rows; track 11 is a regular
  Keys grid (or Drums when User settings → Track 11 is set to Drums); track 12
  is blank; track 13 has tape keys on rows 1–3 and 3-pad tape mix faders (row 3
  100%, row 4 50%, row 5 0% red) plus the BAR/SNAPSHOT top menu; track 14 is
  FX I send faders (six pads, 0–100%, 0% red) for tracks 1–8 or 9–16 (Up/Down
  switch banks) with the BAR/SNAPSHOT top menu and tape/level snapshots on the
  right group; track 15 is FX II send faders in the same layout; track 16 has
  the BAR/SNAPSHOT top menu and is otherwise blank.
  Grid column 8 is blank by default and
  shows the selected column 8 view in all eight rows (Blank, Velocity, Volume,
  Send 1 or Send 2). Patterns are available only from the CC 79 pattern launch
  overlay. Press Keys a second time for expanded view.
- Expanded view hides the extra controls and shows just the 8x8 note grid.
- Root notes are light blue; other notes are white. With scale `chromatic`,
  notes outside the XY Brain's current scale are dim/off. An actively playing
  note turns green; while recording it turns red.
- On a drum track, Keys shows a 6x4 light-blue drum box bottom-left for MIDI
  53 to 76 and the same BAR, ARP and SNAPSHOT pages as the keys page (SNAPSHOT
  uses rows 1 and 2 of all eight columns). Double (row 2 column 5) and Clear notes/Clear parameters
  (row 2 columns 6 and 7) work only on the BAR page; Undo at column 7 row 3
  works on every subpage (hold for the long press time to arm, then tap the
  same pad to clear or the other pad to cancel).
  Drum keys without a sample stay dark and silent. A playing drum pad flashes
  white. On the drum page, the right-column Mute pad (CC 59) is the Keys Mute
  modifier: tap to latch it (bright red) or hold it (temporary), then tap drum
  pads to turn them off or back on. It is dim red when idle, pulsing red while
  any drum pad is muted, and off and inert on the instrument grid and in
  expanded view. Shift + drum pad no longer mutes. Muting sets the drum pitch's
  pad level to muted (-30 dB) and blocks live hits; unmuting restores the saved
  level, or 0 dB after a project reload. Column 7 rows 4 to 8 are the five
  green velocity pads: levels 127, 96 (default), 64, 32, 1 from top to bottom;
  tap one to select it and the selected pad pulses. The drum page also has the
  full-height column 8 view.
Column 8 views (in Drum Keys and Keys page instrument mode; Shift+Right cycles
forward): blank (default), velocity, volume, send 1, send 2, then blank.
Blank shows no pattern LEDs and is inert; patterns are available only from the
View overlay. All views fill all eight rows of column 8; the View overlay also
shows all eight rows for the shown page. Plain Left/Right cycle the top-corner
pages (BAR, ARP, SNAPSHOT). Column 8 faders and pattern launch cover the two
snapshot pads in column 8 while active; otherwise rows 1 and 2 of column 8
belong to the filter snapshot group.
The top-corner page stays the same when the active track changes. Tapping a
right-column send or mixer button selects its column 8 view for the active
track and makes that button pulse in its colour; holding it previews live
values and restores them on release; tap the active button again to return to
Blank. Every fader uses all eight pads of the column; row 0 on the volume fader
turns the track volume off. In the velocity view, rows 0 to 7 give 16, 32, 48,
64, 80, 96, 112 and 127; Keys notes default to row 7 (127) and drum hits map
rows to the nearest of the five drum levels (1, 32, 64, 96, 127), default 96.
The current row is light blue-green. Press the View pad (CC 79) to turn
all eight rows of column 8 into the pattern launch overlay. The overlay shows
patterns 1 to 8 when the active pattern is in 1 to 8, and 9 to 16 when the
active pattern is in 9 to 16. With 8 to 15 patterns and Shift held, it shows
patterns 9 to 16 so the next create slot is visible. Hold the Shift pad to show
the green next-pattern pad; tap it to create and launch the next pattern.
Without Shift, pads after the last existing pattern are dark and inert. A hold
is temporary and a tap latches it. Changing the XY active track keeps the
top-corner page and resets column 8 to Blank; it also snaps a manual Keys track
selection back to the XY active track and closes the track selector. Toggling
Keys page/expanded view or leaving Keys mode resets column 8 to Blank, the
top-corner page to BAR and the manual Keys track selection.
Expanded view ignores Left/Right and darkens View, Mute, Send 1, Send 2 and
Mixer; Performance and Shift stay active.

## Pad details

The pad runs in Programmer mode, brightness 40. Each pad press is MIDI note
`(7 - row) * 10 + column + 11` on channel 1; the extension only sends LED
changes and never reads the pad's IN endpoint. Top buttons and the right column
use channel 1 CCs 19 to 98. Keys view follows the XY's active track across all
16 tracks. While `pattern_notes` is on, any channel 1 input that sends a grid
note or a nonzero CC 19 to 98 is taken, not only the Launchpad.

## Build and test

The extension is this folder. Its SDK capabilities (`pattern_cc` and
`pattern_notes`) are on the
[`launcxy` branch](https://github.com/thethanx/open-xy/tree/launcxy) of the
Open-XY fork, based on `staging` `c03edbc6`. Until this extension is in the
Open-XY catalog, build it with `--extension <path-to-launcxy>/extensions/launchpad`:

```sh
git clone --branch launcxy https://github.com/thethanx/open-xy.git
python open-xy/sdk.py build --machine <folder> ... --extension <path-to-launcxy>/extensions/launchpad --stock-os <stock os.ldr> --out <dir>
```

Run its host test from the `launcxy` repository:

```sh
python ../open-xy/sdk.py test --extension extensions/launchpad
```

See [LAUNCH_XY.md](LAUNCH_XY.md) for the full guide and [GUIDE.md](GUIDE.md)
for the illustrated guide.

## Web emulator

The `emulator/` folder contains a browser emulator of the Launchpad Pro MK3,
Mini MK3 and this extension. Open `emulator/index.html`, or serve the folder
over HTTP for Web MIDI. Use the Model selector for Pro or Mini, and the Pro pad
velocity slider to test live key, drum and tape-key velocity. Connect the OP-XY
by USB, click **Connect MIDI**, pick its output, and press pads to send the
physical notes and CCs of the selected model to the XY. LED colors and
animations come from a local model because the XY does not send Launchpad LED
feedback over USB MIDI. See [emulator/README.md](emulator/README.md) and
[PRO_MK3.md](PRO_MK3.md).

## License

MIT. See [LICENSE](../../LICENSE).
