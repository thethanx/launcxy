# LAUNCXY — Quick Guide

> Draft for the current feature set. Last updated: 2026-12-29.
> Feature names are subject to change. See [Naming choices](#naming-choices) at the end.

![LAUNCXY banner](guide-assets/00-cover.png)

## What LAUNCXY does

LAUNCXY turns a Launchpad Mini MK3 into a hardware MIDI controller for the
OP-XY. Plug the Launchpad into the OP-XY USB-C port. No computer is needed.

Use it to launch patterns, choose scenes, play Keys, run punch-in FX, change
sends and track volume, and set performance options on the pads. The Launchpad
sends MIDI notes and control changes; LAUNCXY maps them to OP-XY actions.

## Controller areas

![LAUNCXY controller map](guide-assets/01-controller-map.png)

| Area | Where it is | Main use |
| --- | --- | --- |
| **Top row** | 8 buttons above the grid: Up, Down, Left, Right, Session, Scene, Keys, User | Choose the mode and change page, track bank, octave, top-corner page or grid column 8 view |
| **Grid** | 8 × 8 pads | Notes, patterns, scenes or settings, depending on the mode |
| **Grid column 8** | Rightmost pad column of the grid | Shows the active column 8 view in all eight rows in Drum Keys and Keys page and on custom pages (blank by default). The View pad turns all eight rows into the pattern launch overlay (patterns 1 to 8 or 9 to 16, following the active pattern). Column 8 views and the pattern launch overlay cover the two snapshot pads in column 8 while active. Shift+Right cycles the views forward |
| **Right button column** | 8 buttons beside the grid | Performance, View, 64-step page/Label (CC 69), Mute, sends, mixer and Shift pad in Pattern and Scene views and Keys mode. CC 69 opens the 64-step page in Pattern view and Keys mode; in Scene mode it is the held Label modifier. Shift+Left turns the column into the row launcher (Pattern view) or track selector (Keys mode). In Keys mode, sends and mixer open grid column 8 for the active track; View opens the pattern launch overlay |

**Columns** run 1 to 8 from left to right. **Rows** run 1 to 8 from top to bottom.

## Modes at a glance

| Mode | Open it | Main use |
| --- | --- | --- |
| **Pattern view** | Press Session | Launch, create and copy patterns |
| **Performance page** | Tap the top right-column Performance pad (CC 89); hold to open only while held | Punch-in FX, tape keys and send holds |
| **Scene mode** | Press Scene | Play scenes, cue song slots, build and edit the song, colour-label scenes, save and delete scenes and song slots, step scene pages |
| **Keys mode** | Press Keys | Play notes and drum pads, use the top-corner BAR, ARP and SNAPSHOT pages, snapshot modulation and timed transitions, the 64-step page, the track selector, custom tracks 9–10 and 14–16, track 11 Keys/Drums and column 8 views |
| **User settings mode** | Press User | Set root, scale, Brain, custom scale, quantization, lengths, scene order and Auto Capture Settings |

The active mode button is green. The Session button is amber in the
Performance page.

### Top buttons and arrows

| Button / arrow | Action |
| --- | --- |
| **Up / Down arrows** | Pattern view: select page 1 (patterns 1–8) or page 2 (patterns 9–16). Keys mode: move the active track's octave up or down. Other modes: no action |
| **Left / Right arrows** | Pattern view: select track bank 1 (tracks 1–8) or bank 2 (tracks 9–16). Drum Keys and Keys page (tracks 1–8): cycle the three top-corner pages (BAR, ARP, SNAPSHOT), show the page colour and the exact page name on the XY screen as a popup. SNAPSHOT uses rows 1–2 of all eight columns; active column 8 faders and pattern launch cover its two column 8 pads while active. Track 11 uses the normal Keys BAR/ARP/SNAPSHOT cycle. Custom tracks 9–10 and 14–16 ignore Left/Right (BAR↔SNAPSHOT menu is on the top two rows of tracks 14–16). Shift+Right cycles the column 8 views forward. Shift+Left opens the row launcher (Pattern view) or Keys track selector (Keys mode). On the 64-step page Left and Right do nothing. Scene mode: step the scene page (1–32, 33–64, 65–96, 97–99); Shift + Left / Right switches the track bank. Expanded view and User settings mode: no action |
| **Session** | Select Pattern view on release from every mode. It no longer opens the Performance page; use the right-column Performance pad |
| **Scene** | Select Scene mode. Hold Scene while tapping a pad or Session to save the active scene |
| **Keys** | Select Keys mode. On an instrument track, press Keys a second time while in Keys mode to switch from the Keys page to Expanded view |
| **User** | Select User settings mode |

In User settings mode, Session, Scene, Keys and User still change mode. The
arrows and right button column do nothing there except the white Shift pad.

## Pattern view

![Pattern view](guide-assets/02-pattern-view.png)

- Columns are the tracks in the current track bank. Rows are the patterns on
  the current page.
- Press a pattern pad to launch that track's pattern.
- Hold the **Shift pad**. Only the next pattern pad turns green. Press it to copy
  the last pattern, clear its notes, set the new pattern length and launch it.
  Other pads below the last pattern stay dark and inert.
- Hold a used pattern pad, then press an empty pad or the green Shift
  next-pattern pad to copy the pattern without launching it. Release the held
  pad to end the copy.
- The bottom button of the right button column is the **white Shift pad**. Hold
  it while pressing another control to use its alternate function. It is white
  in every mode.
- A muted track dims every pad that would be lit (light blue 39, purple 51, dim
  pink 59, green 23, white 1) and keeps its pulse. Off pads stay off, and no pad
  turns red. The mute stays when the pattern changes.
- Only the pattern actively playing on the XY's selected track changes colour:
  purple (49) when it has notes and dim pink (58) when it is empty, pulsing
  while it plays. All other patterns keep their normal track colours: light
  blue (tracks 1–8) or purple (tracks 9–16) with notes, pulsing while playing
  or queued; dim white for an existing empty pattern; dark for missing
  patterns. Only the next pattern pad is green, and only while Shift is held.
- The active pattern is the last pattern you launch on the pad, or the current
  pattern of the selected track. Selecting another track on the XY switches the
  active pattern to that track's current pattern. Pattern length is set with
  the View pad in Pattern view or on the Keys top-corner BAR page.

### 64-step page (Pattern view and Keys mode)

- Right-column **CC 69** (Pro: Steps, CC 79) opens the 64-step page: tap
  latches it, hold is temporary. The pad is bright green (21) while the page is
  open and dim green (23) idle.
- The page replaces the whole 8 × 8 grid and shows four bars at a time. Rows 1
  and 2 (top) are steps 1–8 and 9–16 of the first bar in the view, rows 3–4 the
  second, rows 5–6 the third and rows 7–8 the fourth. Up shows bars 1–4, Down
  shows bars 5–8; Left and Right are inert. Steps past the pattern length are
  dark and inert.
- A step with notes is green, an empty step is dark, a held step pulses yellow,
  the playing step pulses white and the note length span is dim white.
- In Pattern view the page edits the XY active track; in Keys mode it edits the
  Keys track. The page remembers the last note played per track (on the XY or
  on Launchpad keys), fallback 60 on an instrument track and 53 on drums.
- Hold an XY key and press a step to add or remove that pitch on the step.
- Tap a step with notes to turn the whole step off and remember all its notes;
  tap the empty step again to restore them. Tap an empty step with no saved
  notes to add the last note played on the track; other chord notes stay.
- Hold a step for twice the long press time, then tap a later step to change
  the held step's note length (note length = target step start minus held step
  start). The covered steps show dim white while changing the length.
