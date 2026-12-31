# LAUNCXY

LAUNCXY turns a Launchpad Mini MK3 or Launchpad Pro MK3, plugged into the
OP-XY's USB-C port, into a controller for the XY's patterns and notes. The XY
hosts the pad directly. No computer is in the chain. The extension detects the
model from the USB product ID and keeps the Mini layout for a Mini. The Pro MK3
uses dedicated physical buttons (including bottom Setup, Mute, Volume, Sends,
Play, Record and Device/Tempo and Track Select 1-8) and live pad velocity.
Custom (CC 96) opens Performance, Setup (CC 1) opens User settings, Play
(CC 20) and Record (CC 10) drive the stock transport and record, the
right-column Send 1, Send 2 and Mixer pads are inert and dark, and Sends (CC 6)
and Device/Tempo (CC 7) toggle Send 1 and Send 2 without cycling; see
[PRO_MK3.md](PRO_MK3.md) for the full Pro mapping and hardware notes.

The pad runs in Programmer mode, with brightness 40. LAUNCXY has five modes:

- **Pattern view** (Session button): launch and create patterns.
- **Performance page** (right-column Performance pad, top button CC 89): a tap
  opens and keeps it, a hold opens it only while held; tap again to return.
  Punch-in effects, tape keys and sends.
- **Scene mode** (the Drums button between Session and Keys, green scene
  button): the top four rows are the 32 slots of Song mode and the bottom four
  rows are 32 scenes per page; Left/Right step the scene page (0..3). Press a
  used scene pad to play and loop it, or press a used song slot to cue and play
  from that slot. Cues follow the Scene launch quantization. The right column
  matches Pattern view: Performance, View, Label (CC 69), Mute (CC 59), Send 1,
  Send 2, Mixer and Shift. Hold a scene pad and press a song slot to append it
  (it is not also selected); the playhead slot pulses white.
- **Keys mode** (Keys button): play the isomorphic note grid. On an instrument
  track, Keys always starts on the keys page; press Keys a second time for
  expanded view, which hides the other controls and shows just the 8x8 grid.
  The keys page has three top-corner pages: BAR and ARP as 2x7 blocks, and the
  combined SNAPSHOT page across rows 1-2 of all eight columns; changing page
  shows its exact name on screen (`BAR`, `ARP`, `SNAPSHOT`). Column 8 is blank
  by default. CC 69 opens the 64-step page and
  Shift+Left opens the row launcher (Pattern view) or track selector (Keys
  mode). `loopview` tracks use the same normal Keys view.
- **User settings mode** (User button): set root note, scale, launch
  quantization, new pattern length, scene launch quantization and scene order
  with the pads.

## Pad and buttons

The 8x8 grid sends MIDI notes on channel 1. Column 0 is the left column; row 0
is the top row. The top row sends notes 81 to 88, and the bottom row 11 to 18.

The top row buttons send control changes on channel 1:

| Button | CC |
| --- | --- |
| Arrow up | 91 |
| Arrow down | 92 |
| Arrow left | 93 |
| Arrow right | 94 |
| Session | 95 |
| Scene (Drums) | 96 |
| Keys | 97 |
| User | 98 |

Session selects Pattern view when you release it, from every mode. It no
longer opens Performance on a second press. Performance is the top
right-column pad (CC 89): a quick tap opens the Performance page and keeps it,
and holding it opens the page only while held; tap it again to return to the
previous mode. Scene mode uses the same Performance pad; in User settings mode
it does nothing. The scene button (Drums) selects Scene mode; it
is green when active, like the other mode buttons. Keys selects Keys mode. User
selects User settings mode.
The active Session, Scene, Keys and User buttons are green; the other mode
buttons are dim white.

## Pattern view

Columns are tracks 1 to 8, left to right, on bank 1. Rows are patterns 1 to 8
on page 1, and patterns 9 to 16 on page 2, top to bottom.

Press the Right arrow to select tracks 9 to 16 (bank 2); the same columns are
then tracks 9 to 16, left to right. Press the Left arrow to return to tracks 1
to 8. The active bank's arrow is green; the other is dim white. The bank starts
on tracks 1 to 8 when the pad connects.

Pad colours:

| Colour | Meaning |
| --- | --- |
| Dark | The track does not hold this pattern, or it is a slot below the last existing pattern while Shift is not held. A press on a missing pattern does nothing. |
| Dim white | The pattern exists and is empty. It pulses while it plays. |
| Light blue | The pattern on tracks 1 to 8 exists and has notes. |
| Purple | The pattern on tracks 9 to 16 exists and has notes (or a scene song slot with the default purple label). |
| Pulsing light blue or purple | The pattern is queued or playing now and keeps its colour. |
| Purple (49), pulsing | The actively playing pattern on the XY's selected track has notes. Its other patterns keep their normal track colours. |
| Dim pink (58), pulsing | The actively playing pattern on the XY's selected track is empty. |
| Dimmed colour | The track is muted: every pad that would be lit is dimmed (light blue 39, purple 51, dim pink 59, green 23, white 1) and keeps its pulse; off pads stay off. No pad turns red. |
| Green (Shift held) | The next pattern pad only. Press it to create and launch the next pattern. |

Hold the Shift pad to show the create pad. Only the pad for the next pattern
turns green. If the last pattern is on page 1, the create pad is on page 1;
otherwise it is on page 2 (patterns 9 to 16). It does not appear when the track
holds 16 patterns. A press on the create pad copies the last pattern into the
next slot, clears its notes, sets its length to the new pattern length setting
(1 to 8 bars), raises the count, marks the project changed and launches the new
empty pattern. All pads after the next pattern pad stay dark and inert.

To copy a pattern, hold down the pad of a used pattern and press an empty pad
in the same track. The empty pad can be an existing empty pattern or the green
Shift next-pattern pad; the copy fills it without launching or creating an
empty pattern first. Release the held source pad to end the copy chord. A
non-empty pad is not overwritten; it launches normally.

The Up arrow selects page 1 (patterns 1 to 8). The Down arrow selects page 2
(patterns 9 to 16). The active page's arrow is green; the other is dim white.
The page starts at page 1 when the pad connects. The Left and Right arrows
select the track bank as above.

Press a pad to launch that track's pattern. The XY screen does not change, the
transport does not stop, and a pattern the track does not hold is ignored. The
launch writes the current scene, so it saves with the project.

The active pattern is the last pattern you triggered on the pad for this
project, or the pattern currently playing on the XY's selected track. Selecting
another track on the XY switches the active pattern to that track's current
pattern. Pressing a playing pad does not mute it.

