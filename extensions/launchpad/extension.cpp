#include <opxy/extension/Extension.hpp>
#include <opxy/extension/PatternNotes.hpp>
#include <opxy/extension/UsbHost.hpp>
#include "launchpad.hpp"

// Launchpad session mode for the OP-XY: the XY hosts the pad and lights it in
// Programmer mode. A pad press arrives at the XY as a MIDI note; the
// pattern_notes build capability turns each grid note into a pattern launch,
// select, create, delete, mute, volume, send or length change, or a scene
// select/save, in Pattern view, maps it to a note on the selected track in Keys
// mode and triggers one of the 24 punch-in effects in Performance mode. The
// right-column Performance pad (CC 89) opens Performance (tap keeps it, hold
// is temporary); the right-column View pad (CC 79) opens the Pattern bar view
// or Keys pattern launch overlay; the right-column 64-step pad (CC 69) opens
// the 64-step sequencer page in Pattern view and Keys mode (tap latches, hold
// is temporary; it replaces the whole grid and the Up/Down arrows switch
// bars 1..4 and 5..8); the right-column Mute pad (CC 59) opens the Pattern
// bottom-row mute pads in Pattern view, and on the Keys drum page is a held
// or tap-latched modifier that mutes drum pads (inert on the instrument
// isomorphic grid). Shift + Left opens the alternative right-column mode: a
// row launcher in Pattern view (each right-column pad launches that grid row's
// pattern on the eight tracks of the current bank) or a Keys track selector
// (each right-column pad selects a track, Up/Down or a second Shift+Left pick
// tracks 1..8 or 9..16). The column is dim blue with the selected track light
// blue on page 1..8 and dim purple with the selected track purple on page
// 9..16; Right arrow closes the alternative mode. Session (CC 95) selects Pattern
// view, Drums/Scene (CC 96) selects Scene mode, Keys (CC 97) selects Keys mode,
// and User (CC 98) selects pad settings; Shift + long press on a used scene or
// custom scale slot flashes red and a second press deletes it, and Shift +
// long press on an existing pattern pad flashes it red and a second press
// deletes it. The arrows switch pattern pages and track banks in Pattern view,
// or octaves and top-corner pages in Keys mode (Shift + Right cycles column 8
// forward). This extension only sends LED changes and reads the page, bank,
// mode, pad state and grid state for the LEDs.