- Live-recorded notes map to the nearest rounded step: pickup positions just
  before the loop start count as the first step, and positions in the second
  half of the final step or past the pattern end count as the last step, so a
  sustained note on the first or last step lights reliably while recording.
- A hold past the long press time does not toggle the step on release. Every
  edit can be undone.

### Row launcher (Shift + Left in Pattern view)

- Shift + Left turns the whole right column into the row launcher, dim blue
  (39). Right-column pads 1–8, including the Shift pad, launch that row's
  pattern (current page × 8 + index) on all eight tracks of the current bank
  and skip tracks without that pattern.
- Up and Down change the pattern page. Right closes the row launcher and
  restores the normal right column; Left does nothing. The top arrows show the
  current page (green for the current page, dim white for the other).
- Opening the row launcher closes the 64-step page, views and faders.

### Pattern view right button column

| Button | Name | Action |
| --- | --- | --- |
| 1 | **Performance pad** | CC 89. Tap opens Performance and keeps it; hold opens it only while held. Tap again to return. Scene mode uses the same pad |
| 2 | **View pad** | CC 79. Hold or tap turns the bottom row into bars 1–8 for the active pattern; tap a bar pad to set its length. Hold is temporary, tap latches |
| 3 | **64-step page button** | CC 69. Opens the 64-step page in Pattern view and Keys mode (tap latches, hold is temporary; bright green 21 while open, dim green 23 idle). Held Label modifier in Scene mode (bright pink while held) |
| 4 | **Mute pad** | CC 59. Hold or tap turns the bottom row into track mute pads in Pattern view and Scene mode (dim red unmuted, red muted); tap a bottom pad to toggle that track's mute. The pad itself is dim red when no track is muted and pulses red when any track is muted. On the Pro only the Track Select row becomes mute pads; the grid bottom row is unchanged |
| 5 | **Send 1 button (FX I)** | Show the Send 1 fader page. Press again to latch or close it. Pulses light pink while its fader is active |
| 6 | **Send 2 button (FX II)** | Show the Send 2 fader page. Press again to latch or close it. Pulses dark purple while its fader is active |
| 7 | **Mixer button** | Show the Mixer page for track volume (all eight rows; row 0 off/0 gain). Pulses amber while its fader is active |
| 8 | **Shift pad** | White in every mode. Hold while pressing another control for its alternate function |

On the Launchpad Pro the right-column Send 1, Send 2 and Mixer pads are inert
and dark: use bottom Track Controls **Sends** (CC 6) for Send 1, **Device/Tempo**
(CC 7) for Send 2 and **Volume** (CC 4) for the Mixer. **Setup** (CC 1) opens
User settings (moved from Custom); **Custom** (CC 96) opens Performance.
**Play** (CC 20) and **Record** (CC 10) drive the stock transport and record.

In Pattern view the **View pad** shows bars 1–8 in the bottom row for the
active pattern: white inside the length, the playing bar pulsing green and
bars past the length dark. Tap a bar pad to set the length (hold shows the view
only while held; tap latches it).

Pattern length is also on the **BAR** top-corner page in Keys mode: row 1
columns 1–4 are bars 1–4 and row 2 columns 1–4 are bars 5–8. Bars inside the
active pattern length are white, the playing bar pulses green, and bars beyond
the length are dark. Long press a
bar pad to set the active track's current pattern length to that bar.

### Fader pages

![Pattern view fader pages](guide-assets/03-fader-pages.png)

Send 1, Send 2 and Mixer use the grid as a temporary fader page:

- **Send fader page:** each column is a track. Rows set the send level: bottom
  row is off, top row is 100%.
- **Mixer page:** each column is a track. All eight rows set track volume in
  equal steps; row 0 (the bottom pad) turns the volume off (0 gain). Track mute
  moved to the Mute pad in the right column.
- Press a Send or Mixer button to show its fader page. A short release without
  changing a value keeps the page open (latches it). If you change a value
  while holding the button, or hold the button past the long press time,
  release restores the old values and hides the page.
- With a page latched, values you set are saved and stay after the page closes.
- The active Send or Mixer button pulses in its colour while its page is open.
- Tap the same button again or tap another Send or Mixer button to close or
  switch the page.

