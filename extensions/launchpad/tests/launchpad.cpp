// Launchpad session mode end to end: the driver's probe, the mode handshake and
// LED changes on both pattern pages, with a fake USB device standing in for the
// pad. Pad presses, mute toggles, arrow page changes and User settings mode are
// handled by the pattern_notes firmware capability; the extension only writes
// LEDs and never reads the IN endpoint.
#include "extension.cpp"
#include <cstdio>
#include <cstring>

#define CHECK(value) do { if (!(value)) { std::fprintf(stderr, "FAIL %d\n", __LINE__); return __LINE__; } } while (false)
using namespace opxy;
using namespace opxy::extensions;
using namespace opxy::extensions::launchpad;

// The pattern_notes capability's page, mode, Keys state and settings hooks,
// stood in for by the host test.
static u32 fake_page, fake_bank, fake_mode, fake_track, fake_keys_track;
static bool fake_enabled = true;
static bool fake_keys_recording, fake_keys_mute, fake_keys_mute_available;
static u32 fake_key_state[8][8];
static u32 fake_active_pattern, fake_playing_bar, fake_send_mode;
static u32 fake_keys_corner = opxy::pattern_notes::kKeysCornerNone;
static u32 fake_scene_page;
static u32 fake_scene_modifiers;
static u32 fake_keys_column8 = opxy::pattern_notes::kKeysColumn8None,
           fake_keys_fader = opxy::pattern_notes::kKeysColumn8None;
static bool fake_create_shift;
static bool fake_pattern_bar_view, fake_pattern_mute_view, fake_keys_launch;
static bool fake_keys_launch_page;
static u32 fake_right_mode = opxy::pattern_notes::kRightModePrimary;
static u32 fake_right_track_page;
static bool fake_seq_page;
static u32 fake_length_hold;
static u32 fake_send_fader[16];
static u32 fake_bars[16][16];
static Grid fake_grid;
static bool fake_playing;
static bool settings_poll_called, fake_reset_called;
static u32 fake_poll_us, fake_delete_hold, fake_launchpad_pro;
namespace opxy { namespace pattern_notes {
u32 enabled() { return fake_enabled ? 1u : 0u; }
u32 page() { return fake_page; }
void setPage(u32 value) { if (value < 2) fake_page = value; }
u32 trackBank() { return fake_bank; }
void setTrackBank(u32 value) { if (value < 2) fake_bank = value; }
u32 mode() { return fake_mode; }
void setMode(u32 value) { if (value < 5) fake_mode = value; }
void setLaunchpadPro(u32 value) { fake_launchpad_pro = value ? 1u : 0u; }
u32 selectedTrack() { return fake_track; }
u32 keysTrack() { return fake_keys_track; }
u32 keysRecording() { return fake_keys_recording ? 1u : 0u; }
u32 keysMute() { return fake_keys_mute ? 1u : 0u; }
u32 keysMuteAvailable() { return fake_keys_mute_available ? 1u : 0u; }
u32 activePattern() { return fake_active_pattern; }
u32 heldPattern() { return fake_active_pattern; }
u32 patternDeleteHold() { return fake_delete_hold; }
u32 patternLengthHold() { return fake_length_hold; }
u32 sendMode() { return fake_send_mode; }
u32 sendFader(u32 track) { return track < 16 ? fake_send_fader[track] : 0xffffffffu; }
u32 patternBars(u32 track, u32 pattern) {
    return track < 16 && pattern < 16 ? fake_bars[track][pattern] : 0;
}
u32 patternPlayingBar(u32 track) { (void)track; return fake_playing_bar; }
u32 currentPattern(u32 track) { return track < 16 ? fake_grid.current[track] : 0xffffffffu; }
u32 trackMuted(u32 track) { return track < 16 ? (fake_grid.muted[track] ? 1u : 0u) : 0u; }
u32 patternCount(u32 track) { return track < 16 ? fake_grid.counts[track] : 0u; }
u32 patternHasNotes(u32 track, u32 pattern) {
    return track < 16 && pattern < 16 ? fake_grid.notes[track][pattern] : 0u;
}
u32 patternQueued(u32 track) { return track < 16 ? fake_grid.queued[track] : 0u; }
u32 keysCorner() { return fake_keys_corner; }
u32 scenePage() { return fake_scene_page; }
u32 sceneModifiers() { return fake_scene_modifiers; }
u32 keysColumn8() { return fake_keys_column8; }
u32 keysColumn8Fader() { return fake_keys_fader; }
u32 patternCreateShift() { return fake_create_shift ? 1u : 0u; }
u32 patternBarView() { return fake_pattern_bar_view ? 1u : 0u; }
u32 patternMuteView() { return fake_pattern_mute_view ? 1u : 0u; }
u32 keysPatternLaunch() { return fake_keys_launch ? 1u : 0u; }
u32 keysPatternLaunchPage() { return fake_keys_launch_page ? 1u : 0u; }
u32 rightMode() { return fake_right_mode; }
u32 rightTrackPage() { return fake_right_track_page; }
u32 seqPage() { return fake_seq_page ? 1u : 0u; }
u32 keyState(u32 column, u32 rowUp) { return fake_key_state[column][rowUp]; }
void keyStates(u32* states) {
    for (u32 rowUp = 0; rowUp < 8; ++rowUp)
        for (u32 column = 0; column < 8; ++column)
            states[rowUp * 8 + column] = fake_key_state[column][rowUp];
}
void settingsPoll(u32 nowUs) { settings_poll_called = true; fake_poll_us = nowUs; }
void reset() { fake_reset_called = true; }
}}