In Pattern view the right column is the track column:

| Button from top | Colour | Function in Pattern view |
| --- | --- | --- |
| 1 | Dim amber (amber in Performance) | Performance pad (CC 89): a tap opens Performance and keeps it; a hold opens it only while held. Tap it again to return to the previous mode. Scene mode uses the same pad; User settings ignores it |
| 2 | Dim white (white/light blue when active) | View pad (CC 79): hold or tap shows bars 1 to 8 for the active pattern in the bottom row (white inside the length, the playing bar pulsing green, past bars dark); tap a bar pad to set the length. Tap latches, hold is temporary |
| 3 | Dim green 23 (bright green 21 while the 64-step page is open; bright pink while held in Scene mode) | CC 69: 64-step page in Pattern view and Keys mode (tap latches, hold is temporary); in Scene mode the held Label modifier |
| 4 | Dim red (pulsing red when any track is muted) | Mute pad (CC 59; Pattern and Scene views, and the Keys drum page as Keys Mute): hold or tap turns the bottom row into track mute pads (dim red unmuted, red muted); tap a bottom pad to toggle that track's mute. Tap latches, hold is temporary |
| 5 | Light pink, pulsing when active | Send 1 (FX I) fader button. Press to show its fader page; release without a change latches it. Pulses while its page is active |
| 6 | Dark purple, pulsing when active | Send 2 (FX II) fader button. Press to show its fader page; release without a change latches it. Pulses while its page is active |
| 7 | Amber, pulsing when active | Mixer button: track volume faders on all eight rows (row 0 turns volume off). Pulses while its page is active |
| 8 (bottom) | White | Shift pad: hold it while pressing another control for its alternate function. It is white and visible in every mode |

### 64-step page (Pattern view and Keys mode)

The third right-column pad (CC 69) opens the 64-step page in Pattern view and Keys mode. A tap latches the page and a hold shows it only while held. The pad is pink (82) while the page is open and dark when closed. In Pattern view the page edits the XY active track; in Keys mode it edits the Keys track.

The page replaces the whole 8x8 grid and shows four bars at a time. Rows 1 and 2 (top) are steps 1 to 8 and 9 to 16 of the first bar in the view, rows 3 and 4 the second, rows 5 and 6 the third and rows 7 and 8 the fourth. Up shows bars 1 to 4, Down shows bars 5 to 8; Left and Right do nothing. Steps past the pattern length are dark and inert. A step with notes is green, an empty step is dark, a held step pulses yellow and the playing step pulses white.

Live-recorded notes map to the nearest rounded step: negative pickup positions just before the loop start count as step 1, and positions at or past the pattern end (including the second half of the final step) count as the last step, so sustained notes on the first or last step light reliably while recording. The page remembers the last note played on each track (on the XY or on Launchpad keys). With no note played yet it is 60 on an instrument track and 53 on drums. Hold an XY key and press a step to add that pitch on the step, or remove it if the pitch is already there. Tap a step with notes to turn the whole step off and remember all its notes; tap the empty step again to restore them. Tap an empty step with no saved notes to add the last note played on the track; other chord notes stay. Hold a step for twice the long press time, then tap a later step to change the held step's note length (note length = target step start minus the held step start); the covered steps show dim white while changing the length. A hold past the long press time does not toggle the step on release. Every edit can be undone.

### Row launcher (Shift+Left in Pattern view)

Hold Shift and press Left in Pattern view. The whole right column becomes the row launcher and is dim blue (39). Right-column pads 1 to 8 (including the Shift pad) launch that row's pattern on all eight tracks of the current bank and skip tracks without that pattern. The pattern is the current page times 8 plus the pad index. Up and Down change the pattern page. Right closes the row launcher and restores the normal right column; Left is inert. The top Right arrow is green, Left is dark and Up/Down show the page. Opening the row launcher closes the 64-step page, views and faders.

In Scene mode the right column works as it does in Pattern view: Performance,
View (bottom-row bar lengths), Label (CC 69, held: bright pink), Mute (CC 59),
Send 1, Send 2, Mixer and the white Shift pad. On the Pro the right-column
Send 1, Send 2 and Mixer are dark; the bottom Track Controls provide Mute,
Volume, Sends and Device/Tempo, and only Track Select is the mute row. Hold
Label to block play and
edits: tap a scene or song slot to cycle its colour and all its song instances;
hold past the long press time to pulse all its song instances. Shift+Left/Right
switches the track bank for mute and faders.

Pattern length is set from the Pattern view View pad (bottom row bars 1 to 8,
tap a bar) or on the Keys top-corner BAR page, not from the old right-column
bars. In Keys mode the BAR page is a 2x4 grid: row 1 columns 1 to 4 are bars
1 to 4 and row 2 columns 1 to 4 are bars 5 to 8. Bars inside the active
track's current pattern length are white, the playing bar pulses green and
bars beyond the length are dark. A long press on a bar pad sets the pattern
length to that bar. Double at row 2 column 5 is light blue-green when the
active pattern is 4 bars or less and dark otherwise; a long press arms it
pulsing red, and a second press doubles the loop (bars 1 to N cloned into bars
N+1 to 2N), while any other pad or button cancels. Double, Clear notes and
Clear parameters only work on the BAR page; Undo at column 7 row 3 works on
every Keys subpage.

Press the amber mixer button to bring up the mixer preview at once (releasing without a change latches it). The button pulses amber while the mixer page is active. Every track column becomes
a volume fader for the eight tracks in the current bank. All eight rows match
the XY mixer's linear Q31 volume (0 to full scale) instead of the old dB
table:

- Row 0 (the bottom row) turns the track volume off (0 gain).
- Rows 1 to 6 are equal linear steps.
- Row 7 is maximum volume.
- The XY default volume sits on the third row from the top, leaving two rows
  above it.
- Track mute is on its own Mute pad; every fader (patterns and Keys) uses the
  full eight-pad column.

Press a fader pad to set that track's volume. The rows below the level are dim
white and the current level is light blue. Hold or tap the Mute pad (fourth
right-column button, CC 59, dim red when no track is muted and pulsing red when
any track is muted) to turn the bottom row into track mute pads: dim red when
unmuted, red when muted. Tap a bottom pad to toggle that track's mute. On the
Pro only the Track Select row becomes mute pads; the grid bottom row is
unchanged. Release
the hold button to return to the pattern pads; latched values stay set. A tap
on the Mute pad toggles its view and holding shows it only while held.
Mutes apply to the whole track: while a track is muted, every pad in its grid
column that would be lit is dimmed and keeps its pulse; off pads stay off. A
pattern change keeps the track muted; only the Mute view changes the mute.