### Deleting patterns

To delete a pattern, hold Shift and long press an existing pattern pad. The pad
pulses red. Press the same pad again to delete it. Press any other pad to cancel.

## Scene mode

![Scene mode](guide-assets/05-scene-mode.png)

- The top four rows are the 32 slots of the XY song (slot 1 at the top-left).
  Used slots show their scene's colour label (purple by default, even for a
  purple scene); the playing slot pulses white as the song playhead; the next
  append slot is dim white while you hold a scene pad.
- The bottom four rows are 32 scenes per page. Left / Right step the pages:
  1–32, 33–64, 65–96 and 97–99. Press a used scene pad to play and loop its
  scene.
- **Song slot:** press a used song slot in the top four rows to cue and play
  the song from that slot. Scene and song cues follow the Scene launch
  quantization (grid choices, Pattern end, or at once when stopped/Off).
- Green is the default current used scene. Purple is another used scene. Dark
  is an unused scene. A colour label replaces those colours on the scene pad
  and all its song slots. A queued scene pad pulses in its colour.
- **Right column:** matches Pattern view: Performance (CC 89), View (CC 79:
  bottom-row bar lengths), Label (CC 69, held: bright pink), Mute (CC 59:
  track mute pads), Send 1 (CC 49), Send 2 (CC 39), Mixer (CC 29) and the
  white Shift pad (CC 19). On the Pro the right-column Send 1, Send 2 and
  Mixer are dark and the bottom Track Controls provide Mute, Volume, Sends
  (Send 1) and Device/Tempo (Send 2); only Track Select becomes mute pads. Hold Label to block play and edits: a tap on a scene
  or song slot cycles the scene colour and all its song instances; a hold
  pulses all its song instances in the song half. Shift + Left / Right switches
  the track bank for mute and faders.
- **Add a scene to the song:** hold a scene pad and press the next free song
  slot in the top four rows. The scene is appended to the song and is not
  also selected on release.
- **Save the active scene:** hold Scene and tap an empty scene pad. Or hold
  Scene and tap Session to save to the next empty scene slot.
- Releasing Scene after a save returns to Pattern view.
- **Scene order:** descending is the default (scene 1 top-left of the bottom
  grid). Ascending starts scene 1 at bottom-left. Change it in User settings
  mode.
- **Delete a scene or song slot:** hold Shift and long press a used scene pad
  or song slot. It pulses red. Press it again to delete it. Press any other
  pad to cancel. A deleted scene is also removed from the song. The Shift pad
  stays visible in Scene mode.

## Delete gestures

![Delete gestures](guide-assets/04-delete-views.png)

- **Patterns:** hold Shift and long press an existing pattern pad until it
  pulses red, then press it again. Any other pad cancels.
- **Scenes and song slots:** in Scene mode, hold Shift and long press a used
  scene pad or song slot until it pulses red, then press it again. Any other
  pad cancels. Deleting a scene also removes its song entries.
- **Custom scale slots:** in User settings mode, hold Shift and long press a
  saved slot until it pulses red, then press it again. Any other pad cancels.
- A second press deletes; a different pad cancels the armed delete.

## Performance page

![Performance page](guide-assets/06-performance-page.png)

Open the Performance page by tapping the top right-column **Performance pad**
(CC 89): a quick tap opens the page and keeps it; holding the pad opens it only
while held. Tap it again to return to the previous mode, or press another mode
button to leave. Session itself always selects Pattern view.

- **Bottom three rows: 24 punch-in FX.** Bottom-left 4 × 3 is 12 Percussion FX
  (red). Bottom-right 4 × 3 is 12 Melodic FX (amber). Hold a pad to run its
  effect; several held pads combine.
- **Next three rows up: 24 tape keys** for the tape track (light blue 37).
  The lowest note is bottom-left. Pads rise left to right, then up. They pulse
  while held and turn white while sounding.
- **Top two rows: send holds.** Each column is one track, tracks 1 to 8. The top
  row is pink (82): hold it to set that track's Send 1 to maximum. The row below
  is purple (49): hold it to set Send 2 to maximum. Release restores the
  previous send level.

## Keys mode

Keys mode plays notes on the XY's active track, tracks 1 to 16. Select the
active track on the XY; Keys mode follows it. Shift+Left opens the track
selector to choose a Keys track independently: it stays until you select another
track there, or until the XY active track changes, which snaps Keys mode back to
the XY track and closes the selector. Mode changes clear the manual selection.
See **Track selector** under Keys page below.

The right button column keeps the Performance, View, Send and Shift controls
for the active track:
- **Performance pad (top, CC 89):** tap opens and keeps Performance; hold
  opens only while held. Dark in User settings mode.
- **View pad (CC 79):** tap or hold turns all eight rows of grid column 8 into
  the pattern launch overlay for the active track. It shows patterns 1–8 when
  the active pattern is in 1–8, and 9–16 when the active pattern is in 9–16.
  Shift + next pad creates a pattern. Column 8 is blank by default; this
  overlay is the only place patterns show in Keys mode. Opening a Keys fader
  button closes a latched or held overlay; closing the overlay returns to the
  column 8 view underneath.
- **CC 69:** opens the 64-step page for the Keys track (bright green 21 while open, dim green 23 idle; tap latches, hold is temporary). **Mute (CC 59):** Keys Mute modifier on the Drum Keys page (dim red idle, bright red latched/held, pulsing red while any drum pad is muted); dark and inert on the instrument grid and in Expanded view.
- **Send 1 (FX I), Send 2 (FX II) and Mixer:** switch all eight rows of grid
  column 8 to that fader view for the active track (on the Pro use bottom
  Track Controls Volume, Sends for Send 1 and Device/Tempo for Send 2, each
  toggling only its own view). Every fader uses the whole column; volume row 0
  turns the track volume off. Tap again to close it, or tap another button to
  switch (tap the active button again to return to Blank). The active button
  pulses in its colour. Hold the button and press column 8 pads to change the
  live value only; release restores it and the previous column 8 view. A hold
  past the long press time hides the view on release; only a short tap
  latches it.