namespace {
const u32 kMessages = 512;
u8 sent[kMessages][4];
u32 sent_count;
u32 out_transfers, in_transfers, interfaces;
u8 mode_bytes[24];
u32 mode_length;
bool got_mode;
u32 fake_time_us;

const usb::Driver* registered;
bool add_driver(const usb::Driver& d) { registered = &d; return true; }
const usb::Registry registry = {add_driver};

void fake_log(const char*) {}
i32 fake_control(const usb::Device&, u8, u8, u16, u16, void*, u16) { return 0; }
i32 fake_set_interface(const usb::Device&, u8 interface, u8 alternate) {
    if (interface == kMidiInterface && alternate == 0) ++interfaces;
    return 0;
}
i32 fake_transfer(const usb::Device&, u8 endpoint, u8 type, void* data, u16 length, u32) {
    if (type != kBulk) return -1;
    if (endpoint == kInEndpoint) {
        ++in_transfers;
        return -14;
    }
    if (endpoint != kOutEndpoint) return -1;
    ++out_transfers;
    const u8* bytes = static_cast<const u8*>(data);
    if ((length == 24 || length == 12) && !got_mode) {
        std::memcpy(mode_bytes, bytes, length);
        mode_length = length;
        got_mode = true;
        return length;
    }
    for (u32 i = 0; i + 4 <= length; i += 4) {
        if (sent_count >= kMessages) return -1;
        std::memcpy(sent[sent_count], bytes + i, 4);
        ++sent_count;
    }
    return static_cast<i32>(length);
}
const usb::Services fake_services = {fake_log, fake_control, fake_set_interface, fake_transfer};

bool has_message(u8 a, u8 b, u8 c, u8 d) {
    for (u32 i = 0; i < sent_count; ++i)
        if (sent[i][0] == a && sent[i][1] == b && sent[i][2] == c && sent[i][3] == d) return true;
    return false;
}
void tick() {
    fake_time_us += 1000;
    const Motion sample = {0, 0, 0, fake_time_us, false};
    const InputMonitor monitor = {false, false, false};
    const MotionActions actions = {nullptr};
    motion_hooks.motion(sample, monitor, actions);
}
void pump(u32 count = 8) { for (u32 i = 0; i < count; ++i) tick(); }
void push_context() { Context c = {}; c.playing = fake_playing; hooks.context(c); }
// Clear the extension's LED cache so the next pumps resend the full frame.
void resend() { sent_count = 0; reset(); pump(16); }
void clear_key_states() { std::memset(fake_key_state, 0, sizeof fake_key_state); }
void set_scene_states() {
    clear_key_states();
    fake_key_state[0][0] = 1 | opxy::pattern_notes::kLedSceneUsed |
                           opxy::pattern_notes::kLedSceneCurrent;
    fake_key_state[1][0] = 1 | opxy::pattern_notes::kLedSceneUsed;
}
}