## Deleting patterns

To delete a pattern, hold Shift and long press an existing pattern pad. That
pad starts to pulse red. Press the same pad again to delete it; press any other
pad to cancel. The deleted pattern's later patterns on the track shift down one
slot, the track's count drops, and scene references are remapped to the shifted
pattern. Deleting the last remaining pattern leaves it empty instead of removing
the track's last slot.

Press the fifth button (Send 1, FX I, light pink), sixth button (Send 2, FX II,
light blue) or seventh button (mixer, amber) to immediately show its temporary
fader page on every track column, and that button pulses in its colour while its
page is active. A short release without changing a value latches
the page. Tap the same button again or tap another send/mixer button to close
or switch the page. Send faders use
the bottom pad for off and the top pad for 100%. Values sent on a latched page
are saved and persist after it closes. If you change a level while the button
is held, or hold the button past the long press time, release restores all
previous values and hides the page instead of latching it.
The mixer page makes each track column a volume fader with the XY mixer's
linear Q31 levels (all eight rows: row 0 is off, rows 1 to 7 step to maximum,
default on the third row from the top). Mute is on the Mute pad.
Changing a level while the mixer button is held previews live and restores on
release.

The white bottom button (CC 19) is the Shift pad. Hold it while pressing
another control for its alternate function. It is white in every mode. Pressing
the Shift pad does not close a latched fader page and does nothing by itself.

In Keys mode the right column keeps the Performance, View, Send and Shift
controls for the XY's active track. The top button is Performance (CC 89: tap
opens and keeps Performance, hold opens only while held; dark in Scene and User
settings). The View pad (CC 79) turns all eight rows of column 8 into the
pattern launch overlay for the active track, showing patterns 1 to 8 or 9 to 16
to follow the active pattern; Shift creates and launches the next pattern.
With 8 to 15 patterns and Shift held, the overlay shows patterns 9 to 16.
Column 8 is blank by default except during this overlay. CC 69 opens the 64-step page for the Keys track. On the Drum Keys page Mute (CC 59) is the Keys Mute modifier
(tap to latch, hold for temporary, then tap drum pads to mute/unmute them; dim
red idle, bright red active, pulsing red while any drum pad is muted; dark and
inert on the instrument grid and in Expanded view). Send 1,
Send 2 and Mixer switch grid column 8 to that fader view for the active track
instead of showing all tracks: tap again to close it, tap another to switch, or
hold the button and press column 8 pads to change the live value only. Release
restores the live value and the previous column 8 view. The active send or
mixer button pulses in its colour. Tapping the active send or mixer button
again returns column 8 to Blank. Opening a Keys fader button closes a latched
or held launch overlay; closing the overlay returns to the column 8 view
underneath. In Expanded view Keys, column 8 has no fader view, so View, Mute,
Send 1, Send 2 and Mixer are dark and do nothing; Performance and the white
Shift pad still work. Holding Shift shows the next-pattern create pad in the
column 8 overlay. Shift+Right cycles the column 8 views forward. Shift+Left
opens the track selector: page 1–8 has the whole right column dim blue (39)
with the selected track pad light blue (37); pads 1 to 8 select tracks 1 to 8.
Up/Down or a second Shift+Left switches to page 9–16, where the column is dim
purple (51) with the selected track pad purple (49); pads 1 to 8 select tracks
9 to 16. Right closes the selector.
The selection stays independent of the XY active track until another track is
selected there, or the XY active track changes, which snaps Keys mode back to
the XY track and closes the selector. Mode changes clear the manual selection.
Opening the selector closes the 64-step page, views and faders.

Pattern deletion uses Shift + long press on a pattern pad.

## Scene mode

The Scene button (the Drums button between Session and Keys) is green when
active and is also the save modifier. The top four rows are the 32 slots of the
XY song (slot 1 at the top-left, left to right across rows). Used slots show
their scene's colour label; purple is the default (a purple scene shows purple
here, not blue). Empty slots are dark, the playhead slot pulses white while the
song plays, and the next append slot is dim white while a scene pad is held.

Press a used song slot to cue the song playhead there and start playing from
that slot using the Scene launch quantization. Press a used scene pad the same
way; both scene and song cues wait for the next quantization grid line (or
launch at once when stopped/Off, or at Pattern end). Hold a scene pad and press
a song slot to append that scene to the song at the next free slot.

The bottom four rows hold 32 scenes per page. Left and Right arrows step the
scene page: scenes 1 to 32, 33 to 64, 65 to 96 and 97 to 99. Press a used scene
pad to play and loop that scene on the XY. Hold the Scene button and tap an
empty scene pad to save the active scene there; hold Scene and tap Session to
save it to the next empty scene slot. Releasing Scene after a save returns to
Pattern view. The used current scene is green, other used or saved scenes are
purple, and unused scenes are dark. A scene colour label replaces those default
colours on the scene pad and all its song slots. A scene stays dark until
something is saved to it, unless it is queued: a queued scene pad pulses in its
colour. The Left and Right arrows show the scene page in purple.

The right column matches Pattern view (dim white when released):

- **Performance** (CC 89, top): same as Pattern view.
- **View** (CC 79): turns the bottom row into bars 1 to 8 for the active
  pattern and tap a bar to set its length.
- **Label** (CC 69, bright pink while held): blocks play, cue, save and delete.
  Tap a used scene or used song slot to change that scene's colour and all its
  song instances. Hold a used scene or song slot to pulse all instances of that
  scene in the song half; releasing after a hold keeps the colour. The palette
  cycles through light blue, green, yellow, amber, pink, bright magenta and
  bright orange, then back to the default.
- **Mute** (CC 59): the track mute view (bottom row), same as Pattern view.
- **Send 1** (CC 49), **Send 2** (CC 39), **Mixer** (CC 29): the same fader
  pages as Pattern view.
- **Shift** (CC 19): white, as in every mode. Shift+Left/Right switches the
  track bank for mute and faders.

To delete a song slot or a scene, hold Shift and long press a used song slot or
used scene pad. It starts to pulse red. Press the same pad again to delete it;
press any other pad to cancel. Deleting a song slot removes that entry and moves
later entries down. Deleting a scene deletes the scene and removes all its
entries from the song, so it does not come back.

By default scene order is descending: scene 1 is the top-left pad of the scene
grid. A User setting switches to ascending: scene 1 is the bottom-left pad.

## Performance page