- **Shift pad:** white in every mode. Hold it to show and use the next-pattern
  create pad in the column 8 pattern launch overlay. Shift+Right cycles column
  8 views forward; Shift+Left opens the track selector.

View, Mute, Send 1, Send 2 and Mixer are dark and do nothing in Expanded view,
because column 8 has no fader view there. Performance and the Shift pad still
work.

Use **Up / Down** to move the active track's octave by one octave per press.
Each track keeps its own octave. Track 3 starts one octave down; the other
tracks start at the normal octave.

On an instrument track, Keys mode has two layouts:

- **Keys page** (always the starting layout): a 6 × 6 note grid with extra controls.
- **Expanded view:** hides the other controls and shows just the 8 × 8 note grid.
  Send 1, Send 2 and Mixer in the right column are dark and do nothing.

Keys mode always starts on the Keys page on an instrument track. Press Keys a
second time while already in Keys mode to switch to Expanded view; press Keys
again to return. Leaving Keys mode resets the switch, so the next Keys press
starts on the Keys page again. Changing to another instrument track also returns
to the Keys page. A drum track always uses **Drum Keys**. `loopview` tracks use
the normal Keys page.

### Expanded view

![Keys mode: Expanded view](guide-assets/07-keys-full.png)

- The bottom-left pad is the root; pads move to the right and up in the grid.
- Light blue is the root. White is another scale note. Green is a note that is
  playing now; while recording is active (armed or Record held), playing notes
  turn red. Dark is out of the scale or outside MIDI range.
- Press a pad to play its note. Release it to release the note.
- With scale `chromatic`, notes in the XY Brain's current scale are bright
  white; other notes are dark.
- Expanded view ignores Left / Right. Use User settings mode to choose the scale,
  root and Brain.

### Keys page

![Keys mode: Keys page](guide-assets/08-keys-hybrid.png)

Keys page is always the starting layout for instrument tracks. Use Keys again
in Keys mode to switch to Expanded view.

- **Top-corner pages:** Left / Right cycle three pages: **BAR** (default),
  **ARP**, **SNAPSHOT**, then BAR. The arrows show the page colour: white,
  purple and yellow. Each page change shows the exact page name (`BAR`,
  `ARP`, `SNAPSHOT`) on the XY screen as a popup. The top subpage stays the
  same when the track changes. BAR and ARP are 2 × 7 blocks in rows 1–2,
  columns 1–7; SNAPSHOT uses rows 1–2 of all eight columns. Column 8 faders
  and the pattern-launch overlay cover the two snapshot pads in column 8 while
  active.
- **BAR page:** 2 × 4 bar grid: row 1 columns 1–4 are bars 1–4 and row 2
  columns 1–4 are bars 5–8. Bars inside the active track's current pattern
  length are white, the playing bar pulses green and bars beyond the length are
  dark. A long press on a bar pad sets the length to that bar.
- **Double, Clear and Undo:** Double at row 2 column 5 is light blue-green when
  the active pattern is 4 bars or less, dark otherwise; long press until it
  pulses red, then press it again to double the loop (bars 1 to N cloned into
  bars N+1 to 2N). Row 2 columns 6–7 are dim amber **Clear notes** and **Clear
  parameters** pads (hold until the pad pulses, then press the same pad again
  to clear or the other Clear pad to cancel; Clear notes keeps locks, Clear
  parameters keeps notes). Double and Clear are dark and inert on every other
  top-corner page. **Undo** at column 7 row 3 is bright red when undo is
  available and dim red when not (hold until it pulses, then release to undo
  the last recorded playing); it is fixed there and works on every Keys
  subpage, not only the BAR page.
- **ARP page:** columns 1–4 of the 2 × 7 block hold the arpeggiator controls for
  the active XY track. Column 1 row 1 is the toggle (purple when off, green
  when on); column 1 row 2 is Hold. Column 2 rows 1–2 are rate up/down, column
  3 rows 1–2 are type up/down and column 4 rows 1–2 are range up/down. Option
  pads are dark while the arpeggiator is off, purple while it is on (Hold is
  dim white when off); presses do nothing while it is off except the toggle.
  The other pads of the block are dark and inert. When Hold is on, releasing a
  note latches it, including notes already sounding when Hold turned on;
  turning Hold off stops the latched notes that are not physically held, and
  turning the arpeggiator off, changing track or mode, or loading a project
  clears the latch.
- **SNAPSHOT page:** two 2 × 4 groups across rows 1–2 of all eight columns.
  **Parameter snapshots (left group, cols 1–4):** 7 slots on all 16 tracks;
  row 1 cols 1–4 = slots 1–4, row 2 cols 1–3 = slots 5–7, and row 2 col 4
  (row_up 6 col 3, note 74) is the **bright amber modulator** for the
  parameters. **Filter snapshots (right group, cols 5–8):** 7 slots on tracks
  1–8 only (tracks 9–16 show a dark group); row 1 cols 5–8 = slots 1–4, row 2
  cols 5–7 = slots 5–7, and row 2 col 8 (row_up 6 col 7, note 78) is the
  **bright light blue-green modulator** for the filters. Empty parameter pads
  are dim yellow (14), stored ones amber (9); empty filter pads are dim pink
  (58), stored ones purple (49). The active snapshot slot is always green (21);
  a modulation target pulses red (5). Long press a snapshot until it pulses
  white, then press it again to save; tap to recall; Shift + long press until it
  pulses red, then press it again to delete (any other pad or button cancels).
  **Modulator gesture:** hold a group's modulator pad (always bright in its
  bank colour; pulses while held or while its transition runs), then press one
  stored snapshot in that group to start the **timed modulation** from the
  current settings to that snapshot over the time left in the playing pattern
  (it jumps straight to the target if stopped or no time remains). Parameters
  ramp to the target and its filter type and on/off apply at the end. Transient
  modulation colours reset when the modulator is released, while the transition
  keeps running. Each bank keeps its own active slot and can run its own
  transition; storing or deleting a slot clears the transition that refers to
  it, and leaving the SNAPSHOT page, mode, track or project cancels running
  transitions. With **Auto Capture Settings** on (User settings row 6 col 6,
  default off), modulating from unsaved live settings saves the starting
  settings to the next empty snapshot first. Filter snapshots store the filter
  on/off state, filter type and all four filter parameters; synth snapshots
  store the eight basic active synth parameters (the M1 screen). There is no
  filter value editing on any pad page. Snapshots are remembered per track and
  per project; turning the filter off does not clear them. Column 8 faders and
  pattern launch cover the two snapshot pads in column 8 while active.