namespace opxy { namespace extensions { namespace launchpad {
namespace {

const u32 kOutLength = 64, kTimeoutMs = 50;

usb::Services services;
usb::Device device;
volatile bool attached;
u8 init_step;
bool ready;
bool is_pro;

bool have_view, view_playing;
Grid build_grid();

u16 sent_pads[kPads];
u16 sent_buttons[8];
u16 sent_tracks[8];
u16 sent_extra[pro::extra_count];
bool sent_valid;

alignas(32) u8 outgoing[kOutLength];

u16 code(Led led) { return static_cast<u16>(led.value) | (led.pulse ? 0x100u : 0u); }
u8 track_cc(u32 index) { return static_cast<u8>(cc::track_top - index * cc::track_step); }

void flush(u32 length) {
    if (length) services.transfer(device, kOutEndpoint, kBulk, outgoing, static_cast<u16>(length), kTimeoutMs);
}
void put_pad(u32 index, Led led, u32& length, u32& messages) {
    const u16 value = code(led);
    if (sent_pads[index] == value) return;
    sent_pads[index] = value;
    led_packet(outgoing + length, pad_note(index / 8, index % 8), led);
    length += 4;
    ++messages;
}
void put_cc(u16& slot, u8 number, Led led, u32& length, u32& messages) {
    const u16 value = code(led);
    if (slot == value) return;
    slot = value;
    cc_led_packet(outgoing + length, number, led.value, led.pulse);
    length += 4;
    ++messages;
}
void put_extra(u32 index, Led led, u32& length, u32& messages) {
    if (index < pro::extra_count)
        put_cc(sent_extra[index], pro::extras[index], led, length, messages);
}

void reset() {
    sent_valid = false;
}

// One OUT transfer at most: up to 16 four-byte packets, pads first then the
// top row. A pad or button is sent only when its state differs from the last.
void send_leds() {
    if (!have_view) return;
    if (!sent_valid) {
        for (u32 i = 0; i < kPads; ++i) sent_pads[i] = 0xffff;
        for (u32 i = 0; i < 8; ++i) sent_buttons[i] = 0xffff;
        for (u32 i = 0; i < 8; ++i) sent_tracks[i] = 0xffff;
        for (u32 i = 0; i < pro::extra_count; ++i) sent_extra[i] = 0xffff;
        sent_valid = true;
    }
    const u32 mode = opxy::pattern_notes::mode();
    if (!opxy::pattern_notes::enabled() && mode != opxy::pattern_notes::kModeSettings) {
        // LAUNCXY off: blank every pad, top button and track light once.
        u32 length = 0, messages = 0;
        for (u32 i = 0; i < kPads && messages < 16; ++i)
            put_pad(i, Led{kOff, false}, length, messages);
        for (u32 i = 0; i < 8 && messages < 16; ++i) {
            const u8 number = static_cast<u8>(91 + i);
            const u8 value = !is_pro && number == cc::user ? kDimWhite : kOff;
            put_cc(sent_buttons[i], number, Led{value, false}, length, messages);
        }
        for (u32 i = 0; i < cc::tracks && messages < 16; ++i)
            put_cc(sent_tracks[i], track_cc(i), Led{kOff, false}, length, messages);
        if (is_pro) {
            // Setup (CC 1) stays dim white so User settings can turn LAUNCXY
            // back on.
            for (u32 i = 0; i < pro::extra_count && messages < 16; ++i) {
                const Led led = i == pro::extra_setup ? Led{kDimWhite, false}
                                                      : Led{kOff, false};
                put_extra(i, led, length, messages);
            }
        }
        flush(length);
        return;
    }
    const u32 page = opxy::pattern_notes::page() < 2 ? opxy::pattern_notes::page() : 0;
    const u32 bank = opxy::pattern_notes::trackBank() < 2 ? opxy::pattern_notes::trackBank() : 0;
    const bool patterns = mode == opxy::pattern_notes::kModePatterns;
    const bool keys = mode == opxy::pattern_notes::kModeKeys;
    const bool scenes = mode == opxy::pattern_notes::kModeScenes;
    const bool settings = mode == opxy::pattern_notes::kModeSettings;
    const bool performance = mode == opxy::pattern_notes::kModePerformance;
    const u32 delete_hold = patterns ? opxy::pattern_notes::patternDeleteHold() : 0;
    const u32 sendMode = opxy::pattern_notes::sendMode();
    u32 fader_levels[8] = {};
    if (sendMode) {
        for (u32 column = 0; column < 8; ++column)
            fader_levels[column] = opxy::pattern_notes::sendFader(bank * 8 + column);
    }
    const u8 fader_colour =
        sendMode == opxy::pattern_notes::kSendModeFx1 ? kLightPink
      : sendMode == opxy::pattern_notes::kSendModeFx2 ? kDarkPurple
      : kLightBlue;
    u32 length = 0, messages = 0;
    const Grid grid = (patterns || scenes || keys) ? build_grid() : Grid{};
    const bool playing = view_playing;
    // Pattern view highlights the XY's selected track. Keys mode follows that
    // same active track.
    const u32 track = opxy::pattern_notes::selectedTrack();
    const u32 keysTrack = opxy::pattern_notes::keysTrack();
    const u32 keysColumn8 = keys ? opxy::pattern_notes::keysColumn8()
                                  : opxy::pattern_notes::kKeysColumn8None;
    const u32 keysCorner = keys ? opxy::pattern_notes::keysCorner()
                                 : opxy::pattern_notes::kKeysCornerNone;
    const u32 scenePage = scenes ? opxy::pattern_notes::scenePage() : 0;
    const u32 sceneModifiers = scenes ? opxy::pattern_notes::sceneModifiers() : 0;
    const u32 rightMode = (patterns || keys)
        ? opxy::pattern_notes::rightMode() : opxy::pattern_notes::kRightModePrimary;
    const u32 rightTrackPage = (keys && rightMode == opxy::pattern_notes::kRightModeTracks)
        ? opxy::pattern_notes::rightTrackPage() : 0;
    const bool seqPage = (patterns || keys) &&
        opxy::pattern_notes::seqPage() != 0;
    const u32 keys_fader = keys &&
        (keysColumn8 == opxy::pattern_notes::kKeysColumn8Velocity ||
         keysColumn8 == opxy::pattern_notes::kKeysColumn8Volume ||
         keysColumn8 == opxy::pattern_notes::kKeysColumn8Send1 ||
         keysColumn8 == opxy::pattern_notes::kKeysColumn8Send2)
        ? opxy::pattern_notes::keysColumn8Fader()
        : opxy::pattern_notes::kKeysColumn8None;
    const bool recording = opxy::pattern_notes::keysRecording() != 0;
    const bool keysRecording = keys && recording;
    const bool create_shift = opxy::pattern_notes::patternCreateShift() != 0;
    const bool patternBarView =
        (patterns || scenes) && opxy::pattern_notes::patternBarView() != 0;
    const bool patternMuteView =
        (patterns || scenes) && opxy::pattern_notes::patternMuteView() != 0;
    const bool keys_launch =
        keys && opxy::pattern_notes::keysPatternLaunch() != 0;
    bool any_muted = false;
    for (u32 i = 0; i < 16; ++i)
        if (grid.muted[i]) any_muted = true;
    u32 keyStates[kPads];
    if (keys || settings || scenes || performance || seqPage)
        opxy::pattern_notes::keyStates(keyStates);
    const bool keysMuteAvailable =
        keys && opxy::pattern_notes::keysMuteAvailable() != 0;
    bool keys_any_muted = false;
    if (keys) {
        for (u32 i = 0; i < kPads; ++i) {
            if ((keyStates[i] & 8u) && (keyStates[i] & 32u) &&
                (keyStates[i] & opxy::pattern_notes::kLedTapeMix) == 0)
                keys_any_muted = true;
        }
    }
    const bool keysMuteActive =
        keys && opxy::pattern_notes::keysMute() != 0;
    u32 active_bars = 0, active_bar = 0;
    if (patterns || scenes) {
        const u32 active = opxy::pattern_notes::activePattern();
        if (active) {
            const u32 active_id = active - 1u;
            const u32 active_track = active_id / 16u;
            const u32 active_index = active_id % 16u;
            active_bars = opxy::pattern_notes::patternBars(active_track, active_index);
            if (active_bars && playing && grid.current[active_track] == active_index)
                active_bar = opxy::pattern_notes::patternPlayingBar(active_track);
        }
    } else if (keys) {
        const u32 active_index = grid.current[keysTrack];
        active_bars = opxy::pattern_notes::patternBars(keysTrack, active_index);
        if (active_bars && playing)
            active_bar = opxy::pattern_notes::patternPlayingBar(keysTrack);
    }
    for (u32 row = 0; row < 8 && messages < 16; ++row) {
        for (u32 column = 0; column < 8 && messages < 16; ++column) {
            const u32 index = row * 8 + column;
            Led led{kOff, false};
            const bool snapshot_top = keys &&
                keysCorner == opxy::pattern_notes::kKeysCornerSnapshot && row < 2;
            if (seqPage) {
                led = key_led(keyStates[(7 - row) * 8 + column], keysRecording);
            } else if (keys && keys_launch && column == 7) {
                const u32 first = opxy::pattern_notes::keysPatternLaunchPage() ? 8u : 0u;
                led = pad_led(grid, keysTrack, first + row, playing, false, create_shift);
            } else if (keys && column == 7 &&
                (keysColumn8 == opxy::pattern_notes::kKeysColumn8Velocity ||
                 keysColumn8 == opxy::pattern_notes::kKeysColumn8Volume ||
                 keysColumn8 == opxy::pattern_notes::kKeysColumn8Send1 ||
                 keysColumn8 == opxy::pattern_notes::kKeysColumn8Send2)) {
                const u32 level = 7u - row;
                const u8 colour =
                    keysColumn8 == opxy::pattern_notes::kKeysColumn8Velocity
                        ? kLightBlueGreen
                    : keysColumn8 == opxy::pattern_notes::kKeysColumn8Send1
                        ? kLightPink
                    : keysColumn8 == opxy::pattern_notes::kKeysColumn8Send2
                        ? kDarkPurple : kLightBlue;
                led = send_fader_led(level, keys_fader, colour);
            } else if (snapshot_top && column == 7) {
                led = key_led(keyStates[(7 - row) * 8 + column], keysRecording);
            } else if (keys || settings || performance) {
                led = key_led(keyStates[(7 - row) * 8 + column], keysRecording);
            } else if (sendMode) {
                const u32 level = 7u - row;
                led = send_fader_led(level, fader_levels[column], fader_colour);
            } else if (scenes) {
                if (patternBarView && row == 7) {
                    const u32 bar = column + 1u;
                    if (active_bars && bar <= active_bars)
                        led = active_bar == bar ? Led{kGreen, true} : Led{kWhite, false};
                } else if (patternMuteView && !is_pro && row == 7) {
                    led = mute_pad_led(grid.muted[bank * 8 + column] != 0);
                } else {
                    led = scene_led(keyStates[(7 - row) * 8 + column]);
                }
            } else {
                const u32 grid_track = bank * 8 + column;
                if (patternBarView && row == 7) {
                    const u32 bar = column + 1u;
                    if (active_bars && bar <= active_bars)
                        led = active_bar == bar ? Led{kGreen, true} : Led{kWhite, false};
                } else if (patternMuteView && !is_pro && row == 7) {
                    led = mute_pad_led(grid.muted[grid_track] != 0);
                } else {
                    const u32 pattern = page * 8 + row;
                    if (delete_hold && delete_hold == grid_track * 16u + pattern + 1u)
                        led = Led{kRed, true};
                    else
                        led = pad_led(grid, grid_track, pattern, playing,
                                      track == grid_track, create_shift);
                }
            }
            put_pad(index, led, length, messages);
        }
    }
    for (u32 i = 0; i < 8 && messages < 16; ++i) {
        const u8 number = static_cast<u8>(91 + i);
        u8 value = kOff;
        if (is_pro) {
            // Pro top row: Left, Right, Session, Note/Keys, Chord, Custom
            // (Performance page), Sequencer, Projects. Chord is unused for now.
            switch (i) {
                case 0: value = top_button_led(cc::left, mode, page, bank, keysCorner, scenePage, rightMode, rightTrackPage); break;
                case 1: value = top_button_led(cc::right, mode, page, bank, keysCorner, scenePage, rightMode, rightTrackPage); break;
                case 2: value = top_button_led(cc::session, mode, page, bank, keysCorner, scenePage, rightMode, rightTrackPage); break;
                case 3: value = top_button_led(cc::keys, mode, page, bank, keysCorner, scenePage, rightMode, rightTrackPage); break;
                case 4: value = kOff; break;
                case 5: value = performance ? kAmber : kDimWhite; break;
                case 6: value = seqPage ? kGreen : ((patterns || keys) ? kDimGreen : kOff); break;
                case 7: value = top_button_led(cc::scene, mode, page, bank, keysCorner, scenePage, rightMode, rightTrackPage); break;
            }
        } else {
            value = top_button_led(number, mode, page, bank, keysCorner, scenePage,
                                   rightMode, rightTrackPage);
        }
        put_cc(sent_buttons[i], number, Led{value, false}, length, messages);
    }
    // The send or mixer button pulses while its fader is active: a latched or
    // held fader page in Pattern view, or the column 8 send/volume view in
    // Keys mode.
    u32 active_fader = opxy::pattern_notes::kSendModeOff;
    if (patterns || scenes) {
        active_fader = sendMode;
    } else if (keys) {
        if (keysColumn8 == opxy::pattern_notes::kKeysColumn8Send1)
            active_fader = opxy::pattern_notes::kSendModeFx1;
        else if (keysColumn8 == opxy::pattern_notes::kKeysColumn8Send2)
            active_fader = opxy::pattern_notes::kSendModeFx2;
        else if (keysColumn8 == opxy::pattern_notes::kKeysColumn8Volume)
            active_fader = opxy::pattern_notes::kSendModeVolume;
    }
    const u32 length_hold = opxy::pattern_notes::patternLengthHold();
    const bool keys_fader_active =
        keysColumn8 != opxy::pattern_notes::kKeysColumn8None;
    if (!is_pro) {
        for (u32 i = 0; i < cc::tracks && messages < 16; ++i) {
            const Led led = track_column_led(i, mode, active_bars, active_bar,
                                             length_hold, keys_fader_active,
                                             active_fader, sceneModifiers,
                                             any_muted, patternBarView, keys_launch,
                                             keysMuteAvailable, keysMuteActive,
                                             keys_any_muted, rightMode, rightTrackPage,
                                             seqPage, keysTrack);
            put_cc(sent_tracks[i], track_cc(i), led, length, messages);
        }
    } else {
        // Pro right column, top to bottom: Pattern (Performance), Pat Set
        // (Steps / 64-step page), View, Vel (Scene Label or Keys velocity
        // view), Prob (Send 1), Mutate (Send 2), Micro (Mixer), Print (unused).
        for (u32 i = 0; i < cc::tracks && messages < 16; ++i) {
            Led led{kOff, false};
            if (rightMode != opxy::pattern_notes::kRightModePrimary) {
                led = track_column_led(i, mode, active_bars, active_bar,
                                       length_hold, keys_fader_active, active_fader,
                                       sceneModifiers, any_muted, patternBarView,
                                       keys_launch, keysMuteAvailable, keysMuteActive,
                                       keys_any_muted, rightMode, rightTrackPage,
                                       seqPage, keysTrack);
            } else {
                switch (i) {
                    case 0: // CC 89 Pattern: Performance
                        led = track_column_led(0, mode, active_bars, active_bar,
                                               length_hold, keys_fader_active, active_fader,
                                               sceneModifiers, any_muted, patternBarView,
                                               keys_launch, keysMuteAvailable, keysMuteActive,
                                               keys_any_muted, rightMode, rightTrackPage,
                                               seqPage, keysTrack);
                        break;
                    case 1: // CC 79 Steps: 64-step page
                        led = (patterns || keys)
                            ? Led{seqPage ? kGreen : kDimGreen, false}
                            : Led{kOff, false};
                        break;
                    case 2: // CC 69 Pat Set: View
                        led = track_column_led(1, mode, active_bars, active_bar,
                                               length_hold, keys_fader_active, active_fader,
                                               sceneModifiers, any_muted, patternBarView,
                                               keys_launch, keysMuteAvailable, keysMuteActive,
                                               keys_any_muted, rightMode, rightTrackPage,
                                               seqPage, keysTrack);
                        break;
                    case 3: // CC 59 Vel: Scene Label or Keys velocity view
                        if (scenes) {
                            led = track_column_led(2, mode, active_bars, active_bar,
                                                   length_hold, keys_fader_active, active_fader,
                                                   sceneModifiers, any_muted, patternBarView,
                                                   keys_launch, keysMuteAvailable, keysMuteActive,
                                                   keys_any_muted, rightMode, rightTrackPage,
                                                   seqPage, keysTrack);
                        } else if (keys && keys_fader_active) {
                            led = Led{keysColumn8 == opxy::pattern_notes::kKeysColumn8Velocity
                                          ? kLightBlueGreen : kDimWhite, false};
                        }
                        break;
                    case 4: // CC 49 Send 1: removed from the Pro right column
                    case 5: // CC 39 Send 2: removed from the Pro right column
                    case 6: // CC 29 Mixer: removed from the Pro right column
                        led = Led{kOff, false};
                        break;
                    default: // CC 19 Print unused
                        break;
                }
            }
            put_cc(sent_tracks[i], track_cc(i), led, length, messages);
        }
        // Extra Pro buttons: Shift, Up, Down, Mute, Volume, Sends (Send 1),
        // Setup (User settings), Play, Record, Device (Send 2) and the eight
        // Track Select buttons.
        if (messages < 16) put_extra(pro::extra_shift, Led{kWhite, false}, length, messages);
        if (messages < 16)
            put_extra(pro::extra_up, Led{top_button_led(cc::up, mode, page, bank, keysCorner,
                                                        scenePage, rightMode, rightTrackPage),
                                         false}, length, messages);
        if (messages < 16)
            put_extra(pro::extra_down, Led{top_button_led(cc::down, mode, page, bank, keysCorner,
                                                          scenePage, rightMode, rightTrackPage),
                                           false}, length, messages);
        Led mute_led{kOff, false};
        if (patterns || scenes) {
            if (any_muted) mute_led = Led{kRed, true};
            else if (patternMuteView) mute_led = Led{kRed, false};
            else mute_led = Led{kDimRed, false};
        } else if (keys && keysMuteAvailable) {
            if (keys_any_muted) mute_led = Led{kRed, true};
            else mute_led = keysMuteActive ? Led{kRed, false} : Led{kDimRed, false};
        }
        if (messages < 16) put_extra(pro::extra_mute, mute_led, length, messages);
        const bool fader_available =
            patterns || scenes || (keys && keys_fader_active);
        Led volume_led{kOff, false};
        if (fader_available)
            volume_led = Led{kAmber, active_fader == opxy::pattern_notes::kSendModeVolume};
        if (messages < 16) put_extra(pro::extra_volume, volume_led, length, messages);
        Led sends_led{kOff, false};
        if (fader_available)
            sends_led = active_fader == opxy::pattern_notes::kSendModeFx1
                ? Led{kLightPink, true} : Led{kDimWhite, false};
        if (messages < 16) put_extra(pro::extra_sends, sends_led, length, messages);
        if (messages < 16)
            put_extra(pro::extra_setup, Led{settings ? kGreen : kDimWhite, false},
                      length, messages);
        if (messages < 16)
            put_extra(pro::extra_play, Led{playing ? kGreen : kDimWhite, false},
                      length, messages);
        if (messages < 16)
            put_extra(pro::extra_record, Led{recording ? kRed : kDimRed, false},
                      length, messages);
        Led device_led{kOff, false};
        if (fader_available)
            device_led = active_fader == opxy::pattern_notes::kSendModeFx2
                ? Led{kDarkPurple, true} : Led{kDimWhite, false};
        if (messages < 16)
            put_extra(pro::extra_device, device_led, length, messages);
        for (u32 j = 0; j < 8 && messages < 16; ++j) {
            Led select_led{kOff, false};
            if ((patterns || scenes) && patternMuteView) {
                const u32 track_index = bank * 8u + j;
                select_led = mute_pad_led(track_index < 16 &&
                                          grid.muted[track_index] != 0);
            } else if (keys) {
                if (rightMode == opxy::pattern_notes::kRightModeTracks &&
                    rightTrackPage != 0) {
                    select_led = (keysTrack < 16 && keysTrack / 8u == 1 &&
                                  keysTrack % 8u == j)
                        ? Led{kPurple, false} : Led{kDimPurple, false};
                } else {
                    select_led = (keysTrack < 16 && keysTrack % 8u == j)
                        ? Led{kLightBlue, false} : Led{kDimBlue, false};
                }
            }
            put_extra(pro::extra_track_select + j, select_led, length, messages);
        }
    }
    flush(length);
}

// Two updates: open the MIDI interface, then send Programmer mode and brightness.
void init() {
    if (init_step == 0) {
        reset();
        opxy::pattern_notes::setLaunchpadPro(is_pro ? 1u : 0u);
        opxy::pattern_notes::setPage(0);
        opxy::pattern_notes::setTrackBank(0);
        opxy::pattern_notes::setMode(opxy::pattern_notes::kModePatterns);
        if (services.set_interface) services.set_interface(device, kMidiInterface, 0);
        init_step = 1;
        return;
    }
    if (init_step == 1) {
        const u32 length = mode_packets(outgoing, is_pro);
        services.transfer(device, kOutEndpoint, kBulk, outgoing, static_cast<u16>(length), kTimeoutMs);
        init_step = 2;
        ready = true;
    }
}

void context(const Context& c) {
    view_playing = c.playing;
    have_view = true;
}

// Fill the LED grid from the pattern_notes state queries (the SDK Context no
// longer carries the current scene grid).
Grid build_grid() {
    Grid grid = {};
    for (u32 t = 0; t < 16; ++t) {
        const u32 current = opxy::pattern_notes::currentPattern(t);
        grid.current[t] = current < 16 ? static_cast<u8>(current) : 0xff;
        grid.muted[t] = opxy::pattern_notes::trackMuted(t) ? 1 : 0;
        const u32 counted = opxy::pattern_notes::patternCount(t);
        const u32 count = counted < 16 ? counted : 16;
        grid.counts[t] = static_cast<u8>(count);
        grid.queued[t] = static_cast<u8>(opxy::pattern_notes::patternQueued(t));
        for (u32 p = 0; p < count; ++p)
            grid.notes[t][p] = opxy::pattern_notes::patternHasNotes(t, p) ? 1 : 0;
    }
    return grid;
}

void motion(const Motion& sample, const InputMonitor&, const MotionActions&) {
    opxy::pattern_notes::settingsPoll(static_cast<u32>(sample.time));
    if (!attached) return;
    if (!ready) { init(); return; }
    if (!have_view) return;
    send_leds();
}

u32 probe(const usb::Services& offered, const usb::Device& d, u32 interface) {
    if (interface != 0 && interface != kMidiInterface) return 0;
    services = offered;
    device = d;
    is_pro = product_is_pro(d.product_id);
    attached = true;
    return 1;
}

void remove(const usb::Services&, const usb::Device&, u32) {
    opxy::pattern_notes::reset();
    attached = false;
    ready = false;
    init_step = 0;
    have_view = false;
}

const usb::Match matches[] = {
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, kProduct, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0123, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0124, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0125, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0126, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0127, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0128, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0129, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x012a, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x012b, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x012c, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x012d, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x012e, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x012f, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0130, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0131, 0, 0, 0, 0, 0, 0},
    {static_cast<u16>(usb::match::vendor | usb::match::product), kVendor, 0x0132, 0, 0, 0, 0, 0, 0},
    {0, 0, 0, 0, 0, 0, 0, 0, 0}
};
const usb::Driver driver = {"launchpad", matches, probe, remove};

void host_ready(const usb::Registry& registry) {
    registry.add(driver);
}

}
extern constexpr Hooks hooks = Hooks().with_context(context).with_usb_host_ready(host_ready);
extern constexpr MotionHooks motion_hooks = {motion, nullptr};
}}}