// Current behaviour tests for the revised Session/Keys UI.
int main() {
    CHECK(hooks.context && !hooks.queued_control && hooks.usb_host_ready && motion_hooks.motion);
    hooks.usb_host_ready(registry);
    CHECK(registered && std::strcmp(registered->name, "launchpad") == 0);
    CHECK((registered->matches[0].flags) == (usb::match::vendor | usb::match::product));
    CHECK(registered->matches[0].product_id == kProduct);
    CHECK(registered->matches[1].product_id == kProductProFirst);
    CHECK(registered->matches[16].product_id == kProductProLast);
    CHECK(registered->matches[17].flags == 0);
    usb::Device d = {};
    d.handle = 1;
    d.vendor_id = kVendor;
    d.product_id = kProduct;
    CHECK(registered->probe(fake_services, d, 1) == 1);

    // Regression checks for shared key_state bits not covered by the UI tests
    // below: each role must keep its own LED rules.
    {
        using namespace opxy::pattern_notes;
        CHECK(key_led(1u | kLedWhiteKey | kLedOutOfScale).value == 1);
        CHECK(key_led(1u | kLedBlackKey | kLedOutOfScale).value == 51);
        CHECK(key_led(1u | kLedSeqStep | kLedSeqLength).value == 1);
        CHECK(key_led(1u | kLedSeqStep | kLedSeqLength | 2u).value == 1);
        Led edit = key_led(1u | kLedWhiteKey | kLedCustomEdit);
        CHECK(edit.value == 3 && edit.pulse);
        CHECK(key_led(1u | kLedWhiteKey | kLedCustomEdit | kLedCustomOff).value == 7);
        CHECK(key_led(1u | 8u | 32u).value == 5);  // muted drum pad
    }

    Context c = {};
    c.recording = {1, 2, 0, 16 * 480, 0, 0, true, true};
    fake_playing = true;
    fake_grid.current[0] = 0;
    fake_grid.current[1] = 1;
    fake_grid.counts[0] = 16;
    fake_grid.counts[1] = 2;
    fake_grid.notes[0][0] = 1;
    fake_grid.notes[0][2] = 1;
    fake_grid.notes[0][8] = 1;
    fake_grid.notes[0][9] = 1;
    fake_grid.notes[1][1] = 1;
    fake_grid.counts[2] = 1;
    fake_grid.current[2] = 0;
    fake_grid.counts[8] = 2;
    fake_grid.current[8] = 0;
    fake_grid.notes[8][1] = 1;
    fake_grid.counts[15] = 2;
    fake_grid.current[15] = 1;
    fake_grid.notes[15][0] = 1;
    push_context();
    hooks.usb_host_ready(registry);
    fake_page = 0; fake_bank = 0; fake_mode = opxy::pattern_notes::kModePatterns;
    fake_track = 0; fake_send_mode = 0; fake_active_pattern = 1;
    fake_bars[0][0] = 3; fake_playing_bar = 2;
    pump();

    // Session view: only the playing pattern on the active track changes:
    // purple with notes, dark/dim pink when empty. Other patterns keep their
    // normal light blue (tracks 1-8) or dim white when empty.
    CHECK(has_message(0x09, 0x92, pad_note(0, 0), 49));   // active playing, notes
    CHECK(!has_message(0x09, 0x90, pad_note(0, 0), 49));
    CHECK(has_message(0x09, 0x90, pad_note(2, 0), 37));   // other note pattern normal
    CHECK(!has_message(0x09, 0x90, pad_note(2, 0), 35));
    CHECK(has_message(0x09, 0x90, pad_note(1, 0), 1));    // empty pattern dim white
    CHECK(has_message(0x09, 0x92, pad_note(1, 1), 37));   // other track normal pulse
    sent_count = 0;
    fake_track = 1;
    pump(12);
    CHECK(has_message(0x09, 0x92, pad_note(1, 1), 49));   // active track playing, notes
    CHECK(has_message(0x09, 0x92, pad_note(0, 0), 37));   // track 1 normal again
    sent_count = 0;
    fake_track = 2;
    pump(12);
    CHECK(has_message(0x09, 0x92, pad_note(0, 2), 58));   // active track playing, empty
    CHECK(!has_message(0x09, 0x90, pad_note(0, 2), 58));
    // Stopped: normal colours, no active-playing highlight.
    sent_count = 0;
    fake_track = 0;
    fake_playing = false;
    push_context();
    pump(12);
    CHECK(has_message(0x09, 0x90, pad_note(0, 0), 37));
    CHECK(!has_message(0x09, 0x92, pad_note(0, 0), 49));
    fake_playing = true;
    push_context();

    // Right column in Pattern view: Performance dim amber, View dim white,
    // free pad off, Mute dim red, sends, mixer, white Shift.
    resend();
    CHECK(has_message(0x0b, 0xb0, 89, 10));
    CHECK(has_message(0x0b, 0xb0, 79, 1));
    CHECK(has_message(0x0b, 0xb0, 69, 23));
    CHECK(has_message(0x0b, 0xb0, 59, 7));
    CHECK(has_message(0x0b, 0xb0, 49, 56));
    CHECK(has_message(0x0b, 0xb0, 39, 51));
    CHECK(has_message(0x0b, 0xb0, 29, 9));
    CHECK(has_message(0x0b, 0xb0, 19, 3));
    CHECK(has_message(0x0b, 0xb0, cc::session, 21));
    // Any muted track: Mute pad pulses red; muted pads dim while pulsing.
    sent_count = 0;
    fake_grid.muted[1] = 1;
    push_context();
    pump(12);
    CHECK(has_message(0x0b, 0xb2, 59, 5));
    CHECK(!has_message(0x0b, 0xb0, 59, 5));
    CHECK(has_message(0x09, 0x92, pad_note(1, 1), 39));
    fake_pattern_mute_view = true;
    resend();
    CHECK(has_message(0x09, 0x90, pad_note(7, 0), 7));   // unmuted bottom pad
    CHECK(has_message(0x09, 0x90, pad_note(7, 1), 5));   // muted bottom pad
    CHECK(has_message(0x09, 0x90, pad_note(6, 0), 1));   // row above stays pattern (pattern 7 empty)
    fake_pattern_mute_view = false;
    fake_pattern_bar_view = true;
    resend();
    CHECK(has_message(0x0b, 0xb0, 79, 3));               // active View pad white
    CHECK(has_message(0x09, 0x90, pad_note(7, 0), 3));   // bar 1 white
    CHECK(has_message(0x09, 0x92, pad_note(7, 1), 21));  // playing bar green pulse
    CHECK(has_message(0x09, 0x90, pad_note(7, 2), 3));   // bar 3 white
    CHECK(has_message(0x09, 0x90, pad_note(7, 3), 0));   // bar 4 past length
    CHECK(has_message(0x09, 0x90, pad_note(6, 0), 1));   // row above still patterns (pattern 7 empty)
    sent_count = 0;
    fake_pattern_bar_view = false;
    fake_grid.muted[1] = 0;
    push_context();
    fake_send_mode = opxy::pattern_notes::kSendModeVolume;
    fake_send_fader[0] = 5;
    fake_send_fader[1] = 1;
    resend();
    CHECK(has_message(0x09, 0x90, pad_note(7, 0), 1));   // volume row 0 below marker dim white
    CHECK(has_message(0x09, 0x90, pad_note(2, 0), 37));  // level 5 marker
    CHECK(has_message(0x09, 0x90, pad_note(7, 1), 1));   // volume row 0 below marker on every track
    CHECK(has_message(0x09, 0x90, pad_note(6, 1), 37));  // track 2 marker at level 1
    sent_count = 0;
    fake_send_mode = 0;
    pump(12);

    // Scene mode right column matches Pattern view.
    set_scene_states();
    fake_mode = opxy::pattern_notes::kModeScenes;
    resend();
    CHECK(has_message(0x0b, 0xb0, 89, 10));
    CHECK(has_message(0x0b, 0xb0, 79, 1));
    CHECK(has_message(0x0b, 0xb0, 69, 1));
    CHECK(has_message(0x0b, 0xb0, 59, 7));
    CHECK(has_message(0x0b, 0xb0, 49, 56));
    CHECK(has_message(0x0b, 0xb0, 39, 51));
    CHECK(has_message(0x0b, 0xb0, 29, 9));
    CHECK(has_message(0x0b, 0xb0, 19, 3));
    CHECK(track_column_led(7, opxy::pattern_notes::kModeScenes, 0, 0).value == kWhite);
    fake_mode = opxy::pattern_notes::kModeSettings;
    resend();
    CHECK(has_message(0x0b, 0xb0, 19, 3));
    CHECK(has_message(0x0b, 0xb0, 89, 0));
    CHECK(track_column_led(7, opxy::pattern_notes::kModeSettings, 0, 0).value == kWhite);
    sent_count = 0;

    // Keys mode: subpages take 2x7 rows 6..7 columns 0..6. Column 8 is blank
    // by default so key states show through; the View pad overlay fills all
    // eight rows with pattern launch pads.
    fake_mode = opxy::pattern_notes::kModeKeys;
    fake_track = 0;
    fake_keys_track = 0;
    fake_keys_corner = opxy::pattern_notes::kKeysCornerBars;
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8Blank;
    fake_keys_fader = opxy::pattern_notes::kKeysColumn8None;
    fake_playing_bar = 2;
    clear_key_states();
    fake_key_state[7][7] = 1 | opxy::pattern_notes::kLedPatternBar | 2 | 4; // bar 8 top-right
    fake_key_state[4][6] = 1 | opxy::pattern_notes::kLedDouble | 2;         // Double row1 col4
    fake_key_state[0][7] = 1 | opxy::pattern_notes::kLedPatternBar | 2;     // bar 1 top-left
    resend();
    CHECK(has_message(0x09, 0x92, pad_note(0, 7), 21));  // blank col 8: key state shows through
    CHECK(has_message(0x09, 0x90, pad_note(1, 4), 33));  // Double comes from key_states
    CHECK(has_message(0x09, 0x90, pad_note(1, 7), 0));   // blank col 8 row 1 dark
    CHECK(has_message(0x09, 0x90, pad_note(0, 0), 3));
    CHECK(has_message(0x09, 0x90, pad_note(2, 7), 0));   // blank col 8 row 2 dark
    CHECK(!has_message(0x09, 0x90, pad_note(2, 7), 37));
    // Keys right column.
    CHECK(has_message(0x0b, 0xb0, 89, 10));
    CHECK(has_message(0x0b, 0xb0, 79, 1));
    CHECK(has_message(0x0b, 0xb0, 69, 23));
    CHECK(has_message(0x0b, 0xb0, 59, 0));
    CHECK(has_message(0x0b, 0xb0, 49, 56));
    CHECK(has_message(0x0b, 0xb0, 39, 51));
    CHECK(has_message(0x0b, 0xb0, 29, 9));
    CHECK(has_message(0x0b, 0xb0, 19, 3));
    // View pad overlay: full column 8 pattern launch pads for the active track.
    fake_keys_launch = true;
    resend();
    CHECK(has_message(0x0b, 0xb0, 79, 37));              // active View pad light blue
    CHECK(has_message(0x09, 0x92, pad_note(0, 7), 37));  // pattern 1 current playing
    CHECK(has_message(0x09, 0x90, pad_note(1, 7), 1));   // pattern 2 empty dim white
    CHECK(has_message(0x09, 0x90, pad_note(2, 7), 37));  // pattern 3 notes
    CHECK(!has_message(0x09, 0x92, pad_note(0, 7), 21)); // subpage hidden under overlay
    // Page 9-16 overlay: top row is pattern 9 (has notes), missing pads dark.
    fake_keys_launch_page = true;
    resend();
    CHECK(has_message(0x09, 0x90, pad_note(0, 7), 37));  // pattern 9 notes
    CHECK(!has_message(0x09, 0x92, pad_note(0, 7), 37)); // not playing pattern 1
    CHECK(has_message(0x09, 0x90, pad_note(2, 7), 1));   // pattern 11 empty dim white
    fake_keys_launch_page = false;
    resend();
    // Next-pattern create pad on a 2-pattern track with Shift.
    sent_count = 0;
    fake_track = 1;
    fake_keys_track = 1;
    fake_create_shift = true;
    pump(12);
    CHECK(has_message(0x09, 0x90, pad_note(2, 7), 21));  // pattern 3 next: green
    CHECK(!has_message(0x09, 0x90, pad_note(3, 7), 21));
    sent_count = 0;
    fake_create_shift = false;
    fake_keys_launch = false;
    fake_track = 0;
    fake_keys_track = 0;
    // Keys column 8 faders fill all eight rows; row 0 is off.
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8Volume;
    fake_keys_fader = 5;
    resend();
    CHECK(has_message(0x09, 0x90, pad_note(0, 7), 0));   // top row above marker off, not subpage
    CHECK(has_message(0x09, 0x90, pad_note(2, 7), 37));  // level 5 marker
    CHECK(has_message(0x09, 0x90, pad_note(3, 7), 1));   // below marker dim white
    CHECK(has_message(0x09, 0x90, pad_note(7, 7), 1));   // volume row 0 below marker dim white
    // 64-step sequencer page in Keys mode: the whole grid comes from the
    // key states, including column 8, and the right-column CC 69 pad is pink
    // while the page is open. The page hides a column 8 fader view.
    fake_seq_page = true;
    clear_key_states();
    fake_key_state[7][7] = 1 | opxy::pattern_notes::kLedSeqStep | 2; // step 16 has notes
    fake_key_state[7][6] = 1 | opxy::pattern_notes::kLedSeqStep;     // step 8 empty
    fake_key_state[0][0] = 1 | opxy::pattern_notes::kLedSeqStep | 4; // held step 1
    resend();
    CHECK(has_message(0x09, 0x90, pad_note(0, 7), 21));  // step 16 green over column 8
    CHECK(has_message(0x09, 0x90, pad_note(1, 7), 0));   // step 8 dark
    CHECK(has_message(0x09, 0x92, pad_note(7, 0), 13));  // held step pulses yellow
    CHECK(has_message(0x0b, 0xb0, 69, 21));              // CC 69 green while open
    CHECK(!has_message(0x09, 0x90, pad_note(2, 7), 37)); // column 8 fader hidden
    // In Pattern view the 64-step page also replaces the whole grid and shows
    // the green CC 69 pad; the other right-column buttons keep their colours.
    fake_mode = opxy::pattern_notes::kModePatterns;
    clear_key_states();
    fake_key_state[7][7] = 1 | opxy::pattern_notes::kLedSeqStep |
                           opxy::pattern_notes::kLedSeqPlaying;
    resend();
    CHECK(has_message(0x09, 0x92, pad_note(0, 7), 3));   // playing step pulses white
    CHECK(has_message(0x0b, 0xb0, 69, 21));
    CHECK(has_message(0x0b, 0xb0, 79, 1));               // View pad unchanged
    fake_seq_page = false;
    fake_mode = opxy::pattern_notes::kModeKeys;
    fake_keys_corner = opxy::pattern_notes::kKeysCornerBars;
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8Blank;
    fake_keys_fader = opxy::pattern_notes::kKeysColumn8None;
    clear_key_states();
    // Shift + Left Keys track selector: the whole column is dim blue (39) and
    // the selected Keys track pad is light blue (37). Up/Down show the track
    // page and Right shows the close action.
    fake_keys_track = 2;
    fake_right_mode = opxy::pattern_notes::kRightModeTracks;
    fake_right_track_page = 0;
    resend();
    CHECK(has_message(0x0b, 0xb0, 89, 39));
    CHECK(has_message(0x0b, 0xb0, 79, 39));
    CHECK(has_message(0x0b, 0xb0, 69, 37));              // track 3 selected
    CHECK(has_message(0x0b, 0xb0, 19, 39));              // Shift pad also dim blue
    CHECK(has_message(0x0b, 0xb0, cc::right, 21));       // Right closes: green
    CHECK(has_message(0x0b, 0xb0, cc::up, 21));
    CHECK(has_message(0x0b, 0xb0, cc::down, 1));
    fake_right_track_page = 1;
    fake_keys_track = 11;
    resend();
    CHECK(has_message(0x0b, 0xb0, 89, 51));
    CHECK(has_message(0x0b, 0xb0, 59, 49));              // track 12 selected (purple)
    CHECK(has_message(0x0b, 0xb0, cc::up, 1));
    CHECK(has_message(0x0b, 0xb0, cc::down, 21));
    // Session row launcher: all eight right-column pads are dim blue and the
    // arrows show the pattern page and close action.
    fake_mode = opxy::pattern_notes::kModePatterns;
    fake_right_mode = opxy::pattern_notes::kRightModeRows;
    fake_right_track_page = 0;
    fake_page = 1;
    resend();
    for (u32 i = 0; i < 8; ++i)
        CHECK(track_column_led(i, fake_mode, 0, 0, 0, true, 0, 0, false,
                               false, false, false, false, false,
                               opxy::pattern_notes::kRightModeRows, 0,
                               false, 0).value == kDimBlue);
    CHECK(has_message(0x0b, 0xb0, 89, 39));
    CHECK(has_message(0x0b, 0xb0, 19, 39));
    CHECK(has_message(0x0b, 0xb0, cc::up, 1));
    CHECK(has_message(0x0b, 0xb0, cc::down, 21));
    CHECK(has_message(0x0b, 0xb0, cc::right, 21));
    // Primary column: CC 69 bright green while the 64-step page is open and
    // dim green while it is closed; the other pads keep their primary colours.
    fake_right_mode = opxy::pattern_notes::kRightModePrimary;
    fake_page = 0;
    fake_seq_page = true;
    resend();
    CHECK(track_column_led(2, fake_mode, 0, 0, 0, true, 0, 0, false,
                           false, false, false, false, false, 0, 0, true, 0).value == kGreen);
    CHECK(track_column_led(2, fake_mode, 0, 0).value == kDimGreen);
    fake_seq_page = false;
    fake_mode = opxy::pattern_notes::kModeKeys;
    fake_keys_track = 0;
    resend();
    fake_keys_corner = opxy::pattern_notes::kKeysCornerBars;
    // Keys Mute right-column pad (CC 59): only available on the drum page.
    clear_key_states();
    fake_key_state[0][0] = 1 | 8;  // drum pad
    fake_keys_mute = false;
    fake_keys_mute_available = true;
    resend();
    CHECK(has_message(0x0b, 0xb0, 59, 7));   // dim red idle
    fake_keys_mute = true;
    resend();
    CHECK(has_message(0x0b, 0xb0, 59, 5));   // bright red active
    fake_keys_mute = false;
    fake_key_state[1][0] = 1 | 8 | 32;       // muted drum pad
    resend();
    CHECK(has_message(0x0b, 0xb2, 59, 5));   // pulsing red, any pad muted
    clear_key_states();
    fake_key_state[0][0] = 3;                // instrument grid
    fake_keys_mute_available = false;
    resend();
    CHECK(has_message(0x0b, 0xb0, 59, 0));   // off on the instrument grid
    fake_keys_mute = false;
    // Expanded Keys view hides the View pad and column 8 faders.
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8None;
    fake_keys_fader = opxy::pattern_notes::kKeysColumn8None;
    resend();
    CHECK(has_message(0x0b, 0xb0, 79, 0));
    CHECK(has_message(0x0b, 0xb0, 49, 0));
    CHECK(has_message(0x0b, 0xb0, 89, 10));
    CHECK(has_message(0x0b, 0xb0, 19, 3));
    // Keys corner arrows: Bars white, Arp purple, Snapshot yellow; none off.
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8Blank;
    fake_keys_fader = opxy::pattern_notes::kKeysColumn8None;
    const u32 corners[4] = {opxy::pattern_notes::kKeysCornerBars,
        opxy::pattern_notes::kKeysCornerArp, opxy::pattern_notes::kKeysCornerSnapshot,
        opxy::pattern_notes::kKeysCornerNone};
    const u8 colours[4] = {3, 49, 13, 0};
    for (u32 i = 0; i < 4; ++i) {
        fake_keys_corner = corners[i];
        resend();
        CHECK(has_message(0x0b, 0xb0, cc::left, colours[i]));
        CHECK(has_message(0x0b, 0xb0, cc::right, colours[i]));
    }
    // Sequencer step colour: green with notes, dark without.
    CHECK(key_led(1 | opxy::pattern_notes::kLedSeqStep | 2).value == kGreen);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSeqStep).value == kOff);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSeqStep | 4).value == kYellow);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSeqStep | 4).pulse);
    // The playing step pulses white, also when the step has notes.
    CHECK(key_led(1 | opxy::pattern_notes::kLedSeqStep |
                  opxy::pattern_notes::kLedSeqPlaying).value == kWhite);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSeqStep |
                  opxy::pattern_notes::kLedSeqPlaying).pulse);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSeqStep | 2 |
                  opxy::pattern_notes::kLedSeqPlaying).pulse);
    // SNAPSHOT modulator pads are always bright in their bank colour: filter
    // light blue-green (33, no bit 3), parameter yellow (13, bit 3), pulsing
    // while held or while that bank transitions.
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotTransition).value == kLightBlueGreen);
    CHECK(!key_led(1 | opxy::pattern_notes::kLedSnapshotTransition).pulse);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotTransition | 4).value == kLightBlueGreen);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotTransition | 4).pulse);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotTransition | 8).value == kYellow);
    CHECK(!key_led(1 | opxy::pattern_notes::kLedSnapshotTransition | 8).pulse);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotTransition | 4 | 8).value == kYellow);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotTransition | 4 | 8).pulse);
    // Active snapshot: green. Target snapshot: pulsing red. Filter bank:
    // stored purple, empty dim pink. Parameter bank: stored amber, empty dim
    // yellow.
    const u32 snap_role = opxy::pattern_notes::kSnapshotRoleShift;
    const u32 snap_empty = opxy::pattern_notes::kSnapshotRoleEmpty;
    const u32 snap_stored = opxy::pattern_notes::kSnapshotRoleStored;
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  (snap_stored << snap_role) |
                  opxy::pattern_notes::kLedSnapshotMorphA).value == kGreen);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  (snap_stored << snap_role) |
                  opxy::pattern_notes::kLedSnapshotMorphB).value == kRed);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  (snap_stored << snap_role) |
                  opxy::pattern_notes::kLedSnapshotMorphB).pulse);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  (snap_stored << snap_role)).value == kPurple);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  (snap_empty << snap_role)).value == kDarkPink);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  opxy::pattern_notes::kLedSnapshotParameter |
                  (snap_stored << snap_role)).value == kAmber);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  opxy::pattern_notes::kLedSnapshotParameter |
                  (snap_empty << snap_role)).value == kDimYellow);
    // PerformanceSendHigh (with bit 16) is pink and SendLow is purple.
    CHECK(key_led(1 | 16 | opxy::pattern_notes::kLedPerformanceSendHigh).value == kPink);
    CHECK(key_led(1 | 16 | opxy::pattern_notes::kLedPerformanceSendLow).value == kPurple);
    // Track 9 Brain row and track 14 tape mix faders.
    CHECK(key_led(1 | opxy::pattern_notes::kLedBrainTrack | 2).value == kGreen);
    CHECK(key_led(1 | opxy::pattern_notes::kLedBrainTrack).value == kDimRed);
    CHECK(key_led(1 | opxy::pattern_notes::kLedTapeMix | 4).value == kLightBlue);
    CHECK(key_led(1 | opxy::pattern_notes::kLedTapeMix | 8).value == kRed);
    CHECK(key_led(1 | opxy::pattern_notes::kLedTapeMix | 2).value == kDimWhite);
    CHECK(key_led(1 | opxy::pattern_notes::kLedTapeMix).value == kOff);
    // Level snapshot modulator (light blue) and level pads: stored light blue,
    // empty dim white. Track 11 setting pad: green Drums, light blue Keys.
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotTransition |
                  opxy::pattern_notes::kLedSnapshotLevel).value == kLightBlue);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  opxy::pattern_notes::kLedSnapshotLevel |
                  (snap_stored << snap_role)).value == kLightBlue);
    CHECK(key_led(1 | opxy::pattern_notes::kLedSnapshotPad |
                  opxy::pattern_notes::kLedSnapshotLevel |
                  (snap_empty << snap_role)).value == kDimWhite);
    CHECK(key_led(1 | opxy::pattern_notes::kLedKeyMode | 2 | 16).value == kGreen);
    CHECK(key_led(1 | opxy::pattern_notes::kLedKeyMode | 16).value == kLightBlue);
    // Performance mode: key states, amber Session and top Performance pad,
    // white Shift, other right buttons off.
    clear_key_states();
    fake_key_state[0][2] = 1 | 16 | opxy::pattern_notes::kLedPerformancePercussion;
    fake_key_state[4][2] = 1 | 16;
    fake_key_state[0][5] = 1 | opxy::pattern_notes::kLedPerformanceTape;
    fake_key_state[0][6] = 1 | 16u | opxy::pattern_notes::kLedPerformanceSendLow;
    fake_key_state[7][7] = 1 | 16u | opxy::pattern_notes::kLedPerformanceSendHigh;
    fake_mode = opxy::pattern_notes::kModePerformance;
    resend();
    CHECK(has_message(0x09, 0x90, pad_note(5, 0), 5));
    CHECK(has_message(0x09, 0x90, pad_note(5, 4), 9));
    CHECK(has_message(0x09, 0x90, pad_note(2, 0), 37));
    CHECK(has_message(0x09, 0x90, pad_note(1, 0), 49));
    CHECK(has_message(0x09, 0x90, pad_note(0, 7), 82));
    CHECK(has_message(0x0b, 0xb0, cc::session, 9));
    CHECK(has_message(0x0b, 0xb0, 89, 9));
    CHECK(has_message(0x0b, 0xb0, 19, 3));
    CHECK(has_message(0x0b, 0xb0, 49, 0));

    // Unplug resets and stops transfers.
    fake_reset_called = false;
    registered->remove(fake_services, d, 0);
    CHECK(fake_reset_called);
    const u32 transfers = out_transfers + in_transfers;
    pump();
    CHECK(out_transfers + in_transfers == transfers);

    // Launchpad Pro MK3: a Pro product ID selects the Pro mode handshake and
    // the Pro physical LED layout.
    usb::Device pro = {};
    pro.handle = 2;
    pro.vendor_id = kVendor;
    pro.product_id = kProductProFirst;
    got_mode = false;
    mode_length = 0;
    fake_launchpad_pro = 0;
    sent_count = 0;
    interfaces = 0;
    fake_mode = opxy::pattern_notes::kModePatterns;
    fake_page = fake_bank = fake_track = fake_keys_track = 0;
    fake_keys_corner = opxy::pattern_notes::kKeysCornerNone;
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8None;
    fake_keys_fader = opxy::pattern_notes::kKeysColumn8None;
    fake_seq_page = false;
    fake_pattern_bar_view = false;
    fake_pattern_mute_view = false;
    fake_keys_launch = false;
    fake_right_mode = opxy::pattern_notes::kRightModePrimary;
    fake_scene_modifiers = 0;
    fake_send_mode = 0;
    fake_keys_mute = fake_keys_mute_available = false;
    clear_key_states();
    fake_grid.muted[0] = fake_grid.muted[1] = 0;
    push_context();
    CHECK(registered->probe(fake_services, pro, 1) == 1);
    pump(16);
    CHECK(fake_launchpad_pro == 1);
    CHECK(interfaces == 1 && got_mode && mode_length == 12);
    CHECK(mode_bytes[0] == 0x04 && mode_bytes[1] == 0xf0 && mode_bytes[5] == 0x29 &&
          mode_bytes[7] == 0x0e && mode_bytes[8] == 0x07 && mode_bytes[9] == 0x0e &&
          mode_bytes[10] == 0x01 && mode_bytes[11] == 0xf7);
    // Pattern view Pro LEDs: top row Left/Right, Session, Keys, Chord,
    // Custom, Sequencer and Projects; Shift/Up/Down extras; right column
    // Pattern, Steps, View, Vel, Send 1/2, Mixer, Print; Mute/Volume/Sends and
    // the Track Select row.
    CHECK(has_message(0x0b, 0xb0, 91, 21));  // Left arrow green
    CHECK(has_message(0x0b, 0xb0, 92, 1));   // Right arrow dim white
    CHECK(has_message(0x0b, 0xb0, 93, 21));  // Session green
    CHECK(has_message(0x0b, 0xb0, 94, 1));   // Keys dim white
    CHECK(has_message(0x0b, 0xb0, 95, 0));   // Chord unused
    CHECK(has_message(0x0b, 0xb0, 96, 1));   // Custom dim white
    CHECK(has_message(0x0b, 0xb0, 97, 23));  // Sequencer dim green
    CHECK(has_message(0x0b, 0xb0, 98, 1));   // Projects dim white
    CHECK(has_message(0x0b, 0xb0, 90, 3));   // Shift white
    CHECK(has_message(0x0b, 0xb0, 80, 21));  // Up arrow green
    CHECK(has_message(0x0b, 0xb0, 70, 1));   // Down arrow dim white
    CHECK(has_message(0x0b, 0xb0, 89, 10));  // Pattern/Performance dim amber
    CHECK(has_message(0x0b, 0xb0, 79, 23));  // Steps dim green
    CHECK(has_message(0x0b, 0xb0, 69, 1));   // View dim white
    CHECK(has_message(0x0b, 0xb0, 59, 0));   // Vel off in Pattern view
    CHECK(has_message(0x0b, 0xb0, 49, 0));   // Send 1 removed
    CHECK(has_message(0x0b, 0xb0, 39, 0));   // Send 2 removed
    CHECK(has_message(0x0b, 0xb0, 29, 0));   // Mixer removed
    CHECK(has_message(0x0b, 0xb0, 19, 0));   // Print unused
    CHECK(has_message(0x0b, 0xb0, 2, 7));    // Mute dim red
    CHECK(has_message(0x0b, 0xb0, 4, 9));    // Volume amber
    CHECK(has_message(0x0b, 0xb0, 6, 1));    // Sends (Send 1) dim white
    CHECK(has_message(0x0b, 0xb0, 7, 1));    // Device/Tempo (Send 2) dim white
    CHECK(has_message(0x0b, 0xb0, 1, 1));    // Setup dim white
    CHECK(has_message(0x0b, 0xb0, 20, 21));  // Play green while transport runs
    CHECK(has_message(0x0b, 0xb0, 10, 7));   // Record dim red
    // Transport stopped: Play turns dim white; Record red when recording.
    fake_playing = false;
    push_context();
    resend();
    CHECK(has_message(0x0b, 0xb0, 20, 1));
    fake_playing = true;
    push_context();
    fake_keys_recording = true;
    resend();
    CHECK(has_message(0x0b, 0xb0, 10, 5));
    fake_keys_recording = false;
    push_context();
    resend();
    CHECK(has_message(0x0b, 0xb0, 10, 7));
    for (u8 cc_number = 101; cc_number <= 108; ++cc_number)
        CHECK(has_message(0x0b, 0xb0, cc_number, 0));
    // Pro mute view: Mute pulses red when a track is muted; Track Select
    // shows the bank's track mutes as dim/bright red pads.
    fake_pattern_mute_view = true;
    fake_grid.muted[0] = 1;
    push_context();
    resend();
    CHECK(has_message(0x0b, 0xb2, 2, 5));
    CHECK(has_message(0x0b, 0xb0, 101, 5));
    CHECK(has_message(0x0b, 0xb0, 102, 7));
    // The Pro grid bottom row stays the pattern grid in mute view; it is
    // not changed into red mute pads.
    CHECK(!has_message(0x09, 0x90, pad_note(7, 0), 5));
    CHECK(!has_message(0x09, 0x90, pad_note(7, 0), 7));
    CHECK(has_message(0x09, 0x90, pad_note(7, 0), 1));  // track 1 pattern 8 dim white
    // Performance mode lights the Custom top button amber and Setup green in
    // settings mode; check the custom page here.
    fake_mode = opxy::pattern_notes::kModePerformance;
    resend();
    CHECK(has_message(0x0b, 0xb0, 96, 9));  // Custom amber in Performance
    fake_mode = opxy::pattern_notes::kModeSettings;
    resend();
    CHECK(has_message(0x0b, 0xb0, 1, 21));  // Setup green in settings
    // Pro Keys mode: Vel button shows the velocity view, Note/Keys is green,
    // Sequencer is off without the 64-step page, Mute is off on the instrument
    // grid, and Track Select shows the selected Keys track.
    fake_mode = opxy::pattern_notes::kModeKeys;
    fake_keys_corner = opxy::pattern_notes::kKeysCornerNone;
    fake_keys_track = 0;
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8Velocity;
    fake_keys_fader = 3;
    fake_keys_launch = false;
    fake_pattern_mute_view = false;
    fake_keys_mute_available = false;
    fake_key_state[0][0] = 3;
    reset();
    sent_count = 0;
    pump(16);
    CHECK(has_message(0x0b, 0xb0, 94, 21));   // Note/Keys green
    CHECK(has_message(0x0b, 0xb0, 97, 23));   // Sequencer idle dim green
    CHECK(has_message(0x0b, 0xb0, 2, 0));     // Mute off on instrument grid
    CHECK(has_message(0x0b, 0xb0, 59, 33));   // Vel active light blue-green
    CHECK(has_message(0x0b, 0xb0, 101, 37));  // selected Keys track light blue
    CHECK(has_message(0x0b, 0xb0, 102, 39));  // other Track Select dim blue
    CHECK(has_message(0x0b, 0xb0, 6, 1));     // Sends idle dim white
    CHECK(has_message(0x0b, 0xb0, 7, 1));     // Device/Tempo idle dim white
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8Blank;
    fake_keys_fader = opxy::pattern_notes::kKeysColumn8None;
    reset();
    sent_count = 0;
    pump(16);
    CHECK(has_message(0x0b, 0xb0, 59, 1));    // Vel idle dim white
    CHECK(has_message(0x0b, 0xb0, 4, 9));     // Volume amber
    // Pro Scene mode: the Vel button is the held Label modifier and Steps is
    // off; Projects is green.
    fake_mode = opxy::pattern_notes::kModeScenes;
    fake_keys_column8 = opxy::pattern_notes::kKeysColumn8None;
    fake_scene_modifiers = opxy::pattern_notes::kSceneModifierLabel;
    set_scene_states();
    fake_grid.muted[0] = fake_grid.muted[1] = 0;
    push_context();
    resend();
    CHECK(has_message(0x0b, 0xb0, 59, 95));   // Label bright pink
    CHECK(has_message(0x0b, 0xb0, 98, 21));   // Projects green
    CHECK(has_message(0x0b, 0xb0, 79, 0));    // Steps off in Scene mode
    CHECK(has_message(0x0b, 0xb0, 2, 7));     // Mute dim red
    fake_scene_modifiers = 0;
    // LAUNCXY off blanks every Pro control except Setup (dim white).
    fake_enabled = false;
    fake_mode = opxy::pattern_notes::kModePatterns;
    resend();
    CHECK(has_message(0x0b, 0xb0, 1, 1));
    CHECK(has_message(0x0b, 0xb0, 59, 0));
    CHECK(has_message(0x0b, 0xb0, 2, 0));
    CHECK(has_message(0x0b, 0xb0, 90, 0));
    CHECK(has_message(0x0b, 0xb0, 101, 0));
    CHECK(has_message(0x0b, 0xb0, 20, 0));
    CHECK(has_message(0x0b, 0xb0, 10, 0));
    CHECK(!has_message(0x0b, 0xb0, 96, 1));
    // Unplugging the Pro and attaching a Mini switches the profile back to
    // Mini and sends the 24-byte Mini mode and brightness handshake.
    fake_enabled = true;
    registered->remove(fake_services, pro, 1);
    got_mode = false;
    mode_length = 0;
    fake_launchpad_pro = 1;
    usb::Device mini = {};
    mini.handle = 3;
    mini.vendor_id = kVendor;
    mini.product_id = kProduct;
    CHECK(registered->probe(fake_services, mini, 1) == 1);
    pump(8);
    CHECK(fake_launchpad_pro == 0 && got_mode && mode_length == 24);
    CHECK(mode_bytes[7] == 0x0d && mode_bytes[22] == 0x28 && mode_bytes[23] == 0xf7);

    std::puts("ok");
    return 0;
}