- **64-step page:** right-column CC 69 opens the page over the whole grid (see
  [64-step page](#64-step-page-pattern-view-and-keys-mode) above); in Keys mode
  it edits the Keys track. Up/Down switch bars 1–4 and 5–8; Left/Right are
  inert. Opening the track selector closes the page; the other
  right-column views stay underneath while it is open.
- **Track selector:** Shift + Left opens the track selector for Keys mode. The
  whole right column is dim blue (39) with the selected track pad light blue
  (37) on page 1–8; right-column pads 1–8 select tracks 1–8. A second Shift+Left
  or Up/Down switches to tracks 9–16, where the column is dim purple (51) with
  the selected track pad purple (49). Right closes the selector. Opening the
  selector closes the 64-step page, views and faders. The Shift pad selects
  track 8 or 16 in this mode.
- **Bottom-left 6 × 6 pads:** the note grid, with the same root, scale and
  octave as Expanded view.
- **Column 7, rows 7–8:** normal pitch bend on an instrument track: row 8
  down and row 7 up, both green and pulsing while held. There is no centre pad
  and no mod-wheel mode. On a drum track rows 4–8 are the five green velocity
  pads (levels 127, 96, 64, 32, 1 from top to bottom; the selected pad pulses).
- **Custom Keys pages (tracks 9–16):** track 9 is a two-octave F keyboard on
  the bottom four rows (white keys rows 8 and 6, purple key pads rows 7 and 5 at
  pad columns 2–4, 6 and 7), with the BAR submenu fixed on the top two rows, a
  Brain track mask on row 4 (green on, dim red off) and Undo at column 7 row 3.
  Track 10 has the Performance punch-in FX grid on the bottom three rows. Track
  11 is a regular Keys grid; set User settings → Track 11: Keys/Drums to switch
  it to the Drums layout. Track 12 is blank. Track 13 has tape keys on rows 1–3
  and 3-pad tape mix faders above (row 3 100%, row 4 50%, row 5 0% red) plus the
  BAR/SNAPSHOT top menu (rows 1–2) and Undo. Track 14 (FX I send) and track 15
  (FX II send) replace rows 1–6 with six-pad send faders (0–100% top to bottom,
  0% red) for tracks 1–8 or 9–16 (Up/Down switch banks) and keep the
  BAR/SNAPSHOT top menu and Undo; on the SNAPSHOT page the right group stores
  tape mix / FX I / FX II level snapshots (7 slots, light blue modulator).
  Track 16 has the BAR/SNAPSHOT top menu and is otherwise blank.
  Column 8 overlays cover column 8 of these pages while active.
- **Grid column 8:** the active column 8 view in all eight rows (blank by
  default; no pattern LEDs). Shift+Right cycles the views forward. Press View
  (CC 79) for the all-row pattern launch overlay (patterns 1–8 or 9–16,
  following the active pattern). See [Column 8 views](#column-8-views).

### Drum Keys

![Keys mode: Drum Keys](guide-assets/09-keys-drum.png)

Drum Keys is used when the active track is a drum track.

- **Top-corner pages:** the same BAR, ARP and SNAPSHOT pages as Keys page
  (SNAPSHOT again uses rows 1–2 of all eight columns). Left / Right switch the
  page, show the page colour and show the exact page name (`BAR`, `ARP`,
  `SNAPSHOT`) on screen as a popup. Double (row 2 column 5) and Clear notes/Clear
  parameters (row 2 columns 6–7) work only on the BAR page; Undo (column 7 row
  3) works on every subpage. Hold Clear for the
  long press time until it pulses, then release; press the same pad again to
  clear or the other Clear pad to cancel.
- **Bottom-left 6 × 4 pads:** 24 drum pads, light blue (rows 5–8). A pad
  without a sample stays dark and silent. A drum pad turns white while its
  note plays. Rows 3–4 of columns 1–6 are dark.
- **Velocity pads:** column 7 rows 4–8. Five green pads select the drum hit
  velocity: row 4 = 127, row 5 = 96 (default), row 6 = 64, row 7 = 32, row 8 =
  1. Tap one to select it; the selected pad pulses. The column 8 velocity view
  maps its eight rows to the nearest of those five levels.
- **Drum mute (Keys Mute, CC 59):** on the drum page the right-column Mute
  pad is the Keys Mute modifier; tap to latch it (bright red) or hold it
  (temporary), then tap drum pads to turn them off (pad level muted -30 dB,
  live hits blocked, pad red) or on again (restores the saved level, or 0 dB
  after a project reload). It is dim red idle, pulsing red while any drum pad
  is muted, and off/inert on the instrument grid and in Expanded view. Shift +
  drum pad no longer mutes.
- **Grid column 8:** the active column 8 view in all eight rows (blank by
  default). Shift+Right cycles the views forward. Press View (CC 79) for the
  all-row pattern launch overlay (patterns 1–8 or 9–16, following the active
  pattern). See [Column 8 views](#column-8-views).

### Column 8 views

![Grid column 8 views](guide-assets/11-column8-views.png)

In **Drum Keys** and **Keys page**, Shift+Right cycles what grid column 8 does
(forward only). Without Shift, Left / Right switch the top-corner page (BAR,
the default, ARP, SNAPSHOT); the arrows show that page's colour and the exact
page name appears on screen as a popup. Column 8 faders and pattern launch
cover the two snapshot pads in column 8 while active; otherwise SNAPSHOT rows
1–2 of column 8 belong to the filter snapshot group.
Column 8 views fill all eight rows. The View pad (CC 79) turns all eight rows into the pattern
launch overlay: patterns 1–8 or 9–16, following the active pattern, with
patterns 9–16 shown while Shift is held and the track has 8 to 15 patterns so
pattern 9 and later can be created. Opening a Keys fader button closes a
latched or held overlay; closing the overlay returns to the column 8 view
underneath. Tapping Send 1, Send 2 or Mixer selects that column 8 view and
makes that button pulse in its colour (on the Pro, Volume CC 4, Sends CC 6 for
Send 1 and Device/Tempo CC 7 for Send 2). The column 8 views wrap in this
order:

1. **Blank** — default. No pattern LEDs; pad presses are inert. Patterns are
   available only from the View overlay.
2. **Velocity** — rows 0 to 7 give 16, 32, 48, 64, 80, 96, 112 and 127.
   Keys tracks default to row 7 (127); drum tracks have their own five-level
   velocity (default 96) and map their column 8 rows to the nearest level.
   Current level is light blue-green.
3. **General volume** — all eight rows set the track volume; row 0 turns the
   volume off (0 gain). Current level is light blue.
4. **Send 1 volume** — all eight rows set the stored FX I send level, from off
   at row 0 to 100% at row 7. Current level is light pink.
5. **Send 2 volume** — all eight rows set the stored FX II send level, from off
   at row 0 to 100% at row 7. Current level is dark purple.

The keys and drum pads keep their normal colours. In Expanded view and other
modes without a column 8 view the arrows are dark.

Pattern views use the Pattern view pad colours: light blue for a pattern with
notes on tracks 1–8 (purple on tracks 9–16), pulsing while queued or playing;
dim white for an existing empty pattern, pulsing while it plays; green only on
the next pattern pad while Shift is held; dark for missing pads. Hold Shift and
press the green next-pattern pad to create and launch the next pattern; pads
after it do nothing. Without Shift, the next slot and later pads stay dark and
inert.

For faders, rows below the current level are dim white and rows above are dark.
Velocity rows run from 16 at the bottom to 127 at the top. Send rows run from
off at the bottom to 100% at the top.

Column 8 returns to Blank when the XY active track changes, when you toggle
between Keys page and Expanded view, or when you leave Keys mode. A manual Keys
track selection snaps back to the XY active track and closes the track selector
when the XY active track changes. The top corner stays the same when the active
track changes, and returns to BAR when you toggle between Keys page and
Expanded view or leave Keys mode. **Expanded view ignores Left / Right.**

## User settings mode

![User settings mode](guide-assets/12-user-settings.png)

Press User to open the settings grid.

| Where | Setting / control | What it does |
| --- | --- | --- |
| Rows 1–2 | **Root keys** (white and black) and **Brain** | Sharps sit above their naturals (C# above C, D# above D, F#/G#/A# above F/G/A). Keys outside the chosen key/scale are dimmed. Press a key to set the root note and turn Brain off. Press Brain to follow the XY Brain track's root and scale |
| Row 3 | **Scale** | Choose chromatic, major, dorian, phrygian, lydian, mixolydian, minor or locrian and turn Brain off |
| Row 4, pad 1 | **Custom scale** | Sits below chromatic. Tap to select the custom scale. Hold to edit the 12-note keyboard: press note pads to turn notes off or on. The root stays on. Selecting Custom while Brain is on copies Brain's last key and mask |
| Row 4, pads 2–8 | **Custom scale save slots** | Hold a slot for the long press time until it flashes white, then press it again to save the current custom scale. Press any other pad to cancel. Tap a saved slot to recall that scale and select custom. Hold Shift and long press a saved slot until it pulses red, then press it again to delete it. Empty slots are dim white, saved slots dim light blue-green, the selected slot light blue-green |
| Row 6, pad 1 | **Launch quantization** | Cycle: off, 1/32, 1/16, 1/8, 1/4, 1/2, 1 bar, 2, 3, 4, 5, 6, 7, 8 bars, pattern |
| Row 6, pad 2 | **New pattern length** | Cycle 1 to 8 bars (default 1) for newly created patterns |
| Row 6, pad 3 | **Long press time** | Cycle Short (150 ms), Medium (250 ms) and Long (350 ms, default). Light blue, green and purple |
| Row 6, pad 4 | **Scene launch quantization** | Same choices as launch quantization, including 2–8 bars |
| Row 6, pad 5 | **Scene order** | Descending (default, purple) or ascending (light blue) |
| Row 6, pad 6 | **Auto Capture Settings** | Off (default, dim white) or on (green); saves the starting settings to the next empty snapshot when modulating from unsaved settings |

Other pads are dark. When you change a setting, a short popup appears on the
OP-XY screen. Settings are saved on the OP-XY.

**Defaults:** root C, scale chromatic, Brain off, launch quantization 1/32, new
pattern length 1 bar, long press Long (350 ms), scene launch quantization 1/32,
scene order descending, Auto Capture Settings off.
LAUNCXY is on by default. The enable setting has no Launchpad pad now and is
reserved for the COM menu. Row 6, pad 7 (the old Keys layout setting) is dark.

## Good to know

- Keys mode follows the XY's active track across all 16 tracks. The Shift+Left track selector can pick a Keys track independently until the XY active track changes.
- Notes outside MIDI 0 to 127 are dark. In chromatic scale, notes outside the
  Brain scale are dark.
- Notes play on the active XY track and record when that track is armed.
- If you hold several pads that map to the same note, the note plays until the
  last pad is released.
- While LAUNCXY is on, any MIDI source on channel 1 that sends grid notes 11
  to 88 or button messages can control it. When LAUNCXY is off, other modes
  blank the pads; only User still opens User settings mode.

## Naming choices

This guide uses one name per function. Other names appear in older notes or
nearby docs. Pick one from each row and update this guide and the diagrams if
you change a term.

| Used in this guide | Other names you may see | Notes |
| --- | --- | --- |
| **LAUNCXY** | Launchpad extension, Launchpad session | The controller experience on the Launchpad |
| **Pattern view** | Pattern mode, Patterns view | Session button mode |
| **Performance page** | Performance mode | Opened with the right-column Performance pad (CC 89, top button); tap keeps it, hold is temporary |
| **Scene mode** | Scene view, Scenes | Scene button mode |
| **Scene button** | Drums button, Scene/Drums button | The mode button between Session and Keys |
| **Keys mode** | Keys view | Keys button mode |
| **Right button column** | Right column | The 8 physical buttons beside the grid. In Pattern view, Scene mode and Keys mode they are Performance, View, the 64-step page/Label button, Mute, send buttons, mixer button and white Shift pad. In docs, "right column" sometimes means this column, not grid column 8 |
| **Grid column 8** | Column 8 | The rightmost pad column in the 8 × 8 grid. In Keys mode docs, "column 8" means this pad column |
| **Keys page** | Hybrid Keys, hybrid layout, Hybrid instrument Keys mode | Instrument track Keys layout with the 6 × 6 grid and extra controls. Keys mode always starts here |
| **Expanded view** | Expanded layout, Full Keys, full layout, full 8 × 8 layout | Instrument track Keys layout with only the 8 × 8 note grid. Shown by pressing Keys a second time in Keys mode |
| **Drum Keys** | Drum page, drum track layout, Drum Keys mode | Drum track Keys layout |
| **Column 8 view** | Column 8 function, column 8 mode | One of the views grid column 8 shows (Blank, Velocity, General volume, Send 1 volume, Send 2 volume) |
| **BAR page** | Bar length page, pattern bar page | Default 2 × 7 Keys top-corner page with a 2 × 4 bar grid: row 1 cols 1–4 = bars 1–4, row 2 cols 1–4 = bars 5–8; a long press sets the active pattern length. Double and Clear work only on this page; Undo works on every Keys subpage |
| **General volume** | Track volume, volume fader, volume view | Column 8 track volume view. The Pattern view equivalent is the **Mixer page** |
| **Velocity** | Keys velocity, velocity fader, velocity view | Column 8 view that sets the velocity of notes sent to the Keys track in Keys mode |
| **Send 1 volume** | Send 1, FX I, FX I send, Send 1 fader | Column 8 FX I send level view |
| **Send 2 volume** | Send 2, FX II, FX II send, Send 2 fader | Column 8 FX II send level view |
| **Patterns 1–8** | Page 1 | First page of the View pad pattern launch overlay; also the Pattern view page name |
| **Patterns 9–16** | Page 2 | Second page of the View pad pattern launch overlay |
| **Send 1 button (FX I)** | FX I button, Send 1 button, FX I fader button | Fifth button of the right button column in Pattern view and Keys mode |
| **Send 2 button (FX II)** | FX II button, Send 2 button, FX II fader button | Sixth button of the right button column in Pattern view and Keys mode |
| **Mixer button** | Mixer, volume button | Seventh button of the right button column in Pattern view and Keys mode |
| **Mixer page** | Mixer faders, volume page | Fader page opened by the Mixer button |
| **Shift pad** | Shift button, Shift modifier, white bottom button | White bottom button of the right button column in every mode. Hold it while pressing another control for its alternate function |
| **Create pad** | Create pad for the next pattern, next-pattern pad | The single green next-pattern pad while Shift is held in Pattern view or the Keys View pad column 8 overlay |
| **Clear notes / Clear parameters** | Clear pads, clear pattern pads | Dim amber row 2 columns 6–7 pads in Keys page and Drum Keys, active only on the BAR page; hold for the long press time to arm, then press the same pad to clear or the other Clear pad to cancel |
| **Undo** | Undo pad, undo button | Red column 7 row 3 pad in Keys page and Drum Keys, active on every Keys subpage; bright red when undo is available, dim red when not. Hold for the long press time until it pulses, then release to undo the last recorded playing |
| **Fader page** | Temporary fader page, preview page, latched page | Send or Mixer overlay on the grid |
| **Delete gesture** | Pattern/scene/custom delete | Shift + long press on the pad until it pulses red, then press it again to delete it; any other pad cancels |
| **Long press time** | Long press setting, hold time | Short (150 ms), Medium (250 ms) or Long (350 ms, default); set in User settings row 6 column 3 |
| **Punch-in FX** | Punch-in effects | Performance page effects |
| **Percussion FX** | Drum effects, percussion effects | Bottom-left 4×3 punch-in group in Performance page |
| **Melodic FX** | Instrument effects, melodic effects | Bottom-right 4×3 punch-in group in Performance page |
| **Tape keys** | Tape track keys, chromatic tape keys | 24 light blue keys in Performance page and on custom track 14 |
| **Send hold pads** | Send hold rows, send preview rows | Top two rows of Performance page: pink Send 1 max, purple Send 2 max while held |
| **Arpeggiator toggle** | Arp toggle, arpeggiator button, arpeggiator on/off | Column 1 row 1 on the ARP page in Keys page and Drum Keys |
| **Arpeggiator Hold** | Hold pad, arp hold | Column 1 row 2 on the ARP page in Keys page and Drum Keys |
| **Arpeggiator rate / type / range pads** | Arp options, arp option pads | Column 2 rows 1/2 for rate up/down, column 3 rows 1/2 for type up/down and column 4 rows 1/2 for range up/down on the ARP page |
| **SNAPSHOT page** | Snapshot page, combined snapshot page | Rows 1–2 of all eight columns on the Keys page and Drum Keys, with two 2 × 4 groups. Left group: 7 parameter (synth) snapshots for all 16 tracks (row 1 cols 1–4 = S1–S4, row 2 cols 1–3 = S5–S7) and the bright amber modulator at row 2 col 4 (note 74); empty pads dim yellow (14), stored pads amber (9). Right group: 7 filter snapshots for tracks 1–8 only (row 1 cols 5–8 = S1–S4, row 2 cols 5–7 = S5–S7) and the bright light blue-green modulator at row 2 col 8 (note 78); empty pads dim pink (58), stored pads purple (49). Active slot green (21), modulation target pulsing red (5). Long press then press to save; tap to recall; Shift + long press then press to delete. Hold a group's modulator and press one stored snapshot in that group to modulate from the current settings to that snapshot. Auto Capture Settings (User settings row 6 pad 6, default off) saves the starting settings to the next empty snapshot when modulating from unsaved settings. Column 8 faders and pattern launch cover the column 8 snapshot pads while active |
| **64-step page** | 64-step sequencer page, step page | Whole-grid page opened with right-column CC 69 (Pro Steps CC 79) in Pattern view and Keys mode: four bars at a time (rows 1–2 = steps 1–8 and 9–16 of the first bar, then the next three bars); Up/Down switch bars 1–4 and 5–8; steps past the pattern length are dark and inert. Green = notes, dark = empty, pulsing yellow = held, pulsing white = playing, dim white = note length span. Live-recorded notes round to the nearest step; pickup positions just before the loop start clamp to the first step and positions at or past the pattern end (including the second half of the final step) clamp to the last step, so sustained notes on the first or last step light reliably. Hold an XY key and press a step to add or remove that pitch; tap a step with notes to turn it off and tap again to restore them; tap an empty step to add the last note played; hold a step for twice the long press time, then tap a later step to change its note length |
| **Row launcher** | Row launch mode, pattern row launcher | Shift+Left right-column mode in Pattern view: pads 1–8 launch that row's pattern on all eight tracks of the current bank, skipping missing patterns; Up/Down change the pattern page; Right closes |
| **Track selector** | Keys track selector, track select mode | Shift+Left right-column mode in Keys mode: page 1–8 pads select tracks 1–8 (dim blue 39, selected light blue 37), page 9–16 pads select tracks 9–16 (dim purple 51, selected purple 49; Up/Down or a second Shift+Left change the page); Right closes. The selection stays until another track is selected or the XY active track changes |
| **Pitch bend pads** | Pitch bend up and down pads | Column 7 rows 7 and 8 in Keys page on an instrument track: row 7 up, row 8 down; normal pitch bend with no centre pad and no mod-wheel mode |
| **Drum velocity pads** | Velocity pads, green velocity buttons | Column 7 rows 4–8 in Drum Keys: five green pads select the hit velocity (row 4 top = 127, row 5 = 96, row 6 = 64, row 7 = 32, row 8 bottom = 1); the selected pad pulses. Not the same as the **Pitch bend pads** |
| **Custom tracks** | Custom Keys pages, tracks 9–16 | Track 9 two-octave F keyboard with fixed BAR submenu, Brain track mask on row 4 and Undo; track 10 Performance punch-in FX on the bottom three rows; track 11 regular Keys/Drums; track 13 tape keys + 3-pad tape mix; tracks 14–15 FX I/II send faders; track 16 menu only |
| **Drum mute** | Keys Mute, drum mute modifier | In Drum Keys, the right-column Mute pad (CC 59) is the Keys Mute modifier: tap to latch or hold, then tap drum pads to mute/unmute them (dim red idle, bright red active, pulsing red while any drum pad is muted); inert on the instrument grid and Expanded view. Not the same as the **Mute pad** in Pattern view |
| **Mute pad** | Right-column mute button | Fourth right-column button (CC 59). Pattern view and Scene mode: hold or tap shows the bottom-row track mute pads; dim red when no track is muted and pulsing red when any track is muted. Drum Keys: Keys Mute modifier (dim red idle, red active, pulsing red while any drum pad is muted); dark/inert on the instrument grid and Expanded view |
| **View pad** | Right-column view button | Second right-column button (CC 79). Pattern view and Scene mode: bottom-row bars 1–8 view (tap sets length). Keys mode: all-row pattern launch overlay (patterns 1–8 or 9–16, following the active pattern) |
| **User settings mode** | User mode, Settings mode, User settings | User button mode |
| **Brain** | XY Brain, Brain setting | Follows the XY Brain track's root and scale |
| **Custom scale** | Custom, custom scale edit | Row 4 pad 1, below chromatic; tap to select, hold to edit |
| **Custom scale save slots** | Custom scale slots, custom memories | Row 4 pads 2–8; hold a slot until it flashes, press again to save, any other pad cancels; tap a saved slot to recall |
| **Keys layout setting** | Default Keys layout, default key mode, default key mode setting | Removed setting for the next Keys press. Keys mode always starts on the Keys page; press Keys a second time for Expanded view |

## Editing this guide

- Edit this file (`GUIDE.md`) for text changes. Sections use plain Markdown.
- Edit `guide_diagrams.py` to change a diagram layout, label or color. Run it
  with Python 3 to regenerate all SVG and PNG files in `guide-assets/`. The
  simple user guide is [USER_GUIDE.md](USER_GUIDE.md); its diagrams are
  `user-session`, `user-scene`, `user-keys`, `user-sequencer` and
  `user-performance` in `guide-assets/`.
- The diagrams are grouped by feature, so adding a mode or control only needs
  one section and one diagram change.
- Keep the naming in [Naming choices](#naming-choices) in sync with the rest of
  the guide, and update the "Last updated" date when features change.
- The cover banner (`00-cover.png`) is generated artwork; the pad maps are
  generated from the script so labels and layout stay accurate.