Tap the Performance pad (top right-column button, CC 89) to open Performance
mode and keep it open; hold that pad to open the page only while held. Tap it
again to return to the previous mode, or press any other mode button to leave.
The Session button is amber while it is open. Session itself always selects
Pattern view.

The bottom three rows hold the 24 punch-in effects on the punch-in FX track:

- Bottom-left 4x3 square: the 12 drum (percussion) effects.
- Bottom-right 4x3 square: the 12 instrument (melodic) effects.

Each square runs left to right, top row first. Hold a pad to run its effect and
release it to stop; several held pads combine. Percussion pads are red and
melodic pads are amber; both pulse while held.

The three rows above the punch-in effects are the 24 chromatic keys for the
tape track (track 14), MIDI 53 to 76. The bottom-left pad is the lowest note;
pads rise left to right and row by row upward. They are light blue (37), pulse
while held, and turn white while sounding.

The top two rows are send holds for tracks 1 to 8. Each column is one track,
from track 1 on the left to track 8 on the right. The top row is pink (82): hold
a pad to set that track's Send 1 to maximum. The second row is purple (49):
hold a pad to set Send 2 to maximum. Release restores the previous level.

## Keys mode
The grid is isomorphic. The bottom-left pad is the root; pads move to the right
from there. Each row above starts 4 scale degrees above the row below it, so
pitch classes repeat across the grid.

With scale set to `chromatic`, each pad is one semitone above its left
neighbour. For root C the bottom row is C, C#, D, D#, E, F, F#, G, and the row
above starts on F. The root pad is light blue. Notes in the XY Brain's current
scale are bright white and other notes are off. If Brain has no defined scale,
the saved root note is kept and only the root pitch-class pads are lit light
blue; all other pads are off.

With scale set to `major`, `dorian`, `phrygian`, `lydian`, `mixolydian`, `minor` or
`locrian`, pads move by scale degrees: one pad right is the next scale degree,
and one row up is 3 scale degrees, so each row starts on the 4th scale degree
above the root. For root C, the row above starts on F. The root is the
bottom-left pad, and scale notes wrap into higher octaves across the grid.

Each track keeps its own Keys octave. Up and Down arrows transpose the active
track by one octave per press (12 semitones). Track 3 starts one octave down;
the other tracks start at the normal octave. Notes that fall outside MIDI 0 to
127 turn dark.

In drum and keys page instrument Keys mode there are three top-corner pages. BAR and ARP are 2x7 blocks in rows 1 and 2, columns 1 to 7; SNAPSHOT uses rows 1 and 2 of all eight columns; active column 8 faders and pattern launch cover the two snapshot pads in column 8. Left and Right arrows cycle the pages with wrap: BAR (default), ARP, SNAPSHOT, then BAR, and each change shows the exact page name on the XY screen as a popup (`BAR`, `ARP`, `SNAPSHOT`). The top subpage stays the same when the XY active track changes. Hold Shift+Right to cycle the column 8 views forward: blank (default), velocity, general volume, FX I send volume, FX II send volume, then back to blank. Blank shows no pattern LEDs and is inert. All eight rows of column 8 show these views; on SNAPSHOT, active faders and the pattern launch overlay cover the two column 8 snapshot pads, otherwise rows 1 and 2 belong to the filter snapshot group; the View pad (CC 79) overlay shows patterns 1 to 8 or 9 to 16 on all eight rows, following the active pattern. Expanded view ignores Left and Right and darkens View, Mute, Send 1, Send 2 and Mixer in the right column (Performance and Shift stay active). Changing the XY active track keeps the top-corner page and resets column 8 to blank; it also snaps a manual Keys track selection back to the XY track and closes the track selector. Toggling between keys page and expanded view, or leaving Keys mode, resets the top corner to BAR, column 8 to blank and the manual Keys track selection. The Left and Right arrows show the top-corner page colour: white for BAR, purple for ARP and yellow for SNAPSHOT.
Outside a top-corner page the arrows are dark. The keys and drum pads keep
their normal colours. The BAR page is a 2x4 grid: row 1 columns 1 to 4 are
bars 1 to 4 and row 2 columns 1 to 4 are bars 5 to 8; bars inside the length
are white, the playing bar pulses green and bars beyond the length are dark; a
long press sets the length to that bar. Double (row 2 column 5), Clear notes
(row 2 column 6) and Clear parameters (row 2 column 7) work only on the BAR
page; Undo at column 7 row 3 works on every Keys subpage.

- Velocity: all eight rows give 16, 32, 48, 64, 80, 96, 112 and 127 (rows 0
  to 7) for notes on the Keys track. The default is row 7 (127). The current
  row is light blue-green, rows below dim white and rows above dark.
- General volume: all eight rows set the track's stored volume; row 0 turns
  the volume off (0 gain). The current level is light blue, rows below dim
  white, rows above dark.
- FX I and FX II send volume: all eight rows set the track's stored send level,
  bottom row off to top row 100%. The current level is light pink for FX I and
  dark purple for FX II; rows below are dim white and rows above dark.
- Pattern launch overlay: only the View pad (CC 79) turns all eight rows of
  column 8 into the pattern launch overlay (patterns 1 to 8 or 9 to 16,
  following the active pattern); a hold is temporary and a tap latches it.
  Pads use the Pattern view colours: light blue for a pattern with notes on
  tracks 1 to 8, purple on tracks 9 to 16, pulsing while queued or playing;
  dim white for an existing empty pattern, pulsing while it plays; green only
  on the next pattern pad; dark for missing pads. Press an existing pattern pad
  to launch that pattern. Hold Shift to make the next pattern pad green, then
  press it to create and launch the next pattern; without Shift the next slot
  and later pads stay dark and do nothing. Opening a Keys fader button closes
  a latched or held overlay.

Pad colours:

| Colour | Meaning |
| --- | --- |
| Light blue | Root pitch class |
| White | Another note in the grid, or a drum pad while its note plays |
| Off | With scale `chromatic`: a note outside the XY Brain's current scale |
| Green / Red | Note actively playing on the Keys track / playing while recording is active |
| Light blue | Drum pad on a drum track (6x4 box, bottom left) |
| Green | Keys page pitch bend pad (pulsing while held), or drum page velocity pad (selected pad pulses) |
| Light blue-green / Off / Red pulsing | Double pad (row 2 column 5 on Keys page and drum page, BAR page only): active pattern 4 bars or less / over 4 bars or none / long press armed; second press doubles the loop. Off and inert on other pages |
| White / Green pulsing / Off | Top-corner BAR page (2x4: rows 1 and 2, columns 1 to 4): bar inside length / playing bar / bar past length; long press sets the length |
| Green / Off | 64-step page (whole grid, four bars at a time): step with notes / empty step; steps past the pattern length stay off and inert |
| White pulsing | 64-step page playing step |
| Yellow pulsing | Held 64-step page step |
| Bright yellow, pulsing while held or while its transition runs | Parameter modulator (SNAPSHOT page row 2 column 4, row_up 6 col 3, note 74): always yellow (13) |
| Bright light blue-green, pulsing while held or while its transition runs | Filter modulator (SNAPSHOT page row 2 column 8, row_up 6 col 7, note 78): always light blue-green (33) |
| Dim blue / Light blue | Right-column row launcher (Pattern view) or track selector page 1–8 (Keys mode): whole column / selected Keys track pad in the selector |
| Dim purple / Purple | Track selector page 9–16 (Keys mode): whole column / selected Keys track pad |
| Green / Off | Shift+Left right-column mode top arrows: Right (close) / Left |
| Dim amber | Clear notes / Clear parameters pads (row 2 columns 6 and 7 on Keys page and drum page, BAR page only); pulses while the long press is armed. Off and inert on other pages |
| Red / Dim red | Undo pad (column 7 row 3 on Keys page and drum page, every Keys subpage): red when undo is available, dim red when not; pulses while the long press is armed |
| Purple / Green | ARP page toggle off / on |
| Off / Dim white / Purple | ARP page Hold pad arp off / arp on hold off / hold on |
| Off / Purple | ARP page rate, type and range option pads arp off / on |
| Dim yellow / Amber / White pulsing / Red pulsing | Parameter snapshot pad empty (14) / stored (9) / armed to store / armed to delete (SNAPSHOT page left group: row 1 cols 1-4 = S1-S4, row 2 cols 1-3 = S5-S7) |
| Dim pink / Purple / White pulsing / Red pulsing | Filter snapshot pad empty (58) / stored (49) / armed to store / armed to delete (SNAPSHOT page right group: row 1 cols 5-8 = S1-S4, row 2 cols 5-7 = S5-S7) |
| Green always; target pulses red | Active snapshot slot (21); modulation target while transitioning (5) |
| Green, pulsing while held | Pitch bend pads (column 7 rows 7–8: row 7 up, row 8 down); normal pitch bend, no centre pad and no mod-wheel mode |
| White / Purple / Yellow | Left / Right arrows for the BAR / ARP / SNAPSHOT page |
| Scene colour / Off | Scene mode song slot used / empty (purple default, or the scene's label colour) |
| White pulsing | Scene mode song playhead slot |
| Scene colour, pulsing | Scene mode Label hold: scene pad and all its song instances |
| Red pulsing | Scene mode scene or song slot armed for delete |
| Dim amber / Dim white / Bright pink / Dim red / White | Scene mode right column: Performance / View / Label held / Mute / Shift (Send 1, Send 2 and Mixer use their usual colours) |
| Dim white | Scene mode next append song slot while a scene pad is held |
| Dimmed colour | Muted track: every lit pad is dimmed and keeps its pulse; off pads stay off |
| Red | Performance percussion punch-in FX pad (melodic pads stay amber) |
| Green | Shift next-pattern create pad (Pattern view and column 8 launch overlay) |
| Dim white | Existing empty pattern (Pattern view and the column 8 launch overlay) |
| Dark | Note outside the grid, drum box, pitch bend pads, missing pattern or MIDI 0 to 127 |

Keys mode follows the XY's active track, tracks 1 to 16. Changing the active
track on the XY changes the Keys track. The Shift+Left track selector can select
a Keys track independently: it stays until another track is selected there, or
until the XY active track changes, which snaps Keys mode back to the XY track
and closes the selector. Changing mode clears the manual selection. The right
column keeps the Performance, View, Send and Shift controls
for the active track: Performance (CC 89, top: tap opens and keeps Performance,
hold opens only while held; inert in User settings), View (CC 79: tap or hold
turns all eight rows of column 8 into the pattern launch overlay), CC 69
(opens the 64-step page for the Keys track), Mute (CC 59, Keys Mute modifier on the drum page; dark and inert on
the instrument grid and in Expanded view), Send 1 and Send 2
open the FX I and FX II fader in grid column 8 for the active track, the Mixer
button opens its volume fader there (all eight rows, row 0 turns volume off), and the white
bottom button is the Shift pad. The active send or mixer button pulses in its
colour. Tap a send or mixer button again to close its column 8 view (back to
blank), or tap another to switch. Hold the button and press column 8 pads to
change the live value only; release restores it and the previous column 8 view.
In Scene mode the right column matches Pattern view (Performance, View, Label,
Mute, Send 1, Send 2, Mixer, Shift). In Expanded view, View, Mute, Send 1,
Send 2 and Mixer are dark and do nothing; Performance and Shift still work.

Press a pad to play its mapped note on the Keys track; release to release
it. If several held pads map to the same note, it plays until the last of them
is released. Duplicate press or release messages are ignored. Notes use the
XY's normal live MIDI note path, so they sound on the Keys track
and record when that track is armed. Any note actively playing
on the Keys track, whether from the XY or from the pad, turns its pad green;
while recording is active (armed or Record held), playing notes turn red to
show recording is happening. If you change mode while holding a pad, releasing
that pad still releases the same mapped note.

### Custom Keys pages (tracks 9–16)

Tracks 9–16 use custom Keys pages, except track 13, which uses the regular Keys page. Left and Right do not change top-corner pages on the custom pages. Column 8 views and the pattern launch overlay still work.

- Track 9: two-octave F keyboard on the bottom four rows (row_up 0 to 3). White keys are rows 8 and 6; purple key pads are rows 7 and 5 at columns 2, 3, 4, 5 and 7. The top two rows are a fixed BAR submenu (no page cycling). Row 4 is the Brain track mask: tap pads to toggle Brain note mapping for that track (green on, dim red off). Undo is at column 7 row 3.
- Track 10: Performance punch-in FX on the bottom three rows; the rest is blank.
- Tracks 11–12 and 15–16: blank.
- Track 13: regular Keys page (6x6 note grid, top-corner BAR, ARP and SNAPSHOT pages, pitch bend, column 8 views and Expanded view).
- Track 14: tape keys on the bottom three rows (MIDI 53 to 76) and tape mix faders for tracks 1 to 8 on the top five rows (five steps from off to maximum along parameter word 21; marker light blue, lit range dim white).

### Keys page and expanded view

Keys mode always starts an instrument track on the keys page. Press Keys a second time while Keys mode is open to switch to expanded view; press Keys
again to switch back. Expanded view hides the other controls and shows only the
8x8 isomorphic grid. Leaving Keys mode clears the toggle, so the next Keys
press starts on the keys page again, and changing to another instrument track
also returns to the keys page. A drum track keeps its drum layout. In expanded
view, View, Mute, Send 1, Send 2 and Mixer are dark; Performance and Shift still
work.

- Columns 1 to 6, bottom six rows (rows 3 to 8): the 6x6 isomorphic note grid,
  still starting at the bottom-left with the same root, scale and octave.
- Column 7 row 3 is the red Undo pad (bright red when undo is available, dim red when not; hold for the long press time until it pulses and release to undo). It is fixed there and works on every Keys subpage. Row 2 columns 6 and 7 are dim amber Clear notes and Clear parameters pads; row 2 column 5 is Double: light blue-green when the active pattern is 4 bars or less, dark otherwise; long press until it pulses red, then press it again to double the loop (bars 1 to N cloned into bars N+1 to 2N). Double and Clear work only on the BAR page and are dark and inert on every other top-corner page. Hold for the long press time until the pad pulses, then release. Press the same pad again to clear; press the other Clear pad to cancel. Clear notes removes every note from the Keys track's current pattern and keeps parameter locks. Clear parameters zeroes step locks, masks, union mask, slide and the lock-derived automation lists, and keeps notes. Both mark the project changed and publish the track.
- Top-corner pages: Left and Right cycle BAR (default), ARP and SNAPSHOT, then BAR; the arrows show the page colour (BAR white, ARP purple, SNAPSHOT yellow) and the exact page name (`BAR`, `ARP`, `SNAPSHOT`) appears on screen as a popup. The top subpage stays the same when the track changes. BAR and ARP are 2x7 blocks in rows 1 and 2, columns 1 to 7; SNAPSHOT uses rows 1 and 2 of all eight columns; active column 8 faders and pattern launch cover the two snapshot pads in column 8. On the ARP page, columns 1 to 4 hold the controls: column 1 row 1 is the toggle (purple off, green on), column 1 row 2 is Hold (purple when the arp is on and Hold is on, dim white when on and Hold is off, dark when the arp is off), column 2 rows 1/2 are rate up/down, column 3 rows 1/2 are type up/down and column 4 rows 1/2 are range up/down. Option pads are purple while the arp is on and dark while off; pressing them while off does nothing, and Hold does nothing while off. Each option press steps one choice with wrap. The other pads of the block are dark and inert. With arp Hold on, released notes latch, including notes already sounding when Hold turned on; turning Hold off stops latched notes that are not physically held, and arp off, track, mode or project changes clear the latch. The SNAPSHOT page has two 2x4 groups across rows 1 and 2 of all eight columns. Left group = 7 parameter (synth) snapshots for all 16 tracks: row 1 columns 1 to 4 are slots 1 to 4, row 2 columns 1 to 3 are slots 5 to 7, and row 2 column 4 (row_up 6 column 3, note 74) is the bright yellow modulator. Right group = 7 filter snapshots for tracks 1 to 8 only (tracks 9 to 16 show a dark group): row 1 columns 5 to 8 are slots 1 to 4, row 2 columns 5 to 7 are slots 5 to 7, and row 2 column 8 (row_up 6 column 7, note 78) is the bright light blue-green modulator. Empty parameter pads are dim yellow (14) and stored ones amber (9); empty filter pads are dim pink (58) and stored ones purple (49). The active snapshot slot is always green (21); a modulation target pulses red (5). The modulators are always bright in their bank colour and pulse while held or while their transition runs. Long press a snapshot until it pulses white, then press it again to save; tap to recall; Shift + long press until it pulses red, then press it again to delete (any other pad or button cancels). Hold a group's modulator pad, then press one stored snapshot in that group to modulate from the current settings to that snapshot: values ramp to the target, and its filter type and on/off apply at the end, finishing by the end of the currently playing pattern; if stopped or no time remains, it jumps straight to the target. Transient modulation colours reset when the modulator is released while the transition keeps running. Each bank keeps its own active slot and can run its own transition; storing or deleting a slot clears the transition that refers to it, and leaving the SNAPSHOT page, mode, track or project cancels running transitions. With Auto Capture Settings on (User settings row 6 column 6, default off), modulating from unsaved settings saves the starting settings to the next empty snapshot first. Filter snapshots store the filter on/off state, filter type and all four filter parameters; synth snapshots store the eight basic active synth parameters (the M1 screen). There is no filter value editing on any pad page. Snapshots are remembered per track and per project; turning the filter off does not clear them. Column 8 faders and pattern launch cover the two snapshot pads in column 8 while active.
- 64-step page: right-column CC 69 opens the page over the whole grid as described above (tap latches, hold is temporary, pad bright green 21 while open and dim green 23 idle); in Keys mode it edits the Keys track. Up/Down switch bars 1 to 4 and 5 to 8; Left and Right are inert. Opening the track selector closes the page; the other right-column views stay underneath while it is open.
- Track selector: Shift+Left opens the track selector. On page 1–8 the whole right column is dim blue (39) with the selected track pad light blue (37); pads 1 to 8 select tracks 1 to 8. Up/Down or a second Shift+Left switches to page 9–16, where the column is dim purple (51) with the selected track pad purple (49); pads 1 to 8 select tracks 9 to 16. Right closes the selector and Left is inert. The Shift pad selects track 8 or 16 in this mode. Opening the selector closes the 64-step page, views and faders.
- Column 7 rows 7 and 8: pitch bend for the active track on an instrument
  track. Row 7 bends up and row 8 bends down; both are green and pulse while
  held. On a drum track column 7 rows 4–8 are the five green velocity pads
  (127 top, 96, 64, 32, 1 bottom; the selected pad pulses). The bend ramps at 600
  cents a second to +/-200 cents, re-sends held pressure slowly, and ramps back
  to centre on release; changing the XY active track clears the old track at
  once.
- Column 8: the selected column 8 view in all eight rows. The default is
  blank (no pattern LEDs, inert). Shift+Right cycles the views forward:
  velocity, general volume, FX I send volume and FX II send volume, then back
  to blank. Press the View pad (CC 79) to turn all eight rows of column 8 into
  the pattern launch overlay (patterns 1 to 8 or 9 to 16, following the active
  pattern); hold is temporary and tap latches it. Opening a Keys fader button
  closes a latched or held overlay.
- The old hybrid volume slider is removed; use the column 8 volume view or the
  Pattern view mixer faders. On the drum page, Keys Mute (right-column CC 59)
  replaces Shift + drum pad: tap to latch or hold, then tap drum pads to mute
  or unmute them.

## User settings mode

Press the User button to open the pad settings grid. Pad rows are counted from
the top:

| Row | Pads |
| --- | --- |
| 1 (top) | Black keys above their naturals: `C#` above `C` (column 1), `D#` above `D` (column 2), a gap at column 3, `F#`, `G#` and `A#` above `F`, `G` and `A` (columns 4 to 6), a gap at column 7, `Brain` (column 8, far top-right) |
| 2 | White keys `C D E F G A B` in columns 1 to 7; column 8 is dark |
| 3 | `chromatic` first, then `major`, `dorian`, `phrygian`, `lydian`, `mixolydian`, `minor`, `locrian` in columns 1 to 8 |
| 4 | `custom` in column 1, below `chromatic`; seven custom scale save slots in columns 2 to 8 |
| 5 | Dark |
| 6 | Launch quantization cycle button at column 1; new pattern length cycle button at column 2; long press time cycle button at column 3; scene launch quantization cycle button at column 4; scene order toggle at column 5; other pads dark |
| 7 | Dark |
| 8 (bottom) | Dark (the old LAUNCXY enable toggle is removed) |

Keys outside the chosen key/scale are dimmed on the root keyboard (dim white
for white keys, dim purple for black keys), so you can see which notes are in
the selected key and scale. Chromatic dims nothing; an unresolved Brain lights
only the saved root. Press a white or black key to set the root note and turn
Brain off. Press a scale pad to set the scale and turn Brain off. Press `Brain` to turn Brain on;
it replaces both root and scale with the Brain's current root and scale. Press
the `custom` pad (row 4 column 1, below `chromatic`) to select the custom
scale; if Brain was on, it copies the last known Brain key and mask. Hold the
`custom` pad to turn the 12-note keyboard white and pulsing: the root stays
green, notes included in the scale pulse white, and notes turned off show dim
red. While holding it, press a note pad to turn that note off or on; the root
cannot be turned off. Notes that are off are left out of the Keys scale.
Release the `custom` pad to end the edit. The seven pads in row 4 columns 2 to
8 save custom scales. Hold one for the long press time until it flashes white,
then press it again to save the current custom scale there. Press any other pad
to cancel. Tap a saved slot to recall that scale and select custom. Hold Shift
and long press a saved slot until it pulses red, then press it again to delete
it. Empty slots are dim white, saved slots dim light blue-green, the slot that
matches the selected scale light blue-green, a slot waiting to save flashes
white and a slot waiting to be deleted pulses red. Press
the launch quantization button to cycle through the launch timing choices.
Press the new pattern length button next to it to cycle 1 to 8 bars; new
patterns created in Pattern view start at that length (default 1 bar). Press
the scene launch quantization button (row 6 column 4) to cycle through the
scene launch timing choices. Press the pad next to
scene launch quantization (row 6 column 5) to toggle scene order between
`scenes descending` and `scenes ascending`. Press row 6 column 6 to toggle
Auto Capture Settings (off by default). There is no Launchpad key that
turns LAUNCXY on or off; the enable setting is reserved for the COM menu.

Colours: the selected root key, scale pad, launch quantization button,
scene launch quantization button and Auto Capture Settings are green when
active; the `Brain` pad is
green when Brain is on. While Brain is on, the root and scale pads are not
selected. White keys are white, black keys purple, scale pads light blue,
quantization buttons dim white when off, the long press time pad light blue for
short, green for medium and purple for long, `Brain` amber, the new pattern length
pad green for 1 bar, light blue for 2, purple for 3, amber for 4, pink for 5,
bright pink for 6, bright magenta for 7 and bright orange for 8, and the scene
order pad purple for descending or light blue for ascending. All other pads are
dark.

Each selection shows a centered popup on the XY screen for about 2 seconds, such as
`root note: C`, `scale: dorian`, `key/scale: brain`, `launch quantization: 1/8`,
`scene launch quantize: 1/4`, `new pattern length: 2 bars`, `scenes: descending`
or `scenes: ascending`.
Quick presses apply in order; leaving settings mode clears queued actions.
LAUNCXY is on by default. Its enable setting has no pad key now and is
reserved for the COM menu.

Launch quantization and scene launch quantization choices are `off`, `1/32`
(default), `1/16`, `1/8`, `1/4`, `1/2`, `1 bar`, `2`, `3`, `4`, `5`, `6`, `7`,
`8 bars` and `pattern`. Each press cycles
to the next choice. `off` starts every launch at once, even while playing. Note
divisions wait for the next boundary of that division in the transport clock.
A 2 to 8 bar choice waits for that many bars, looping a shorter pattern until
it reaches the set number of bars. `pattern` waits for the track's current
pattern to wrap and finish. A launch pressed while stopped starts at once. Scene
launches use the scene launch quantization setting.

Root note choices are `C` to `B`. Scale choices are `chromatic`, `major`,
`minor`, `dorian`, `phrygian`, `lydian`, `mixolydian`, `locrian` and `custom`.
`Brain` is one separate setting that replaces both root and scale. Custom
stores a 12-note mask relative to the root (the root is always in it; all 12
notes are on by default). Default: root `C`, scale `chromatic`, Brain off.

If LAUNCXY is off in the saved settings, it releases held notes, resets page,
bank and the per-track Keys octaves (track 3 starts one octave down again).
Other modes blank the Launchpad LEDs while LAUNCXY is off, except the User
settings mode stays visible. No pad key turns LAUNCXY back on now. The right-column track LEDs
are dark in settings mode except the white Shift pad. On a drum track the
bottom-left 6x4 drum pads always play their chromatic notes 53 to 76. They are
not tonal and are not locked to the scale or Brain.

Brain follows the XY Brain track. When Brain is on, both root and scale follow
the Brain's stored song key and resolved mode from stock's parent scale and
family, with the same seven notes stock's Brain uses, so Keys mode plays the
same notes as the Brain. Selecting a root key or scale pad turns Brain off and
uses the manual root and scale. If the Brain scale is not available, the saved
root note is kept and only the root pitch-class pads are lit; other pads stay
dark.

Settings are saved in `user/launchpad.cfg` on the XY. The saved Keys layout byte
is legacy; every config version loads on the keys page. Key and scale
also save per project in the project companion (`open-xy.launchpad`, version 2)
when the build includes `pattern_cc`. A project without that section uses the
saved config defaults, and changing key or scale in User settings updates those
defaults. Other saved settings: launch quantization, new pattern length, scene
launch quantization, scene order, Brain flag, custom scale mask, seven custom
scale slots, Track 11 mode (Keys/Drums) and enable (default on). Version 13
adds Track 11 mode. Snapshots (filter, parameter, tape mix, FX I send, FX II
send) and all user settings are saved per project in the companion's launchpad
blob and restored on power-up; settings also save in `user/launchpad.cfg`. Old files migrate: version 9 and older
start with empty custom slots; version 8 and 7 custom mask all 12 notes; version 6 adds new pattern length; version 5 adds scene
launch quantization; version 4 and older use scene launch quantization `1/32`;
version 3 and older use scene order descending; version 2 maps old Brain
root/scale values to the Brain setting; version 1 uses launch quantization
`1/32`.

## Limits

- Keys mode follows the XY's active track, tracks 1 to 16. Shift+Left opens
  the track selector to pick a Keys track independently; an XY active track
  change snaps it back and closes the selector. Tracks 9–16 use custom or regular pages:
track 9 keyboard/Brain mask (purple pads at pad columns 2–4, 6 and 7), track 10
punch-in FX, track 11 regular Keys grid (or Drums via User settings → Track 11:
Keys/Drums), track 12 blank, track 13 tape keys + 3-pad tape mix faders
(100/50/0%, 0% red) + BAR/SNAPSHOT menu, track 14 FX I send faders (6 steps
0–100%, tracks 1–8/9–16 via Up/Down) + BAR/SNAPSHOT menu + tape mix right-group
snapshots, track 15 FX II send faders with FX I right-group snapshots, track 16
BAR/SNAPSHOT menu only.
- On the drum page, Keys Mute (right-column CC 59) replaces Shift + drum pad:
  tap to latch it (bright red) or hold it (temporary), then tap drum pads to
  mute them (pad level muted -30 dB, live hits blocked, pad red) or unmute
  them (restores the saved level, or 0 dB after a project reload). It is dim
  red idle, pulsing red while any drum pad is muted, and off/inert on the
  instrument grid and in Expanded view. Column 7 rows 4–8 are five green drum
  velocity pads (127, 96 default, 64, 32, 1 from top to bottom); tap one to
  select it and the selected pad pulses.
  Drum keys without a sample are dark and silent in Keys mode.
- While LAUNCXY is on, any MIDI input on channel 1 that sends a note in the
  grid range (11 to 88), or CC 91 to 98 with a nonzero value, is taken, not only
  the Launchpad. With LAUNCXY off, MIDI behaves as stock, except User (CC 98)
  can still open settings mode.
- LAUNCXY settings are on the Launchpad's User button, not in the XY's COM or
  System menus. The LAUNCXY enable setting has no Launchpad key now and is
  reserved for the COM menu.

## Firmware pieces

The extension turns on the `pattern_cc` and `pattern_notes` build capabilities.

- `pattern_cc` queues launch, create, copy, length and scene requests from the
  MIDI task, applies launch and scene launch quantization, pastes one 33-byte
  scene record on the controller path, keeps the track mute across pattern
  changes, and persists the LAUNCXY settings including scene order, scene
  launch quantization and new pattern length. New patterns get the selected
  length; copying fills an empty slot with the source pattern.
- `pattern_notes` decodes the Launchpad notes and top controls. In Pattern view
  it silences pad notes, creates, sets track volume and mute with the mixer
  faders, sets pattern length, saves and deletes scenes, shows the temporary
  all-column send and mixer previews and switches pages and track banks (tracks
  1 to 8 or 9 to 16). In Scene mode the top four rows show the 32 song slots with a pulsing
  white playhead, the bottom four rows show 32 scenes per page (Left/Right
  step the page), holding a scene pad and pressing a song slot appends it, and
  scenes can be selected, saved and deleted with Shift + long press. In
  Keys mode it
  follows the XY's active track, maps pad notes and releases to MIDI notes for
  stock's live note path on that track, shifts its octave with the arrows,
  keeps the right-column sends, mixer and Shift controls for that track
  (sends and mixer switch column 8 to its fader, with hold previews; opening a
  fader closes the pattern launch overlay), uses the normal Keys view on a
  `loopview` track, detects drum tracks for the 6x4
  drum pad box, the same BAR, ARP and SNAPSHOT pages, BAR-only Double and
  Clear pads, Undo on every subpage, Keys Mute
  (CC 59) replacing Shift + drum pad mute, five green drum velocity pads in
  column 7 rows 4-8, and fixed Keys-page pages for tracks 9-16, leaves drum keys
  without samples dark and silent,
  mutes a drum pitch by writing its pad level to muted (-30 dB) and restoring
  the saved level on unmute, keeps drum sample notes chromatic past stock's
  Brain map, and reads the Brain's root and scale. On
  instrument tracks it starts on the keys page (press Keys again for expanded
  view) with three top-corner pages (BAR default, ARP, SNAPSHOT; the combined
  SNAPSHOT page has two 2x4 groups of 7 snapshots each across rows 1-2 of all
  eight columns, a bright yellow parameter A-to-B modulator at row 2 col 4 and
  a bright light blue-green filter A-to-B modulator at row 2 col 8, and the
  hold-modulator then press-A-then-B gesture for timed transitions), BAR-only
  Double and dim amber Clear notes and Clear parameters
  pads in row 2 columns 6 and 7, the red Undo pad at column 7 row 3 on every
  subpage, ramped pitch bend, the View pad pattern launch overlay and
  full-height column 8 views (blank by default). Keys mode also has the
  64-step page (CC 69, four bars at a time, last-note memory, XY key toggles
  and step note-length editing) and the Shift+Left track selector; Pattern view has the
  64-step page and the Shift+Left row launcher, with the snapshot modulator and transition colours and
  alternative right-column modes reported to the LED layer.
  In Pattern view it adds the Performance pad, the View bottom-row bar length
  view, the Mute bottom-row track mute view, the white Shift pad and the
  purple/dim-pink active-pattern colours.
  In User settings
  mode it maps piano root keys, scales, Brain, custom scale editing,
  quantization, new pattern length and scene settings pads,
  and applies queued settings on the controller path with stock popups.
- The Launchpad extension drives the USB host, sends Programmer mode, brightness
  and LED changes, and reads the page, mode, Keys or User pad state and grid for
  the LEDs. It never reads the pad's IN endpoint.
