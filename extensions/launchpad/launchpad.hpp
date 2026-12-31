#pragma once
#include <opxy/extension/Extension.hpp>
#include <opxy/extension/PatternNotes.hpp>

// The Launchpad Mini MK3 in Programmer mode: pad notes, LED colours and the
// grid page arithmetic. This file has no device calls, so host tests exercise it.
namespace opxy { namespace extensions { namespace launchpad {

// Novation Launchpad Mini MK3 and Launchpad Pro MK3. Interface 1 is MIDI
// streaming: bulk OUT 0x01 and IN 0x81, 64 bytes. Interface 0 is the audio
// control interface, claimed only to keep stock's audio class driver from
// binding it. The Pro reports product IDs 0x0123 to 0x0132 (0x0123 is the
// stock MIDI port); the Mini MK3 is 0x0113.
const u16 kVendor = 0x1235, kProduct = 0x0113;
const u16 kProductProFirst = 0x0123, kProductProLast = 0x0132;
inline bool product_is_pro(u16 product) {
    return product >= kProductProFirst && product <= kProductProLast;
}
const u8 kMidiInterface = 1, kInEndpoint = 0x81, kOutEndpoint = 0x01, kBulk = 2;

const u8 kRows = 8, kColumns = 8, kPads = 64;

// The grid's note numbers: row 0 is the top row and column 0 the left column.
// The top row is 81 to 88 and the bottom row is 11 to 18.
inline u8 pad_note(u32 row, u32 column) {
    return static_cast<u8>((kRows - 1 - row) * 10 + column + 11);
}

// Palette values: 0 off, 1 dim white and 21 green were checked on the device;
// 3 white, 5 red, 7 dim red, 9 amber, 10 dark orange (dim amber), 13 yellow
// (parameter modulator and SNAPSHOT page arrows), 33 light blue-green, 35 dim light blue-green,
// 37 light blue, 39 very dark light blue (dim blue), 49 purple, 51 dim purple
// (dark purple), 53 bright magenta, 56 bright pink (light pink), 82 pink,
// 95 bright pink and 96 bright orange are the Mini MK3 palette entries from
// its Programmer's Reference.
// Channel 1 (status 0x90) is static; channel 3 (status 0x92) pulses.
const u8 kOff = 0, kDimWhite = 1, kWhite = 3, kRed = 5, kDimRed = 7,
         kAmber = 9, kDimAmber = 10, kYellow = 13, kDimYellow = 14, kGreen = 21,
         kDimGreen = 23, kLightBlueGreen = 33,
         kDimLightBlueGreen = 35, kLightBlue = 37, kDimBlue = 39, kPurple = 49,
         kDimPurple = 51, kDarkPurple = 51, kBrightMagenta = 53,
         kLightPink = 56, kDarkPink = 58, kVeryDarkPink = 59, kPink = 82,
         kBrightPink = 95, kBrightOrange = 96;
struct Led { u8 value = 0; bool pulse = false; };

// The current scene grid for LED colouring, filled from the pattern_notes
// state queries because the extension Context carries no grid.
struct Grid {
    u8 current[16];
    u8 muted[16];
    u8 counts[16];
    u8 notes[16][16];
    u8 queued[16];
};

// The pad for one track's pattern: dim white when the pattern exists and is
// empty (pulsing when it plays), otherwise dark for missing slots; with
// create_shift set (the Shift pad held), only the next pattern pad is green
// and tapping it creates the next pattern; purple when it has notes on tracks
// 9 to 16, light blue on tracks 1 to 8; pulsing in that colour while the
// pattern is queued or playing. In Pattern view, highlight marks the XY's
// selected (active) track: only the pattern playing there changes colour -
// purple (49) when it has notes and dark/dim pink (58) when it is empty. All
// other patterns (and every pattern when the active track is stopped) keep
// the normal track colour. A muted track column dims every pad that would
// otherwise be lit, keeping its pulse: light blue to 39, purple to 51, dark
// pink to very dark pink (59), green to 23, and already dim pads unchanged.
// Off pads stay off.
inline Led pad_led(const Grid& grid, u32 track, u32 pattern, bool playing,
                   bool highlight = false, bool create_shift = false) {
    if (track >= 16 || pattern >= 16) return Led{kOff, false};
    const bool current = grid.current[track] == pattern;
    const bool queued = grid.queued[track] == pattern + 1;
    const bool muted = grid.muted[track] != 0;
    const bool active_playing = highlight && current && playing;
    Led led{kOff, false};
    const u32 count = grid.counts[track];
    if (pattern >= count) {
        if (create_shift && pattern == count && count < 16)
            led = Led{kGreen, false};
    } else if (!grid.notes[track][pattern]) {
        if (active_playing)
            led = Led{kDarkPink, true};
        else if (playing && current)
            led = Led{kDimWhite, true};
        else
            led = Led{kDimWhite, false};
    } else {
        const u8 colour = active_playing
            ? kPurple
            : (track >= 8 ? kPurple : kLightBlue);
        const bool pulse = queued || (playing && current);
        led = Led{colour, pulse};
    }
    if (!muted || led.value == kOff) return led;
    u8 dim = led.value;
    if (dim == kLightBlue) dim = kDimBlue;
    else if (dim == kPurple) dim = kDimPurple;
    else if (dim == kDarkPink) dim = kVeryDarkPink;
    else if (dim == kGreen) dim = 23;       // very dark green
    else if (dim == kWhite) dim = kDimWhite;
    return Led{dim, led.pulse};
}

// One pad of a temporary send or volume fader: the lit range is dim white, and
// the current level is the send's colour. marker and level are fader rows 0
// (bottom) to 7 (top); marker 0xffffffff means the fader is unavailable.
// Volume and send faders use all eight rows 0 (off) to 7 (maximum).
inline Led send_fader_led(u32 level, u32 marker, u8 colour = kLightBlue) {
    if (marker > 7) return Led{kOff, false};
    if (level == marker) return Led{colour, false};
    if (level < marker) return Led{kDimWhite, false};
    return Led{kOff, false};
}

// One track's mixer mute pad: dim red when unmuted, bright red when muted.
inline Led mute_pad_led(bool muted) { return Led{muted ? kRed : kDimRed, false}; }

// Colour of the Keys top-corner page shown by the Left/Right arrows in drum or
// keys page Keys mode: bar length white (default), arpeggiator purple and
// snapshots yellow. Custom Keys pages show the fixed page colour or off.
// Outside a top-corner page the arrows are off.
inline u8 keys_corner_colour(u32 corner) {
    switch (corner) {
        case opxy::pattern_notes::kKeysCornerBars: return kWhite;
        case opxy::pattern_notes::kKeysCornerArp: return kPurple;
        case opxy::pattern_notes::kKeysCornerSnapshot: return kYellow;
        default: return kOff;
    }
}

// Shared state bits are common across modes. Match the full role signature
// before colouring: enable bit, role bit, required bits and allowed option
// bits, with no unrelated bits set.
inline bool led_role_only(u32 state, u32 role, u32 options = 0,
                          u32 required = 0) {
    const u32 want = role | required;
    return (state & want) == want &&
           (state & ~(1u | want | options)) == 0;
}

// A Keys or User settings mode pad: off out of range. User settings pads use
// green for the selected pad or an active cyclic setting, white keys white,
// black keys purple (dim white or dim purple when outside the chosen key/scale),
// scale pads light blue, Brain amber, and new pattern length pads light blue/
// green/purple/amber/pink/bright pink/bright magenta/bright orange for 1 to 8
// bars. Keys mode: light blue on a root pitch class, white on other notes, off
// on chromatic notes outside the stock Brain scale, green while an instrument
// note is actively playing (red while recording), light blue on the 24 drum
// pads of a drum track (white while a drum note plays, red when muted, dark
// without a sample), dim amber on the Clear notes and Clear parameters pads
// in row 2 columns 6 and 7 (pulsing while the long press hold is armed), red on the
// Undo pad in column 7 row 3 (bright when undo is available, dim
// when it is not, pulsing while the long press hold is armed), light blue-green
// on Double when ready and red pulsing while armed, white on bars inside the
// pattern length, green pulsing on the playing bar, dark on bars past the
// length, green on the three
// keys page two pitch bend pads (column 6 row_up 1/0) and the five drum page
// velocity pads in column 6 row_up 0..4 (pulsing while a pitch bend is held or
// on the selected velocity pad), green on the arpeggiator toggle when on and
// purple when off; the hold and rate, type and range option pads are dark
// while the arpeggiator is off, and when it is on hold is purple (dim white
// when off) and the options are purple; on the Keys SNAPSHOT page empty
// parameter pads are dim yellow (14), stored ones amber (9), empty filter pads
// dim pink (58) and stored ones purple (49); the active snapshot is always
// green (21) and a modulation target pulses red (5); pads are pulsing white
// while armed for store and pulsing red while armed for delete; the two
// modulator pads are steady light blue-green (filter) or yellow (parameter),
// pulsing while held or during their transition. Track 9's Brain row is green
// when enabled and dim red when disabled; track 14 tape mix faders show the
// marker in light blue and the lit range in dim white. User
// settings long press pad: light blue short, green medium, purple
// long. Custom scale save slots: dim white empty, dim light blue-green saved,
// light blue-green when it matches the selected custom scale, pulsing white
// while armed for save and pulsing red while armed for delete.
inline Led key_led(u32 state, bool recording = false) {
    if (!(state & 1u)) return Led{kOff, false};
    // Snapshot modulator pad: always bright in its bank colour (filter light
    // blue-green, parameter yellow from bit 3), pulsing in that colour while
    // the modulator is held or its bank transition runs on this track. Bit 21
    // is shared with PerformanceSendHigh, so match the full role.
    if (led_role_only(state, opxy::pattern_notes::kLedSnapshotTransition,
                      4u | 8u | opxy::pattern_notes::kLedSnapshotLevel))
        return Led{(state & 8u) ? kYellow
                 : (state & opxy::pattern_notes::kLedSnapshotLevel) ? kLightBlue
                 : kLightBlueGreen, (state & 4u) != 0};
    // Snapshot pads are checked before the Bar page roles because the active
    // and target flags share bits 26 and 27 with kLedPatternBar/SceneQueued.
    // Active snapshot: always green. Transition target: pulsing red. Stored
    // and empty pads use the bank colour from bit 5 (kLedSnapshotParameter):
    // parameter bank amber stored / dim yellow empty; filter bank purple
    // stored / dim pink empty.
    if (state & opxy::pattern_notes::kLedSnapshotPad) {
        if (state & opxy::pattern_notes::kLedSnapshotMorphA)
            return Led{kGreen, false};
        if (state & opxy::pattern_notes::kLedSnapshotMorphB)
            return Led{kRed, true};
        const bool parameter =
            (state & opxy::pattern_notes::kLedSnapshotParameter) != 0;
        const bool level =
            (state & opxy::pattern_notes::kLedSnapshotLevel) != 0;
        const u32 role = (state & opxy::pattern_notes::kSnapshotRoleMask) >>
                         opxy::pattern_notes::kSnapshotRoleShift;
        switch (role) {
            case opxy::pattern_notes::kSnapshotRoleStored:
                return Led{parameter ? kAmber : level ? kLightBlue : kPurple, false};
            case opxy::pattern_notes::kSnapshotRoleEmpty:
                return Led{parameter ? kDimYellow : level ? kDimWhite : kDarkPink, false};
            case opxy::pattern_notes::kSnapshotRoleArmed:
                return Led{kWhite, true};
            case opxy::pattern_notes::kSnapshotRoleDelete:
                return Led{kRed, true};
            default:
                return Led{kOff, false};
        }
    }
    // Track 14 tape mix faders: marker light blue, lit range dim white.
    // kLedTapeMix shares bit 15 with kLedOutOfScale, so match the full role.
    if (led_role_only(state, opxy::pattern_notes::kLedTapeMix, 2u | 4u | 8u)) {
        if (state & 8u) return Led{kRed, false};  // 0% red marker
        if (state & 4u) return Led{kLightBlue, false};
        if (state & 2u) return Led{kDimWhite, false};
        return Led{kOff, false};
    }
    // Track 9 Brain enable row: bright green when Brain controls the track,
    // dim red when it does not. Bit 5 is shared with other roles.
    if (led_role_only(state, opxy::pattern_notes::kLedBrainTrack, 2u))
        return Led{(state & 2u) ? kGreen : kDimRed, false};
    // Track 11 mode setting (row 6 column 7): light blue on Keys, green on
    // Drums. Shares bit 7 with Double but always sets bit 4.
    if (led_role_only(state, opxy::pattern_notes::kLedKeyMode, 2u, 16u))
        return Led{(state & 2u) ? kGreen : kLightBlue, false};
    // Double pad: dark when the pattern is over 4 bars or absent, lit light
    // blue-green when ready, and red pulsing while armed by a long press. It
    // shares bit 7 with the retired kLedKeyMode role and is checked before the
    // legacy role branch. Bar page pads share bits 26 and 27 with the snapshot
    // morph flags, so they are also checked before those flags.
    if (state & opxy::pattern_notes::kLedDouble) {
        if (!(state & 2u)) return Led{kOff, false};
        if (state & 4u) return Led{kRed, true};
        return Led{kLightBlueGreen, false};
    }
    // Bar-length page pads: bit 2 set for the bar playing now (green,
    // pulsing), bit 1 set for a bar inside the pattern length (white).
    if (state & opxy::pattern_notes::kLedPatternBar) {
        if (state & 4u) return Led{kGreen, true};
        if (state & 2u) return Led{kWhite, false};
        return Led{kOff, false};
    }
    // 64-step page pads: pulsing yellow while the step pad is held, pulsing
    // white on the playing step, dim white on the note length span while the
    // double long press is active, green when the step has notes, and dark
    // when empty.
    if (state & opxy::pattern_notes::kLedSeqStep) {
        if (state & 4u) return Led{kYellow, true};
        if (state & opxy::pattern_notes::kLedSeqPlaying) return Led{kWhite, true};
        if (state & opxy::pattern_notes::kLedSeqLength) return Led{kDimWhite, false};
        return Led{(state & 2u) ? kGreen : kOff, false};
    }
    if (state & opxy::pattern_notes::kLedCustomSlot) {
        // Seven custom scale save slots: empty dim white, saved dim light
        // blue-green, the selected custom scale light blue-green, an armed
        // save flashing white and an armed delete flashing red.
        if (state & 4u) return Led{kWhite, true};
        if (state & 16u) return Led{kRed, true};
        if (state & opxy::pattern_notes::kLedCustomOff) return Led{kDimWhite, false};
        if (state & 2u) return Led{kLightBlueGreen, false};
        return Led{kDimLightBlueGreen, false};
    }
    if ((state & opxy::pattern_notes::kLedCustomEdit) ==
        opxy::pattern_notes::kLedCustomEdit) {
        if (state & opxy::pattern_notes::kLedCustomOff) return Led{kDimRed, false};
        if (state & 2u) return Led{kGreen, false};
        return Led{kWhite, true};
    }
    if (state & opxy::pattern_notes::kLedArpOption) {
        // Hold and option pads are dark while the arpeggiator is off.
        if (!(state & 16u)) return Led{kOff, false};
        return Led{(state & 2u) ? kPurple : kDimWhite, false};
    }
    if (state & opxy::pattern_notes::kLedArpToggle)
        return Led{(state & 2u) ? kGreen : kPurple, false};
    if (state & opxy::pattern_notes::kLedNewPatternLength) {
        const u32 bars = ((state >> 1) & 7u) + 1u;
        const u8 colour = bars == 1 ? kGreen : bars == 2 ? kLightBlue
                        : bars == 3 ? kPurple : bars == 4 ? kAmber
                        : bars == 5 ? kPink : bars == 6 ? kBrightPink
                        : bars == 7 ? kBrightMagenta : kBrightOrange;
        return Led{colour, false};
    }
    if (state & opxy::pattern_notes::kLedPerformancePercussion)
        return Led{(state & 256u) ? kWhite : kRed, (state & 4u) != 0};
    if (state & opxy::pattern_notes::kLedLongPress) {
        const u32 choice = (state >> 1) & 3u;
        return Led{choice == 0 ? kLightBlue : choice == 1 ? kGreen : kPurple, false};
    }
    if (state & opxy::pattern_notes::kLedSceneOrder)
        return Led{(state & 2u) ? kLightBlue : kPurple, false};
    if (state & opxy::pattern_notes::kLedSceneQuant)
        return Led{(state & 2u) ? kGreen : kDimWhite, false};
    if (state & opxy::pattern_notes::kLedBrain)
        return Led{(state & 2u) ? kGreen : kAmber, false};
    if (state & opxy::pattern_notes::kLedQuant)
        return Led{(state & 2u) ? kGreen : kDimWhite, false};
    if (state & opxy::pattern_notes::kLedScale)
        return Led{(state & 2u) ? kGreen : kLightBlue, false};
    if (state & opxy::pattern_notes::kLedBlackKey)
        return Led{(state & 2u) ? kGreen
                  : (state & opxy::pattern_notes::kLedOutOfScale) ? kDimPurple
                  : kPurple, false};
    if (state & opxy::pattern_notes::kLedWhiteKey)
        return Led{(state & 2u) ? kGreen
                  : (state & opxy::pattern_notes::kLedOutOfScale) ? kDimWhite
                  : kWhite, false};
    if (state & opxy::pattern_notes::kLedPerformanceTape)
        return Led{(state & 256u) ? kWhite : kLightBlue, (state & 4u) != 0};
    if (state & opxy::pattern_notes::kLedPerformanceSendLow)
        return Led{kPurple, false};
    if (state & opxy::pattern_notes::kLedPerformanceSendHigh)
        return Led{kPink, false};
    if (state & (opxy::pattern_notes::kLedPitchBendUp |
                 opxy::pattern_notes::kLedPitchBendDown))
        return Led{kGreen, (state & 4u) != 0};
    // Bit 23 (kLedUndo): the red Undo pad at column 7 row 3. Bright red
    // when stock undo is available, dim red when it is not; pulsing while the
    // long press hold is armed.
    if (state & opxy::pattern_notes::kLedUndo)
        return Led{(state & 2u) ? kRed : kDimRed, (state & 4u) != 0};
    // Bit 6 (kLedClear, legacy alias kLedDrumMute): the dim amber Clear notes
    // and Clear parameters pads, pulsing while their long press hold is armed.
    if (state & opxy::pattern_notes::kLedClear)
        return Led{kDimAmber, (state & 4u) != 0};
    if (state & 16u) return Led{(state & 256u) ? kWhite : kAmber, (state & 4u) != 0};
    // Muted drum pads: bit 5 role on bit 3 base, with held/active flags.
    if (led_role_only(state, 32u, 4u | 256u, 8u)) return Led{kRed, false};
    if (state & 8u) return Led{(state & 256u) ? kWhite : kLightBlue, false};
    if (state & 256u) return Led{recording ? kRed : kGreen, false};
    if (state & 2u) return Led{kLightBlue, false};
    if (state & opxy::pattern_notes::kLedOutOfScale) return Led{kOff, false};
    return Led{kWhite, false};
}

// One pad of the Scene mode grid. Top four rows are song slots: used slots
// show their scene's colour label (purple by default, the same as a used
// scene), the next append slot is dim white while a scene pad is held, the
// playhead slot pulses white, and a queued cue pulses in its colour. Bottom
// four rows are scenes: the label colour overrides green for the used current
// scene and purple for another used scene; unused scenes are off; a queued
// scene pulses in its colour. A Label hold pulses the scene and all its song
// instances in that colour, and a scene or song slot armed for deletion by
// Shift + long press is red and pulsing.
// Scene mode colour labels: 0 keeps the default scene/song colour, 1..7 pick
// from the palette (light blue, green, yellow, amber, pink, bright magenta,
// bright orange).
inline u8 scene_label_colour(u32 state) {
    static const u8 palette[8] = {0, kLightBlue, kGreen, kYellow, kAmber,
                                  kPink, kBrightMagenta, kBrightOrange};
    const u32 index = (state >> opxy::pattern_notes::kLedSceneColourShift) &
                      opxy::pattern_notes::kLedSceneColourMask;
    return palette[index & 7u];
}
// Scene/Song mode pad: an armed delete (scene or song slot) pulses red; song
// slots show the scene's label colour (purple by default), a white pulsing
// playhead, dim white for the next append slot, and pulse in colour while
// queued or while the scene's label is held; scenes show the label colour
// (green current, purple used by default), pulse in colour while queued and
// while the label is held.
inline Led scene_led(u32 state) {
    if (!(state & 1u)) return Led{kOff, false};
    if (state & opxy::pattern_notes::kLedSceneDelete) return Led{kRed, true};
    const u8 label_colour = scene_label_colour(state);
    const bool label_pulse = (state & opxy::pattern_notes::kLedScenePulse) != 0;
    if (state & opxy::pattern_notes::kLedSongSlot) {
        const u8 colour = label_colour ? label_colour : kPurple;
        if (label_pulse) return Led{colour, true};
        if (state & opxy::pattern_notes::kLedSongPlayhead) return Led{kWhite, true};
        if (state & opxy::pattern_notes::kLedSceneQueued) return Led{colour, true};
        if (state & opxy::pattern_notes::kLedSongNext) return Led{kDimWhite, false};
        return Led{colour, false};
    }
    const u8 colour = label_colour ? label_colour
        : ((state & opxy::pattern_notes::kLedSceneCurrent) ? kGreen : kPurple);
    if (label_pulse || (state & opxy::pattern_notes::kLedSceneQueued))
        return Led{colour, true};
    if (state & (opxy::pattern_notes::kLedSceneCurrent | opxy::pattern_notes::kLedSceneUsed))
        return Led{colour, false};
    return Led{kOff, false};
}

// Top row buttons, in Programmer mode: CC numbers. Right column, top down:
// CC 89 opens Performance (tap keeps the page, hold is temporary), CC 79 opens
// the Pattern bottom-row bar view (works in Pattern view and Scene mode) or
// the Keys column 8 pattern launch overlay (tap toggles, hold is temporary),
// CC 69 opens the 64-step sequencer page in Pattern view and Keys mode (tap
// latches, hold is temporary; pink while open) and is the held Scene Label
// modifier in Scene mode (dim white idle, bright pink while held), CC 59 is
// the Mute pad (dim red when no track is muted, pulsing red when any track is
// muted; works in Pattern view and Scene mode; Keys drum page: held/tap-latched
// drum mute modifier, dim red idle, bright red active, pulsing red while any
// drum pad is muted, dark on the instrument isomorphic grid and expanded
// view), CC 49 and CC 39 are FX I (light pink) and FX II (dark purple) sends,
// CC 29 is the amber mixer and CC 19 is the white Shift pad.
// Shift is white in every mode. Send 1, Send 2 and Mixer are dark in Keys
// expanded view, where column 8 has no fader view. The send or
// mixer button that is active (a latched fader page in Pattern view, or the
// column 8 send or volume view in Keys mode) pulses in its colour. In Keys
// mode with a top corner (drum or keys page), the Left and Right arrows show
// the current top-corner page colour (bar length white, arpeggiator purple,
// filter light blue-green, synth yellow). Shift + Left opens the alternative
// right column: in Pattern view a row launcher (Up/Down change the pattern
// page), in Keys mode a track selector (Up/Down change the track page). The
// whole column is dim blue (39), with the selected Keys track light blue (37).
// Right arrow closes the alternative mode.
namespace cc {
const u8 up = 91, down = 92, left = 93, right = 94;
const u8 session = 95, scene = 96, keys = 97, user = 98;
const u8 track_top = 89, track_step = 10, tracks = 8;
}
// The Launchpad Pro MK3 physical button CCs in Programmer mode. The Pro has
// a different layout: top row and logo (CC 90..99), left column (CC 80..10),
// right column (CC 89..19), Track Select (CC 101..108) and Track Controls
// (CC 1..8). The firmware translates these into the same functions as the
// Mini and uses the extra buttons for Mute, Volume, Sends (Send 1), Device
// (Send 2), Setup (User settings), Play, Record and Track Select; the LEDs are
// driven on the physical CCs here. The right-column Send 1, Send 2 and Mixer
// pads are inert and dark on the Pro; the bottom Sends and Device buttons
// replace them.
namespace pro {
const u8 shift = 90, left = 91, right = 92, session = 93, keys = 94,
         chord = 95, custom = 96, sequencer = 97, scene = 98, logo = 99;
const u8 up = 80, down = 70, record = 10, play = 20;
const u8 pattern = 89, steps = 79, view = 69, velocity = 59, send1 = 49,
         send2 = 39, mixer = 29, print = 19;
const u8 setup = 1, mute = 2, volume = 4, sends = 6, device = 7;
const u8 track_select_first = 101, track_select_last = 108;
// Extra Pro controls sent after the grid, top row and right column: Shift,
// Up, Down, Mute, Volume, Sends, Setup, Play, Record, Device and Track Select
// 1..8.
const u32 extra_count = 18;
const u8 extras[extra_count] = {
    shift, up, down, mute, volume, sends, setup, play, record, device,
    101, 102, 103, 104, 105, 106, 107, 108
};
const u32 extra_shift = 0, extra_up = 1, extra_down = 2, extra_mute = 3,
          extra_volume = 4, extra_sends = 5, extra_setup = 6,
          extra_play = 7, extra_record = 8, extra_device = 9,
          extra_track_select = 10;
}

// One right-column button, index 0 (top, CC 89) to 7 (bottom, CC 19).
// any_muted drives the pulsing red Pattern Mute pad; pattern_view_active
// lights the Pattern View pad; keys_launch_active lights the Keys View pad.
// keys_mute_available/keys_mute_active/keys_any_muted drive the Keys drum
// Mute modifier pad (inert on the instrument grid and expanded view).
inline Led track_column_led(u32 index, u32 mode, u32 bars, u32 active_bar,
                            u32 length_hold = 0, bool keys_fader = true,
                            u32 active_fader = opxy::pattern_notes::kSendModeOff,
                            u32 sceneModifiers = 0, bool any_muted = false,
                            bool pattern_view_active = false,
                            bool keys_launch_active = false,
                            bool keysMuteAvailable = false,
                            bool keysMuteActive = false,
                            bool keys_any_muted = false,
                            u32 rightMode = opxy::pattern_notes::kRightModePrimary,
                            u32 rightTrackPage = 0, bool seqPage = false,
                            u32 keysTrack = 0) {
    (void)bars; (void)active_bar; (void)length_hold;
    const auto patterns = opxy::pattern_notes::kModePatterns;
    const auto keys = opxy::pattern_notes::kModeKeys;
    // Scene mode right column matches Pattern view: Performance, View/Mute
    // with their active states, held Label modifier at index 2, Send 1/2 and
    // Mixer faders, and the white Shift pad.
    if (mode == opxy::pattern_notes::kModeScenes) {
        if (index == 7) return Led{kWhite, false};
        if (index == 0) return Led{kDimAmber, false};
        if (index == 1) return Led{pattern_view_active ? kWhite : kDimWhite, false};
        if (index == 2)
            return Led{(sceneModifiers & opxy::pattern_notes::kSceneModifierLabel)
                           ? kBrightPink : kDimWhite, false};
        if (index == 3) return any_muted ? Led{kRed, true} : Led{kDimRed, false};
        if (index == 4)
            return Led{kLightPink, active_fader == opxy::pattern_notes::kSendModeFx1};
        if (index == 5)
            return Led{kDarkPurple, active_fader == opxy::pattern_notes::kSendModeFx2};
        if (index == 6)
            return Led{kAmber, active_fader == opxy::pattern_notes::kSendModeVolume};
        return Led{kOff, false};
    }
    if (mode == opxy::pattern_notes::kModeSettings)
        return index == 7 ? Led{kWhite, false} : Led{kOff, false};
    if (mode == opxy::pattern_notes::kModePerformance) {
        if (index == 0) return Led{kAmber, false};
        return index == 7 ? Led{kWhite, false} : Led{kOff, false};
    }
    if (mode != patterns && mode != keys) return Led{kOff, false};
    if (rightMode != opxy::pattern_notes::kRightModePrimary) {
        if (rightMode == opxy::pattern_notes::kRightModeTracks && mode == keys) {
            // Page 0 (tracks 1..8) is blue, page 1 (tracks 9..16) purple;
            // the selected track is the bright entry.
            const bool selected = keysTrack < 16u &&
                keysTrack / 8u == rightTrackPage &&
                index == keysTrack % 8u;
            if (rightTrackPage != 0)
                return selected ? Led{kPurple, false} : Led{kDimPurple, false};
            return selected ? Led{kLightBlue, false} : Led{kDimBlue, false};
        }
        return Led{kDimBlue, false};
    }
    if (index == 7) return Led{kWhite, false};
    if (index == 0) return Led{kDimAmber, false};
    if (index == 1) {
        if (mode == keys) {
            if (!keys_fader) return Led{kOff, false};
            return Led{keys_launch_active ? kLightBlue : kDimWhite, false};
        }
        return Led{pattern_view_active ? kWhite : kDimWhite, false};
    }
    if (index == 2) return Led{seqPage ? kGreen : kDimGreen, false};
    if (index == 3) {
        if (mode == keys) {
            if (!keys_fader || !keysMuteAvailable) return Led{kOff, false};
            if (keys_any_muted) return Led{kRed, true};
            return keysMuteActive ? Led{kRed, false} : Led{kDimRed, false};
        }
        if (mode != patterns) return Led{kOff, false};
        return any_muted ? Led{kRed, true} : Led{kDimRed, false};
    }
    if (mode == keys && !keys_fader) return Led{kOff, false};
    if (index == 4)
        return Led{kLightPink, active_fader == opxy::pattern_notes::kSendModeFx1};
    if (index == 5)
        return Led{kDarkPurple, active_fader == opxy::pattern_notes::kSendModeFx2};
    if (index == 6)
        return Led{kAmber, active_fader == opxy::pattern_notes::kSendModeVolume};
    return Led{kOff, false};
}

inline u8 top_button_led(u32 number, u32 mode, u32 page, u32 bank,
                         u32 keysCorner = opxy::pattern_notes::kKeysCornerNone,
                         u32 scenePage = 0,
                         u32 rightMode = opxy::pattern_notes::kRightModePrimary,
                         u32 rightTrackPage = 0) {
    const auto patterns = opxy::pattern_notes::kModePatterns;
    if (number == cc::session)
        return mode == patterns ? kGreen
             : mode == opxy::pattern_notes::kModePerformance ? kAmber : kDimWhite;
    if (number == cc::scene) return mode == opxy::pattern_notes::kModeScenes ? kGreen : kDimWhite;
    if (number == cc::keys) return mode == opxy::pattern_notes::kModeKeys ? kGreen : kDimWhite;
    if (number == cc::user) return mode == opxy::pattern_notes::kModeSettings ? kGreen : kDimWhite;
    if (rightMode != opxy::pattern_notes::kRightModePrimary) {
        const u32 arrow_page = mode == opxy::pattern_notes::kModeKeys
            ? rightTrackPage : page;
        if (number == cc::right) return kGreen;
        if (number == cc::up) return arrow_page ? kDimWhite : kGreen;
        if (number == cc::down) return arrow_page ? kGreen : kDimWhite;
        if (number == cc::left) return kOff;
    }
    if (mode == opxy::pattern_notes::kModeKeys) {
        if (keysCorner != opxy::pattern_notes::kKeysCornerNone &&
            (number == cc::left || number == cc::right))
            return keys_corner_colour(keysCorner);
        return kOff;
    }
    if (mode == opxy::pattern_notes::kModeScenes) {
        const u32 last = opxy::pattern_notes::kSceneUiPages - 1u;
        if (number == cc::left) return scenePage ? kGreen : kDimWhite;
        if (number == cc::right) return scenePage < last ? kGreen : kDimWhite;
        return kOff;
    }
    if (mode != patterns) return kOff;
    if (number == cc::up) return page ? kDimWhite : kGreen;
    if (number == cc::down) return page ? kGreen : kDimWhite;
    if (number == cc::left) return bank ? kDimWhite : kGreen;
    if (number == cc::right) return bank ? kGreen : kDimWhite;
    return kOff;
}

// USB-MIDI event packets: 4 bytes each, packet header first. The header holds
// the cable in the high nibble and the CIN in the low nibble. Each SysEx message
// goes as three packets, as the pad took them on the device.
inline void led_packet(u8* out, u8 note, Led led) {
    out[0] = 0x09;
    out[1] = static_cast<u8>(led.pulse ? 0x92 : 0x90);
    out[2] = note;
    out[3] = led.value;
}
inline void cc_led_packet(u8* out, u8 controller, u8 value, bool pulse = false) {
    out[0] = 0x0b;
    out[1] = pulse ? 0xb2 : 0xb0;
    out[2] = controller;
    out[3] = value;
}

// Programmer mode. Mini MK3: F0 00 20 29 02 0D 00 7F F7, then brightness 40
// (0x28): F0 00 20 29 02 0D 08 28 F7, as 24 bytes of packets. Pro MK3:
// F0 00 20 29 02 0E 0E 01 F7, as 12 bytes of packets (the Programmer's
// Reference has no brightness SysEx for the Pro).
inline u32 mode_packets(u8* out, bool pro = false) {
    if (pro) {
        static const u8 mode[12] = {0x04, 0xf0, 0x00, 0x20,
                                    0x04, 0x29, 0x02, 0x0e,
                                    0x07, 0x0e, 0x01, 0xf7};
        for (u32 i = 0; i < 12; ++i) out[i] = mode[i];
        return 12;
    }
    static const u8 mode[12] = {0x04, 0xf0, 0x00, 0x20, 0x04, 0x29, 0x02, 0x0d,
                                0x07, 0x00, 0x7f, 0xf7};
    static const u8 brightness[12] = {0x04, 0xf0, 0x00, 0x20, 0x04, 0x29, 0x02, 0x0d,
                                      0x07, 0x08, 0x28, 0xf7};
    for (u32 i = 0; i < 12; ++i) {
        out[i] = mode[i];
        out[12 + i] = brightness[i];
    }
    return 24;
}

}}}
