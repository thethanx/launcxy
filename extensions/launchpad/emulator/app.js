'use strict';

/* =========================================================================
 * Launchpad Mini MK3 / Pro MK3 emulator for the LAUNCXY extension (OP-XY)
 * Static browser app. No build step, no external dependencies.
 * ========================================================================= */

const PALETTE = {
  0:  { name: 'Off', hex: '#151920' },
  1:  { name: 'Dim white', hex: '#5b6472' },
  3:  { name: 'White', hex: '#f1f5f9' },
  5:  { name: 'Red', hex: '#ef4444' },
  7:  { name: 'Dim red', hex: '#7f1d1d' },
  9:  { name: 'Amber', hex: '#f59e0b' },
  10: { name: 'Dim amber', hex: '#92400e' },
  13: { name: 'Yellow', hex: '#facc15' },
  14: { name: 'Dim yellow', hex: '#a16207' },
  21: { name: 'Green', hex: '#22c55e' },
  23: { name: 'Very dark green', hex: '#14532d' },
  33: { name: 'Light blue-green', hex: '#2dd4bf' },
  35: { name: 'Dim light blue-green', hex: '#0f766e' },
  37: { name: 'Light blue', hex: '#38bdf8' },
  39: { name: 'Very dark light blue', hex: '#0c4a6e' },
  49: { name: 'Purple', hex: '#a855f7' },
  51: { name: 'Dim purple', hex: '#6b21a8' },
  53: { name: 'Bright magenta', hex: '#e879f9' },
  56: { name: 'Light pink', hex: '#f9a8d4' },
  58: { name: 'Dark / dim pink', hex: '#be185d' },
  59: { name: 'Very dark pink', hex: '#4c0519' },
  82: { name: 'Pink', hex: '#f472b6' },
  95: { name: 'Bright pink', hex: '#ff4fd8' },
  96: { name: 'Bright orange', hex: '#fb923c' },
};

const TOP_DEFS = [
  { id: 'up',      cc: 91, sym: '\u25B2', name: 'Up' },
  { id: 'down',    cc: 92, sym: '\u25BC', name: 'Down' },
  { id: 'left',    cc: 93, sym: '\u25C0', name: 'Left' },
  { id: 'right',   cc: 94, sym: '\u25B6', name: 'Right' },
  { id: 'session', cc: 95, sym: 'S',      name: 'Session' },
  { id: 'scene',   cc: 96, sym: 'Sc',     name: 'Scene' },
  { id: 'keys',    cc: 97, sym: 'K',      name: 'Keys' },
  { id: 'user',    cc: 98, sym: 'U',      name: 'User' },
];

const RIGHT_DEFS = [
  { cc: 89, sym: 'P',  name: 'Perf' },
  { cc: 79, sym: 'V',  name: 'View' },
  { cc: 69, sym: '64', name: 'Step' },
  { cc: 59, sym: 'M',  name: 'Mute' },
  { cc: 49, sym: 'S1', name: 'Send1' },
  { cc: 39, sym: 'S2', name: 'Send2' },
  { cc: 29, sym: 'Mx', name: 'Mixer' },
  { cc: 19, sym: '\u21E7', name: 'Shift' },
];

// Launchpad Pro MK3 physical controls in Programmer mode. Each entry carries
// the physical CC the emulator sends over Web MIDI; the extension firmware
// translates these CCs to the existing logical LAUNCXY functions.
const PRO_TOP_DEFS = [
  { cc: 90, sym: '\u21E7', name: 'Shift' },
  { cc: 91, sym: '\u25C0', name: 'Left' },
  { cc: 92, sym: '\u25B6', name: 'Right' },
  { cc: 93, sym: 'S',  name: 'Session' },
  { cc: 94, sym: 'K',  name: 'Keys' },
  { cc: 95, sym: 'Ch', name: 'Chord' },
  { cc: 96, sym: 'U',  name: 'Custom' },
  { cc: 97, sym: 'Q',  name: 'Sequencer' },
  { cc: 98, sym: 'Sc', name: 'Projects' },
  { cc: 99, sym: 'N',  name: 'Logo' },
];
const PRO_LEFT_DEFS = [
  { cc: 80, sym: '\u25B2', name: 'Up' },
  { cc: 70, sym: '\u25BC', name: 'Down' },
  { cc: 60, sym: 'Clr', name: 'Clear' },
  { cc: 50, sym: 'Dup', name: 'Dup' },
  { cc: 40, sym: 'Qnt', name: 'Quant' },
  { cc: 30, sym: 'Fix', name: 'Fixed' },
  { cc: 20, sym: '\u25B6', name: 'Play' },
  { cc: 10, sym: '\u25CF', name: 'Rec' },
];
const PRO_RIGHT_NAMES = ['Pattern', 'Steps', 'View', 'Vel', 'Send 1', 'Send 2', 'Mixer', 'Print'];
const PRO_TRACK_CONTROLS = [
  { cc: 1, sym: '1', name: 'Setup' },
  { cc: 2, sym: '2', name: 'Mute' },
  { cc: 3, sym: '3', name: 'Solo' },
  { cc: 4, sym: '4', name: 'Volume' },
  { cc: 5, sym: '5', name: 'Pan' },
  { cc: 6, sym: '6', name: 'Sends' },
  { cc: 7, sym: '7', name: 'Device/Tempo' },
  { cc: 8, sym: '8', name: 'Stop' },
];

const CORNER_ORDER = ['bars', 'arp', 'snapshot'];
const CORNER_COLOR = { bars: 3, arp: 49, snapshot: 13 };
// Exact OP-XY screen popup names for the Keys subpages.
const CORNER_NAMES = { bars: 'BAR', arp: 'ARP', snapshot: 'SNAPSHOT' };
const CORNER_SHORT = { bars: 'BAR', arp: 'ARP', snapshot: 'SNAPSHOT' };
// Scene label palette: 0 keeps the default scene/song colour, 1..7 pick
// light blue, green, yellow, amber, pink, bright magenta, bright orange.
const SCENE_LABEL_PALETTE = [0, 37, 21, 13, 9, 82, 53, 96];
// Stock launch quantization uses 96 ticks per quarter; the transport here
// uses 480 ticks per 1/16 step (1920 per quarter), so each quantum is x20.
const SCENE_QUANT_OPTIONS = [
  { label: 'Off', ticks: 0 },
  { label: '1/32', ticks: 12 * 480 / 24 },
  { label: '1/16', ticks: 480 },
  { label: '1/8', ticks: 960 },
  { label: '1/4', ticks: 1920 },
  { label: '1/2', ticks: 3840 },
  { label: '1 bar', ticks: 7680 },
  { label: '2 bars', ticks: 15360 },
  { label: '3 bars', ticks: 23040 },
  { label: '4 bars', ticks: 30720 },
  { label: '5 bars', ticks: 38400 },
  { label: '6 bars', ticks: 46080 },
  { label: '7 bars', ticks: 53760 },
  { label: '8 bars', ticks: 61440 },
  { label: 'Pattern end', ticks: 0, patternEnd: true },
];
const MODE_NAMES = {
  patterns: 'Pattern', keys: 'Keys', scenes: 'Scene',
  settings: 'User', performance: 'Performance',
};
const COLUMN_VIEW_NAMES = {
  blank: 'Blank', velocity: 'Velocity', volume: 'Volume',
  send1: 'Send 1', send2: 'Send 2',
};
const FILTER_PARAM_NAMES = ['Cutoff', 'Resonance', 'Envelope', 'Key'];
const FILTER_TYPE_COUNT = 19;
const MAX_RAW = 0x7fffffff;
const MAX_STEPS = 16;
const TICKS_PER_STEP = 480;
const TICKS_PER_BAR = 16 * TICKS_PER_STEP; // 7680
const TICKS_PER_QUARTER = 4 * TICKS_PER_STEP; // 1920
const VELOCITY_LEVELS = [16, 32, 48, 64, 80, 96, 112, 127];
// Drum velocity is a column of five pads (row_up 0 bottom very low to row_up 4
// top maximum). Column 8 maps its eight rows to the nearest of these levels.
const DRUM_VELOCITY_LEVELS = [1, 32, 64, 96, 127];
const DRUM_VELOCITY_ROWS = [0, 1, 4, 5, 7];
const TAPE_MIX_LEVELS = [0, 0x40000000, 0x7fffffff];
const FX_SEND_LEVELS = [0, 0x19999999, 0x33333333, 0x4ccccccc, 0x66666666, 0x7fffffff];
const SNAPSHOT_BANKS = ['filter', 'synth', 'tape', 'fx1', 'fx2'];
const DIM_MAP = { 37: 39, 49: 51, 58: 59, 21: 23, 3: 1, 33: 35, 9: 10, 5: 7 };

const padNote = (row, col) => (7 - row) * 10 + col + 11;
const rowUpOf = (row) => 7 - row;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const pad2 = (n) => String(n).padStart(2, '0');

function fmtTime() {
  const d = new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}.${String(d.getMilliseconds()).padStart(3, '0')}`;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function inkFor(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return '#f8fafc';
  const n = parseInt(m[1], 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum > 0.56 ? '#0b0d11' : '#f8fafc';
}

function mkLed(value = 0, pulse = false, label = '', title = '') {
  return { value, pulse: !!pulse && value !== 0, label, title };
}

function emptyLed(label = '', title = '') {
  return { value: 0, pulse: false, label, title };
}

/* =========================================================================
 * Model
 * ========================================================================= */

let state = null;
let activePointers = new Map();
let keyboardHeldNotes = new Map();
let xyButtonHeld = null;
const XY_KEYBOARD = {
  KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6,
  KeyG: 7, KeyY: 8, KeyH: 9, KeyU: 10, KeyJ: 11, KeyK: 12,
};
let midi = { access: null, output: null, input: null, connected: false, outputManualEmpty: false, inputManualEmpty: false, lastNoOutputLog: -Infinity };
let dom = {};

function createTrack(index) {
  const patterns = [];
  for (let p = 0; p < 16; p++) {
    patterns.push({ length: 1, notes: new Map(), editPage: 0 });
  }
  return {
    index,
    count: 8,
    current: 0,
    muted: false,
    drum: false,
    patterns,
    volumeRow: 5,
    send1Row: 4,
    send2Row: 4,
    velocityRow: 7,
    velocityLevel: 3,
    arp: { on: false, hold: false, rate: 2, type: 1, octave: 1 },
    undoState: null,
    drumMutes: new Set(),
    seqLastNote: null,
  };
}

function addNote(pattern, bar, step, pitch, velocity = 100) {
  const key = `${bar}:${step}`;
  const list = pattern.notes.get(key) || [];
  if (!list.some((note) => note.pitch === pitch)) list.push({ pitch, velocity });
  pattern.notes.set(key, list);
}

function createState() {
  const tracks = [];
  for (let i = 0; i < 16; i++) tracks.push(createTrack(i));

  // Track 1: 6 patterns; P1 (2 bars) and P3/P5 have notes, P2/P4/P6 are empty.
  tracks[0].count = 6;
  tracks[0].patterns[0].length = 2;
  for (const s of [0, 4, 8, 12]) addNote(tracks[0].patterns[0], 0, s, 60);
  for (const s of [2, 6, 10, 14]) addNote(tracks[0].patterns[0], 1, s, 64);
  tracks[0].patterns[1].length = 1;
  tracks[0].patterns[2].length = 4;
  addNote(tracks[0].patterns[2], 0, 0, 60);
  addNote(tracks[0].patterns[2], 0, 8, 67);
  addNote(tracks[0].patterns[2], 2, 4, 72);
  tracks[0].patterns[3].length = 2;
  tracks[0].patterns[4].length = 1;
  addNote(tracks[0].patterns[4], 0, 0, 62);
  addNote(tracks[0].patterns[4], 0, 8, 62);
  tracks[0].patterns[5].length = 3;

  // Track 2: 4 patterns, current P2 has notes.
  tracks[1].count = 4;
  tracks[1].current = 1;
  tracks[1].patterns[0].length = 2;
  tracks[1].patterns[1].length = 2;
  addNote(tracks[1].patterns[1], 0, 0, 55);
  addNote(tracks[1].patterns[1], 0, 6, 55);
  addNote(tracks[1].patterns[1], 1, 8, 60);
  tracks[1].patterns[2].length = 1;
  tracks[1].patterns[3].length = 4;

  // Track 3: 2 patterns, current P1 has notes.
  tracks[2].count = 2;
  tracks[2].patterns[0].length = 1;
  addNote(tracks[2].patterns[0], 0, 0, 48);
  addNote(tracks[2].patterns[0], 0, 8, 48);
  tracks[2].patterns[1].length = 2;

  // Tracks 4-16: 8 patterns each, a few with notes.
  for (let i = 3; i < 16; i++) {
    tracks[i].count = 8;
    for (let p = 0; p < 8; p++) tracks[i].patterns[p].length = (p % 3) + 1;
    if (i % 2 === 0) {
      addNote(tracks[i].patterns[0], 0, 0, 60);
      addNote(tracks[i].patterns[0], 0, 8, 60);
    }
    if (i % 3 === 0) addNote(tracks[i].patterns[2], 0, 4, 64);
  }
  tracks[3].drum = true; // track 4 starts as a drum track for layout testing
  tracks[3].velocityLevel = 3; // drum velocity default = 96
  tracks[3].count = 4;
  tracks[3].patterns[0].length = 1;
  addNote(tracks[3].patterns[0], 0, 0, 53);
  addNote(tracks[3].patterns[0], 0, 8, 53);

  const filterOn = [], filterType = [], filterParams = [];
  const synthParams = [];
  for (let t = 0; t < 16; t++) {
    filterOn.push(true);
    filterType.push((2 + t) % FILTER_TYPE_COUNT);
    filterParams.push([
      Math.round(MAX_RAW * (0.55 - t * 0.02)),
      Math.round(MAX_RAW * (0.25 + t * 0.01)),
      Math.round(MAX_RAW * 0.40),
      Math.round(MAX_RAW * 0.30),
    ]);
    synthParams.push(Array.from({ length: 8 }, (_, i) => clamp(20 + t * 3 + i * 11, 0, 127)));
  }

  const filterSnaps = [], synthSnaps = [];
  for (let t = 0; t < 16; t++) {
    filterSnaps.push(Array(8).fill(null));
    synthSnaps.push(Array(8).fill(null));
  }

  return {
    model: 'pro',
    padVelocity: 100,
    mode: 'patterns',
    selectedTrack: 0,
    bank: 0,
    page: 0,
    tracks,
    transport: { playing: false, bpm: 120, baseTicks: 0, anchorMs: null },
    holdMs: 350,
    newPatternBars: 1,
    shiftHeld: false,
    activePattern: null, // {track, pattern} last launched
    keysExpanded: false,
    keysTrack: 0,
    keysTrackManual: false,
    keysTrackManualStock: null,
    corner: 'bars',
    column8View: 'blank',
    // Alternative right-column mode: null, 'rows' (Session row launcher) or
    // 'tracks' (Keys track selector). trackPage selects tracks 1-8 or 9-16.
    rightAlt: { mode: null, trackPage: 0 },
    // 64-step sequencer page (right-column CC 69): tap latches, hold is
    // temporary. seqView 0 shows bars 1-4, 1 shows bars 5-8.
    seqPage: { latched: false, down: false, startMs: 0 },
    seqView: 0,
    // Right-column overlays (tap latches, hold is temporary)
    patternBar: { latched: false, down: false, startMs: 0 },
    patternMute: { latched: false, down: false, startMs: 0 },
    keysLaunch: { latched: false, down: false, startMs: 0 },
    keysMute: { latched: false, down: false, startMs: 0 },
    keysPagePopup: null,
    // Faders
    faders: { latch: 'off', hold: null },
    keysFaderHold: null,
    // Performance pad
    perfReturnMode: 'patterns',
    perfPressInPerf: false,
    perfDown: false,
    perfStartMs: 0,
    // Keys controls
    snapshotPress: null,
    snapshotArmed: null,
    snapshotDeletePress: null,
    snapshotDeleteArmed: null,
    snapshotActive: [null, null, null, null, null],
    snapshotModulator: [null, null, null, null, null],
    autoCapture: false,
    track11Mode: 'keys',
    fxFaderBank: 0,
    tapeMix: Array(8).fill(0),
    tapeSnaps: Array(7).fill(null),
    fx1Snaps: Array(7).fill(null),
    fx2Snaps: Array(7).fill(null),
    customBrainMask: 0xff,
    perfSends: Array.from({ length: 8 }, () => ({ count1: 0, count2: 0, saved1: null, saved2: null })),
    doublePress: null,
    doubleArmed: null,
    clearPress: null,
    clearArmed: null,
    undoPress: null,
    seqHeld: null,
    seqStepPress: null,
    bendHeld: new Set(),
    heldNotes: new Set(),
    heldDrum: new Set(),
    xyHeldNotes: new Set(),
    perfHeld: new Set(),
    recording: false,
    recDown: false,
    // Filter / synth live state
    filterOn,
    filterType,
    filterParams,
    synthParams,
    filterSnaps,
    synthSnaps,
    transitions: [null, null, null, null, null],
    transitionProgress: [0, 0, 0, 0, 0],
    // Scene / settings state
    scenePage: 0,
    currentScene: 0,
    currentSongSlot: null,
    sceneUsed: new Set([0, 1, 2, 4, 8, 16]),
    sceneColours: new Map(),
    sceneLabel: { down: false, startMs: 0, target: null, pulseScene: null, long: false },
    songSlots: new Map([[0, 0], [1, 1], [2, 2], [8, 4]]),
    queuedScene: null,
    queuedSong: null,
    pendingScene: null,
    pendingSong: null,
    keyRoot: 0,
    keyOctaves: Array.from({ length: 16 }, (_, i) => (i === 2 ? -1 : 0)),
    scaleIndex: 1,
    quantization: 0,
    sceneQuant: 1,
    sceneOrder: 0,
    brain: false,
    // Logs
    actionLog: [],
    midiLog: [],
  };
}

function logAction(text) {
  state.actionLog.push({ t: fmtTime(), text });
  if (state.actionLog.length > 160) state.actionLog.shift();
}

function logMidi(cls, text) {
  state.midiLog.push({ t: fmtTime(), cls, text });
  if (state.midiLog.length > 160) state.midiLog.shift();
}

/* =========================================================================
 * Transport and pattern helpers
 * ========================================================================= */

function ticksPerMs() {
  return (TICKS_PER_QUARTER * state.transport.bpm) / 60000;
}

function transportTicks(now = performance.now()) {
  const tr = state.transport;
  if (!tr.playing) return tr.baseTicks;
  if (tr.anchorMs == null) tr.anchorMs = now;
  return tr.baseTicks + Math.max(0, now - tr.anchorMs) * ticksPerMs();
}

function patternPlayingBar(trackIndex) {
  const tr = state.transport;
  if (!tr.playing) return 0;
  const t = state.tracks[trackIndex];
  if (!t || t.current >= t.count) return 0;
  const bars = t.patterns[t.current].length;
  if (!bars) return 0;
  const loop = bars * TICKS_PER_BAR;
  const pos = transportTicks();
  return Math.floor((pos % loop) / TICKS_PER_BAR) + 1;
}

function patternRemainingTicks(trackIndex) {
  const tr = state.transport;
  if (!tr.playing) return 0;
  const t = state.tracks[trackIndex];
  if (!t || t.current >= t.count) return 0;
  const bars = t.patterns[t.current].length;
  if (!bars) return 0;
  const loop = bars * TICKS_PER_BAR;
  const pos = transportTicks();
  const rest = loop - (pos % loop);
  return rest || loop;
}

function patternPlayingStep(trackIndex) {
  if (!state.transport.playing) return -1;
  if (!patternPlayingBar(trackIndex)) return -1;
  const pos = transportTicks();
  return Math.floor((pos % TICKS_PER_BAR) / TICKS_PER_STEP);
}

function liveRecording() { return !!state.recording; }

function trackPattern(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!t || t.current >= t.count) return null;
  return t.patterns[t.current];
}

function activePatternRef() {
  if (state.activePattern) {
    const { track, pattern } = state.activePattern;
    if (track >= 0 && track < 16 && pattern >= 0 && pattern < state.tracks[track].count) {
      return { track, pattern };
    }
  }
  const t = state.tracks[state.selectedTrack];
  if (t.current < t.count) return { track: state.selectedTrack, pattern: t.current };
  return null;
}

function setActivePattern(track, pattern) {
  const t = state.tracks[track];
  if (!t || pattern < 0 || pattern >= t.count) return;
  t.current = pattern;
  state.activePattern = { track, pattern };
}

function patternHasNotes(trackIndex, patternIndex) {
  const t = state.tracks[trackIndex];
  if (!t || patternIndex < 0 || patternIndex >= t.count) return false;
  return t.patterns[patternIndex].notes.size > 0;
}

function cloneNotes(notes) {
  const copy = new Map();
  for (const [key, list] of notes) copy.set(key, list.map((note) => ({ ...note })));
  return copy;
}

function pushUndo(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!t || t.current >= t.count) return;
  const p = t.patterns[t.current];
  t.undoState = {
    pattern: t.current,
    bars: p.length,
    notes: cloneNotes(p.notes),
    available: true,
  };
}

function undoAvailable(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!t || !t.undoState || !t.undoState.available) return false;
  return t.undoState.pattern === t.current && t.current < t.count;
}

function applyUndo(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!undoAvailable(trackIndex)) return false;
  const p = t.patterns[t.current];
  p.length = t.undoState.bars;
  p.notes = cloneNotes(t.undoState.notes);
  t.undoState.available = false;
  logAction(`Undo applied on T${trackIndex + 1} P${t.current + 1}`);
  return true;
}

function launchPattern(trackIndex, patternIndex) {
  const t = state.tracks[trackIndex];
  if (!t || patternIndex < 0 || patternIndex >= t.count) return false;
  setActivePattern(trackIndex, patternIndex);
  logAction(`Launch T${trackIndex + 1} P${patternIndex + 1}`);
  return true;
}

function createPattern(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!t || t.count >= 16) return false;
  const idx = t.count;
  t.patterns[idx] = { length: clamp(state.newPatternBars, 1, 8), notes: new Map(), editPage: 0 };
  t.count += 1;
  t.undoState = null;
  setActivePattern(trackIndex, idx);
  logAction(`Create T${trackIndex + 1} P${idx + 1} (${t.patterns[idx].length} bar${t.patterns[idx].length === 1 ? '' : 's'})`);
  return true;
}

function setPatternLength(trackIndex, patternIndex, bars) {
  const t = state.tracks[trackIndex];
  if (!t || patternIndex < 0 || patternIndex >= t.count) return;
  bars = clamp(bars, 1, 8);
  pushUndo(trackIndex);
  t.patterns[patternIndex].length = bars;
  if ((t.patterns[patternIndex].editPage || 0) >= bars) t.patterns[patternIndex].editPage = bars - 1;
  logAction(`Length T${trackIndex + 1} P${patternIndex + 1} = ${bars} bar${bars === 1 ? '' : 's'}`);
}

function doublePattern(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!t || t.current >= t.count) return;
  const p = t.patterns[t.current];
  if (p.length < 1 || p.length > 4) return;
  pushUndo(trackIndex);
  const oldBars = p.length;
  const clone = new Map();
  for (const [key, list] of p.notes) {
    const [barStr, stepStr] = key.split(':');
    const bar = Number(barStr), step = Number(stepStr);
    if (bar >= 0 && bar < oldBars) {
      clone.set(`${bar + oldBars}:${step}`, list.map((note) => ({ ...note })));
    }
  }
  for (const [key, list] of clone) p.notes.set(key, list);
  p.length = oldBars * 2;
  logAction(`Double T${trackIndex + 1} P${t.current + 1} -> ${p.length} bars`);
}

function clearPatternNotes(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!t || t.current >= t.count) return;
  const p = t.patterns[t.current];
  if (p.notes.size === 0) {
    logAction(`Clear notes T${trackIndex + 1} P${t.current + 1}: already empty`);
    return;
  }
  pushUndo(trackIndex);
  p.notes.clear();
  logAction(`Clear notes T${trackIndex + 1} P${t.current + 1}`);
}

function clearPatternParams(trackIndex) {
  const t = state.tracks[trackIndex];
  if (!t || t.current >= t.count) return;
  pushUndo(trackIndex);
  logAction(`Clear parameters T${trackIndex + 1} P${t.current + 1} (emulated)`);
}

function seqPageActive() {
  return (state.mode === 'patterns' || state.mode === 'keys') &&
    !state.rightAlt.mode && (state.seqPage.latched || state.seqPage.down);
}

function seqTargetTrack() {
  return state.mode === 'keys' ? keysTrack() : state.selectedTrack;
}

// 64-step page grid layout: row_up 7/6 are steps 1-8 and 9-16 of the first
// bar in the view, then rows 5/4, 3/2 and 1/0 for the next three bars. View 0
// shows bars 1-4, view 1 shows bars 5-8.
function seqPageBar(view, rowUp) {
  return (view & 1) * 4 + Math.floor((7 - rowUp) / 2) + 1;
}

function seqPageStep(col, rowUp) {
  return col + ((rowUp & 1) ? 0 : 8);
}

function seqStepNotes(p, bar, step) {
  return p.notes.get(`${bar - 1}:${step}`) || [];
}

function seqPitchOnStep(p, bar, step, pitch) {
  return seqStepNotes(p, bar, step).some((note) => note.pitch === pitch);
}

function seqAddPitches(p, bar, step, pitches, velocity = 100) {
  const key = `${bar - 1}:${step}`;
  const list = p.notes.get(key) || [];
  for (const pitch of pitches) {
    if (!list.some((note) => note.pitch === pitch)) {
      list.push({ pitch, velocity, length: TICKS_PER_STEP });
    }
  }
  p.notes.set(key, list);
}

function seqRemovePitch(p, bar, step, pitch) {
  const key = `${bar - 1}:${step}`;
  const list = seqStepNotes(p, bar, step).filter((note) => note.pitch !== pitch);
  if (list.length) p.notes.set(key, list);
  else p.notes.delete(key);
}

function seqDefaultPitch(t) {
  return t.seqLastNote != null ? t.seqLastNote : (t.drum ? 53 : 60);
}

function seqHeldLive() {
  const held = state.seqHeld;
  if (!held || !seqPageActive()) return false;
  const track = seqTargetTrack();
  if (held.track !== track) return false;
  const t = state.tracks[track];
  return !!(t && t.current < t.count && held.pattern === t.current);
}

function seqHeldLengthActive() {
  if (!seqHeldLive()) return false;
  const held = state.seqHeld;
  const now = performance.now();
  return held.startMs != null && (now - held.startMs) >= 2 * state.holdMs;
}

function toggleHeldStepPitch(track, pitch) {
  const held = state.seqHeld;
  if (!seqHeldLive() || held.track !== track) return false;
  const t = state.tracks[track];
  if (!t || t.current >= t.count) return false;
  const p = t.patterns[t.current];
  pushUndo(track);
  if (seqPitchOnStep(p, held.bar, held.step, pitch)) {
    seqRemovePitch(p, held.bar, held.step, pitch);
    logAction(`Seq T${track + 1} bar ${held.bar} step ${held.step + 1}: pitch ${pitch} removed`);
  } else {
    seqAddPitches(p, held.bar, held.step, [pitch]);
    logAction(`Seq T${track + 1} bar ${held.bar} step ${held.step + 1}: pitch ${pitch} added`);
  }
  if (state.seqStepPress) state.seqStepPress.modified = true;
  return true;
}

function heldPitchesForTrack(track) {
  const out = [];
  for (const key of state.heldNotes) {
    if (key.startsWith(`${track}:`)) out.push(Number(key.split(':')[1]));
  }
  for (const key of state.heldDrum) {
    if (key.startsWith(`${track}:`)) out.push(Number(key.split(':')[1]));
  }
  for (const key of state.xyHeldNotes) {
    if (key.startsWith(`${track}:`)) out.push(Number(key.split(':')[1]));
  }
  return Array.from(new Set(out));
}

function seqOffMap(p) {
  if (!p.seqOff) p.seqOff = new Map();
  return p.seqOff;
}

// Tap a step: a step with notes turns off and its notes are saved; tapping
// that empty step again restores them. An empty step with nothing saved gets
// the last played note (fallback C4 = 60 on an instrument track, 53 on a
// drum track).
function tapSeqStepAt(track, bar, step) {
  const t = state.tracks[track];
  if (!t || t.current >= t.count) return;
  const p = t.patterns[t.current];
  if (bar < 1 || bar > p.length) {
    logAction(`Seq step ${step + 1}: bar ${bar} is past pattern length (${p.length})`);
    return;
  }
  const key = `${bar - 1}:${step}`;
  const notes = seqStepNotes(p, bar, step);
  pushUndo(track);
  if (notes.length) {
    seqOffMap(p).set(key, notes.map((n) => ({ ...n })));
    p.notes.delete(key);
    logAction(`Seq T${track + 1} P${t.current + 1} bar ${bar} step ${step + 1} off (${notes.length} note${notes.length === 1 ? '' : 's'} saved)`);
    return;
  }
  const saved = seqOffMap(p).get(key);
  if (saved && saved.length) {
    p.notes.set(key, saved.map((n) => ({ ...n })));
    seqOffMap(p).delete(key);
    logAction(`Seq T${track + 1} P${t.current + 1} bar ${bar} step ${step + 1} on (restored ${saved.length} note${saved.length === 1 ? '' : 's'})`);
    return;
  }
  const pitch = seqDefaultPitch(t);
  seqAddPitches(p, bar, step, [pitch]);
  logAction(`Seq T${track + 1} P${t.current + 1} bar ${bar} step ${step + 1} pitch ${pitch} on`);
}

function pressSeqStep(ctx, row, col) {
  const rowUp = 7 - row;
  const view = state.seqView & 1;
  const bar = seqPageBar(view, rowUp);
  const step = seqPageStep(col, rowUp);
  const track = seqTargetTrack();
  const t = state.tracks[track];
  if (!t || t.current >= t.count) return;
  const p = t.patterns[t.current];
  if (bar < 1 || bar > p.length) {
    logAction(`Seq step ${step + 1}: bar ${bar} is past pattern length (${p.length})`);
    ctx.role = 'ignored';
    return;
  }
  // A later step pressed while a step is held sustains the held step's notes
  // up to that step (note length = target start - held start).
  if (state.seqHeld) {
    if (!seqHeldLive()) {
      state.seqHeld = null;
      state.seqStepPress = null;
    } else {
      const held = state.seqHeld;
      if (held.track !== track || held.pattern !== t.current) {
        ctx.role = 'ignored';
        return;
      }
      if (bar < held.bar || (bar === held.bar && step <= held.step)) {
        if (state.seqStepPress) state.seqStepPress.modified = true;
        ctx.role = 'ignored';
        return;
      }
      const now = ctx.startMs != null ? ctx.startMs : performance.now();
      if (held.startMs == null || (now - held.startMs) < 2 * state.holdMs) {
        if (state.seqStepPress) state.seqStepPress.modified = true;
        logAction(`Seq T${track + 1} bar ${held.bar} step ${held.step + 1}: hold twice as long to change length`);
        ctx.role = 'ignored';
        return;
      }
      const heldNotes = seqStepNotes(p, held.bar, held.step);
      if (heldNotes.length) {
        pushUndo(track);
        const heldStart = (held.bar - 1) * TICKS_PER_BAR + held.step * TICKS_PER_STEP;
        const targetStart = (bar - 1) * TICKS_PER_BAR + step * TICKS_PER_STEP;
        const length = targetStart - heldStart;
        for (const note of heldNotes) note.length = length;
        logAction(`Seq T${track + 1} bar ${held.bar} step ${held.step + 1}: notes sustained to bar ${bar} step ${step + 1} (${length} ticks)`);
      }
      if (state.seqStepPress) state.seqStepPress.modified = true;
      ctx.role = 'ignored';
      return;
    }
  }
  ctx.role = 'seqStep';
  const press = {
    pointerId: ctx.pointerId, track, pattern: t.current, bar, step, modified: false,
  };
  state.seqStepPress = press;
  state.seqHeld = {
    pointerId: ctx.pointerId, track, pattern: t.current, bar, step, startMs: ctx.startMs,
  };
  // Held live notes on this track toggle that pitch on the step when pressed.
  const heldNotes = heldPitchesForTrack(track);
  if (heldNotes.length) {
    pushUndo(track);
    const added = [];
    const removed = [];
    for (const pitch of heldNotes) {
      if (seqPitchOnStep(p, bar, step, pitch)) {
        seqRemovePitch(p, bar, step, pitch);
        removed.push(pitch);
      } else {
        seqAddPitches(p, bar, step, [pitch]);
        added.push(pitch);
      }
    }
    press.modified = true;
    if (added.length) logAction(`Seq T${track + 1} bar ${bar} step ${step + 1}: added held note${added.length === 1 ? '' : 's'} ${added.join(', ')}`);
    if (removed.length) logAction(`Seq T${track + 1} bar ${bar} step ${step + 1}: removed held note${removed.length === 1 ? '' : 's'} ${removed.join(', ')}`);
  }
  logAction(`Seq T${track + 1} bar ${bar} step ${step + 1} held`);
}

function releaseSeqStep(ctx, cancelled, now) {
  const press = state.seqStepPress;
  if (!press || press.pointerId !== ctx.pointerId) return;
  const held = !cancelled && now != null && (now - ctx.startMs) >= state.holdMs;
  const toggle = !cancelled && !press.modified && !held;
  state.seqStepPress = null;
  if (state.seqHeld && state.seqHeld.pointerId === ctx.pointerId) state.seqHeld = null;
  if (!toggle) return;
  tapSeqStepAt(press.track, press.bar, press.step);
}

function clearSeqPageState() {
  cancelPointersRole('seqStep');
  state.seqHeld = null;
  state.seqStepPress = null;
  state.seqView = 0;
}

function clearSeqPage() {
  state.seqPage.latched = false;
  state.seqPage.down = false;
  state.seqPage.startMs = 0;
  clearSeqPageState();
}

function clearRightAlt() {
  state.rightAlt.mode = null;
  state.rightAlt.trackPage = 0;
}

function openRightAlt() {
  if (state.rightAlt.mode) return;
  endFaderModes();
  state.patternBar.latched = false;
  state.patternBar.down = false;
  state.patternMute.latched = false;
  state.patternMute.down = false;
  state.keysLaunch.latched = false;
  state.keysLaunch.down = false;
  state.keysMute.latched = false;
  state.keysMute.down = false;
  clearDoubleState();
  resetBarsPress();
  clearSeqPage();
  if (state.mode === 'patterns') {
    state.rightAlt.mode = 'rows';
    state.rightAlt.trackPage = 0;
    logAction('Right column: row launcher (Up/Down change pattern page; Right closes)');
  } else if (state.mode === 'keys') {
    state.rightAlt.mode = 'tracks';
    state.rightAlt.trackPage = keysTrack() >= 8 ? 1 : 0;
    logAction('Right column: track selector (Up/Down change track page; Right closes)');
  }
}

function launchGridRow(row) {
  if (row < 0 || row > 7 || state.page < 0 || state.page > 1) return;
  const pattern = state.page * 8 + row;
  let launched = 0;
  for (let col = 0; col < 8; col++) {
    const track = state.bank * 8 + col;
    const t = state.tracks[track];
    if (!t || pattern >= t.count) continue;
    t.current = pattern;
    launched++;
  }
  if (launched) {
    const sel = state.tracks[state.selectedTrack];
    state.activePattern = { track: state.selectedTrack, pattern: sel.current };
  }
  logAction(`Row launch: pattern ${pattern + 1} on ${launched} track${launched === 1 ? '' : 's'} (bank ${state.bank === 0 ? '1-8' : '9-16'})`);
}

function rightAltPress(index) {
  if (state.rightAlt.mode === 'rows' && state.mode === 'patterns') {
    launchGridRow(index);
  } else if (state.rightAlt.mode === 'tracks' && state.mode === 'keys') {
    selectKeysTrack(state.rightAlt.trackPage * 8 + index);
  }
}

function pressSeqPage(ctx) {
  if (state.seqPage.down) return;
  endFaderModes();
  state.patternBar.latched = false;
  state.patternBar.down = false;
  state.patternMute.latched = false;
  state.patternMute.down = false;
  state.keysLaunch.latched = false;
  state.keysLaunch.down = false;
  state.keysMute.latched = false;
  state.keysMute.down = false;
  clearDoubleState();
  resetBarsPress();
  clearSnapshotDeleteHolds();
  state.seqPage.down = true;
  state.seqPage.startMs = ctx.startMs;
  ctx.role = 'seqPage';
  logAction('64-step page shown (held)');
}

function releaseSeqPage(ctx, now, cancelled) {
  if (!state.seqPage.down) return;
  state.seqPage.down = false;
  if (!cancelled) {
    const held = (now - ctx.startMs) >= state.holdMs;
    if (!held) state.seqPage.latched = !state.seqPage.latched;
    const open = state.seqPage.latched || state.seqPage.down;
    if (!open) {
      clearSeqPage();
      logAction('64-step page closed');
    } else if (held) {
      logAction('64-step page released (temporary hold)');
    } else {
      logAction('64-step page latched');
    }
  } else if (!(state.seqPage.latched || state.seqPage.down)) {
    clearSeqPage();
  }
}

/* =========================================================================
 * Filter / synth / level snapshots and transitions
 * ========================================================================= */

function bankIndex(bank) { return SNAPSHOT_BANKS.indexOf(bank); }
function isLevelBank(bank) { return bank === 'tape' || bank === 'fx1' || bank === 'fx2'; }
function bankOwnerTrack(bank) { return bank === 'tape' ? 13 : bank === 'fx1' ? 14 : bank === 'fx2' ? 15 : null; }
function bankTrackLimit(bank) { return bank === 'filter' ? 8 : 16; }
function bankParamCount(bank) {
  return bank === 'filter' ? 4 : bank === 'synth' ? 8 : bank === 'tape' ? 8 : 16;
}
function bankLabel(bank) {
  return bank === 'filter' ? 'filter' : bank === 'synth' ? 'parameter'
    : bank === 'tape' ? 'tape mix level' : bank === 'fx1' ? 'FX I send level' : 'FX II send level';
}
function bankValidTrack(bank, track) {
  if (track < 0 || track >= 16) return false;
  if (bank === 'filter') return track < 8;
  if (bank === 'synth') return true;
  return bankOwnerTrack(bank) === track;
}
function sendRowValue(row) { return Math.round(clamp(row, 0, 7) / 7 * MAX_RAW); }
function levelBankValues(bank) {
  if (bank === 'tape') {
    return Array.from({ length: 8 }, (_, i) =>
      TAPE_MIX_LEVELS[clamp(state.tapeMix[i] ?? 0, 0, TAPE_MIX_LEVELS.length - 1)]);
  }
  const field = bank === 'fx1' ? 'send1Row' : 'send2Row';
  return Array.from({ length: 16 }, (_, i) => sendRowValue(state.tracks[i][field]));
}
function applyLevelBankValues(bank, values) {
  if (bank === 'tape') {
    for (let i = 0; i < 8; i++) {
      let best = 0, bestDelta = Infinity;
      for (let step = 0; step < TAPE_MIX_LEVELS.length; step++) {
        const d = Math.abs(TAPE_MIX_LEVELS[step] - values[i]);
        if (d < bestDelta) { best = step; bestDelta = d; }
      }
      state.tapeMix[i] = best;
    }
    return;
  }
  const field = bank === 'fx1' ? 'send1Row' : 'send2Row';
  for (let i = 0; i < 16; i++) {
    let best = 0, bestDelta = Infinity;
    for (let row = 0; row <= 7; row++) {
      const d = Math.abs(sendRowValue(row) - values[i]);
      if (d < bestDelta) { best = row; bestDelta = d; }
    }
    state.tracks[i][field] = best;
  }
}
function fxStepForSendRow(row) {
  const value = sendRowValue(row);
  let best = 0, bestDelta = Infinity;
  for (let step = 0; step < FX_SEND_LEVELS.length; step++) {
    const d = Math.abs(FX_SEND_LEVELS[step] - value);
    if (d < bestDelta) { best = step; bestDelta = d; }
  }
  return best;
}
function sendRowForFxStep(step) {
  const value = FX_SEND_LEVELS[clamp(step, 0, FX_SEND_LEVELS.length - 1)];
  let best = 0, bestDelta = Infinity;
  for (let row = 0; row <= 7; row++) {
    const d = Math.abs(sendRowValue(row) - value);
    if (d < bestDelta) { best = row; bestDelta = d; }
  }
  return best;
}
function bankSnaps(bank, track) {
  if (bank === 'filter') return state.filterSnaps[track];
  if (bank === 'synth') return state.synthSnaps[track];
  if (bank === 'tape') return state.tapeSnaps;
  if (bank === 'fx1') return state.fx1Snaps;
  return state.fx2Snaps;
}
function bankLiveParams(bank, track) {
  if (bank === 'filter') return state.filterParams[track];
  if (bank === 'synth') return state.synthParams[track];
  return levelBankValues(bank);
}
function snapshotStored(bank, track, slot) {
  if (!bankValidTrack(bank, track) || slot < 0 || slot >= 7) return false;
  return bankSnaps(bank, track)[slot] != null;
}
function rightSnapshotBank(track) {
  if (track === 13) return 'tape';
  if (track === 14) return 'fx1';
  if (track === 15) return 'fx2';
  return 'filter';
}
function snapshotBankForCell(track, col) {
  return col < 4 ? 'synth' : rightSnapshotBank(track);
}

function snapshotRecall(bank, track, slot, quiet = false) {
  if (!snapshotStored(bank, track, slot)) return false;
  const snap = bankSnaps(bank, track)[slot];
  if (bank === 'filter') {
    state.filterOn[track] = snap.on;
    state.filterType[track] = snap.type;
    state.filterParams[track] = snap.params.slice();
  } else if (bank === 'synth') {
    state.synthParams[track] = snap.params.slice();
  } else {
    applyLevelBankValues(bank, snap.params);
  }
  state.snapshotActive[bankIndex(bank)] = slot;
  if (!quiet) logAction(`Recall ${bankLabel(bank)} snapshot S${slot + 1} on T${track + 1}`);
  return true;
}

function snapshotMatchesLive(bank, track, slot) {
  if (!snapshotStored(bank, track, slot)) return false;
  const snap = bankSnaps(bank, track)[slot];
  if (bank === 'filter') {
    if (state.filterOn[track] !== snap.on || state.filterType[track] !== snap.type) return false;
    for (let i = 0; i < 4; i++) {
      if (state.filterParams[track][i] !== snap.params[i]) return false;
    }
    return true;
  }
  if (bank !== 'synth') {
    const live = levelBankValues(bank);
    for (let i = 0; i < live.length; i++) if (live[i] !== snap.params[i]) return false;
    return true;
  }
  for (let i = 0; i < 8; i++) {
    if (state.synthParams[track][i] !== snap.params[i]) return false;
  }
  return true;
}

function snapshotAutoCapture(bank, track) {
  if (!state.autoCapture) return;
  for (let slot = 0; slot < 7; slot++) {
    if (snapshotMatchesLive(bank, track, slot)) return;
  }
  for (let slot = 0; slot < 7; slot++) {
    if (snapshotStored(bank, track, slot)) continue;
    snapshotStore(bank, track, slot, true);
    logAction(`Auto captured ${bank} snapshot S${slot + 1} on T${track + 1}`);
    return;
  }
}

function clearBankTransition(bank) {
  const bi = bankIndex(bank);
  state.transitions[bi] = null;
  state.transitionProgress[bi] = 0;
}

function clearBankSelection(bank) {
  state.snapshotActive[bankIndex(bank)] = null;
}

function snapshotStore(bank, track, slot, quiet = false) {
  if (!bankValidTrack(bank, track) || slot < 0 || slot >= 7) return false;
  const arr = bankSnaps(bank, track);
  if (bank === 'filter') {
    arr[slot] = {
      on: state.filterOn[track],
      type: state.filterType[track],
      params: state.filterParams[track].slice(),
    };
  } else if (bank === 'synth') {
    arr[slot] = { params: state.synthParams[track].slice() };
  } else {
    arr[slot] = { params: levelBankValues(bank) };
  }
  const tr = state.transitions[bankIndex(bank)];
  if (tr && tr.track === track && tr.to === slot) clearBankTransition(bank);
  if (!quiet) logAction(`Store ${bankLabel(bank)} snapshot S${slot + 1} on T${track + 1}`);
  return true;
}

function snapshotDelete(bank, track, slot) {
  if (!snapshotStored(bank, track, slot)) return false;
  bankSnaps(bank, track)[slot] = null;
  const bi = bankIndex(bank);
  if (state.snapshotActive[bi] === slot) state.snapshotActive[bi] = null;
  const tr = state.transitions[bi];
  if (tr && tr.track === track && tr.to === slot) clearBankTransition(bank);
  logAction(`Delete ${bank} snapshot S${slot + 1} on T${track + 1}`);
  return true;
}

function snapshotModulatorHeld(bank) {
  return state.snapshotModulator[bankIndex(bank)] != null;
}

function snapshotModulatorPress(ctx, bank) {
  const bi = bankIndex(bank);
  clearSnapshotHolds();
  state.snapshotModulator[bi] = { pointerId: ctx.pointerId };
  ctx.role = 'snapMod';
  ctx.modBank = bank;
  logAction(`${bank} modulator held`);
}

function snapshotModulatorRelease(ctx) {
  const bank = ctx.modBank;
  if (!bank) return;
  const bi = bankIndex(bank);
  const hold = state.snapshotModulator[bi];
  if (!hold || hold.pointerId !== ctx.pointerId) return;
  state.snapshotModulator[bi] = null;
}

// While bank's modulator is held, pressing one stored snapshot modulates from
// the current live settings to that snapshot.
function snapshotModulatorSelect(bank, track, slot) {
  if (!snapshotModulatorHeld(bank)) return false;
  if (snapshotStored(bank, track, slot)) snapshotStartTransition(bank, track, slot);
  return true;
}

function snapshotStartTransition(bank, track, to) {
  if (!snapshotStored(bank, track, to)) return false;
  const bi = bankIndex(bank);
  clearBankTransition(bank);
  snapshotAutoCapture(bank, track);
  state.snapshotActive[bi] = null;
  const live = bankLiveParams(bank, track);
  const fromValues = live.slice();
  const toSnap = bankSnaps(bank, track)[to];
  const remaining = patternRemainingTicks(track);
  const bpm = state.transport.bpm;
  let durationMs = 0;
  if (remaining > 0 && bpm > 0) durationMs = remaining / ((TICKS_PER_QUARTER * bpm) / 60000);
  if (!durationMs || durationMs < 20) {
    snapshotRecall(bank, track, to, true);
    logAction(`Snapshot ${bank} -> S${to + 1} (no playing time: jumped to target)`);
    return true;
  }
  state.transitions[bi] = {
    bank, track, to,
    startMs: performance.now(),
    durationMs,
    fromValues,
    toValues: toSnap.params.slice(),
  };
  state.transitionProgress[bi] = 0;
  logAction(`Snapshot modulation ${bank} -> S${to + 1} over ${Math.round(durationMs)} ms (ends with playing pattern)`);
  return true;
}

function updateTransitions(now) {
  for (let bi = 0; bi < SNAPSHOT_BANKS.length; bi++) {
    const tr = state.transitions[bi];
    if (!tr) continue;
    if (state.mode !== 'keys' || effectiveCorner() !== 'snapshot' ||
        keysTrack() !== tr.track ||
        !snapshotStored(tr.bank, tr.track, tr.to)) {
      state.transitions[bi] = null;
      state.transitionProgress[bi] = 0;
      logAction('Snapshot transition cancelled');
      continue;
    }
    const elapsed = now - tr.startMs;
    if (elapsed >= tr.durationMs) {
      snapshotRecall(tr.bank, tr.track, tr.to, true);
      state.transitions[bi] = null;
      state.transitionProgress[bi] = 1;
      logAction(`Snapshot modulation ${tr.bank} -> S${tr.to + 1} finished`);
      continue;
    }
    const p = clamp(elapsed / tr.durationMs, 0, 1);
    state.transitionProgress[bi] = p;
    const values = tr.fromValues.map((v, i) =>
      Math.round(v + (tr.toValues[i] - v) * p));
    if (tr.bank === 'filter') state.filterParams[tr.track] = values;
    else if (tr.bank === 'synth') state.synthParams[tr.track] = values;
    else applyLevelBankValues(tr.bank, values);
  }
}

/* =========================================================================
 * Scene and song cues (scene launch quantization)
 * ========================================================================= */

function resetSceneLabel() {
  if (!state) return;
  state.sceneLabel = { down: false, startMs: 0, target: null, pulseScene: null, long: false };
}

function sceneLabelColour(scene) {
  return SCENE_LABEL_PALETTE[(state.sceneColours.get(scene) || 0) & 7] || 0;
}

function sceneDefaultColour(scene, current) {
  const label = sceneLabelColour(scene);
  if (label) return label;
  return current ? 21 : 49;
}

function cycleSceneColour(scene) {
  const next = ((state.sceneColours.get(scene) || 0) + 1) & 7;
  state.sceneColours.set(scene, next);
  const name = next === 0 ? 'Purple (default)' : `colour ${next}`;
  logAction(`Scene ${scene + 1} label: ${name}`);
}

function sceneQuantOption() {
  return SCENE_QUANT_OPTIONS[clamp(state.sceneQuant, 0, SCENE_QUANT_OPTIONS.length - 1)] ||
    SCENE_QUANT_OPTIONS[1];
}

function makeCueSchedule() {
  const opt = sceneQuantOption();
  if (!state.transport.playing || (!opt.ticks && !opt.patternEnd)) {
    return { mode: 'immediate', target: 0, lastLoop: null };
  }
  if (opt.patternEnd) {
    const ap = activePatternRef();
    const bars = ap ? state.tracks[ap.track].patterns[ap.pattern].length : 0;
    if (!bars) return { mode: 'immediate', target: 0, lastLoop: null };
    return { mode: 'patternEnd', target: 0, lastLoop: null };
  }
  const ticks = transportTicks();
  return {
    mode: 'timed',
    target: (Math.floor(ticks / opt.ticks) + 1) * opt.ticks,
    lastLoop: null,
  };
}

function executeSceneCue(scene) {
  state.pendingScene = null;
  state.queuedScene = null;
  state.currentScene = scene;
  state.currentSongSlot = null;
  logAction(`Scene ${scene + 1} launched`);
}

function queueSceneCue(scene) {
  if (state.sceneLabel.down && state.sceneLabel.pulseScene == null) {
    // Label held blocks play; the Label+scene tap path is handled in the grid.
    logAction('Label held: scene launch blocked');
    return;
  }
  const schedule = makeCueSchedule();
  if (schedule.mode === 'immediate') {
    executeSceneCue(scene);
    return;
  }
  state.queuedScene = scene;
  state.pendingScene = { ...schedule, scene };
  logAction(`Scene ${scene + 1} queued (${sceneQuantOption().label})`);
}

function executeSongCue(slot) {
  state.pendingSong = null;
  state.queuedSong = null;
  const scene = state.songSlots.get(slot);
  state.currentSongSlot = slot;
  if (scene != null) state.currentScene = scene;
  if (!state.transport.playing) {
    state.transport.playing = true;
    state.transport.anchorMs = performance.now();
  }
  logAction(scene != null
    ? `Song slot ${slot + 1} -> scene ${scene + 1} launched`
    : `Song slot ${slot + 1} launched (empty)`);
}

function queueSongCue(slot) {
  if (state.sceneLabel.down) {
    logAction('Label held: song cue blocked');
    return;
  }
  const scene = state.songSlots.get(slot);
  if (scene == null) {
    logAction(`Song slot ${slot + 1} is empty`);
    return;
  }
  const schedule = makeCueSchedule();
  if (schedule.mode === 'immediate') {
    executeSongCue(slot);
    return;
  }
  state.queuedSong = slot;
  state.pendingSong = { ...schedule, slot };
  logAction(`Cue song slot ${slot + 1} -> scene ${scene + 1} (${sceneQuantOption().label})`);
}

function updatePendingLaunches(now = performance.now()) {
  const playing = state.transport.playing;
  const ticks = transportTicks(now);
  const due = (p) => {
    if (!p) return false;
    if (!playing || p.mode === 'immediate') return true;
    if (p.mode === 'timed') return ticks >= p.target;
    if (p.mode === 'patternEnd') {
      const ap = activePatternRef();
      const bars = ap ? state.tracks[ap.track].patterns[ap.pattern].length : 0;
      const loop = bars * TICKS_PER_BAR;
      if (!loop) return true;
      const loopPos = ticks % loop;
      if (p.lastLoop == null) {
        p.lastLoop = loopPos;
        return false;
      }
      const wrapped = loopPos < p.lastLoop;
      p.lastLoop = loopPos;
      return wrapped;
    }
    return false;
  };
  if (state.pendingScene && due(state.pendingScene)) {
    executeSceneCue(state.pendingScene.scene);
  }
  if (state.pendingSong && due(state.pendingSong)) {
    executeSongCue(state.pendingSong.slot);
  }
}

function updateRecordingTransport() {
  if (!state.recording) return;
  state.transport.playing = true;
  if (state.transport.anchorMs == null) state.transport.anchorMs = performance.now();
}

/* =========================================================================
 * Mode, overlay and transient-state helpers
 * ========================================================================= */

function keysColumn8Available() {
  return state.mode === 'keys' && !state.keysExpanded;
}

function isCustomKeysTrack(track = keysTrack()) {
  return track >= 8 && track !== 10 && track !== 12;
}

// Tracks 14..16 (zero-based 13..15) have the 2x8 BAR/SNAPSHOT top menu.
function customMenuTrack(track = keysTrack()) {
  return track === 13 || track === 14 || track === 15;
}

// Track 11 (zero-based 10) is a regular Keys page, with Keys or Drums chosen
// in User settings (Track 11: Keys/Drums).
function keysDrumActive(track = keysTrack()) {
  if (track === 10) return state.track11Mode === 'drums';
  const t = state.tracks[track];
  return !!(t && t.drum);
}

function effectiveCorner() {
  if (state.mode !== 'keys') return state.corner;
  if (isCustomKeysTrack()) {
    if (keysTrack() === 8) return 'bars';
    if (customMenuTrack()) return state.corner === 'snapshot' ? 'snapshot' : 'bars';
    return 'none';
  }
  return state.corner;
}

// Keys mode has its own track (the track selector can pick a track that is
// not the XY active track). Without a manual selection it follows the XY
// active track; an XY active track change snaps it back.
function keysTrack() {
  if (state.mode !== 'keys') return state.selectedTrack;
  return state.keysTrackManual ? state.keysTrack : state.selectedTrack;
}

// Track used by path-independent Keys/snapshot controls in the current mode.
function uiTrack() {
  return state.mode === 'keys' ? keysTrack() : state.selectedTrack;
}

function selectKeysTrack(track) {
  if (state.mode !== 'keys' || track < 0 || track >= 16) return;
  const previous = keysTrack();
  if (track !== previous) {
    endFaderModes();
    clearAllTransientKeysState(true);
    state.keysLaunch.latched = false;
    state.keysLaunch.down = false;
    state.keysMute.latched = false;
    state.keysMute.down = false;
    state.keysPagePopup = null;
    state.keysExpanded = false;
    state.column8View = 'blank';
  }
  state.keysTrack = track;
  if (track === state.selectedTrack) {
    state.keysTrackManual = false;
    state.keysTrackManualStock = null;
  } else {
    state.keysTrackManual = true;
    state.keysTrackManualStock = state.selectedTrack;
  }
  logAction(`Keys track: T${track + 1} (XY active T${state.selectedTrack + 1})`);
}

function keysCornerAvailable() {
  return state.mode === 'keys' && !state.keysExpanded &&
    (!isCustomKeysTrack() || customMenuTrack());
}

function patternBarActive() {
  return (state.mode === 'patterns' || state.mode === 'scenes') &&
    (state.patternBar.latched || state.patternBar.down);
}

function patternMuteActive() {
  return (state.mode === 'patterns' || state.mode === 'scenes') &&
    (state.patternMute.latched || state.patternMute.down);
}

// Keys Mute (CC 59) works only on the Keys drum page, never on the
// isomorphic instrument grid or in expanded view.
function keysMuteAvailable() {
  if (state.mode !== 'keys' || !keysColumn8Available() || isCustomKeysTrack()) return false;
  return keysDrumActive(keysTrack());
}

function keysMuteActive() {
  return keysMuteAvailable() && (state.keysMute.latched || state.keysMute.down);
}

function keysAnyMuted() {
  const t = state.tracks[keysTrack()];
  return !!(t && keysDrumActive(keysTrack()) && t.drumMutes.size > 0);
}

function keysLaunchActive() {
  return state.mode === 'keys' && keysColumn8Available() &&
    (state.keysLaunch.latched || state.keysLaunch.down);
}

// Launch overlay page: 0 shows patterns 1-8, 1 shows patterns 9-16. The page
// follows the active pattern; Shift shows page 2 while a create slot is still
// available there (8-15 patterns) so pattern 9 and later can be created.
function keysLaunchPage() {
  const t = state.tracks[keysTrack()];
  if (!t) return 0;
  if (state.shiftHeld && t.count >= 8 && t.count < 16) return 1;
  return t.current >= 8 ? 1 : 0;
}

function viewForMode(mode) {
  if (mode === 'fx1') return 'send1';
  if (mode === 'fx2') return 'send2';
  if (mode === 'volume') return 'volume';
  return 'blank';
}

function displayedColumn8() {
  return state.keysFaderHold ? viewForMode(state.keysFaderHold.mode) : state.column8View;
}

function createShiftActive() {
  if (!state.shiftHeld) return false;
  if (state.mode === 'patterns') return true;
  return state.mode === 'keys' && keysColumn8Available() && keysLaunchActive();
}

function activeFaderMode() {
  if (state.mode === 'patterns' || state.mode === 'scenes') {
    if (state.faders.hold) return state.faders.hold.mode;
    return state.faders.latch !== 'off' ? state.faders.latch : null;
  }
  if (state.mode === 'keys') {
    const view = displayedColumn8();
    if (view === 'send1') return 'fx1';
    if (view === 'send2') return 'fx2';
    if (view === 'volume') return 'volume';
  }
  return null;
}

function restoreFaderRows(saved) {
  if (!saved) return;
  for (let t = 0; t < 16; t++) {
    state.tracks[t].volumeRow = saved[t].volume;
    state.tracks[t].send1Row = saved[t].send1;
    state.tracks[t].send2Row = saved[t].send2;
  }
}

function saveFaderRows() {
  return state.tracks.map((t) => ({ volume: t.volumeRow, send1: t.send1Row, send2: t.send2Row }));
}

function endFaderModes() {
  if (state.faders.hold) {
    restoreFaderRows(state.faders.hold.saved);
    state.faders.hold = null;
  }
  state.faders.latch = 'off';
  if (state.keysFaderHold) {
    restoreFaderRows(state.keysFaderHold.saved);
    state.keysFaderHold = null;
  }
}

function cancelPointersRole(role, exceptPointerId = null) {
  for (const ctx of activePointers.values()) {
    if (ctx.role !== role) continue;
    if (exceptPointerId != null && ctx.pointerId === exceptPointerId) continue;
    if (ctx.holdTimer) { clearTimeout(ctx.holdTimer); ctx.holdTimer = null; }
    ctx.cancelled = true;
    ctx.consumed = true;
  }
}

function cancelDoublePress() {
  cancelPointersRole('double');
  state.doublePress = null;
}

function clearDoubleState() {
  cancelPointersRole('double');
  state.doublePress = null;
  state.doubleArmed = null;
}

function clearClearState() {
  cancelPointersRole('clear');
  state.clearPress = null;
  state.clearArmed = null;
}

function clearUndoPress() {
  cancelPointersRole('undo');
  state.undoPress = null;
}

function clearSnapshotHolds() {
  cancelPointersRole('snapPress');
  cancelPointersRole('snapDelete');
  state.snapshotPress = null;
  state.snapshotArmed = null;
  state.snapshotDeletePress = null;
  state.snapshotDeleteArmed = null;
}

function clearSnapshotDeleteHolds() {
  cancelPointersRole('snapDelete');
  state.snapshotDeletePress = null;
  state.snapshotDeleteArmed = null;
}

function clearSnapshotTransition() {
  state.transitions = [null, null, null, null, null];
  state.transitionProgress = [0, 0, 0, 0, 0];
}

function clearMorphState() {
  state.snapshotActive = [null, null, null, null, null];
  state.snapshotModulator = [null, null, null, null, null];
}

function resetBarsPress() {
  cancelPointersRole('bar');
  state.barPress = null;
}

function clearAllTransientKeysState(includeMorph = true) {
  clearSnapshotHolds();
  clearSnapshotTransition();
  if (includeMorph) clearMorphState();
  clearDoubleState();
  clearClearState();
  clearUndoPress();
  resetBarsPress();
  cancelPointersRole('seqStep');
  state.seqHeld = null;
  state.seqStepPress = null;
  cancelPointersRole('keysMute');
  state.keysMute.down = false;
  state.bendHeld.clear();
  state.heldNotes.clear();
  state.heldDrum.clear();
}

function resetKeysLayoutState(resetCorner) {
  endFaderModes();
  clearAllTransientKeysState(true);
  state.keysLaunch.latched = false;
  state.keysLaunch.down = false;
  state.keysMute.latched = false;
  state.keysMute.down = false;
  state.keysPagePopup = null;
  if (resetCorner) {
    state.corner = 'bars';
    state.column8View = 'blank';
  }
}

function setMode(mode) {
  if (mode === state.mode) return;
  endFaderModes();
  clearAllTransientKeysState(true);
  state.patternBar.latched = false;
  state.patternBar.down = false;
  state.patternMute.latched = false;
  state.patternMute.down = false;
  state.keysLaunch.latched = false;
  state.keysLaunch.down = false;
  state.keysMute.latched = false;
  state.keysMute.down = false;
  state.keysPagePopup = null;
  state.perfDown = false;
  state.perfPressInPerf = false;
  state.perfHeld.clear();
  state.mode = mode;
  state.keysExpanded = false;
  state.keysTrack = state.selectedTrack;
  state.keysTrackManual = false;
  state.keysTrackManualStock = null;
  clearSeqPage();
  clearRightAlt();
  state.corner = 'bars';
  state.column8View = 'blank';
  resetSceneLabel();
  logAction(`Mode: ${MODE_NAMES[mode]}`);
}

function setSelectedTrack(index) {
  if (index === state.selectedTrack) return;
  endFaderModes();
  clearAllTransientKeysState(true);
  state.patternBar.latched = false;
  state.patternBar.down = false;
  state.patternMute.latched = false;
  state.patternMute.down = false;
  state.keysLaunch.latched = false;
  state.keysLaunch.down = false;
  state.keysMute.latched = false;
  state.keysMute.down = false;
  state.keysPagePopup = null;
  state.keysExpanded = false;
  // The top-corner subpage persists across XY track changes; column 8
  // returns to blank.
  state.column8View = 'blank';
  state.activePattern = null;
  const snapped = state.mode === 'keys' && state.keysTrackManual &&
    state.keysTrackManualStock !== index;
  state.selectedTrack = index;
  if (snapped) {
    state.keysTrackManual = false;
    state.keysTrackManualStock = null;
    if (state.rightAlt.mode === 'tracks') clearRightAlt();
    logAction(`Keys mode snapped to XY active track T${index + 1}`);
  }
  if (!state.keysTrackManual) state.keysTrack = index;
  logAction(`Active track: T${index + 1}`);
}

function cycleCorner(dir) {
  if (!keysCornerAvailable()) return;
  let next;
  if (customMenuTrack()) {
    next = state.corner === 'snapshot' ? 'bars' : 'snapshot';
  } else {
    const i = CORNER_ORDER.indexOf(state.corner);
    next = CORNER_ORDER[(i + dir + CORNER_ORDER.length) % CORNER_ORDER.length];
  }
  state.corner = next;
  clearSnapshotHolds();
  clearSnapshotTransition();
  clearMorphState();
  clearClearState();
  resetBarsPress();
  cancelPointersRole('seqStep');
  state.seqHeld = null;
  state.seqStepPress = null;
  state.bendHeld.clear();
  // The OP-XY screen shows the page name as a reminder when the Keys
  // subpage changes at the top (stock popup line).
  state.keysPagePopup = { name: CORNER_NAMES[next], until: performance.now() + 1600 };
  logAction(`Keys page: ${CORNER_NAMES[next]}`);
}

function column8Views() {
  return ['blank', 'velocity', 'volume', 'send1', 'send2'];
}

function cycleColumn8(dir) {
  if (!keysColumn8Available()) return;
  const views = column8Views();
  let i = views.indexOf(displayedColumn8());
  if (i < 0) i = 0;
  state.column8View = views[(i + dir + views.length) % views.length];
  state.keysFaderHold = null;
  logAction(`Keys column 8: ${COLUMN_VIEW_NAMES[state.column8View]}`);
}

function applyLiveFilterEdit(track, paramIndex, raw) {
  const tr = state.transitions[0];
  if (tr && tr.track === track) {
    clearBankTransition('filter');
    logAction('Filter transition cancelled by manual edit');
  }
  state.filterParams[track][paramIndex] = clamp(Math.round(raw), 0, MAX_RAW);
}

/* =========================================================================
 * Web MIDI bridge
 * ========================================================================= */

const OPXY_MTP_HINT = 'If the OP-XY shows as "OP-XY Disk" on the computer, it is in MTP mode. On the OP-XY press COM, then M4, then press M4 again to eject. USB MIDI returns when MTP ends. Reload the page, then click Connect MIDI.';
const MIDI_PERMISSION_HINT = 'MIDI permission is blocked for this page. In Chrome click the controls icon left of the address bar, open Site settings, set MIDI devices to Allow, reload, then click Connect MIDI. If this page is in an embedded preview, open it in its own browser tab.';

function isOpxyPort(port) {
  const name = String(port && port.name || '').normalize('NFKD').replace(/[^a-z0-9]/gi, '').toLowerCase();
  if (name.includes('opxy')) return true;
  const manufacturer = String(port && port.manufacturer || '').toLowerCase();
  return manufacturer.includes('teenage engineering') && name.includes('xy');
}

function connectedMidiPorts(access, kind) {
  if (!access || !access[kind]) return [];
  // Chrome keeps disconnected ports in the map until reload; ignore them so a
  // stale OP-XY entry is not shown or selected as a live output.
  return Array.from(access[kind].values()).filter((port) => !port.state || port.state === 'connected');
}

function midiPortsSummary(ports) {
  return ports.length ? ports.map((port) => port.name || port.id || 'unnamed').join(', ') : 'none';
}

function midiHelpText(lines) {
  if (!dom.midiHelp) return;
  const unique = Array.from(new Set((lines || []).filter(Boolean)));
  if (!unique.length) {
    dom.midiHelp.hidden = true;
    dom.midiHelp.innerHTML = '';
    return;
  }
  dom.midiHelp.innerHTML = unique.map((line) => `<div>${escapeHtml(line)}</div>`).join('');
  dom.midiHelp.hidden = false;
}

function midiEnvironmentProblems() {
  const problems = [];
  if (window.isSecureContext === false) {
    problems.push('This page is not a secure context. Web MIDI needs HTTPS, 127.0.0.1/localhost, or a file page in browsers that allow it. On this computer run "python3 -m http.server 8000" in the emulator folder and open 127.0.0.1:8000. A phone page at 192.168.x.x over plain HTTP is not secure.');
  }
  if (typeof navigator.requestMIDIAccess !== 'function') {
    problems.push(window.isSecureContext === false
      ? 'The browser also hides navigator.requestMIDIAccess on this page.'
      : 'This browser has no Web MIDI API. Use desktop Chrome, Edge or Firefox, or Chrome on Android. Safari and Firefox on Android do not support Web MIDI.');
  }
  if (window.self !== window.top) {
    try {
      const policy = document.permissionsPolicy || document.featurePolicy;
      if (policy && typeof policy.allowsFeature === 'function' && !policy.allowsFeature('midi')) {
        problems.push('This page is inside an embedded frame that blocks Web MIDI. Open the emulator in its own browser tab.');
      }
    } catch (err) { /* ignore policy API differences */ }
  }
  return problems;
}

async function refreshMidiPermissionHint() {
  if (!navigator.permissions || typeof navigator.permissions.query !== 'function') return;
  let permission = null;
  try {
    const status = await navigator.permissions.query({ name: 'midi' });
    permission = status ? status.state : null;
  } catch (err) {
    return;
  }
  if (midi.access || permission !== 'denied') return;
  const help = midiEnvironmentProblems();
  help.push(MIDI_PERMISSION_HINT);
  midiHelpText(help);
}

function midiSend(bytes, description) {
  if (!midi.connected) return;
  if (!midi.output) {
    const now = performance.now();
    if (now - midi.lastNoOutputLog > 2500) {
      midi.lastNoOutputLog = now;
      logMidi('warn', 'No MIDI output selected. Choose OP-XY in Output.');
    }
    return;
  }
  try {
    midi.output.send(bytes);
    logMidi('midi-out', `\u2192 [${bytes.map((b) => b.toString(16).padStart(2, '0')).join(' ')}] ${description}`);
  } catch (err) {
    logMidi('err', `MIDI send failed: ${err && err.message ? err.message : err}`);
  }
}

function midiPress(ctx) {
  if (ctx.midiNote != null) {
    const velocity = ctx.midiNoteVelocity != null ? ctx.midiNoteVelocity : 127;
    midiSend([0x90, ctx.midiNote, velocity], `note ${ctx.midiNote} on vel ${velocity}`);
  } else if (ctx.midiCc != null) {
    midiSend([0xb0, ctx.midiCc, 127], `CC ${ctx.midiCc} 127`);
  }
}

function midiRelease(ctx) {
  if (ctx.midiNote != null) {
    midiSend([0x80, ctx.midiNote, 0], `note ${ctx.midiNote} off`);
  } else if (ctx.midiCc != null) {
    midiSend([0xb0, ctx.midiCc, 0], `CC ${ctx.midiCc} 0`);
  }
}

function refreshMidiInputs() {
  if (!dom.midiInput) return;
  const prev = dom.midiInput.value;
  dom.midiInput.innerHTML = '';
  if (!midi.access) {
    const opt = document.createElement('option');
    opt.value = ''; opt.textContent = 'No MIDI access';
    dom.midiInput.appendChild(opt);
    midi.input = null;
    return;
  }
  const none = document.createElement('option');
  none.value = ''; none.textContent = '-- none (log only) --';
  dom.midiInput.appendChild(none);
  const inputs = connectedMidiPorts(midi.access, 'inputs');
  for (const input of inputs) {
    const opt = document.createElement('option');
    opt.value = input.id;
    opt.textContent = `${input.name || 'MIDI input'}${input.manufacturer ? ' (' + input.manufacturer + ')' : ''}`;
    dom.midiInput.appendChild(opt);
  }
  if (midi.inputManualEmpty) dom.midiInput.value = '';
  else if (prev && Array.from(dom.midiInput.options).some((o) => o.value === prev)) dom.midiInput.value = prev;
  else {
    const opxy = inputs.find(isOpxyPort);
    dom.midiInput.value = opxy ? opxy.id : '';
  }
  attachMidiInput();
}

// A held XY key: source notes on the XY target track. It sets the last-note
// memory, is added when a 64-step page step is pressed, and toggles its pitch
// on a step that is already held.
function setXyNoteHeld(note, down) {
  if (note < 0 || note > 127) return;
  if (down) {
    const track = state.mode === 'keys' ? keysTrack() : state.selectedTrack;
    state.xyHeldNotes.add(`${track}:${note}`);
    const t = state.tracks[track];
    if (t) t.seqLastNote = note;
    if (seqHeldLive() && state.seqHeld.track === track) toggleHeldStepPitch(track, note);
    logAction(`XY key ${note} ${down ? 'held' : 'released'} (T${track + 1})`);
  } else {
    for (const held of Array.from(state.xyHeldNotes)) {
      if (held.endsWith(`:${note}`)) state.xyHeldNotes.delete(held);
    }
    logAction(`XY key ${note} released`);
  }
  renderNow();
}

function attachMidiInput() {
  if (midi.input) {
    try { midi.input.onmidimessage = null; } catch (err) { /* ignore */ }
  }
  midi.input = null;
  if (!midi.access || !dom.midiInput) return;
  const id = dom.midiInput.value;
  if (!id) return;
  const input = midi.access.inputs.get(id);
  if (!input) return;
  midi.input = input;
  input.onmidimessage = (ev) => {
    const bytes = Array.from(ev.data || []);
    const data = bytes.map((b) => b.toString(16).padStart(2, '0')).join(' ');
    logMidi('midi-in', `\u2190 [${data}] ${input.name || 'MIDI in'}`);
    // Incoming note messages stand in for XY keys: they set the last-note
    // memory, count as held notes on the XY target track, and toggle that
    // pitch on a held 64-step page step.
    const status = (bytes[0] || 0) & 0xf0;
    if (bytes.length >= 2 && (status === 0x90 || status === 0x80)) {
      const on = status === 0x90 && (bytes[2] || 0) > 0;
      setXyNoteHeld(bytes[1], on);
    }
  };
}

function refreshMidiOutputs() {
  if (!dom.midiOutput) return;
  const prev = dom.midiOutput.value;
  dom.midiOutput.innerHTML = '';
  if (!midi.access) {
    const opt = document.createElement('option');
    opt.value = ''; opt.textContent = 'No MIDI access';
    dom.midiOutput.appendChild(opt);
    midi.output = null;
    return;
  }
  const outputs = connectedMidiPorts(midi.access, 'outputs');
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = outputs.length ? '-- select output --' : 'No MIDI outputs found';
  dom.midiOutput.appendChild(placeholder);
  for (const output of outputs) {
    const opt = document.createElement('option');
    opt.value = output.id;
    opt.textContent = `${output.name || 'MIDI output'}${output.manufacturer ? ' (' + output.manufacturer + ')' : ''}`;
    dom.midiOutput.appendChild(opt);
  }
  const opxy = outputs.find(isOpxyPort);
  if (midi.outputManualEmpty) dom.midiOutput.value = '';
  else if (prev && outputs.some((o) => o.id === prev)) dom.midiOutput.value = prev;
  else if (opxy) dom.midiOutput.value = opxy.id;
  else dom.midiOutput.value = '';
  midi.output = dom.midiOutput.value ? midi.access.outputs.get(dom.midiOutput.value) || null : null;
}

function updateMidiStatus(text, cls) {
  if (!dom.midiStatus) return;
  dom.midiStatus.textContent = text;
  dom.midiStatus.className = 'mini-status' + (cls ? ' ' + cls : '');
  if (dom.midiConnect) dom.midiConnect.textContent = midi.connected ? 'Disconnect MIDI' : 'Connect MIDI';
  if (dom.midiConnect) dom.midiConnect.classList.toggle('primary', midi.connected);
}

function refreshMidiStatus() {
  if (!midi.access) return;
  const outputs = connectedMidiPorts(midi.access, 'outputs');
  const opxyOut = outputs.find(isOpxyPort);
  const selected = midi.output && midi.output.state !== 'disconnected' ? midi.output : null;
  const help = [];
  let text;
  let cls;
  if (selected) {
    const name = selected.name || selected.id || 'MIDI output';
    text = `Connected: ${name}`;
    cls = isOpxyPort(selected) ? 'ok' : 'warn';
    if (!isOpxyPort(selected)) help.push(`${name} is not named OP-XY. Pick OP-XY in Output if it is listed.`);
  } else if (!outputs.length) {
    text = 'Connected, but no MIDI outputs found';
    cls = 'warn';
    help.push('No MIDI outputs are visible. Check that the OP-XY is on and connected by a USB data cable.');
    help.push(OPXY_MTP_HINT);
  } else if (!opxyOut) {
    text = `No OP-XY output found (${outputs.length} other output${outputs.length === 1 ? '' : 's'})`;
    cls = 'warn';
    help.push(`Outputs visible: ${midiPortsSummary(outputs)}.`);
    help.push(OPXY_MTP_HINT);
    help.push('Pick another output manually only if you know it is the OP-XY.');
  } else {
    text = 'Connected, but no output selected';
    cls = 'warn';
    help.push('Pick OP-XY in the Output list.');
  }
  updateMidiStatus(text, cls);
  midiHelpText(help);
}

async function connectMidi() {
  if (midi.access) {
    disconnectMidi();
    return;
  }
  const envProblems = midiEnvironmentProblems();
  if (typeof navigator.requestMIDIAccess !== 'function') {
    updateMidiStatus('Web MIDI not supported by this browser', 'err');
    logAction('Web MIDI is not supported in this browser. Use Chrome or Edge on desktop, or Chrome on Android.');
    logMidi('err', 'Web MIDI API is not available in this browser.');
    midiHelpText(envProblems);
    return;
  }
  if (window.isSecureContext === false) {
    updateMidiStatus('Web MIDI needs a secure page', 'err');
    logAction('Web MIDI needs a secure page. Run python3 -m http.server 8000 in the emulator folder and open 127.0.0.1:8000.');
    logMidi('err', 'Page is not a secure context; Web MIDI is blocked.');
    midiHelpText(envProblems);
    return;
  }
  try {
    updateMidiStatus('Requesting MIDI access...', 'warn');
    logMidi('sys', 'Requesting MIDI access...');
    const access = await navigator.requestMIDIAccess({ sysex: false });
    midi.access = access;
    midi.connected = true;
    midi.outputManualEmpty = false;
    midi.inputManualEmpty = false;
    midi.lastNoOutputLog = -Infinity;
    access.onstatechange = (ev) => {
      refreshMidiOutputs();
      refreshMidiInputs();
      const port = ev && ev.port;
      if (port) logMidi('sys', `MIDI device state changed: ${port.type || 'port'} ${port.state || 'changed'}: ${port.name || port.id || 'unknown'}`);
      else logMidi('sys', 'MIDI device state changed');
      const outputs = connectedMidiPorts(access, 'outputs');
      const inputs = connectedMidiPorts(access, 'inputs');
      logMidi('sys', `Outputs: ${midiPortsSummary(outputs)}; inputs: ${midiPortsSummary(inputs)}`);
      refreshMidiStatus();
    };
    refreshMidiOutputs();
    refreshMidiInputs();
    const outputs = connectedMidiPorts(access, 'outputs');
    const inputs = connectedMidiPorts(access, 'inputs');
    logMidi('sys', `MIDI connected. Outputs: ${midiPortsSummary(outputs)}; inputs: ${midiPortsSummary(inputs)}`);
    if (!outputs.length || !outputs.some(isOpxyPort)) {
      logMidi('warn', outputs.length ? 'No output named OP-XY is visible.' : 'No MIDI outputs are visible.');
      logMidi('warn', OPXY_MTP_HINT);
    }
    refreshMidiStatus();
  } catch (err) {
    const raw = err && err.message ? err.message : String(err || '');
    const name = err && err.name ? err.name : '';
    midi.access = null;
    midi.connected = false;
    midi.output = null;
    midi.input = null;
    refreshMidiOutputs();
    refreshMidiInputs();
    const denied = name === 'NotAllowedError' || name === 'SecurityError';
    if (denied) {
      updateMidiStatus('MIDI permission blocked', 'err');
      logAction('MIDI permission is blocked for this page. Allow MIDI in the site controls, reload, then click Connect MIDI.');
    } else {
      updateMidiStatus(`MIDI access failed: ${raw}`, 'err');
      logAction(`MIDI access failed: ${raw}`);
    }
    logMidi('err', `MIDI access failed: ${name || 'Error'}${raw ? ' - ' + raw : ''}`);
    const help = envProblems.slice();
    if (denied) {
      help.push(MIDI_PERMISSION_HINT);
    } else if (!help.length) {
      help.push('Web MIDI needs a secure page (HTTPS, 127.0.0.1/localhost, or a file page if supported). If this keeps failing, open the emulator in desktop Chrome or Edge.');
    }
    midiHelpText(help);
  }
}

function disconnectMidi() {
  if (midi.input) {
    try { midi.input.onmidimessage = null; } catch (err) { /* ignore */ }
  }
  if (midi.access) {
    try { midi.access.onstatechange = null; } catch (err) { /* ignore */ }
  }
  midi.access = null;
  midi.output = null;
  midi.input = null;
  midi.connected = false;
  midi.outputManualEmpty = false;
  midi.inputManualEmpty = false;
  midi.lastNoOutputLog = -Infinity;
  refreshMidiOutputs();
  refreshMidiInputs();
  updateMidiStatus('Disconnected', '');
  logMidi('sys', 'MIDI disconnected');
  midiHelpText(midiEnvironmentProblems());
  refreshMidiPermissionHint();
}

/* =========================================================================
 * Pointer input plumbing
 * ========================================================================= */

function scheduleHold(ctx, delayMs, fn) {
  if (ctx.holdTimer) clearTimeout(ctx.holdTimer);
  ctx.holdTimer = setTimeout(() => {
    ctx.holdTimer = null;
    if (ctx.cancelled || ctx.consumed) return;
    if (!activePointers.has(ctx.pointerId)) return;
    fn(ctx);
    renderNow(performance.now());
  }, delayMs);
}

function padVelocityValue() {
  const v = state && state.padVelocity != null ? state.padVelocity : 100;
  return clamp(Math.round(v), 1, 127);
}

function physicalMidiCc(kind, id) {
  if (kind === 'top') return TOP_DEFS[id].cc;
  if (kind === 'right') return RIGHT_DEFS[id].cc;
  if (kind === 'proTop') return PRO_TOP_DEFS[id].cc;
  if (kind === 'proLeft') return PRO_LEFT_DEFS[id].cc;
  if (kind === 'proRight') return RIGHT_DEFS[id].cc;
  if (kind === 'proTrackSelect') return 101 + id;
  if (kind === 'proTrackControl') return PRO_TRACK_CONTROLS[id].cc;
  return null;
}

function onPointerDown(ev, kind, id) {
  if (ev.pointerType === 'mouse' && ev.button !== 0) return;
  if (activePointers.has(ev.pointerId)) return;
  ev.preventDefault();
  // The shared right-column DOM is the Pro physical right column when the Pro
  // model is selected; route it through the Pro translation and LED path.
  if (state.model === 'pro' && kind === 'right') kind = 'proRight';
  const now = performance.now();
  const ctx = {
    pointerId: ev.pointerId,
    kind, id,
    physicalKind: kind,
    physicalId: id,
    startMs: now,
    consumed: false,
    cancelled: false,
    holdTimer: null,
    role: null,
    gridIndex: kind === 'grid' ? id : null,
  };
  if (kind === 'grid') {
    ctx.row = Math.floor(id / 8);
    ctx.col = id % 8;
    ctx.midiNote = padNote(ctx.row, ctx.col);
    if (state.model === 'pro') {
      ctx.velocity = padVelocityValue();
      ctx.midiNoteVelocity = ctx.velocity;
    } else {
      ctx.midiNoteVelocity = 127;
    }
  } else {
    ctx.midiCc = physicalMidiCc(kind, id);
  }
  activePointers.set(ev.pointerId, ctx);
  try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch (err) { /* ignore */ }
  midiPress(ctx);
  pressControl(ctx);
  renderNow(performance.now());
}

function onPointerEnd(ev) {
  const ctx = activePointers.get(ev.pointerId);
  if (!ctx) return;
  activePointers.delete(ev.pointerId);
  if (ctx.holdTimer) { clearTimeout(ctx.holdTimer); ctx.holdTimer = null; }
  const cancelled = ev.type === 'pointercancel';
  midiRelease(ctx);
  releaseControl(ctx, performance.now(), cancelled);
  renderNow(performance.now());
}

function cancelAllPointers() {
  for (const ctx of Array.from(activePointers.values())) {
    if (ctx.holdTimer) { clearTimeout(ctx.holdTimer); ctx.holdTimer = null; }
    ctx.cancelled = true;
    midiRelease(ctx);
    try { releaseControl(ctx, performance.now(), true); } catch (err) { /* ignore */ }
  }
  activePointers.clear();
  state.shiftHeld = false;
  for (const t of state.tracks) { /* release visuals */ }
}

function pressControl(ctx) {
  if (ctx.physicalKind && ctx.physicalKind.indexOf('pro') === 0) { pressProPhysical(ctx); return; }
  if (ctx.kind === 'top') pressTop(ctx);
  else if (ctx.kind === 'right') pressRight(ctx);
  else if (ctx.kind === 'grid') pressGrid(ctx);
}

function releaseControl(ctx, now, cancelled) {
  if (ctx.kind === 'top') { /* top buttons act on press only */ return; }
  if (ctx.kind === 'right') releaseRight(ctx, now, cancelled);
  else if (ctx.kind === 'grid') releaseGrid(ctx, now, cancelled);
}

function inertProButton(ctx, name) {
  ctx.kind = 'none';
  ctx.role = 'ignored';
  logAction(`Pro ${name} is unused`);
}

function setLogicalRight(ctx, id) {
  const physicalKind = ctx.physicalKind, physicalId = ctx.physicalId;
  ctx.kind = 'right';
  ctx.id = id;
  ctx.physicalKind = physicalKind;
  ctx.physicalId = physicalId;
  pressRight(ctx);
}

function setLogicalTop(ctx, id) {
  const physicalKind = ctx.physicalKind, physicalId = ctx.physicalId;
  ctx.kind = 'top';
  ctx.id = id;
  ctx.physicalKind = physicalKind;
  ctx.physicalId = physicalId;
  pressTop(ctx);
}

function pressProVelocityView(ctx) {
  if (state.mode !== 'keys' || !keysColumn8Available()) { inertProButton(ctx, 'Vel'); return; }
  endFaderModes();
  state.keysLaunch.latched = false;
  state.keysLaunch.down = false;
  state.column8View = displayedColumn8() === 'velocity' ? 'blank' : 'velocity';
  logAction(`Keys column 8: ${COLUMN_VIEW_NAMES[state.column8View]}`);
  ctx.kind = 'none';
  ctx.role = 'ignored';
}

function pressProPhysical(ctx) {
  const kind = ctx.physicalKind, id = ctx.physicalId;
  if (kind === 'proTop') {
    switch (id) {
      case 0: setLogicalRight(ctx, 7); return; // Shift CC90 -> logical Shift
      case 1: setLogicalTop(ctx, 2); return;      // Left arrow
      case 2: setLogicalTop(ctx, 3); return;      // Right arrow
      case 3: setLogicalTop(ctx, 4); return;      // Session
      case 4: setLogicalTop(ctx, 6); return;      // Keys
      case 5: inertProButton(ctx, 'Chord'); return;
      case 6: setLogicalRight(ctx, 0); return;    // Custom -> Performance page
      case 7:                                     // Sequencer -> 64-step page
        if (state.mode === 'patterns' || state.mode === 'keys') setLogicalRight(ctx, 2);
        else inertProButton(ctx, 'Sequencer');
        return;
      case 8: setLogicalTop(ctx, 5); return;      // Projects -> Scene
      default: inertProButton(ctx, 'Logo'); return;
    }
  }
  if (kind === 'proLeft') {
    if (id === 0) { setLogicalTop(ctx, 0); return; } // Up
    if (id === 1) { setLogicalTop(ctx, 1); return; } // Down
    if (id === 6) {                                  // Play: toggle transport
      toggleTransport();
      ctx.kind = 'none';
      ctx.role = 'ignored';
      return;
    }
    if (id === 7) {                                  // Record: toggle recording
      state.recording = !state.recording;
      if (state.recording) updateRecordingTransport();
      logAction(`Pro Record ${state.recording ? 'on' : 'off'}`);
      ctx.kind = 'none';
      ctx.role = 'ignored';
      return;
    }
    inertProButton(ctx, PRO_LEFT_DEFS[id].name);
    return;
  }
  if (kind === 'proRight') {
    const i = id;
    const mode = state.mode;
    if (state.rightAlt.mode && (mode === 'patterns' || mode === 'keys')) {
      setLogicalRight(ctx, i); // raw physical pad in row launcher / track selector
      return;
    }
    if (mode === 'settings') { inertProButton(ctx, PRO_RIGHT_NAMES[i]); return; }
    if (mode === 'performance') {
      if (i === 0) setLogicalRight(ctx, 0);
      else inertProButton(ctx, PRO_RIGHT_NAMES[i]);
      return;
    }
    if (mode === 'scenes') {
      switch (i) {
        case 0: setLogicalRight(ctx, 0); return;  // Pattern -> Performance
        case 1: inertProButton(ctx, 'Steps'); return; // CC79 inert in Scene
        case 2: setLogicalRight(ctx, 1); return;  // View
        case 3: setLogicalRight(ctx, 2); return;  // Vel -> Scene Label
        case 4: case 5: case 6: inertProButton(ctx, PRO_RIGHT_NAMES[i]); return;
        default: inertProButton(ctx, 'Print'); return;
      }
    }
    if (mode === 'patterns' || mode === 'keys') {
      switch (i) {
        case 0: setLogicalRight(ctx, 0); return;  // Pattern -> Performance
        case 1: setLogicalRight(ctx, 2); return;  // Steps -> 64-step page
        case 2: setLogicalRight(ctx, 1); return;  // View
        case 3:
          if (mode === 'keys') pressProVelocityView(ctx);
          else inertProButton(ctx, 'Vel');
          return;
        case 4: case 5: case 6: inertProButton(ctx, PRO_RIGHT_NAMES[i]); return;
        default: inertProButton(ctx, 'Print'); return;
      }
    }
    inertProButton(ctx, PRO_RIGHT_NAMES[i]);
    return;
  }
  if (kind === 'proTrackSelect') {
    if ((state.mode === 'patterns' || state.mode === 'scenes') && patternMuteActive()) {
      const track = state.bank * 8 + id;
      if (track < 16) {
        const t = state.tracks[track];
        t.muted = !t.muted;
        logAction(`T${track + 1} ${t.muted ? 'muted' : 'unmuted'}`);
      }
    } else if (state.mode === 'keys') {
      selectKeysTrack((state.shiftHeld ? 8 : 0) + id);
    } else {
      logAction(`Pro Track Select ${id + 1} is inert here`);
    }
    ctx.kind = 'none';
    ctx.role = 'ignored';
    return;
  }
  if (kind === 'proTrackControl') {
    const cc = PRO_TRACK_CONTROLS[id].cc;
    const mode = state.mode;
    const faderMode = mode === 'patterns' || mode === 'scenes' || mode === 'keys';
    if (cc === 1) {
      setLogicalTop(ctx, 7); // Setup -> User settings
      return;
    }
    if (cc === 2 && faderMode) {
      setLogicalRight(ctx, 3); // Mute view / Keys drum mute
      return;
    }
    if (cc === 4 && faderMode) {
      setLogicalRight(ctx, 6); // Mixer / volume
      return;
    }
    if (cc === 6 && faderMode) {
      setLogicalRight(ctx, 4); // Sends -> Send 1 fader
      return;
    }
    if (cc === 7 && faderMode) {
      setLogicalRight(ctx, 5); // Device/Tempo -> Send 2 fader
      return;
    }
    inertProButton(ctx, PRO_TRACK_CONTROLS[id].name);
    return;
  }
  inertProButton(ctx, kind);
}

/* =========================================================================
 * Top buttons
 * ========================================================================= */

function pressTop(ctx) {
  const def = TOP_DEFS[ctx.id];
  // Top button presses cancel an armed/pending Double and bars-page hold.
  clearDoubleState();
  resetBarsPress();
  clearSnapshotDeleteHolds();
  // Alternative right-column mode: Right closes, Up/Down change the pattern
  // page (row launcher) or track page (track selector), Left is inert.
  if (state.rightAlt.mode && (state.mode === 'patterns' || state.mode === 'keys')) {
    if (def.id === 'right') {
      clearRightAlt();
      logAction('Right column: primary');
      return;
    }
    if (def.id === 'up' || def.id === 'down') {
      if (state.rightAlt.mode === 'rows') {
        state.page = def.id === 'up' ? 0 : 1;
        logAction(`Pattern page ${state.page === 0 ? '1-8' : '9-16'}`);
      } else {
        state.rightAlt.trackPage = def.id === 'up' ? 0 : 1;
        logAction(`Track selector page ${state.rightAlt.trackPage === 0 ? '1-8' : '9-16'}`);
      }
      return;
    }
    if (def.id === 'left') {
      if (state.shiftHeld && state.mode === 'keys' && state.rightAlt.mode === 'tracks') {
        state.rightAlt.trackPage = state.rightAlt.trackPage ? 0 : 1;
        logAction(`Track selector page ${state.rightAlt.trackPage === 0 ? '1-8' : '9-16'}`);
      }
      return;
    }
  }
  // 64-step page: Up/Down switch bars 1-4 and 5-8; Left/Right are inert,
  // except Shift+Left, which opens the alternative right-column mode.
  if (seqPageActive()) {
    if (def.id === 'up' || def.id === 'down') {
      const view = def.id === 'up' ? 0 : 1;
      if (view !== state.seqView) {
        state.seqView = view;
        cancelPointersRole('seqStep');
        state.seqHeld = null;
        state.seqStepPress = null;
        logAction(`64-step page: bars ${view ? '5-8' : '1-4'}`);
      }
      return;
    }
    if (def.id === 'right' || (def.id === 'left' && !state.shiftHeld)) return;
  }
  // Shift + Left opens the alternative right-column mode.
  if (def.id === 'left' && state.shiftHeld && !state.rightAlt.mode &&
      (state.mode === 'patterns' || state.mode === 'keys')) {
    openRightAlt();
    return;
  }
  switch (def.id) {
    case 'session':
      setMode('patterns');
      break;
    case 'scene':
      setMode('scenes');
      break;
    case 'keys':
      if (state.mode === 'keys') {
        const t = state.tracks[keysTrack()];
        if (!keysDrumActive(keysTrack()) && !isCustomKeysTrack()) {
          endFaderModes();
          clearAllTransientKeysState(true);
          state.keysExpanded = !state.keysExpanded;
          state.keysLaunch.latched = false;
          state.keysLaunch.down = false;
          state.keysMute.latched = false;
          state.keysMute.down = false;
          state.keysPagePopup = null;
          state.seqHeld = null;
          state.seqStepPress = null;
          state.corner = 'bars';
          state.column8View = 'blank';
          logAction(state.keysExpanded ? 'Keys expanded view' : 'Keys page view');
        }
      } else {
        setMode('keys');
      }
      break;
    case 'user':
      setMode('settings');
      break;
    case 'left':
    case 'right': {
      const dir = def.id === 'right' ? 1 : -1;
      if (state.mode === 'keys') {
        if (state.shiftHeld) {
          // Shift + Right cycles column 8 forward; Shift + Left opened the
          // track selector above.
          if (def.id === 'right' && keysColumn8Available()) cycleColumn8(1);
        } else if (keysCornerAvailable()) {
          cycleCorner(dir);
        }
      } else if (state.mode === 'patterns') {
        state.bank = def.id === 'left' ? 0 : 1;
        logAction(`Track bank ${state.bank === 0 ? '1-8' : '9-16'}`);
      } else if (state.mode === 'scenes') {
        if (state.shiftHeld) {
          state.bank = def.id === 'left' ? 0 : 1;
          logAction(`Track bank ${state.bank === 0 ? '1-8' : '9-16'}`);
        } else {
          state.scenePage = clamp(state.scenePage + dir, 0, 3);
          logAction(`Scene page ${state.scenePage + 1}`);
        }
      }
      break;
    }
    case 'up':
    case 'down': {
      const isUp = def.id === 'up';
      if (state.mode === 'patterns') {
        state.page = isUp ? 0 : 1;
        logAction(isUp ? 'Pattern page 1-8' : 'Pattern page 9-16');
      } else if (state.mode === 'keys') {
        const track = keysTrack();
        if ((track === 14 || track === 15) && effectiveCorner() !== 'none') {
          state.fxFaderBank = isUp ? 0 : 1;
          logAction(`FX send fader bank: tracks ${state.fxFaderBank === 0 ? '1-8' : '9-16'}`);
        } else {
          state.keyOctaves[track] = clamp((state.keyOctaves[track] ?? 0) + (isUp ? 1 : -1), -4, 4);
          logAction(`Keys octave T${track + 1}: ${state.keyOctaves[track] >= 0 ? '+' : ''}${state.keyOctaves[track]}`);
        }
      }
      break;
    }
    default:
      break;
  }
}

/* =========================================================================
 * Right column buttons
 * ========================================================================= */

function pressRight(ctx) {
  const index = ctx.id;
  const def = RIGHT_DEFS[index];
  clearDoubleState();
  resetBarsPress();
  clearSnapshotDeleteHolds();
  // Alternative right-column mode: every right-column pad, including the
  // bottom Shift pad (index 7), is a row launcher or track selector pad.
  if (state.rightAlt.mode && (state.mode === 'patterns' || state.mode === 'keys')) {
    ctx.role = 'altPad';
    rightAltPress(index);
    return;
  }
  if (index === 7) {
    state.shiftHeld = true;
    ctx.role = 'shift';
    logAction('Shift held');
    return;
  }
  if (state.mode === 'settings') {
    ctx.role = 'ignored';
    return;
  }
  if (index === 0) { pressPerformance(ctx); return; }
  if (index === 1) { pressView(ctx); return; }
  if (index === 2) {
    if (state.mode === 'scenes') pressSceneLabel(ctx);
    else if (state.mode === 'patterns' || state.mode === 'keys') pressSeqPage(ctx);
    else ctx.role = 'ignored';
    return;
  }
  if (index === 3) { pressMute(ctx); return; }
  if (index === 4 || index === 5 || index === 6) { pressFaderButton(ctx, def); return; }
  ctx.role = 'ignored';
}

function releaseRight(ctx, now, cancelled) {
  const index = ctx.id;
  if (ctx.role === 'altPad') return;
  if (index === 7) {
    state.shiftHeld = false;
    logAction('Shift released');
    return;
  }
  if (ctx.role === 'seqPage') { releaseSeqPage(ctx, now, cancelled); return; }
  if (ctx.role === 'sceneLabel') { releaseSceneLabel(ctx, now, cancelled); return; }
  if (ctx.role === 'perf') { releasePerformance(ctx, now, cancelled); return; }
  if (ctx.role === 'patternView' || ctx.role === 'keysView') { releaseView(ctx, now, cancelled); return; }
  if (ctx.role === 'patternMute' || ctx.role === 'keysMute') { releaseMute(ctx, now, cancelled); return; }
  if (ctx.role === 'fader') { releaseFaderButton(ctx, now, cancelled); return; }
}

function pressPerformance(ctx) {
  if (state.perfDown) return;
  const wasPerf = state.mode === 'performance';
  if (wasPerf) {
    state.perfPressInPerf = true;
  } else {
    const from = state.mode;
    setMode('performance');
    state.perfReturnMode = from;
    state.perfPressInPerf = false;
  }
  state.perfDown = true;
  ctx.role = 'perf';
  logAction(wasPerf ? 'Performance pad down' : 'Performance opened (hold or tap)');
}

function releasePerformance(ctx, now, cancelled) {
  if (!state.perfDown) return;
  const held = !cancelled && (now - ctx.startMs) >= state.holdMs;
  const inPerf = state.perfPressInPerf;
  state.perfDown = false;
  state.perfPressInPerf = false;
  if (cancelled) return;
  if (state.mode !== 'performance') return;
  if ((inPerf && !held) || (!inPerf && held)) {
    let back = state.perfReturnMode;
    if (back === 'performance' || !MODE_NAMES[back]) back = 'patterns';
    setMode(back);
  } else if (!inPerf) {
    logAction('Performance kept open (tap)');
  }
}

function pressSceneLabel(ctx) {
  if (state.sceneLabel.down) return;
  state.sceneLabel.down = true;
  state.sceneLabel.startMs = ctx.startMs;
  // Label blocks play: a scene or song pad already held before Label must
  // not launch on release.
  for (const held of activePointers.values()) {
    if (held.role === 'sceneLaunch') held.blocked = true;
  }
  ctx.role = 'sceneLabel';
  logAction('Scene Label held');
}

function releaseSceneLabel(ctx, now, cancelled) {
  state.sceneLabel.down = false;
  state.sceneLabel.pulseScene = null;
  if (cancelled) return;
  logAction('Scene Label released');
}

function pressView(ctx) {
  if (state.mode === 'patterns' || state.mode === 'scenes') {
    if (state.patternBar.down) return;
    endFaderModes();
    state.patternMute.latched = false;
    state.patternMute.down = false;
    state.patternBar.down = true;
    state.patternBar.startMs = ctx.startMs;
    ctx.role = 'patternView';
    logAction('Pattern bar view shown (held)');
    return;
  }
  if (state.mode === 'keys') {
    if (!keysColumn8Available()) return;
    if (state.keysLaunch.down) return;
    endFaderModes();
    state.keysLaunch.down = true;
    state.keysLaunch.startMs = ctx.startMs;
    ctx.role = 'keysView';
    logAction('Keys pattern launch shown (held)');
  }
}

function releaseView(ctx, now, cancelled) {
  if (ctx.role === 'patternView') {
    if (!state.patternBar.down) return;
    state.patternBar.down = false;
    if (cancelled) return;
    const held = (now - ctx.startMs) >= state.holdMs;
    if (!held) {
      state.patternBar.latched = !state.patternBar.latched;
      logAction(`Pattern bar view ${state.patternBar.latched ? 'latched' : 'closed'}`);
    } else {
      logAction('Pattern bar view released (temporary hold)');
    }
    return;
  }
  if (ctx.role === 'keysView') {
    if (!state.keysLaunch.down) return;
    state.keysLaunch.down = false;
    if (cancelled) return;
    const held = (now - ctx.startMs) >= state.holdMs;
    if (!held) {
      state.keysLaunch.latched = !state.keysLaunch.latched;
      logAction(`Keys pattern launch ${state.keysLaunch.latched ? 'latched' : 'closed'}`);
    } else {
      logAction('Keys pattern launch released (temporary hold)');
    }
  }
}

function pressMute(ctx) {
  if (state.mode === 'keys') {
    if (!keysMuteAvailable() || state.keysMute.down) return;
    state.keysMute.down = true;
    state.keysMute.startMs = ctx.startMs;
    ctx.role = 'keysMute';
    logAction('Keys drum mute modifier held');
    return;
  }
  if (state.mode !== 'patterns' && state.mode !== 'scenes') return;
  if (state.patternMute.down) return;
  endFaderModes();
  state.patternBar.latched = false;
  state.patternBar.down = false;
  state.patternMute.down = true;
  state.patternMute.startMs = ctx.startMs;
  ctx.role = 'patternMute';
  logAction('Bottom-row mute view shown (held)');
}

function releaseMute(ctx, now, cancelled) {
  if (ctx.role === 'keysMute' || state.mode === 'keys') {
    if (!state.keysMute.down) return;
    state.keysMute.down = false;
    if (cancelled) return;
    const held = (now - ctx.startMs) >= state.holdMs;
    if (!held) {
      state.keysMute.latched = !state.keysMute.latched;
      logAction(`Keys drum mute modifier ${state.keysMute.latched ? 'latched' : 'released'}`);
    } else {
      logAction('Keys drum mute modifier released (temporary hold)');
    }
    return;
  }
  if (!state.patternMute.down) return;
  state.patternMute.down = false;
  if (cancelled) return;
  const held = (now - ctx.startMs) >= state.holdMs;
  if (!held) {
    state.patternMute.latched = !state.patternMute.latched;
    logAction(`Bottom-row mute view ${state.patternMute.latched ? 'latched' : 'closed'}`);
  } else {
    logAction('Bottom-row mute view released (temporary hold)');
  }
}

function pressFaderButton(ctx, def) {
  const index = ctx.id;
  const mode = index === 6 ? 'volume' : index === 4 ? 'fx1' : 'fx2';
  if (state.mode === 'patterns' || state.mode === 'scenes') {
    if (state.faders.hold) return;
    const latchBefore = state.faders.latch;
    state.faders.latch = 'off';
    state.faders.hold = {
      mode, pointerId: ctx.pointerId, saved: saveFaderRows(), touched: false, latchBefore,
    };
    ctx.role = 'fader';
    logAction(`${def.name} fader preview held`);
    return;
  }
  if (state.mode === 'keys') {
    if (!keysColumn8Available() || state.keysFaderHold) return;
    const beforeView = displayedColumn8();
    state.keysLaunch.latched = false;
    state.keysLaunch.down = false;
    state.keysFaderHold = {
      mode, pointerId: ctx.pointerId, beforeView, saved: saveFaderRows(), touched: false,
    };
    ctx.role = 'fader';
    logAction(`Keys ${def.name} column 8 preview held`);
  }
}

function releaseFaderButton(ctx, now, cancelled) {
  const heldLong = !cancelled && now != null && (now - ctx.startMs) >= state.holdMs;
  if (state.faders.hold && state.faders.hold.pointerId === ctx.pointerId) {
    const hold = state.faders.hold;
    if (!hold || hold.pointerId !== ctx.pointerId) return;
    if (cancelled || hold.touched || heldLong) {
      // A hold shows the temporary page only while held and hides it on
      // release; a short tap latches the page instead.
      restoreFaderRows(hold.saved);
      state.faders.latch = 'off';
      logAction(`${hold.mode} preview hidden`);
    } else {
      state.faders.latch = hold.latchBefore === hold.mode ? 'off' : hold.mode;
      logAction(state.faders.latch === 'off' ? 'Fader page closed' : `Fader page latched: ${hold.mode}`);
    }
    state.faders.hold = null;
    return;
  }
  const hold = state.keysFaderHold;
  if (!hold || hold.pointerId !== ctx.pointerId) return;
  if (cancelled || hold.touched || heldLong) {
    restoreFaderRows(hold.saved);
    state.column8View = hold.beforeView;
    logAction('Keys fader preview hidden');
  } else {
    const target = viewForMode(hold.mode);
    state.column8View = hold.beforeView === target ? 'blank' : target;
    logAction(`Keys column 8: ${COLUMN_VIEW_NAMES[state.column8View]}`);
  }
  state.keysFaderHold = null;
}

/* =========================================================================
 * Grid pads: press and release
 * ========================================================================= */

function pressGrid(ctx) {
  const row = ctx.row, col = ctx.col, rowUp = 7 - row;
  if (seqPageActive()) { pressSeqStep(ctx, row, col); return; }
  if (state.mode === 'patterns') pressPatternGrid(ctx, row, col, rowUp);
  else if (state.mode === 'keys') pressKeysGrid(ctx, row, col, rowUp);
  else if (state.mode === 'performance') pressPerformanceGrid(ctx, row, col, rowUp);
  else if (state.mode === 'scenes') pressSceneGrid(ctx, row, col, rowUp);
  else if (state.mode === 'settings') pressSettingsGrid(ctx, row, col, rowUp);
}

function releaseGrid(ctx, now, cancelled) {
  switch (ctx.role) {
    case 'keyNote':
    case 'customKey':
      if (ctx.heldKey) state.heldNotes.delete(ctx.heldKey);
      break;
    case 'drum':
      if (ctx.heldDrumKey) state.heldDrum.delete(ctx.heldDrumKey);
      break;
    case 'perfPad':
      if (ctx.perfNote != null) state.perfHeld.delete(ctx.perfNote);
      break;
    case 'perfSend':
      releasePerfSend(ctx);
      break;
    case 'seqStep':
      releaseSeqStep(ctx, cancelled, now);
      break;
    case 'sceneLabelTap':
      if (state.sceneLabel.pulseScene === ctx.labelScene) state.sceneLabel.pulseScene = null;
      if (state.sceneLabel.target === ctx.labelScene) state.sceneLabel.target = null;
      if (!cancelled && !ctx.labelLong && ctx.labelScene != null) cycleSceneColour(ctx.labelScene);
      break;
    case 'sceneLaunch':
      if (cancelled || ctx.blocked || state.sceneLabel.down) break;
      if (ctx.cueKind === 'scene') queueSceneCue(ctx.cueValue);
      else if (ctx.cueKind === 'song') queueSongCue(ctx.cueValue);
      break;
    case 'snapPress':
      releaseSnapshotPress(ctx, cancelled);
      break;
    case 'snapDelete':
      releaseSnapshotDeletePress(ctx, cancelled);
      break;
    case 'snapMod':
      snapshotModulatorRelease(ctx);
      break;
    case 'double':
      releaseDouble(ctx);
      break;
    case 'clear':
      releaseClear(ctx);
      break;
    case 'undo':
      releaseUndo(ctx, cancelled);
      break;
    case 'bend':
      releaseBend(ctx);
      break;
    default:
      break;
  }
}

function applyFaderPadToTrack(trackIndex, rowUp, mode, preview) {
  const t = state.tracks[trackIndex];
  if (!t) return;
  if (mode === 'volume') {
    if (t.volumeRow !== rowUp) {
      if (preview && state.faders.hold) state.faders.hold.touched = true;
      t.volumeRow = rowUp;
      logAction(`T${trackIndex + 1} volume row ${rowUp}`);
    }
    return;
  }
  const field = mode === 'fx1' ? 'send1Row' : 'send2Row';
  if (t[field] !== rowUp) {
    if (preview && state.faders.hold) state.faders.hold.touched = true;
    t[field] = rowUp;
    logAction(`T${trackIndex + 1} ${mode === 'fx1' ? 'Send 1' : 'Send 2'} row ${rowUp}`);
  }
}

function pressPatternGrid(ctx, row, col, rowUp) {
  const trackIndex = state.bank * 8 + col;
  if (state.faders.hold || state.faders.latch !== 'off') {
    if (trackIndex >= 16) return;
    const mode = state.faders.hold ? state.faders.hold.mode : state.faders.latch;
    applyFaderPadToTrack(trackIndex, rowUp, mode, !!state.faders.hold);
    ctx.role = 'faderPad';
    return;
  }
  if (patternBarActive() && row === 7) {
    const ap = activePatternRef();
    if (!ap) return;
    setPatternLength(ap.track, ap.pattern, col + 1);
    return;
  }
  if (patternMuteActive() && row === 7 && state.model !== 'pro') {
    if (trackIndex >= 16) return;
    const t = state.tracks[trackIndex];
    t.muted = !t.muted;
    logAction(`T${trackIndex + 1} ${t.muted ? 'muted' : 'unmuted'}`);
    return;
  }
  const pattern = state.page * 8 + row;
  if (trackIndex >= 16) return;
  const t = state.tracks[trackIndex];
  if (pattern < t.count) {
    launchPattern(trackIndex, pattern);
  } else if (pattern === t.count && t.count < 16 && state.shiftHeld) {
    createPattern(trackIndex);
  }
}

function pressKeysGrid(ctx, row, col, rowUp) {
  const track = keysTrack();
  const t = state.tracks[track];
  const drum = keysDrumActive(track);

  if (state.keysExpanded && !isCustomKeysTrack()) {
    pressKeyNote(ctx, track, rowUp, col);
    return;
  }

  if (isCustomKeysTrack()) {
    // Column 8 overlays cover the custom grid column too.
    if (keysLaunchActive() && col === 7) {
      const pattern = keysLaunchPage() * 8 + row;
      if (pattern < t.count) launchPattern(track, pattern);
      else if (pattern === t.count && t.count < 16 && state.shiftHeld) createPattern(track);
      return;
    }
    if (col === 7 && keysColumn8Available() && displayedColumn8() !== 'blank') {
      pressColumn8(ctx, track, rowUp);
      return;
    }
    pressCustomKeysGrid(ctx, track, row, col, rowUp);
    return;
  }

  // Any other pad cancels an armed Double (and does nothing else); a pending
  // Double press is cancelled by a press on another pad.
  const onDouble = state.corner === 'bars' && rowUp === 6 && col === 4;
  if (state.corner === 'bars') {
    if (state.doubleArmed && !onDouble) {
      clearDoubleState();
      ctx.consumed = true;
      ctx.role = 'ignored';
      logAction('Double cancelled');
      return;
    }
    if (state.doublePress && state.doublePress.pointerId !== ctx.pointerId && !onDouble) {
      cancelDoublePress();
    }
  }

  // Column 8 faders and the pattern-launch overlay cover the two snapshot
  // pads in column 8 while they are active.
  if (keysLaunchActive() && col === 7) {
    const pattern = keysLaunchPage() * 8 + row;
    if (pattern < t.count) launchPattern(track, pattern);
    else if (pattern === t.count && t.count < 16 && state.shiftHeld) createPattern(track);
    return;
  }
  if (col === 7 && keysColumn8Available() && displayedColumn8() !== 'blank') {
    pressColumn8(ctx, track, rowUp);
    return;
  }
  // SNAPSHOT page owns rows 6 and 7 of all eight columns.
  if (state.corner === 'snapshot' && rowUp >= 6) {
    pressCornerCell(ctx, track, col, rowUp);
    return;
  }
  // BAR and ARP subpages use 2x7 (rows 6..7, columns 0..6).
  if (rowUp >= 6 && col < 7) {
    pressCornerCell(ctx, track, col, rowUp);
    return;
  }
  if (col === 6 && rowUp === 5) {
    pressUndo(ctx, track);
    return;
  }
  if (col === 6 && rowUp <= 4 && drum) {
    pressVelocity(rowUp);
    return;
  }
  if (col === 6 && rowUp <= 2 && !drum) {
    pressBend(ctx, track, rowUp);
    return;
  }
  if (col < 6) {
    if (drum) {
      if (rowUp <= 3) pressDrumCell(ctx, track, rowUp, col);
    } else if (rowUp <= 5) {
      pressKeyNote(ctx, track, rowUp, col);
    }
  }
}

function pressCornerCell(ctx, track, col, rowUp) {
  const t = state.tracks[track];
  const corner = effectiveCorner();
  if (corner === 'bars') {
    // 2x4 bar grid: row 7 cols 0..3 = bars 1..4, row 6 cols 0..3 = bars 5..8.
    if ((rowUp === 7 || rowUp === 6) && col < 4) {
      const bar = col + 1 + (rowUp === 6 ? 4 : 0);
      const patternIndex = t.current;
      ctx.role = 'bar';
      scheduleHold(ctx, state.holdMs, () => {
        if (ctx.cancelled) return;
        if (state.mode !== 'keys' || effectiveCorner() !== 'bars') return;
        if (keysTrack() !== track || t.current !== patternIndex || patternIndex >= t.count) return;
        ctx.consumed = true;
        setPatternLength(track, patternIndex, bar);
      });
      return;
    }
    if (rowUp === 6) {
      if (col === 4) pressDouble(ctx, track);
      else if (col === 5) pressClear(ctx, track, 'notes');
      else if (col === 6) pressClear(ctx, track, 'params');
    }
    return;
  }
  if (corner === 'arp') {
    pressArp(ctx, track, col, rowUp);
    return;
  }
  if (corner === 'snapshot') {
    // Two 2x4 groups across rows 6 and 7: left columns 0..3 are parameter
    // (synth) snapshots with the yellow modulator at row 6 column 3; right
    // columns 4..7 are filter snapshots on normal tracks and level snapshots
    // on track 14 (tape mix), track 15 (FX I send) and track 16 (FX II send),
    // with the light blue-green or light blue modulator at row 6 column 7.
    // Row 7 holds slots 0..3, row 6 columns 0..2 (or 4..6) hold slots 4..6.
    if (rowUp === 6 && (col === 3 || col === 7)) {
      const bank = col === 3 ? 'synth' : rightSnapshotBank(track);
      if (!bankValidTrack(bank, track)) return;
      snapshotModulatorPress(ctx, bank);
      return;
    }
    if (rowUp === 7 || rowUp === 6) {
      const right = col >= 4;
      const bank = snapshotBankForCell(track, col);
      if (!bankValidTrack(bank, track)) return;
      const local = right ? col - 4 : col;
      if (rowUp === 6 && local === 3) return;
      const slot = (rowUp === 7 ? 0 : 4) + local;
      if (slot >= 7) return;
      pressSnapshot(ctx, bank, track, slot);
    }
    return;
  }
}

function pressCustomKeysGrid(ctx, track, row, col, rowUp) {
  const t = state.tracks[track];
  if (customMenuTrack(track) && rowUp >= 6) {
    pressCornerCell(ctx, track, col, rowUp);
    return;
  }
  if (track === 8) {
    // Top two rows are the BAR submenu without corner cycling.
    if (rowUp >= 6) {
      if (col < 4) {
        const bar = col + 1 + (rowUp === 6 ? 4 : 0);
        const patternIndex = t.current;
        ctx.role = 'bar';
        scheduleHold(ctx, state.holdMs, () => {
          if (ctx.cancelled) return;
          if (state.mode !== 'keys' || keysTrack() !== track ||
              t.current !== patternIndex || patternIndex >= t.count) return;
          ctx.consumed = true;
          setPatternLength(track, patternIndex, bar);
        });
      } else if (rowUp === 6 && col === 4) pressDouble(ctx, track);
      else if (rowUp === 6 && col === 5) pressClear(ctx, track, 'notes');
      else if (rowUp === 6 && col === 6) pressClear(ctx, track, 'params');
      return;
    }
    if (col === 6 && rowUp === 5) { pressUndo(ctx, track); return; }
    if (rowUp === 4) {
      state.customBrainMask ^= (1 << col);
      const on = (state.customBrainMask & (1 << col)) !== 0;
      logAction(`Brain controls T${col + 1}: ${on ? 'on' : 'off'}`);
      return;
    }
    const cell = brainKeysCell(track, rowUp, col);
    if (cell) {
      const key = `${track}:${cell.note}`;
      state.heldNotes.add(key);
      t.seqLastNote = cell.note;
      ctx.role = 'customKey';
      ctx.heldKey = key;
      ctx.keyNote = cell.note;
      ctx.velocity = instrumentVelocity(track);
      logAction(`Key T${track + 1} note ${cell.note} vel ${ctx.velocity}`);
    }
    return;
  }
  if (track === 9) {
    // Bottom three rows copy the Performance punch-in FX grid.
    if (rowUp <= 2) {
      const note = performanceNoteAt(rowUp, col);
      if (state.perfHeld.has(note)) return;
      state.perfHeld.add(note);
      ctx.role = 'perfPad';
      ctx.perfNote = note;
      logAction(`${col >= 4 ? 'Instrument' : 'Percussion'} FX ${note}`);
    }
    return;
  }
  if (track === 13) {
    if (rowUp <= 2) {
      const note = 53 + rowUp * 8 + col;
      if (state.perfHeld.has(note)) return;
      state.perfHeld.add(note);
      ctx.role = 'perfPad';
      ctx.perfNote = note;
      const velocity = state.model === 'pro' ? padVelocityValue() : 127;
      ctx.velocity = velocity;
      logAction(`Tape key ${note} vel ${velocity}${state.model === 'pro' ? ' (live)' : ''}`);
    } else if (rowUp <= 5) {
      const step = rowUp - 3;  // 0% (row 3), 50% (row 4), 100% (row 5)
      if (state.tapeMix[col] !== step) {
        state.tapeMix[col] = step;
        logAction(`Tape mix T${col + 1}: ${[0, 50, 100][step]}% (0x${TAPE_MIX_LEVELS[step].toString(16)})`);
      }
    }
    return;
  }
  if (track === 14 || track === 15) {
    if (rowUp <= 5) {
      const bank = track === 14 ? 'fx1' : 'fx2';
      const source = state.fxFaderBank * 8 + col;
      const field = bank === 'fx1' ? 'send1Row' : 'send2Row';
      const row = sendRowForFxStep(rowUp);
      if (state.tracks[source][field] !== row) {
        state.tracks[source][field] = row;
        logAction(`${bank === 'fx1' ? 'FX I' : 'FX II'} send T${source + 1}: ${Math.round(rowUp / 5 * 100)}%`);
      }
    }
  }
}

function pressDouble(ctx, track) {
  const t = state.tracks[track];
  const p = t.current < t.count ? t.patterns[t.current] : null;
  if (state.doubleArmed) {
    const armed = state.doubleArmed;
    state.doubleArmed = null;
    state.doublePress = null;
    ctx.consumed = true;
    ctx.role = 'double';
    if (armed.track === track && p && armed.pattern === t.current) {
      if (p.length >= 1 && p.length <= 4) doublePattern(track);
    }
    return;
  }
  if (!p || p.length < 1 || p.length > 4) {
    ctx.role = 'double';
    return;
  }
  state.doublePress = { pointerId: ctx.pointerId, track, pattern: t.current };
  ctx.role = 'double';
  scheduleHold(ctx, state.holdMs, () => {
    if (ctx.cancelled) return;
    const dp = state.doublePress;
    if (dp && dp.pointerId === ctx.pointerId && state.mode === 'keys' && effectiveCorner() === 'bars') {
      state.doublePress = null;
      state.doubleArmed = { track: dp.track, pattern: dp.pattern };
      ctx.consumed = true;
      logAction('Double armed (press Double again to confirm)');
    }
  });
}

function releaseDouble(ctx) {
  if (state.doublePress && state.doublePress.pointerId === ctx.pointerId) state.doublePress = null;
}

function pressClear(ctx, track, which) {
  if (state.clearArmed) {
    if (state.clearArmed.which === which) {
      const armed = state.clearArmed;
      state.clearArmed = null;
      state.clearPress = null;
      ctx.consumed = true;
      ctx.role = 'clear';
      if (armed.which === 'notes') clearPatternNotes(track);
      else clearPatternParams(track);
      return;
    }
    state.clearArmed = null;
    cancelPointersRole('clear');
    state.clearPress = null;
  }
  if (state.clearPress && state.clearPress.pointerId !== ctx.pointerId) {
    cancelPointersRole('clear');
    state.clearPress = null;
  }
  state.clearPress = { pointerId: ctx.pointerId, which, track };
  ctx.role = 'clear';
  scheduleHold(ctx, state.holdMs, () => {
    if (ctx.cancelled) return;
    const cp = state.clearPress;
    if (cp && cp.pointerId === ctx.pointerId && state.mode === 'keys' && effectiveCorner() === 'bars') {
      state.clearPress = null;
      state.clearArmed = { which: cp.which, track: cp.track };
      ctx.consumed = true;
      logAction(`Clear ${cp.which} armed (press again to confirm)`);
    }
  });
}

function releaseClear(ctx) {
  if (state.clearPress && state.clearPress.pointerId === ctx.pointerId) state.clearPress = null;
}

function pressUndo(ctx, track) {
  if (!undoAvailable(track)) return;
  if (state.undoPress) {
    cancelPointersRole('undo');
    state.undoPress = null;
  }
  state.undoPress = { pointerId: ctx.pointerId, track, armed: false };
  ctx.role = 'undo';
  ctx.undoArmed = false;
  scheduleHold(ctx, state.holdMs, () => {
    if (ctx.cancelled) return;
    const up = state.undoPress;
    if (up && up.pointerId === ctx.pointerId && state.mode === 'keys') {
      up.armed = true;
      ctx.undoArmed = true;
      logAction('Undo armed (release to apply)');
    }
  });
}

function releaseUndo(ctx, cancelled) {
  const up = state.undoPress;
  if (!up || up.pointerId !== ctx.pointerId) {
    ctx.undoArmed = false;
    return;
  }
  state.undoPress = null;
  const apply = !!ctx.undoArmed && !cancelled && !!up.armed &&
    up.track === keysTrack() && undoAvailable(up.track);
  ctx.undoArmed = false;
  if (apply) applyUndo(up.track);
}

function pressSnapshot(ctx, bank, track, slot) {
  if (!bankValidTrack(bank, track)) return;
  if (state.snapshotDeleteArmed) {
    const d = state.snapshotDeleteArmed;
    state.snapshotDeleteArmed = null;
    state.snapshotDeletePress = null;
    ctx.consumed = true;
    ctx.role = 'snapDelete';
    if (d.bank === bank && d.track === track && d.slot === slot) snapshotDelete(bank, track, slot);
    else logAction('Snapshot delete cancelled');
    return;
  }
  if (snapshotModulatorHeld(bank)) {
    snapshotModulatorSelect(bank, track, slot);
    ctx.consumed = true;
    ctx.role = 'ignored';
    return;
  }
  const stored = snapshotStored(bank, track, slot);
  if (state.shiftHeld) {
    if (!stored) return;
    state.snapshotDeletePress = { pointerId: ctx.pointerId, bank, track, slot, armed: false };
    ctx.role = 'snapDelete';
    scheduleHold(ctx, state.holdMs, () => {
      if (ctx.cancelled) return;
      const dp = state.snapshotDeletePress;
      if (dp && dp.pointerId === ctx.pointerId) {
        state.snapshotDeletePress = null;
        state.snapshotDeleteArmed = { bank, track, slot };
        ctx.consumed = true;
        logAction(`Snapshot S${slot + 1} delete armed (press again to confirm)`);
      }
    });
    return;
  }
  if (state.snapshotArmed) {
    const armed = state.snapshotArmed;
    if (armed.bank === bank && armed.track === track && armed.slot === slot) {
      state.snapshotArmed = null;
      snapshotStore(bank, track, slot);
      ctx.consumed = true;
      ctx.role = 'snapPress';
      return;
    }
    state.snapshotArmed = null;
    logAction('Snapshot store cancelled');
  }
  if (state.snapshotPress) {
    cancelPointersRole('snapPress', ctx.pointerId);
    state.snapshotPress = null;
  }
  state.snapshotPress = { pointerId: ctx.pointerId, bank, track, slot };
  ctx.role = 'snapPress';
  scheduleHold(ctx, state.holdMs, () => {
    if (ctx.cancelled) return;
    const sp = state.snapshotPress;
    if (sp && sp.pointerId === ctx.pointerId) {
      state.snapshotPress = null;
      state.snapshotArmed = { bank, track, slot };
      ctx.consumed = true;
      logAction(`Snapshot S${slot + 1} store armed (press again to save)`);
    }
  });
}

function releaseSnapshotPress(ctx, cancelled) {
  const sp = state.snapshotPress;
  if (!sp || sp.pointerId !== ctx.pointerId) return;
  state.snapshotPress = null;
  if (ctx.consumed || cancelled) return;
  snapshotRecall(sp.bank, sp.track, sp.slot);
}

function releaseSnapshotDeletePress(ctx, cancelled) {
  const dp = state.snapshotDeletePress;
  if (!dp || dp.pointerId !== ctx.pointerId) return;
  state.snapshotDeletePress = null;
}

function pressArp(ctx, track, col, rowUp) {
  const arp = state.tracks[track].arp;
  if (col === 0 && rowUp === 7) {
    arp.on = !arp.on;
    if (!arp.on) arp.hold = false;
    logAction(`Arp T${track + 1}: ${arp.on ? 'on' : 'off'}`);
    return;
  }
  if (!arp.on) return;
  if (col === 0 && rowUp === 6) {
    arp.hold = !arp.hold;
    logAction(`Arp hold T${track + 1}: ${arp.hold ? 'on' : 'off'}`);
    return;
  }
  if (col >= 1 && col <= 3 && (rowUp === 7 || rowUp === 6)) {
    const key = ['rate', 'type', 'octave'][col - 1];
    const max = key === 'rate' ? 9 : key === 'type' ? 6 : 4;
    arp[key] = rowUp === 7 ? (arp[key] + 1) % max : (arp[key] - 1 + max) % max;
    logAction(`Arp ${key} T${track + 1}: ${arp[key]}`);
  }
}

function pressColumn8(ctx, track, rowUp) {
  if (state.keysFaderHold) { applyKeysFaderPad(rowUp, ctx); return; }
  const view = displayedColumn8();
  const t = state.tracks[track];
  if (view === 'blank') return;  // blank column 8 shows no patterns and is inert
  if (view === 'velocity') {
    if (keysDrumActive(track)) {
      const level = drumVelocityLevelForRow(rowUp);
      if (t.velocityLevel !== level) {
        t.velocityLevel = level;
        logAction(`Drum velocity T${track + 1}: ${DRUM_VELOCITY_LEVELS[level]}`);
      }
    } else if (t.velocityRow !== rowUp) {
      t.velocityRow = rowUp;
      logAction(`Velocity T${track + 1}: ${VELOCITY_LEVELS[rowUp]}`);
    }
    return;
  }
  if (view === 'volume') {
    if (t.volumeRow !== rowUp) { t.volumeRow = rowUp; logAction(`Volume T${track + 1}: row ${rowUp}`); }
    return;
  }
  if (view === 'send1' || view === 'send2') {
    const field = view === 'send1' ? 'send1Row' : 'send2Row';
    if (t[field] !== rowUp) {
      t[field] = rowUp;
      logAction(`${view === 'send1' ? 'Send 1' : 'Send 2'} T${track + 1}: row ${rowUp}`);
    }
  }
}

function applyKeysFaderPad(rowUp, ctx) {
  const hold = state.keysFaderHold;
  if (!hold) return;
  const track = keysTrack();
  const t = state.tracks[track];
  if (hold.mode === 'volume') {
    if (t.volumeRow !== rowUp) {
      hold.touched = true;
      t.volumeRow = rowUp;
      logAction(`Preview volume T${track + 1}: row ${rowUp}`);
    }
    return;
  }
  const field = hold.mode === 'fx1' ? 'send1Row' : 'send2Row';
  if (t[field] !== rowUp) {
    hold.touched = true;
    t[field] = rowUp;
    logAction(`Preview ${hold.mode === 'fx1' ? 'Send 1' : 'Send 2'} T${track + 1}: row ${rowUp}`);
  }
}

function pressBend(ctx, track, rowUp) {
  if (rowUp === 0 || rowUp === 2) {
    ctx.role = 'bend';
    ctx.bendRow = rowUp;
    state.bendHeld.add(rowUp);
    logAction(`Pitch bend ${rowUp === 2 ? 'up' : 'down'} T${track + 1}`);
  }
}

function releaseBend(ctx) {
  if (ctx.bendRow == null) return;
  state.bendHeld.delete(ctx.bendRow);
}

function keyNoteAt(track, rowUp, col) {
  const octave = state.keyOctaves?.[track] ?? (track === 2 ? -1 : 0);
  return 48 + state.keyRoot + col + 5 * rowUp + 12 * octave;
}

// Track 9 row 4 Brain track mask: bits 0-7 select which of tracks 1-8 follow
// the Brain scale. A clear bit leaves that track chromatic. Tracks 9-16 follow
// the Brain scale whenever Brain is on.
function brainAppliesTo(track) {
  if (!state.brain) return false;
  return track >= 8 || (state.customBrainMask & (1 << track)) !== 0;
}
function brainAllowsNote(track, note) {
  if (!brainAppliesTo(track)) return true;
  const rel = ((note % 12) - state.keyRoot + 12) % 12;
  return rel === 0 || rel === 2 || rel === 4 || rel === 5 || rel === 7 || rel === 9 || rel === 11;
}

// Track 9 custom keyboard: four rows over two octaves starting on F3 (53),
// shifted by the track's Keys octave. row_up 0 and 2 are all white keys F..F;
// row_up 1 and 3 are the five purple pads at columns 1,2,3,5,6
// (F#, G#, A#, C#, D#): pad columns 2-4 then 6 and 7.
function brainKeysCell(track, rowUp, col) {
  if (col < 0 || col > 7 || rowUp < 0 || rowUp > 3) return null;
  const octaveShift = rowUp >= 2 ? 12 : 0;
  const base = 53 + 12 * (state.keyOctaves?.[track] ?? 0) + octaveShift;
  let offset;
  if (rowUp === 0 || rowUp === 2) {
    const white = [0, 2, 4, 5, 7, 9, 11, 12];
    offset = white[col];
    return { note: base + offset, black: false };
  }
  if (col === 1) offset = 1;
  else if (col === 2) offset = 3;
  else if (col === 3) offset = 5;
  else if (col === 5) offset = 8;
  else if (col === 6) offset = 10;
  else return null;
  return { note: base + offset, black: true };
}

function performanceNoteAt(rowUp, col) {
  const instrument = col >= 4;
  const rowFromTop = 2 - rowUp;
  const colInGroup = instrument ? col - 4 : col;
  return (instrument ? 65 : 53) + rowFromTop * 4 + colInGroup;
}

function instrumentVelocity(track) {
  const t = state.tracks[track];
  const live = state.model === 'pro' && displayedColumn8() !== 'velocity';
  return live ? padVelocityValue() : VELOCITY_LEVELS[t.velocityRow];
}

function drumVelocity(track) {
  const t = state.tracks[track];
  return DRUM_VELOCITY_LEVELS[clamp(t.velocityLevel, 0, 4)];
}

function drumVelocityLevelForRow(rowUp) {
  let best = 3, bestDelta = 99;
  for (let level = 0; level < 5; level++) {
    const delta = Math.abs(rowUp - DRUM_VELOCITY_ROWS[level]);
    if (delta < bestDelta) { best = level; bestDelta = delta; }
  }
  return best;
}

function pressKeyNote(ctx, track, rowUp, col) {
  const note = keyNoteAt(track, rowUp, col);
  if (note < 0 || note > 127) return;
  if (!brainAllowsNote(track, note)) return;
  const t = state.tracks[track];
  t.seqLastNote = note;
  const key = `${track}:${note}`;
  state.heldNotes.add(key);
  const velocity = instrumentVelocity(track);
  ctx.role = 'keyNote';
  ctx.heldKey = key;
  ctx.keyNote = note;
  ctx.velocity = velocity;
  logAction(`Key T${track + 1} note ${note} vel ${velocity}${state.model === 'pro' ? (displayedColumn8() === 'velocity' ? ' (fixed velocity row)' : ' (live)') : ''}`);
}

function pressDrumCell(ctx, track, rowUp, col) {
  const note = 53 + rowUp * 6 + col;
  const t = state.tracks[track];
  // Keys Mute (CC 59) replaces Shift+drum pad to turn a drum pad off.
  if (keysMuteActive()) {
    if (t.drumMutes.has(note)) {
      t.drumMutes.delete(note);
      logAction(`Drum key ${note} unmuted (Keys Mute)`);
    } else {
      t.drumMutes.add(note);
      logAction(`Drum key ${note} muted (Keys Mute)`);
    }
    ctx.role = 'ignored';
    return;
  }
  t.seqLastNote = note;
  const key = `${track}:${note}`;
  state.heldDrum.add(key);
  const velocity = drumVelocity(track);
  ctx.role = 'drum';
  ctx.heldDrumKey = key;
  ctx.velocity = velocity;
  logAction(`Drum key T${track + 1} note ${note} vel ${velocity}`);
}

function pressVelocity(rowUp) {
  if (rowUp > 4) return;
  const track = keysTrack();
  const t = state.tracks[track];
  t.velocityLevel = rowUp;
  logAction(`Drum velocity T${track + 1}: ${DRUM_VELOCITY_LEVELS[rowUp]}`);
}

function releasePerfSend(ctx) {
  if (ctx.perfSend !== 'send1' && ctx.perfSend !== 'send2') return;
  const col = ctx.perfSendTrack;
  const t = state.tracks[col];
  const hold = state.perfSends[col];
  if (!t || !hold) return;
  if (ctx.perfSend === 'send1') {
    hold.count1 = Math.max(0, hold.count1 - 1);
    if (!hold.count1 && hold.saved1 != null) {
      t.send1Row = hold.saved1;
      hold.saved1 = null;
    }
  } else {
    hold.count2 = Math.max(0, hold.count2 - 1);
    if (!hold.count2 && hold.saved2 != null) {
      t.send2Row = hold.saved2;
      hold.saved2 = null;
    }
  }
}

function pressPerformanceGrid(ctx, row, col, rowUp) {
  if (rowUp <= 2) {
    const instrument = col >= 4;
    const rowFromTop = 2 - rowUp;
    const colInGroup = instrument ? col - 4 : col;
    const note = (instrument ? 65 : 53) + rowFromTop * 4 + colInGroup;
    state.perfHeld.add(note);
    ctx.role = 'perfPad';
    ctx.perfNote = note;
    logAction(`${instrument ? 'Instrument' : 'Percussion'} FX ${note}`);
  } else if (rowUp <= 5) {
    const note = 53 + (rowUp - 3) * 8 + col;
    state.perfHeld.add(note);
    ctx.role = 'perfPad';
    ctx.perfNote = note;
    const velocity = state.model === 'pro' ? padVelocityValue() : 127;
    ctx.velocity = velocity;
    logAction(`Tape key ${note} vel ${velocity}${state.model === 'pro' ? ' (live)' : ''}`);
  } else if (rowUp === 7 || rowUp === 6) {
    const t = state.tracks[col];
    const hold = state.perfSends[col];
    const send1 = rowUp === 7;
    if (!t || !hold) return;
    if (send1) {
      if (!hold.count1) {
        hold.saved1 = t.send1Row;
        t.send1Row = 7;
      }
      hold.count1++;
    } else {
      if (!hold.count2) {
        hold.saved2 = t.send2Row;
        t.send2Row = 7;
      }
      hold.count2++;
    }
    ctx.role = 'perfSend';
    ctx.perfSend = send1 ? 'send1' : 'send2';
    ctx.perfSendTrack = col;
    logAction(`Send ${send1 ? '1' : '2'} preview max (100%) T${col + 1}`);
  }
}

function pressSceneGrid(ctx, row, col, rowUp) {
  const trackIndex = state.bank * 8 + col;
  if (state.faders.hold || state.faders.latch !== 'off') {
    if (trackIndex >= 16) return;
    const mode = state.faders.hold ? state.faders.hold.mode : state.faders.latch;
    applyFaderPadToTrack(trackIndex, rowUp, mode, !!state.faders.hold);
    ctx.role = 'faderPad';
    return;
  }
  if (patternBarActive() && row === 7) {
    const ap = activePatternRef();
    if (!ap) return;
    setPatternLength(ap.track, ap.pattern, col + 1);
    return;
  }
  if (patternMuteActive() && row === 7 && state.model !== 'pro') {
    if (trackIndex >= 16) return;
    const t = state.tracks[trackIndex];
    t.muted = !t.muted;
    logAction(`T${trackIndex + 1} ${t.muted ? 'muted' : 'unmuted'}`);
    return;
  }
  const labelHeld = state.sceneLabel.down;
  if (row >= 4) {
    const scene = state.scenePage * 32 + (row - 4) * 8 + col;
    if (!state.sceneUsed.has(scene)) {
      logAction(`Scene ${scene + 1} is empty`);
      return;
    }
    if (labelHeld) {
      ctx.role = 'sceneLabelTap';
      ctx.labelScene = scene;
      state.sceneLabel.target = scene;
      ctx.labelLong = false;
      scheduleHold(ctx, state.holdMs, () => {
        if (ctx.cancelled) return;
        ctx.labelLong = true;
        ctx.consumed = true;
        state.sceneLabel.pulseScene = scene;
        logAction(`Scene ${scene + 1} label colour pulses`);
      });
      return;
    }
    ctx.role = 'sceneLaunch';
    ctx.cueKind = 'scene';
    ctx.cueValue = scene;
    ctx.blocked = false;
    return;
  } else {
    const slot = row * 8 + col;
    const scene = state.songSlots.get(slot);
    if (scene == null) {
      logAction(`Song slot ${slot + 1} is empty`);
      return;
    }
    if (labelHeld) {
      ctx.role = 'sceneLabelTap';
      ctx.labelScene = scene;
      state.sceneLabel.target = scene;
      ctx.labelLong = false;
      scheduleHold(ctx, state.holdMs, () => {
        if (ctx.cancelled) return;
        ctx.labelLong = true;
        ctx.consumed = true;
        state.sceneLabel.pulseScene = scene;
        logAction(`Scene ${scene + 1} label colour pulses (song instance slot ${slot + 1})`);
      });
      return;
    }
    ctx.role = 'sceneLaunch';
    ctx.cueKind = 'song';
    ctx.cueValue = slot;
    ctx.blocked = false;
    return;
  }
}

const ROOT_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const SCALE_NAMES = ['Chromatic', 'Major', 'Minor', 'Dorian', 'Phrygian', 'Lydian', 'Mixolydian'];

function pressSettingsGrid(ctx, row, col, rowUp) {
  if (rowUp === 2 && col === 6) {
    state.track11Mode = state.track11Mode === 'drums' ? 'keys' : 'drums';
    logAction(`Track 11: ${state.track11Mode === 'drums' ? 'Drums' : 'Keys'}`);
    return;
  }
  if (rowUp === 2 && col === 5) {
    state.autoCapture = !state.autoCapture;
    logAction(`Auto Capture Settings: ${state.autoCapture ? 'on' : 'off'}`);
    return;
  }
  if (rowUp === 7 && col < 7) {
    state.keyRoot = col;
    state.brain = false;
    logAction(`Root note: ${ROOT_NAMES[state.keyRoot]}`);
  } else if (rowUp === 6 && col < 5) {
    state.keyRoot = [1, 3, 6, 8, 10][col];
    state.brain = false;
    logAction(`Root note: ${ROOT_NAMES[state.keyRoot]}`);
  } else if (rowUp === 5 && col < 7) {
    state.scaleIndex = col;
    state.brain = false;
    logAction(`Scale: ${SCALE_NAMES[state.scaleIndex]}`);
  } else if (rowUp === 4 && col === 0) {
    state.brain = !state.brain;
    logAction(`Brain ${state.brain ? 'on' : 'off'}`);
  } else if (rowUp === 3 && col === 0) {
    state.quantization = (state.quantization + 1) % 5;
    logAction(`Launch quantization step ${state.quantization}`);
  }
}

/* =========================================================================
 * LED frame computation
 * ========================================================================= */

function sendFaderLed(level, marker, colour) {
  if (marker == null || marker > 7) return mkLed(0);
  if (level === marker) return mkLed(colour);
  if (level < marker) return mkLed(1);
  return mkLed(0);
}

function padLedColor(trackIndex, patternIndex, playing, highlight, createShift) {
  const t = state.tracks[trackIndex];
  if (!t || patternIndex < 0 || patternIndex >= 16) return { value: 0, pulse: false };
  const current = t.current === patternIndex;
  const inRange = patternIndex < t.count;
  let value = 0, pulse = false;
  if (!inRange) {
    if (createShift && patternIndex === t.count && t.count < 16) value = 21;
  } else {
    const hasNotes = t.patterns[patternIndex].notes.size > 0;
    const activePlaying = highlight && current && playing;
    if (!hasNotes) {
      if (activePlaying) { value = 58; pulse = true; }
      else if (playing && current) { value = 1; pulse = true; }
      else value = 1;
    } else {
      value = activePlaying ? 49 : (trackIndex >= 8 ? 49 : 37);
      pulse = current && playing;
    }
  }
  if (t.muted && value !== 0) value = DIM_MAP[value] != null ? DIM_MAP[value] : value;
  return { value, pulse };
}

function topLedValue(id) {
  const mode = state.mode;
  if (state.rightAlt.mode && (mode === 'patterns' || mode === 'keys')) {
    if (id === 'right') return 21;
    if (id === 'left') return 0;
    const page = mode === 'keys' ? state.rightAlt.trackPage : state.page;
    if (id === 'up') return page ? 1 : 21;
    if (id === 'down') return page ? 21 : 1;
  }
  switch (id) {
    case 'session': return mode === 'patterns' ? 21 : mode === 'performance' ? 9 : 1;
    case 'scene': return mode === 'scenes' ? 21 : 1;
    case 'keys': return mode === 'keys' ? 21 : 1;
    case 'user': return mode === 'settings' ? 21 : 1;
    case 'up': return mode === 'patterns' ? (state.page ? 1 : 21) : 0;
    case 'down': return mode === 'patterns' ? (state.page ? 21 : 1) : 0;
    case 'left':
      if (mode === 'patterns') return state.bank ? 1 : 21;
      if (mode === 'keys') return effectiveCorner() === 'none' ? 0 : CORNER_COLOR[effectiveCorner()];
      if (mode === 'scenes') return state.scenePage ? 21 : 1;
      return 0;
    case 'right':
      if (mode === 'patterns') return state.bank ? 21 : 1;
      if (mode === 'keys') return effectiveCorner() === 'none' ? 0 : CORNER_COLOR[effectiveCorner()];
      if (mode === 'scenes') return state.scenePage < 3 ? 21 : 1;
      return 0;
    default: return 0;
  }
}

function rightColumnLed(index) {
  const mode = state.mode;
  const keysFader = keysColumn8Available();
  const anyMuted = state.tracks.some((t) => t.muted);
  if (mode === 'scenes') {
    // Scene right column matches Pattern view: Performance, View, Label (held
    // modifier at CC 69), Mute (CC 59), Send 1/2, Mixer, Shift.
    if (index === 7) return mkLed(3);
    if (index === 0) return mkLed(10);
    if (index === 1) return mkLed(patternBarActive() ? 3 : 1);
    if (index === 2) return mkLed(state.sceneLabel.down ? 95 : 1);
    if (index === 3) return anyMuted ? mkLed(5, true) : mkLed(7);
    const fader = activeFaderMode();
    if (index === 4) return mkLed(56, fader === 'fx1');
    if (index === 5) return mkLed(51, fader === 'fx2');
    if (index === 6) return mkLed(9, fader === 'volume');
    return mkLed(0);
  }
  if (mode === 'settings') return mkLed(index === 7 ? 3 : 0);
  if (mode === 'performance') {
    if (index === 0) return mkLed(9);
    return mkLed(index === 7 ? 3 : 0);
  }
  if (mode !== 'patterns' && mode !== 'keys') return mkLed(0);
  // Alternative right-column mode: the whole column is dim blue (39); in the
  // Keys track selector the selected Keys track pad is light blue (37).
  if (state.rightAlt.mode) {
    if (state.rightAlt.mode === 'tracks' && mode === 'keys') {
      const track = keysTrack();
      const page = state.rightAlt.trackPage;
      const selected = page === Math.floor(track / 8) && index === track % 8;
      if (page === 1) return mkLed(selected ? 49 : 51);
      return mkLed(selected ? 37 : 39);
    }
    return mkLed(39);
  }
  if (index === 7) return mkLed(3); // Shift is white in every mode
  if (index === 0) return mkLed(10); // Performance pad idle (dim amber)
  if (index === 1) {
    if (mode === 'keys') {
      if (!keysFader) return mkLed(0);
      return mkLed(keysLaunchActive() ? 37 : 1);
    }
    return mkLed(patternBarActive() ? 3 : 1);
  }
  if (index === 2) return mkLed(seqPageActive() ? 21 : 23); // Sequencer green active, dim green idle
  if (index === 3) {
    if (mode === 'keys') {
      if (!keysFader || !keysMuteAvailable()) return mkLed(0);
      if (keysAnyMuted()) return mkLed(5, true);
      return mkLed(keysMuteActive() ? 5 : 7);
    }
    if (mode !== 'patterns') return mkLed(0);
    return anyMuted ? mkLed(5, true) : mkLed(7);
  }
  if (mode === 'keys' && !keysFader) return mkLed(0);
  const fader = activeFaderMode();
  if (index === 4) return mkLed(56, fader === 'fx1');
  if (index === 5) return mkLed(51, fader === 'fx2');
  if (index === 6) return mkLed(9, fader === 'volume');
  return mkLed(0);
}

function rightRoleName(index) {
  if (state.mode === 'settings') return index === 7 ? 'Shift' : '-';
  if (state.mode === 'scenes') return ['Perf', 'View', 'Label', 'Mute', 'Send1', 'Send2', 'Mixer', 'Shift'][index];
  if (state.mode === 'performance') return index === 0 ? 'Perf' : index === 7 ? 'Shift' : '-';
  if (state.rightAlt.mode && (state.mode === 'patterns' || state.mode === 'keys')) {
    if (state.rightAlt.mode === 'rows') return `Row ${index + 1}`;
    return `T${state.rightAlt.trackPage * 8 + index + 1}`;
  }
  switch (index) {
    case 0: return 'Perf';
    case 1: return state.mode === 'keys' ? 'Launch' : 'Bars';
    case 2: return (state.mode === 'patterns' || state.mode === 'keys') ? '64-Step' : '-';
    case 3: return state.mode === 'keys'
      ? (keysMuteAvailable() ? 'Drum Mute' : '-')
      : (state.mode === 'patterns' ? 'Mute' : '-');
    case 4: return 'Send1';
    case 5: return 'Send2';
    case 6: return 'Mixer';
    case 7: return 'Shift';
    default: return '';
  }
}

function setRowCell(f, row, col, led) {
  f.grid[row * 8 + col] = led;
}

function setRowUpCell(f, rowUp, col, led) {
  f.grid[(7 - rowUp) * 8 + col] = led;
}

function computePatternGrid(f, playing, createShift) {
  const barActive = patternBarActive();
  const muteActive = patternMuteActive();
  const faderMode = state.faders.hold ? state.faders.hold.mode
    : (state.faders.latch !== 'off' ? state.faders.latch : null);
  const ap = activePatternRef();
  let barBars = 0, barPlaying = 0;
  if (ap) {
    const at = state.tracks[ap.track];
    barBars = at.patterns[ap.pattern].length;
    if (playing && at.current === ap.pattern) barPlaying = patternPlayingBar(ap.track);
  }
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const trackIndex = state.bank * 8 + col;
      const rowUp = 7 - row;
      let led = emptyLed();
      if (faderMode) {
        if (trackIndex < 16) {
          const t = state.tracks[trackIndex];
          if (faderMode === 'volume') {
            const body = sendFaderLed(rowUp, t.volumeRow, 37);
            led = mkLed(body.value, false, rowUp === t.volumeRow ? 'OFF' : 'V' + rowUp,
              rowUp === 0 ? `T${trackIndex + 1} volume off` : `T${trackIndex + 1} volume row ${rowUp} (marker ${t.volumeRow})`);
          } else if (faderMode === 'fx1' || faderMode === 'fx2') {
            const marker = faderMode === 'fx1' ? t.send1Row : t.send2Row;
            const colour = faderMode === 'fx1' ? 56 : 51;
            const body = sendFaderLed(rowUp, marker, colour);
            led = mkLed(body.value, false, (faderMode === 'fx1' ? 'S1' : 'S2') + rowUp,
              `T${trackIndex + 1} ${faderMode === 'fx1' ? 'Send 1' : 'Send 2'} row ${rowUp} (marker ${marker})`);
          }
        }
      } else if (barActive && row === 7) {
        const bar = col + 1;
        const label = `B${bar}`;
        if (barBars && bar <= barBars) {
          led = barPlaying === bar ? mkLed(21, true, label, `Bar ${bar} playing`) :
            mkLed(3, false, label, `Bar ${bar} inside length`);
        } else {
          led = mkLed(0, false, label, `Bar ${bar} past length`);
        }
      } else if (muteActive && row === 7 && state.model !== 'pro') {
        if (trackIndex < 16) {
          const muted = state.tracks[trackIndex].muted;
          led = mkLed(muted ? 5 : 7, false, `T${trackIndex + 1}`, muted ? `Track ${trackIndex + 1} muted` : `Track ${trackIndex + 1} unmuted`);
        }
      } else if (trackIndex < 16) {
        const pattern = state.page * 8 + row;
        const t = state.tracks[trackIndex];
        const body = padLedColor(trackIndex, pattern, playing, trackIndex === state.selectedTrack, createShift);
        let label = '';
        if (pattern < t.count) label = `P${pattern + 1}`;
        else if (createShift && pattern === t.count && t.count < 16) label = 'NEW';
        led = mkLed(body.value, body.pulse, label,
          `T${trackIndex + 1} P${pattern + 1}${pattern < t.count ? (t.patterns[pattern].notes.size > 0 ? ' (notes)' : ' (empty)') : ''}`);
      }
      setRowCell(f, row, col, led);
    }
  }
}

function keyGridLed(track, rowUp, col) {
  const note = keyNoteAt(track, rowUp, col);
  if (note < 0 || note > 127) return emptyLed();
  if (!brainAllowsNote(track, note)) return emptyLed();
  const key = `${track}:${note}`;
  const label = String(note);
  if (state.heldNotes.has(key)) return mkLed(21, true, label, `Note ${note} held`);
  const isRoot = note % 12 === state.keyRoot;
  return mkLed(isRoot ? 37 : 3, false, label, isRoot ? `Root note ${note}` : `Note ${note}`);
}

function drumPadLed(track, rowUp, col) {
  const note = 53 + rowUp * 6 + col;
  const t = state.tracks[track];
  const key = `${track}:${note}`;
  const label = String(note);
  if (t.drumMutes.has(note)) return mkLed(5, false, label, `Drum key ${note} muted`);
  if (state.heldDrum.has(key)) return mkLed(3, true, label, `Drum key ${note} held`);
  return mkLed(37, false, label, `Drum key ${note}`);
}

function velocityPadLed(t, rowUp) {
  if (rowUp > 4) return emptyLed();
  const value = DRUM_VELOCITY_LEVELS[rowUp];
  const selected = t.velocityLevel === rowUp;
  return mkLed(21, selected, 'V' + rowUp,
    `Drum velocity ${value}${selected ? ' (selected)' : ''}`);
}

function bendLed(track, rowUp, corner) {
  if (rowUp === 1) return emptyLed();
  const held = state.bendHeld.has(rowUp);
  if (rowUp === 2) return mkLed(21, held, 'B\u2191', 'Pitch bend up');
  if (rowUp === 0) return mkLed(21, held, 'B\u2193', 'Pitch bend down');
  return emptyLed();
}

function snapshotPadLed(bank, track, slot) {
  if (!bankValidTrack(bank, track)) return emptyLed();
  const stored = snapshotStored(bank, track, slot);
  const label = `S${slot + 1}`;
  if (state.snapshotDeleteArmed && state.snapshotDeleteArmed.bank === bank &&
      state.snapshotDeleteArmed.track === track && state.snapshotDeleteArmed.slot === slot && stored) {
    return mkLed(5, true, label, `Slot ${slot + 1} delete armed`);
  }
  if (state.snapshotArmed && state.snapshotArmed.bank === bank &&
      state.snapshotArmed.track === track && state.snapshotArmed.slot === slot) {
    return mkLed(3, true, label, `Slot ${slot + 1} store armed`);
  }
  const level = isLevelBank(bank);
  if (stored) {
    const bi = bankIndex(bank);
    const tr = state.transitions[bi];
    if (tr && tr.track === track && tr.to === slot)
      return mkLed(5, true, label, `Slot ${slot + 1} target (modulating)`);
    if (state.snapshotActive[bi] === slot)
      return mkLed(21, false, label, `Slot ${slot + 1} active`);
    const colour = bank === 'filter' ? 49 : level ? 37 : 9;
    return mkLed(colour, false, label, `Slot ${slot + 1} stored (${bankLabel(bank)})`);
  }
  const colour = bank === 'filter' ? 58 : level ? 1 : 14;
  return mkLed(colour, false, label, `Slot ${slot + 1} empty (${bankLabel(bank)})`);
}

function undoPadLed(track) {
  const avail = undoAvailable(track);
  const armed = !!(state.undoPress && state.undoPress.armed);
  return mkLed(avail ? 5 : 7, armed, 'UNDO',
    armed ? 'Undo armed (release to apply)' : avail ? 'Undo available' : 'Undo unavailable');
}

function column8Led(track, rowUp, view, playing, createShift) {
  const t = state.tracks[track];
  if (view === 'blank') return emptyLed('', 'Column 8 blank (no patterns)');
  if (view === 'velocity') {
    if (keysDrumActive(track)) {
      const marker = DRUM_VELOCITY_ROWS[clamp(t.velocityLevel, 0, 4)];
      const level = drumVelocityLevelForRow(rowUp);
      const body = sendFaderLed(rowUp, marker, 33);
      return mkLed(body.value, false, rowUp === marker ? 'DRUM' : 'V' + level,
        `Drum velocity row ${rowUp} = ${DRUM_VELOCITY_LEVELS[level]}${rowUp === marker ? ' (selected)' : ''}`);
    }
    const value = VELOCITY_LEVELS[rowUp];
    const body = sendFaderLed(rowUp, t.velocityRow, 33);
    return mkLed(body.value, false, rowUp === t.velocityRow ? 'VEL' : String(value),
      `Velocity row ${rowUp} = ${value}${rowUp === t.velocityRow ? ' (selected)' : ''}`);
  }
  if (view === 'volume') {
    const body = sendFaderLed(rowUp, t.volumeRow, 37);
    return mkLed(body.value, false, rowUp === t.volumeRow ? (rowUp === 0 ? 'OFF' : 'VOL') : 'V' + rowUp,
      rowUp === 0 ? 'Volume off (row 0)'
        : `Volume row ${rowUp}${rowUp === t.volumeRow ? ' (selected)' : ''}`);
  }
  if (view === 'send1' || view === 'send2') {
    const marker = view === 'send1' ? t.send1Row : t.send2Row;
    const colour = view === 'send1' ? 56 : 51;
    const body = sendFaderLed(rowUp, marker, colour);
    const name = view === 'send1' ? 'Send 1' : 'Send 2';
    return mkLed(body.value, false, (view === 'send1' ? 'S1' : 'S2') + rowUp,
      `${name} row ${rowUp}${rowUp === marker ? ' (selected)' : ''}`);
  }
  return emptyLed();
}

function cornerCellLed(track, col, rowUp, corner, playing) {
  const t = state.tracks[track];
  if (corner === 'bars') {
    if ((rowUp === 7 || rowUp === 6) && col < 4) {
      const valid = t.current < t.count;
      const bars = valid ? t.patterns[t.current].length : 0;
      const active = playing && valid ? patternPlayingBar(track) : 0;
      const bar = col + 1 + (rowUp === 6 ? 4 : 0);
      const label = `B${bar}`;
      if (bars && bar <= bars) {
        return active === bar ? mkLed(21, true, label, `Bar ${bar} playing (long press sets length)`)
          : mkLed(3, false, label, `Bar ${bar} inside length`);
      }
      return mkLed(0, false, label, `Bar ${bar} past length`);
    }
    if (rowUp === 6) {
      if (col === 4) {
        if (state.doubleArmed) return mkLed(5, true, 'DBL', 'Double armed (press again to confirm)');
        const valid = t.current < t.count;
        const bars = valid ? t.patterns[t.current].length : 0;
        if (bars >= 1 && bars <= 4) return mkLed(33, false, 'DBL', 'Double (long press to arm)');
        return emptyLed('DBL', 'Double unavailable (pattern over 4 bars)');
      }
      if (col === 5) {
        const armed = !!(state.clearArmed && state.clearArmed.which === 'notes');
        return mkLed(10, armed, 'CLR N', armed ? 'Clear notes armed (press again)' : 'Clear notes (long press to arm)');
      }
      if (col === 6) {
        const armed = !!(state.clearArmed && state.clearArmed.which === 'params');
        return mkLed(10, armed, 'CLR P', armed ? 'Clear parameters armed (press again)' : 'Clear parameters (long press to arm)');
      }
      return emptyLed();
    }
    return emptyLed();
  }
  if (corner === 'arp') {
    const arp = t.arp;
    if (rowUp === 7 && col === 0) return mkLed(arp.on ? 21 : 49, false, 'ARP', arp.on ? 'Arpeggiator on' : 'Arpeggiator off');
    if (rowUp === 6 && col === 0) {
      if (!arp.on) return emptyLed('HOLD', 'Arp hold (arp is off)');
      return mkLed(arp.hold ? 49 : 1, false, 'HOLD', arp.hold ? 'Arp hold on' : 'Arp hold off');
    }
    if ((rowUp === 7 || rowUp === 6) && col >= 1 && col <= 3) {
      const label = ['RATE', 'TYPE', 'OCT'][col - 1] + (rowUp === 7 ? '+' : '-');
      if (!arp.on) return emptyLed(label, 'Arp option (arp is off)');
      return mkLed(49, false, label, `Arp ${col === 1 ? 'rate' : col === 2 ? 'type' : 'octave'} ${rowUp === 7 ? 'up' : 'down'}`);
    }
    return emptyLed();
  }
  if (corner === 'snapshot') {
    if (rowUp === 6 && (col === 3 || col === 7)) {
      const bank = col === 3 ? 'synth' : rightSnapshotBank(track);
      if (!bankValidTrack(bank, track)) return emptyLed();
      const bi = bankIndex(bank);
      const colour = bank === 'synth' ? 13 : isLevelBank(bank) ? 37 : 33;
      const held = !!state.snapshotModulator[bi];
      const tr = state.transitions[bi];
      const active = !!(tr && tr.track === track);
      const label = bank === 'synth' ? 'P\u2192T' : isLevelBank(bank) ? 'L\u2192T' : 'F\u2192T';
      return mkLed(colour, held || active, label,
        `${bankLabel(bank)} modulator (hold and press one stored snapshot in its group)${held ? ' - held' : ''}${active ? ' - modulation running' : ''}`);
    }
    if (rowUp === 7 || rowUp === 6) {
      const right = col >= 4;
      const local = right ? col - 4 : col;
      if (rowUp === 6 && local === 3) return emptyLed();
      const slot = (rowUp === 7 ? 0 : 4) + local;
      if (slot >= 7) return emptyLed();
      const bank = snapshotBankForCell(track, col);
      if (!bankValidTrack(bank, track)) return emptyLed();
      return snapshotPadLed(bank, track, slot);
    }
    return emptyLed();
  }
  return emptyLed();
}

function customTrackLed(track, rowUp, col, playing) {
  if (customMenuTrack(track) && rowUp >= 6)
    return cornerCellLed(track, col, rowUp, effectiveCorner(), playing);
  if (track === 8) {
    if (rowUp >= 6) return cornerCellLed(track, col, rowUp, 'bars', playing);
    if (col === 6 && rowUp === 5) return undoPadLed(track);
    if (rowUp === 4) {
      const on = (state.customBrainMask & (1 << col)) !== 0;
      return mkLed(on ? 21 : 7, false, `T${col + 1}`,
        `Brain controls T${col + 1}: ${on ? 'on' : 'off'}`);
    }
    const cell = brainKeysCell(track, rowUp, col);
    if (!cell) return emptyLed();
    const key = `${track}:${cell.note}`;
    if (state.heldNotes.has(key)) return mkLed(21, true, String(cell.note), `Note ${cell.note} held`);
    return mkLed(cell.black ? 49 : 3, false, String(cell.note),
      `${cell.black ? 'Purple' : 'White'} key ${cell.note} (F keyboard)`);
  }
  if (track === 9 && rowUp <= 2) {
    const note = performanceNoteAt(rowUp, col);
    const held = state.perfHeld.has(note);
    return mkLed(held ? 3 : (col >= 4 ? 9 : 5), held, 'FX',
      `${col >= 4 ? 'Instrument' : 'Percussion'} FX ${note}`);
  }
  if (track === 13) {
    if (rowUp <= 2) {
      const note = 53 + rowUp * 8 + col;
      const held = state.perfHeld.has(note);
      return mkLed(held ? 3 : 37, held, String(note), `Tape key ${note}`);
    }
    if (rowUp <= 5) {
      const step = rowUp - 3;
      const marker = clamp(state.tapeMix[col] ?? 0, 0, TAPE_MIX_LEVELS.length - 1);
      if (step === marker) {
        return mkLed(marker === 0 ? 5 : 37, false, 'T' + (col + 1),
          `Tape mix T${col + 1}: ${[0, 50, 100][marker]}%${marker === 0 ? ' (not sending)' : ''}`);
      }
      if (step < marker) {
        return mkLed(1, false, 'T' + (col + 1), `Tape mix T${col + 1} level below marker`);
      }
      return emptyLed('T' + (col + 1), `Tape mix T${col + 1} step ${step}`);
    }
    return emptyLed();
  }
  if (track === 14 || track === 15) {
    if (rowUp <= 5) {
      const bank = track === 14 ? 'fx1' : 'fx2';
      const field = bank === 'fx1' ? 'send1Row' : 'send2Row';
      const source = state.fxFaderBank * 8 + col;
      const marker = fxStepForSendRow(state.tracks[source][field]);
      const name = bank === 'fx1' ? 'FX I' : 'FX II';
      if (rowUp === marker) {
        return mkLed(marker === 0 ? 5 : 37, false, 'T' + (source + 1),
          `${name} send T${source + 1}: ${Math.round(marker / 5 * 100)}%${marker === 0 ? ' (not sending)' : ''}`);
      }
      if (rowUp < marker) {
        return mkLed(1, false, 'T' + (source + 1), `${name} send T${source + 1} level below marker`);
      }
      return emptyLed('T' + (source + 1), `${name} send T${source + 1} step ${rowUp}`);
    }
    return emptyLed();
  }
  return emptyLed();
}

function computeKeysGrid(f, playing, createShift) {
  const track = keysTrack();
  const t = state.tracks[track];
  const drum = keysDrumActive(track);
  if (state.keysExpanded && !isCustomKeysTrack()) {
    for (let rowUp = 0; rowUp < 8; rowUp++) {
      for (let col = 0; col < 8; col++) {
        setRowUpCell(f, rowUp, col, keyGridLed(track, rowUp, col));
      }
    }
    return;
  }
  const launch = keysLaunchActive();
  const view = displayedColumn8();
  const corner = effectiveCorner();
  // Pattern launch overlay: grid column 8 becomes patterns 1-8 or 9-16,
  // chosen by the active pattern (Shift shows 9-16 when creatable). It covers
  // the two snapshot pads in column 8 while active.
  if (launch && keysColumn8Available()) {
    const base = keysLaunchPage() * 8;
    for (let row = 0; row < 8; row++) {
      const rowUp = 7 - row;
      const pattern = base + row;
      const body = padLedColor(track, pattern, playing, false, createShift);
      let label = `P${pattern + 1}`;
      if (pattern === t.count && t.count < 16 && createShift) label = 'NEW';
      setRowUpCell(f, rowUp, 7, mkLed(body.value, body.pulse, label,
        `Launch T${track + 1} P${pattern + 1}${pattern < t.count ? '' : ' (available with Shift)'}`));
    }
  }
  for (let rowUp = 0; rowUp < 8; rowUp++) {
    for (let col = 0; col < 8; col++) {
      let led = emptyLed();
      if (isCustomKeysTrack()) {
        if (launch && keysColumn8Available() && col === 7) continue;
        if (col === 7 && keysColumn8Available() && view !== 'blank') {
          led = column8Led(track, rowUp, view, playing, createShift);
        } else {
          led = customTrackLed(track, rowUp, col, playing);
        }
        setRowUpCell(f, rowUp, col, led);
        continue;
      }
      const snapshotCell = corner === 'snapshot' && rowUp >= 6;
      if (launch && keysColumn8Available() && col === 7) continue;
      if (col === 7 && keysColumn8Available() && view !== 'blank') {
        // Column 8 faders cover the snapshot pads in column 8 while active.
        led = column8Led(track, rowUp, view, playing, createShift);
      } else if (snapshotCell || (rowUp >= 6 && col < 7)) {
        // SNAPSHOT owns rows 6..7 across all 8 columns; BAR/ARP take 2x7.
        led = cornerCellLed(track, col, rowUp, corner, playing);
      } else if (col === 7 && keysColumn8Available()) {
        // Column 8 views are full height (all 8 rows).
        led = column8Led(track, rowUp, view, playing, createShift);
      } else if (col === 6 && rowUp === 5) {
        led = undoPadLed(track);
      } else if (col === 6 && rowUp <= 4 && drum) {
        led = velocityPadLed(t, rowUp);
      } else if (col === 6 && rowUp <= 2 && !drum) {
        led = bendLed(track, rowUp, corner);
      } else if (col < 6) {
        if (drum) {
          led = rowUp <= 3 ? drumPadLed(track, rowUp, col) : emptyLed();
        } else {
          led = rowUp <= 5 ? keyGridLed(track, rowUp, col) : emptyLed();
        }
      }
      setRowUpCell(f, rowUp, col, led);
    }
  }
}

function computePerformanceGrid(f) {
  for (let rowUp = 0; rowUp < 8; rowUp++) {
    for (let col = 0; col < 8; col++) {
      let led = emptyLed();
      if (rowUp <= 2) {
        const instrument = col >= 4;
        const rowFromTop = 2 - rowUp;
        const colInGroup = instrument ? col - 4 : col;
        const note = (instrument ? 65 : 53) + rowFromTop * 4 + colInGroup;
        const held = state.perfHeld.has(note);
        led = mkLed(held ? 3 : (instrument ? 9 : 5), held, 'FX',
          `${instrument ? 'Instrument' : 'Percussion'} FX ${note}`);
      } else if (rowUp <= 5) {
        const note = 53 + (rowUp - 3) * 8 + col;
        const held = state.perfHeld.has(note);
        led = mkLed(held ? 3 : 37, held, String(note), `Tape key ${note}`);
      } else if (rowUp === 7) {
        led = mkLed(82, false, 'S1', `Send 1 max (hold) T${col + 1}`);
      } else if (rowUp === 6) {
        led = mkLed(49, false, 'S2', `Send 2 max (hold) T${col + 1}`);
      }
      setRowUpCell(f, rowUp, col, led);
    }
  }
}

function computeScenesGrid(f) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      let led = emptyLed();
      if (row >= 4) {
        const scene = state.scenePage * 32 + (row - 4) * 8 + col;
        if (scene < 99 && state.sceneUsed.has(scene)) {
          const current = scene === state.currentScene;
          const colour = sceneDefaultColour(scene, current);
          const pulse = state.sceneLabel.pulseScene === scene ||
            state.queuedScene === scene;
          const label = sceneLabelColour(scene) ? ' (label colour)' : '';
          led = mkLed(colour, pulse, `S${(scene % 32) + 1}`,
            `Scene ${scene + 1}${current ? ' (current)' : ''}${label}${state.queuedScene === scene ? ' (queued)' : ''}`);
        }
      } else {
        const slot = row * 8 + col;
        const scene = state.songSlots.get(slot);
        if (scene != null) {
          const labelColour = sceneLabelColour(scene);
          const colour = labelColour || 49;  // purple default (not blue)
          const pulseLabel = state.sceneLabel.pulseScene === scene;
          const playhead = state.currentSongSlot === slot && state.transport.playing;
          const queued = state.queuedSong === slot;
          let value = colour, pulse = false;
          if (pulseLabel) pulse = true;
          else if (playhead) { value = 3; pulse = true; }
          else if (queued) pulse = true;
          led = mkLed(value, pulse, `#${slot + 1}`,
            `Song slot ${slot + 1} -> scene ${scene + 1}${queued ? ' (queued)' : ''}${playhead ? ' (playing)' : ''}`);
        }
      }
      setRowCell(f, row, col, led);
    }
  }
}

function computeSettingsGrid(f) {
  const naturals = [0, 2, 4, 5, 7, 9, 11];
  const accidentals = [1, 3, 6, 8, 10];
  for (let rowUp = 0; rowUp < 8; rowUp++) {
    for (let col = 0; col < 8; col++) {
      let led = emptyLed();
      if (rowUp === 7 && col < 7) {
        const note = naturals[col];
        led = mkLed(!state.brain && state.keyRoot === note ? 21 : 3, false, ROOT_NAMES[note], `Root ${ROOT_NAMES[note]}`);
      } else if (rowUp === 6 && col < 5) {
        const note = accidentals[col];
        led = mkLed(!state.brain && state.keyRoot === note ? 21 : 49, false, ROOT_NAMES[note], `Root ${ROOT_NAMES[note]}`);
      } else if (rowUp === 5 && col < 7) {
        led = mkLed(!state.brain && state.scaleIndex === col ? 21 : 1, false,
          ['Chr', 'Maj', 'Min', 'Dor', 'Phr', 'Lyd', 'Mix'][col], `Scale ${SCALE_NAMES[col]}`);
      } else if (rowUp === 4 && col === 0) {
        led = mkLed(state.brain ? 21 : 9, false, 'BRN', `Brain ${state.brain ? 'on' : 'off'}`);
      } else if (rowUp === 3 && col === 0) {
        led = mkLed(state.quantization ? 21 : 1, false, 'QNT', `Launch quantization step ${state.quantization}`);
      } else if (rowUp === 2 && col === 5) {
        led = mkLed(state.autoCapture ? 21 : 1, false, 'AUTO',
          `Auto Capture Settings: ${state.autoCapture ? 'on' : 'off'}`);
      } else if (rowUp === 2 && col === 6) {
        const drums = state.track11Mode === 'drums';
        led = mkLed(drums ? 21 : 37, false, 'T11',
          `Track 11: ${drums ? 'Drums' : 'Keys'}`);
      }
      setRowUpCell(f, rowUp, col, led);
    }
  }
}

// The 64-step page replaces the whole grid in Pattern view and Keys mode.
// Four bars at a time: row_up 7/6 = steps 1-8 and 9-16 of the first bar in
// the view, then rows 5/4, 3/2 and 1/0. View 0 shows bars 1-4, view 1 shows
// bars 5-8; steps past the pattern length are dark and inert.
function computeSeqGrid(f, playing) {
  const track = seqTargetTrack();
  const t = state.tracks[track];
  const p = t && t.current < t.count ? t.patterns[t.current] : null;
  const bars = p ? p.length : 0;
  const view = state.seqView & 1;
  const playingBar = playing ? patternPlayingBar(track) : 0;
  const playingStep = playing ? patternPlayingStep(track) : -1;
  const heldLive = seqHeldLive();
  const lengthActive = heldLive && seqHeldLengthActive();
  let lengthEnd = 0;
  if (lengthActive) {
    const heldNotes = seqStepNotes(p, state.seqHeld.bar, state.seqHeld.step);
    lengthEnd = (state.seqHeld.bar - 1) * TICKS_PER_BAR + state.seqHeld.step * TICKS_PER_STEP;
    for (const n of heldNotes) {
      lengthEnd = Math.max(lengthEnd, (state.seqHeld.bar - 1) * TICKS_PER_BAR +
        state.seqHeld.step * TICKS_PER_STEP + (n.length || TICKS_PER_STEP));
    }
  }
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const rowUp = 7 - row;
      const bar = seqPageBar(view, rowUp);
      const step = seqPageStep(col, rowUp);
      const label = `S${step + 1}`;
      let led;
      if (!p || bar > bars) {
        led = emptyLed(label, `Bar ${bar} step ${step + 1}: past pattern length`);
      } else {
        const notes = seqStepNotes(p, bar, step);
        const held = heldLive && state.seqHeld.bar === bar && state.seqHeld.step === step;
        const playingNow = playingBar === bar && playingStep === step;
        const absStart = (bar - 1) * TICKS_PER_BAR + step * TICKS_PER_STEP;
        const inLength = lengthActive && lengthEnd > absStart &&
          absStart >= (state.seqHeld.bar - 1) * TICKS_PER_BAR + state.seqHeld.step * TICKS_PER_STEP;
        if (held) {
          const pitches = notes.map((n) => n.pitch);
          led = mkLed(13, true, label,
            `Bar ${bar} step ${step + 1} held: notes ${pitches.join(', ') || 'none'} (hold twice as long, then press a later step to change the note length; press an XY key to toggle a note)`);
        } else if (playingNow) {
          led = mkLed(3, true, label, `Bar ${bar} step ${step + 1}: playing step`);
        } else if (inLength) {
          led = mkLed(1, false, label, `Bar ${bar} step ${step + 1}: note length span`);
        } else if (notes.length) {
          led = mkLed(21, false, label,
            `Bar ${bar} step ${step + 1}: ${notes.map((n) => `${n.pitch} (${n.length || TICKS_PER_STEP} ticks)`).join(', ')}`);
        } else {
          led = mkLed(0, false, label, `Bar ${bar} step ${step + 1}: empty (tap toggles last note)`);
        }
      }
      setRowCell(f, row, col, led);
    }
  }
}

function copyLed(led) {
  return mkLed(led ? led.value : 0, led ? led.pulse : false);
}

function proRightPhysicalLed(i) {
  const mode = state.mode;
  const keysFader = keysColumn8Available();
  const view = keysFader ? displayedColumn8() : 'blank';
  if (mode === 'settings') return mkLed(0);
  if (mode === 'performance') return i === 0 ? mkLed(9) : mkLed(0);
  if (mode === 'scenes') {
    switch (i) {
      case 0: return mkLed(10);
      case 2: return copyLed(rightColumnLed(1));
      case 3: return copyLed(rightColumnLed(2));
      case 4: case 5: case 6: return mkLed(0);
      default: return mkLed(0);
    }
  }
  if (mode !== 'patterns' && mode !== 'keys') return mkLed(0);
  switch (i) {
    case 0: return mkLed(10);
    case 1: return (mode === 'patterns' || mode === 'keys')
      ? mkLed(seqPageActive() ? 21 : 23) : mkLed(0);
    case 2: return copyLed(rightColumnLed(1));
    case 3:
      if (mode !== 'keys') return mkLed(0);
      if (!keysFader || view === 'blank') return mkLed(0);
      return mkLed(view === 'velocity' ? 33 : 1);
    case 4: case 5: case 6: return mkLed(0);
    default: return mkLed(0);
  }
}

function computeProExtras() {
  const mode = state.mode;
  const patterns = mode === 'patterns', keys = mode === 'keys', scenes = mode === 'scenes';
  const altActive = !!state.rightAlt.mode && (patterns || keys);
  const top = Array.from({ length: 10 }, () => emptyLed());
  top[0] = mkLed(3); // Shift
  top[1] = mkLed(topLedValue('left'));
  top[2] = mkLed(topLedValue('right'));
  top[3] = mkLed(topLedValue('session'));
  top[4] = mkLed(topLedValue('keys'));
  top[5] = emptyLed(); // Chord unused
  top[6] = mkLed(mode === 'performance' ? 9 : 1); // Custom -> Performance page
  top[7] = seqPageActive() ? mkLed(21) : ((patterns || keys) ? mkLed(23) : emptyLed());
  top[8] = mkLed(topLedValue('scene'));
  top[9] = emptyLed(); // Logo unused
  const left = Array.from({ length: 8 }, () => emptyLed());
  left[0] = mkLed(topLedValue('up'));
  left[1] = mkLed(topLedValue('down'));
  left[6] = mkLed(state.transport.playing ? 21 : 1); // Play
  left[7] = mkLed(state.recording ? 5 : 7);           // Record
  const right = Array.from({ length: 8 }, (_, i) =>
    altActive ? copyLed(rightColumnLed(i)) : proRightPhysicalLed(i));
  const keysFader = keys && keysColumn8Available();
  const anyMuted = state.tracks.some((t) => t.muted);
  let muteLed = emptyLed();
  if (patterns || scenes) {
    if (anyMuted) muteLed = mkLed(5, true);
    else if (patternMuteActive()) muteLed = mkLed(5);
    else muteLed = mkLed(7);
  } else if (keys && keysMuteAvailable()) {
    if (keysAnyMuted()) muteLed = mkLed(5, true);
    else muteLed = keysMuteActive() ? mkLed(5) : mkLed(7);
  }
  let volumeLed = emptyLed();
  if (patterns || scenes || keysFader) {
    volumeLed = mkLed(9, activeFaderMode() === 'volume');
  }
  const faderAvailable = patterns || scenes || keysFader;
  let sendsLed = emptyLed();
  let deviceLed = emptyLed();
  if (faderAvailable) {
    const fader = activeFaderMode();
    sendsLed = fader === 'fx1' ? mkLed(56, true) : mkLed(1);
    deviceLed = fader === 'fx2' ? mkLed(51, true) : mkLed(1);
  }
  const trackSelect = Array.from({ length: 8 }, () => emptyLed());
  if ((patterns || scenes) && patternMuteActive()) {
    for (let j = 0; j < 8; j++) {
      const track = state.bank * 8 + j;
      const muted = track < 16 && state.tracks[track].muted;
      trackSelect[j] = mkLed(muted ? 5 : 7);
    }
  } else if (keys) {
    const track = keysTrack();
    const page = state.keysExpanded ? 0 : (state.shiftHeld ? 1 : 0);
    const semitone = page === 1 ? [49, 51] : [37, 39];
    for (let j = 0; j < 8; j++) {
      const selected = page === Math.floor(track / 8) && track % 8 === j;
      trackSelect[j] = mkLed(selected ? semitone[0] : semitone[1]);
    }
  }
  const trackControls = Array.from({ length: 8 }, () => emptyLed());
  trackControls[0] = mkLed(mode === 'settings' ? 21 : 1); // Setup -> User settings
  trackControls[1] = muteLed;
  trackControls[3] = volumeLed;
  trackControls[5] = sendsLed;   // Sends -> Send 1
  trackControls[6] = deviceLed;  // Device/Tempo -> Send 2
  return { top, left, right, trackSelect, trackControls };
}

function computeFrame() {
  const frame = {
    grid: Array.from({ length: 64 }, () => emptyLed()),
    top: Array.from({ length: 8 }, () => emptyLed()),
    right: Array.from({ length: 8 }, () => emptyLed()),
  };
  const playing = state.transport.playing;
  for (let i = 0; i < 8; i++) {
    frame.top[i] = mkLed(topLedValue(TOP_DEFS[i].id));
    frame.right[i] = rightColumnLed(i);
  }
  const createShift = createShiftActive();
  if (state.mode === 'patterns') computePatternGrid(frame, playing, createShift);
  else if (state.mode === 'keys') computeKeysGrid(frame, playing, createShift);
  else if (state.mode === 'performance') computePerformanceGrid(frame);
  else if (state.mode === 'scenes') computeScenesGrid(frame);
  else if (state.mode === 'settings') computeSettingsGrid(frame);
  if (seqPageActive()) computeSeqGrid(frame, playing);
  if (state.model === 'pro') {
    const pro = computeProExtras();
    frame.proTop = pro.top;
    frame.proLeft = pro.left;
    frame.proRight = pro.right;
    frame.proTrackSelect = pro.trackSelect;
    frame.proTrackControls = pro.trackControls;
  }
  return frame;
}

/* =========================================================================
 * DOM construction and rendering
 * ========================================================================= */

function paintControl(el, led, held, info) {
  const sig = `${led.value}|${led.pulse ? 1 : 0}|${held ? 1 : 0}|${info.name || ''}|${info.role || ''}|${led.label || ''}|${led.title || ''}`;
  if (el._sig === sig) return;
  el._sig = sig;
  const lit = led.value !== 0;
  const entry = PALETTE[led.value] || PALETTE[0];
  el.classList.toggle('lit', lit);
  el.classList.toggle('off', !lit);
  el.classList.toggle('pulse', lit && !!led.pulse);
  el.classList.toggle('held', !!held);
  if (lit) {
    el.style.backgroundColor = entry.hex;
    el.style.color = inkFor(entry.hex);
    el.style.boxShadow = `0 0 12px ${entry.hex}88, inset 0 0 10px rgba(255,255,255,0.10)`;
    el.style.setProperty('--led', entry.hex);
  } else {
    el.style.backgroundColor = '';
    el.style.color = '';
    el.style.boxShadow = '';
    el.style.removeProperty('--led');
  }
  if (info.nameEl && info.nameEl.textContent !== info.name) info.nameEl.textContent = info.name;
  if (info.labelEl) {
    const text = led.label || '';
    if (info.labelEl.textContent !== text) info.labelEl.textContent = text;
  }
  const extra = led.title ? ` | ${led.title}` : '';
  el.title = `${info.codeLabel}${info.role ? ' | ' + info.role : ''} | LED ${led.value} ${entry.name}${led.pulse ? ' (pulsing)' : ''}${extra}`;
  el.setAttribute('aria-label', el.title);
}

function buildPaletteLegend() {
  const el = document.getElementById('paletteLegend');
  if (!el) return;
  const ids = [0, 1, 3, 5, 7, 9, 10, 13, 21, 33, 37, 49, 51, 56, 58, 82, 95, 96];
  el.innerHTML = ids.map((id) => {
    const p = PALETTE[id];
    const swatch = id === 0 ? 'background: transparent; border-style: dashed;' : `background:${p.hex};`;
    return `<span class="legend-item"><span class="legend-swatch" style="${swatch}"></span>${id} ${escapeHtml(p.name)}</span>`;
  }).join('');
}

function buildSliderRows(containerId, count, names, max, onInput) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  const rows = [];
  for (let i = 0; i < count; i++) {
    const row = document.createElement('div');
    row.className = 'slider-row';
    const label = document.createElement('span');
    label.textContent = names ? names[i] : `Param ${i + 1}`;
    const input = document.createElement('input');
    input.type = 'range';
    input.min = '0';
    input.max = String(max);
    input.step = '1';
    input.value = '0';
    input.setAttribute('aria-label', names ? names[i] : `Param ${i + 1}`);
    const val = document.createElement('span');
    val.className = 'val';
    row.appendChild(label); row.appendChild(input); row.appendChild(val);
    container.appendChild(row);
    input.addEventListener('input', () => onInput(i, Number(input.value)));
    rows.push({ input, val, label });
  }
  return rows;
}

function makeSbtn(def, onClick, cls) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `sbtn off${cls ? ' ' + cls : ''}`;
  btn.innerHTML = `<span class="sbtn-code">${def.cc}</span><span class="sbtn-body"><span class="sbtn-sym">${def.sym}</span><span class="sbtn-name">${def.name}</span></span>`;
  btn.addEventListener('pointerdown', onClick);
  return { el: btn, nameEl: btn.querySelector('.sbtn-name'), symEl: btn.querySelector('.sbtn-sym') };
}

function applyModelLayout() {
  const pro = state.model === 'pro';
  if (dom.launchpad) dom.launchpad.classList.toggle('pro', pro);
  if (dom.proTopRow) dom.proTopRow.hidden = !pro;
  if (dom.topButtons) dom.topButtons.hidden = pro;
  if (dom.proLeftButtons) dom.proLeftButtons.hidden = !pro;
  if (dom.proBottom) dom.proBottom.hidden = !pro;
  if (dom.modelTitle) dom.modelTitle.textContent = pro ? 'Launchpad Pro MK3' : 'Launchpad Mini MK3';
  if (dom.modelSelect && document.activeElement !== dom.modelSelect) dom.modelSelect.value = state.model;
}

function buildDom() {
  dom.launchpad = document.getElementById('launchpad');
  dom.modelTitle = document.getElementById('modelTitle');
  dom.modelSelect = document.getElementById('modelSelect');
  dom.proTopRow = document.getElementById('proTopRow');
  dom.proLeftButtons = document.getElementById('proLeftButtons');
  dom.proBottom = document.getElementById('proBottom');
  dom.proTrackSelect = document.getElementById('proTrackSelect');
  dom.proTrackControls = document.getElementById('proTrackControls');
  dom.topButtons = document.getElementById('topButtons');
  dom.grid = document.getElementById('grid');
  dom.rightButtons = document.getElementById('rightButtons');
  dom.top = [];
  dom.pads = [];
  dom.right = [];
  dom.proTop = [];
  dom.proLeft = [];
  dom.proTrackSelectButtons = [];
  dom.proTrackControlButtons = [];

  dom.topButtons.innerHTML = '';
  TOP_DEFS.forEach((def, i) => {
    const item = makeSbtn(def, (ev) => onPointerDown(ev, 'top', i));
    dom.topButtons.appendChild(item.el);
    dom.top.push(item);
  });

  dom.proTopRow.innerHTML = '';
  PRO_TOP_DEFS.forEach((def, i) => {
    const item = makeSbtn(def, (ev) => onPointerDown(ev, 'proTop', i), 'pro-key');
    dom.proTopRow.appendChild(item.el);
    dom.proTop.push(item);
  });

  dom.proLeftButtons.innerHTML = '';
  PRO_LEFT_DEFS.forEach((def, i) => {
    const item = makeSbtn(def, (ev) => onPointerDown(ev, 'proLeft', i), 'pro-key');
    dom.proLeftButtons.appendChild(item.el);
    dom.proLeft.push(item);
  });

  dom.proTrackSelect.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const def = { cc: 101 + i, sym: String(i + 1), name: `Track ${i + 1}` };
    const item = makeSbtn(def, (ev) => onPointerDown(ev, 'proTrackSelect', i), 'pro-track');
    dom.proTrackSelect.appendChild(item.el);
    dom.proTrackSelectButtons.push(item);
  }

  dom.proTrackControls.innerHTML = '';
  PRO_TRACK_CONTROLS.forEach((def, i) => {
    const item = makeSbtn(def, (ev) => onPointerDown(ev, 'proTrackControl', i), 'pro-control');
    dom.proTrackControls.appendChild(item.el);
    dom.proTrackControlButtons.push(item);
  });

  dom.grid.innerHTML = '';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const idx = row * 8 + col;
      const pad = document.createElement('button');
      pad.type = 'button';
      pad.className = 'pad off';
      pad.innerHTML = `<span class="pad-code">${padNote(row, col)}</span><span class="pad-label"></span>`;
      pad.addEventListener('pointerdown', (ev) => onPointerDown(ev, 'grid', idx));
      dom.grid.appendChild(pad);
      dom.pads.push({ el: pad, labelEl: pad.querySelector('.pad-label'), codeEl: pad.querySelector('.pad-code') });
    }
  }

  dom.rightButtons.innerHTML = '';
  RIGHT_DEFS.forEach((def, i) => {
    const item = makeSbtn(def, (ev) => onPointerDown(ev, 'right', i));
    dom.rightButtons.appendChild(item.el);
    dom.right.push(item);
  });

  buildPaletteLegend();

  dom.statusPill = document.getElementById('statusPill');
  dom.statusStrip = document.getElementById('statusStrip');
  dom.keysPagePopup = document.getElementById('keysPagePopup');
  dom.modeHint = document.getElementById('modeHint');
  dom.resetButton = document.getElementById('resetButton');
  dom.midiPanelConnect = document.getElementById('midiConnect');
  dom.midiConnect = document.getElementById('midiConnect');
  dom.midiOutput = document.getElementById('midiOutput');
  dom.midiInput = document.getElementById('midiInput');
  dom.midiStatus = document.getElementById('midiStatus');
  dom.midiHelp = document.getElementById('midiHelp');
  dom.padVelocity = document.getElementById('padVelocity');
  dom.padVelocityVal = document.getElementById('padVelocityVal');
  dom.midiLog = document.getElementById('midiLog');
  dom.playButton = document.getElementById('playButton');
  dom.recButton = document.getElementById('recButton');
  dom.sceneQuantSelect = document.getElementById('sceneQuantSelect');
  dom.xyKeyInput = document.getElementById('xyKeyInput');
  dom.xyKeyHold = document.getElementById('xyKeyHold');
  dom.bpmInput = document.getElementById('bpmInput');
  dom.holdSelect = document.getElementById('holdSelect');
  dom.trackSelect = document.getElementById('trackSelect');
  dom.drumCheck = document.getElementById('drumCheck');
  dom.newBarsSelect = document.getElementById('newBarsSelect');
  dom.kvMode = document.getElementById('kvMode');
  dom.kvTrack = document.getElementById('kvTrack');
  dom.kvPattern = document.getElementById('kvPattern');
  dom.kvLength = document.getElementById('kvLength');
  dom.kvPlayingBar = document.getElementById('kvPlayingBar');
  dom.kvShift = document.getElementById('kvShift');
  dom.kvPosition = document.getElementById('kvPosition');
  dom.kvMutes = document.getElementById('kvMutes');
  dom.filterPanel = document.getElementById('filterPanel');
  dom.filterOn = document.getElementById('filterOn');
  dom.filterType = document.getElementById('filterType');
  dom.filterTrackNote = document.getElementById('filterTrackNote');
  dom.filterSliders = buildSliderRows('filterSliders', 4, FILTER_PARAM_NAMES, 1000,
    (i, v) => { applyLiveFilterEdit(uiTrack(), i, Math.round(v / 1000 * MAX_RAW)); });
  dom.synthSliders = buildSliderRows('synthSliders', 8, null, 127,
    (i, v) => {
      const track = uiTrack();
      const tr = state.transitions[1];
      if (tr && tr.track === track) {
        clearBankTransition('synth');
        logAction('Synth transition cancelled by manual edit');
      }
      state.synthParams[track][i] = clamp(Math.round(v), 0, 127);
    });
  dom.transitionLabel = document.getElementById('transitionLabel');
  dom.transitionBar = document.getElementById('transitionBar');
  dom.seqSummary = document.getElementById('seqSummary');
  dom.seqPlayingLabel = document.getElementById('seqPlayingLabel');
  dom.seqNextLabel = document.getElementById('seqNextLabel');
  dom.seqPlaying = document.getElementById('seqPlaying');
  dom.seqNext = document.getElementById('seqNext');
  dom.snapshotState = document.getElementById('snapshotState');
  dom.actionLog = document.getElementById('actionLog');
  dom.midiLog = document.getElementById('midiLog');

  dom.trackSelect.innerHTML = '';
  for (let i = 0; i < 16; i++) {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `Track ${i + 1}${i === 3 ? ' (drum default)' : ''}`;
    dom.trackSelect.appendChild(opt);
  }
  dom.filterType.innerHTML = '';
  for (let i = 0; i < FILTER_TYPE_COUNT; i++) {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `Type ${i}`;
    dom.filterType.appendChild(opt);
  }
  if (dom.sceneQuantSelect) {
    dom.sceneQuantSelect.innerHTML = '';
    SCENE_QUANT_OPTIONS.forEach((q, i) => {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = q.label;
      dom.sceneQuantSelect.appendChild(opt);
    });
    dom.sceneQuantSelect.value = String(state.sceneQuant);
  }
  refreshMidiOutputs();
  refreshMidiInputs();
  updateMidiStatus('Disconnected', '');
}

function renderPads(frame) {
  applyModelLayout();
  const pro = state.model === 'pro';
  const held = new Set();
  for (const ctx of activePointers.values()) {
    const kind = ctx.physicalKind || ctx.kind;
    const id = ctx.physicalId != null ? ctx.physicalId : ctx.id;
    if (kind === 'grid') held.add(`grid:${ctx.gridIndex}`);
    else if (kind === 'top') held.add(`top:${id}`);
    else if (kind === 'right') held.add(`right:${id}`);
    else if (kind === 'proTop') held.add(`proTop:${id}`);
    else if (kind === 'proLeft') held.add(`proLeft:${id}`);
    else if (kind === 'proRight') held.add(`proRight:${id}`);
    else if (kind === 'proTrackSelect') held.add(`proTrackSelect:${id}`);
    else if (kind === 'proTrackControl') held.add(`proTrackControl:${id}`);
  }
  if (pro) {
    for (let i = 0; i < 10; i++) {
      const info = {
        codeLabel: `CC ${PRO_TOP_DEFS[i].cc}`,
        role: PRO_TOP_DEFS[i].name,
        name: PRO_TOP_DEFS[i].name,
        nameEl: dom.proTop[i].nameEl,
      };
      paintControl(dom.proTop[i].el, frame.proTop[i], held.has(`proTop:${i}`), info);
    }
    for (let i = 0; i < 8; i++) {
      const info = {
        codeLabel: `CC ${PRO_LEFT_DEFS[i].cc}`,
        role: PRO_LEFT_DEFS[i].name,
        name: PRO_LEFT_DEFS[i].name,
        nameEl: dom.proLeft[i].nameEl,
      };
      paintControl(dom.proLeft[i].el, frame.proLeft[i], held.has(`proLeft:${i}`), info);
    }
  } else {
    for (let i = 0; i < 8; i++) {
      const info = {
        codeLabel: `CC ${TOP_DEFS[i].cc}`,
        role: TOP_DEFS[i].name,
        name: TOP_DEFS[i].name,
        nameEl: dom.top[i].nameEl,
      };
      paintControl(dom.top[i].el, frame.top[i], held.has(`top:${i}`), info);
    }
  }
  for (let idx = 0; idx < 64; idx++) {
    const row = Math.floor(idx / 8), col = idx % 8;
    const info = {
      codeLabel: `Note ${padNote(row, col)}`,
      role: state.mode === 'keys' ? 'Key grid' : 'Pad',
      labelEl: dom.pads[idx].labelEl,
    };
    paintControl(dom.pads[idx].el, frame.grid[idx], held.has(`grid:${idx}`), info);
  }
  for (let i = 0; i < 8; i++) {
    const role = pro ? PRO_RIGHT_NAMES[i] : rightRoleName(i);
    const info = {
      codeLabel: `CC ${RIGHT_DEFS[i].cc}`,
      role,
      name: pro ? PRO_RIGHT_NAMES[i] : role,
      nameEl: dom.right[i].nameEl,
    };
    paintControl(dom.right[i].el, pro ? frame.proRight[i] : frame.right[i], held.has(pro ? `proRight:${i}` : `right:${i}`), info);
  }
  if (pro) {
    for (let i = 0; i < 8; i++) {
      const info = {
        codeLabel: `CC ${101 + i}`,
        role: `Track Select ${i + 1}`,
        name: `T${i + 1}`,
        nameEl: dom.proTrackSelectButtons[i].nameEl,
      };
      paintControl(dom.proTrackSelectButtons[i].el, frame.proTrackSelect[i], held.has(`proTrackSelect:${i}`), info);
    }
    for (let i = 0; i < 8; i++) {
      const def = PRO_TRACK_CONTROLS[i];
      const info = {
        codeLabel: `CC ${def.cc}`,
        role: def.name,
        name: def.name,
        nameEl: dom.proTrackControlButtons[i].nameEl,
      };
      paintControl(dom.proTrackControlButtons[i].el, frame.proTrackControls[i], held.has(`proTrackControl:${i}`), info);
    }
  }
}

const MODE_HINTS = {
  patterns: 'Pattern view: Session colors only change the active track playing pattern (purple with notes, dim pink empty). Right CC 69 opens the 64-step page (tap latches, hold is temporary; Up/Down switch bars 1-4 and 5-8). Shift+Left opens the row launcher: right-column pads 1-8 launch that row pattern on all eight tracks of the current bank, Up/Down change the pattern page, Right closes. Right CC 59 Mute, CC 79 bar view, CC 89 Performance, Shift CC 19 white.',
  keys: 'Keys page: Left/Right cycles BAR, ARP and SNAPSHOT on tracks 1-8, 11 and 12; tracks 9, 10, 14, 15 and 16 have a fixed layout. SNAPSHOT has two 2x4 groups across rows 6-7: left is 7 parameter snapshots (all tracks) with a bright yellow modulator at row 2 column 4; right is 7 filter snapshots (tracks 1-8), 7 tape mix snapshots (track 14), 7 FX I send snapshots (track 15) or 7 FX II send snapshots (track 16) with the matching modulator at row 2 column 8 (light blue-green filter, light blue level). Empty parameter snapshots are dim yellow (14), stored amber (9); empty filter snapshots dim pink (58), stored purple (49); empty level snapshots dim white, stored light blue (37). Hold a modulator and press one stored snapshot in its group to modulate from the current settings to that snapshot over the time left in the playing pattern; the target pulses red while modulating, the active snapshot is always green, and transient colours reset when the modulator is released. Settings Auto Capture (row 6 column 6, row_up 2 column 5, default off) saves the starting settings to the next empty snapshot when modulating from unsaved settings; Track 11 (row 11 column 7, row_up 2 column 6) switches Track 11 between the regular Keys grid (light blue) and Drums layout (green). Shift+Right cycles column 8 forward; Shift+Left opens the track selector: right-column pads select tracks 1-8, Shift+Left again (or Up/Down) selects tracks 9-16 (purple column), independent of the XY active track; Right closes. A selected track stays until another track is selected there or the XY active track changes. Custom layouts: track 9 is a two-octave F keyboard with purple key pads at pad columns 2-4, 6 and 7, the BAR submenu on the top two rows, the Brain track mask on row 4 and Undo; track 10 has the Performance punch-in FX grid on the bottom three rows; track 14 has tape keys on rows 1-3 and 3-pad tape mix faders above (row 3 100%, row 4 50%, row 5 0% red) plus BAR/SNAPSHOT top menu and Undo; track 15 (FX I send) and track 16 (FX II send) have six-pad send faders on rows 1-6 (0-100%) for tracks 1-8 or 9-16 (Up/Down switch banks) plus BAR/SNAPSHOT top menu and Undo; track 13 is blank. Track 11 is a regular Keys grid (or Drums when set in User settings). Column 8 faders and pattern launch cover the column 8 snapshot pads while active. CC 69/Pro Steps opens the 64-step page for the Keys track: tap a step with notes to turn it off and tap again to restore them; tap an empty step to add the last note; hold an XY key (A W S E D F T G Y H U J K on the keyboard, the XY key button, or MIDI input) and press a step to toggle that pitch; hold a step for twice the long press time, then tap a later step to change its note length (covered steps dim white).',
  performance: 'Performance: CC 89 tap opens and keeps this page; click it again to return. Bottom three rows: 24 FX pads (12 percussion red, 12 instrument amber) and 24 tape keys (blue, white while held). Top two rows: pink pad holds Send 1 at max and purple pad holds Send 2 at max for that track; release restores the previous send level.',
  scenes: 'Scene mode: top four rows are song slots, bottom four are scenes; right column matches Pattern view (Mini: Performance, View, Label CC 69, Mute CC 59, Send 1/2, Mixer, Shift; Pro: right-column Send 1/2/Mixer are dark and the bottom Track Controls provide Mute, Volume, Sends and Device, with Track Select as the mute row). Label+scene cycles the scene colour (purple in song slots by default); song slots show the scene colour. Scene and song cues follow the Scene quant setting. Shift+Left/Right switches track bank.',
  settings: 'User settings (minimal emulator): root/scale/Brain/quantization pads, Auto Capture Settings (row 6 column 6, row_up 2 column 5, default off, green when on) and Track 11: Keys/Drums (row 11 column 7, row_up 2 column 6, green Drums, light blue Keys) are active; the right column only lights the white Shift pad.',
};

function renderStatusAndPanels(frame) {
  const mode = state.mode;
  const activeTrack = uiTrack();
  const t = state.tracks[activeTrack];
  const playing = state.transport.playing;
  const playingBar = patternPlayingBar(activeTrack);
  const pos = transportTicks();
  const posStr = `${Math.floor(pos / TICKS_PER_BAR) + 1}.${Math.floor((pos % TICKS_PER_BAR) / TICKS_PER_QUARTER) + 1}`;
  const mutes = state.tracks.filter((tr) => tr.muted).map((tr) => `T${tr.index + 1}`);

  dom.statusPill.textContent = seqPageActive()
    ? `64-Step - bars ${state.seqView ? '5-8' : '1-4'}`
    : mode === 'keys'
      ? (isCustomKeysTrack() ? `Keys - T${activeTrack + 1} custom`
        : `Keys - ${CORNER_SHORT[state.corner]}`)
      : MODE_NAMES[mode];
  if (dom.keysPagePopup) {
    const popup = state.keysPagePopup;
    const show = !!(popup && mode === 'keys' && keysCornerAvailable() &&
      performance.now() <= popup.until);
    if (show) {
      const text = popup.name;
      if (dom.keysPagePopup.textContent !== text) dom.keysPagePopup.textContent = text;
    }
    if (dom.keysPagePopup.hidden === show) dom.keysPagePopup.hidden = !show;
    if (popup && !show && performance.now() > popup.until) state.keysPagePopup = null;
  }
  const overlayBits = [];
  if (mode === 'keys') {
    overlayBits.push(isCustomKeysTrack() ? `custom T${activeTrack + 1}` : `page ${CORNER_SHORT[state.corner]}`,
      `column 8 ${COLUMN_VIEW_NAMES[displayedColumn8()]}`);
  }
  if (mode === 'settings') overlayBits.push(`auto capture ${state.autoCapture ? 'on' : 'off'}`);
  if (mode === 'patterns') overlayBits.push(`bank ${state.bank === 0 ? '1-8' : '9-16'}`, `page ${state.page === 0 ? '1-8' : '9-16'}`);
  if (patternBarActive()) overlayBits.push('bar view');
  if (patternMuteActive()) overlayBits.push('mute view');
  if (keysLaunchActive()) overlayBits.push(`launch overlay ${keysLaunchPage() ? '9-16' : '1-8'}`);
  if (state.rightAlt.mode === 'rows') overlayBits.push(`row launcher page ${state.page ? '9-16' : '1-8'}`);
  if (state.rightAlt.mode === 'tracks') overlayBits.push(`track selector ${state.rightAlt.trackPage ? '9-16' : '1-8'}`);
  if (mode === 'keys' && activeTrack !== state.selectedTrack) overlayBits.push(`keys track T${activeTrack + 1} (XY T${state.selectedTrack + 1})`);
  if (seqPageActive()) overlayBits.push(`64-step bars ${state.seqView ? '5-8' : '1-4'}`);
  if (mode === 'keys' && liveRecording()) overlayBits.push('REC');
  const strip = [
    `<span><span class="status-dot ${playing ? 'on' : ''}"></span>${playing ? 'Playing' : 'Stopped'}</span>`,
    `<span>Model <b>${state.model === 'pro' ? 'Pro MK3' : 'Mini MK3'}</b></span>`,
    `<span>Pad vel <b>${padVelocityValue()}</b></span>`,
    `<span>Mode <b>${MODE_NAMES[mode]}</b></span>`,
    `<span>Track <b>T${activeTrack + 1}</b>${activeTrack !== state.selectedTrack ? ` (XY T${state.selectedTrack + 1})` : ''}</span>`,
    `<span>Pattern <b>P${t.current + 1}</b>${t.current < t.count ? '' : ' (none)'}</span>`,
    `<span>BPM <b>${state.transport.bpm}</b></span>`,
    `<span>Hold <b>${state.holdMs} ms</b></span>`,
    `<span>Shift <b>${state.shiftHeld ? 'down' : 'up'}</b></span>`,
    `<span>${overlayBits.join(' \u00b7 ')}</span>`,
  ];
  const stripSig = strip.join('|');
  if (dom.statusStrip._sig !== stripSig) {
    dom.statusStrip._sig = stripSig;
    dom.statusStrip.innerHTML = strip.join('');
  }

  const valid = t.current < t.count;
  const setText = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  setText(dom.kvMode, MODE_NAMES[mode]);
  setText(dom.kvTrack, `T${activeTrack + 1}${t.drum ? ' (drum)' : ''}${activeTrack !== state.selectedTrack ? ` (XY T${state.selectedTrack + 1})` : ''}`);
  setText(dom.kvPattern, valid ? `P${t.current + 1} / ${t.count}` : `- / ${t.count}`);
  setText(dom.kvLength, valid ? `${t.patterns[t.current].length} bar${t.patterns[t.current].length === 1 ? '' : 's'}` : '-');
  setText(dom.kvPlayingBar, playingBar ? `${playingBar}` : '-');
  setText(dom.kvShift, state.shiftHeld ? 'down' : 'up');
  setText(dom.kvPosition, posStr);
  setText(dom.kvMutes, mutes.length ? mutes.join(' ') : 'none');
  const proHint = state.model === 'pro'
    ? ' Pro MK3 layout: Shift is the white top-left CC 90 button. Custom (CC 96) opens Performance and Setup (CC 1) opens User settings. Bottom Mute (CC 2), Volume (CC 4), Sends (CC 6 = Send 1) and Device/Tempo (CC 7 = Send 2) replace the Mini right-column Mute, Send and Mixer buttons; each send button toggles only its own page. Play (CC 20) and Record (CC 10) drive the stock transport and record. Right column: Pattern (Performance), Steps (64-step page), View, Vel (Scene Label in Scene mode; Keys column 8 velocity view in Keys mode), Send 1, Send 2, Mixer (inert and dark), Print (unused). Track Select 1-8 is the mute row in mute view (the grid bottom row stays unchanged) and selects Keys tracks (hold Shift for tracks 9-16). The Pro pad velocity slider sets live note velocity; opening the Keys velocity view fixes the selected velocity row.'
    : '';
  setText(dom.modeHint, (MODE_HINTS[mode] || '') + proHint);
  if (dom.padVelocityVal) setText(dom.padVelocityVal, String(padVelocityValue()));
  if (dom.padVelocity && document.activeElement !== dom.padVelocity) {
    dom.padVelocity.value = String(padVelocityValue());
  }

  if (document.activeElement !== dom.trackSelect) dom.trackSelect.value = String(state.selectedTrack);
  dom.drumCheck.checked = !!t.drum;
  if (document.activeElement !== dom.newBarsSelect) dom.newBarsSelect.value = String(state.newPatternBars);
  dom.playButton.textContent = playing ? 'Stop' : 'Play';
  dom.playButton.classList.toggle('primary', playing);
  if (dom.recButton) {
    dom.recButton.textContent = state.recording ? 'REC on' : 'REC';
    dom.recButton.classList.toggle('primary', state.recording);
    dom.recButton.setAttribute('aria-pressed', state.recording ? 'true' : 'false');
  }
  if (dom.sceneQuantSelect && document.activeElement !== dom.sceneQuantSelect) {
    dom.sceneQuantSelect.value = String(clamp(state.sceneQuant, 0, SCENE_QUANT_OPTIONS.length - 1));
  }
  if (document.activeElement !== dom.bpmInput) dom.bpmInput.value = String(state.transport.bpm);

  // Filter panel
  const filterTrack = activeTrack < 8;
  dom.filterTrackNote.textContent = filterTrack ? `T${activeTrack + 1} filter` : 'Tracks 1-8 only (no filter)';
  dom.filterOn.disabled = !filterTrack;
  dom.filterType.disabled = !filterTrack;
  if (document.activeElement !== dom.filterOn) dom.filterOn.checked = filterTrack && !!state.filterOn[activeTrack];
  if (document.activeElement !== dom.filterType) dom.filterType.value = String(filterTrack ? state.filterType[activeTrack] : 0);
  dom.filterSliders.forEach((row, i) => {
    row.input.disabled = !filterTrack;
    const raw = filterTrack ? state.filterParams[activeTrack][i] : 0;
    if (document.activeElement !== row.input) row.input.value = String(Math.round(raw / MAX_RAW * 1000));
    row.val.textContent = filterTrack ? `${(raw / MAX_RAW * 100).toFixed(1)}%` : '-';
    row.input.title = filterTrack ? `Raw 0x${raw.toString(16)}` : '';
  });
  dom.synthSliders.forEach((row, i) => {
    const v = state.synthParams[activeTrack][i];
    if (document.activeElement !== row.input) row.input.value = String(v);
    row.val.textContent = String(v);
  });
  const activeTransitions = state.transitions
    .map((tr, bi) => ({ tr, bi })).filter((x) => x.tr);
  if (activeTransitions.length) {
    const { tr, bi } = activeTransitions[0];
    const pct = Math.round(state.transitionProgress[bi] * 100);
    dom.transitionLabel.textContent = `${tr.bank} \u2192 S${tr.to + 1} \u00b7 ${pct}%` +
      (activeTransitions.length > 1 ? ` (+${activeTransitions.length - 1} more)` : '');
    dom.transitionLabel.className = 'mini-status ok';
    dom.transitionBar.style.width = `${pct}%`;
  } else {
    dom.transitionLabel.textContent = 'idle';
    dom.transitionLabel.className = 'mini-status';
    dom.transitionBar.style.width = '0%';
  }

  renderSeqPanel(activeTrack, valid);
  renderSnapshotState(t, valid, activeTrack);
}

function renderSeqPanel(activeTrack, valid) {
  const track = activeTrack;
  const t = state.tracks[track];
  const p = valid ? t.patterns[t.current] : null;
  const bars = p ? p.length : 0;
  const pageOpen = seqPageActive();
  const view = state.seqView & 1;
  const playingBar = state.transport.playing ? patternPlayingBar(track) : 0;
  const playingStep = state.transport.playing ? patternPlayingStep(track) : -1;
  const held = seqHeldLive() ? state.seqHeld : null;
  const heldNotes = held && p ? seqStepNotes(p, held.bar, held.step) : [];
  const lastNote = t.seqLastNote;
  const fallback = t.drum ? 53 : 60;
  const summary = pageOpen
    ? `64-step page <b>${view ? 'bars 5-8' : 'bars 1-4'}</b> \u00b7 ` +
      `T<b>${track + 1}</b> P<b>${t.current + 1}</b> \u00b7 <b>${bars}</b> bar${bars === 1 ? '' : 's'} \u00b7 ` +
      `last note <b>${lastNote != null ? lastNote : `default ${fallback}`}</b> \u00b7 ` +
      `held step <b>${held ? `bar ${held.bar} step ${held.step + 1} [${heldNotes.map((n) => n.pitch).join(', ') || 'empty'}]` : 'none'}</b>`
    : `64-step page closed \u00b7 target T<b>${track + 1}</b> P<b>${valid ? t.current + 1 : '-'}</b> \u00b7 ` +
      `last note <b>${lastNote != null ? lastNote : `default ${fallback}`}</b>`;
  if (dom.seqSummary._sig !== summary) {
    dom.seqSummary._sig = summary;
    dom.seqSummary.innerHTML = summary;
  }

  const stripBar = clamp(playingBar || (view ? 5 : 1), 1, 8);
  const showBar = clamp(held ? held.bar : ((playingBar > view * 4 && playingBar <= view * 4 + 4)
    ? playingBar : view * 4 + 1), 1, 8);
  if (dom.seqPlayingLabel) {
    const text = `Playing bar ${stripBar}${p && stripBar > p.length ? ' (past length)' : ''}`;
    if (dom.seqPlayingLabel.textContent !== text) dom.seqPlayingLabel.textContent = text;
  }
  if (dom.seqNextLabel) {
    const text = `64-step page: view bars ${view ? '5-8' : '1-4'}, bar ${showBar}`;
    if (dom.seqNextLabel.textContent !== text) dom.seqNextLabel.textContent = text;
  }
  let playingHtml = '';
  let nextHtml = '';
  for (let step = 0; step < 16; step++) {
    const hasPlaying = !!p && stripBar <= p.length && p.notes.has(`${stripBar - 1}:${step}`);
    const playNow = playingBar === stripBar && playingStep === step;
    const pcls = `seq-cell${hasPlaying ? ' on' : ''}${playNow ? ' playing' : ''}`;
    const ptitle = p ? `Bar ${stripBar} step ${step + 1}: ${hasPlaying ? 'note present' : 'empty'}${playNow ? ' (playhead)' : ''}` : 'No pattern';
    playingHtml += `<div class="${pcls}" title="${escapeHtml(ptitle)}">${step + 1}</div>`;
    const hasPage = !!p && showBar <= p.length && p.notes.has(`${showBar - 1}:${step}`);
    const isHeld = !!held && held.bar === showBar && held.step === step;
    const isPlay = playingBar === showBar && playingStep === step;
    const ncls = `seq-cell next${hasPage ? ' on' : ''}${isHeld ? ' held' : ''}${isPlay ? ' playing-step' : ''}`;
    const ntitle = `64-step page bar ${showBar} step ${step + 1}: ` +
      `${showBar > p?.length ? 'past pattern length' : isHeld ? 'held step (hold twice the long press time, then press a later step to change its note length)' : isPlay ? 'playing step' : hasPage ? 'note present' : 'empty'}`;
    nextHtml += `<div class="${ncls}" data-bar="${showBar}" data-step="${step}" title="${escapeHtml(ntitle)}">${step + 1}</div>`;
  }
  if (dom.seqPlaying._sig !== playingHtml) {
    dom.seqPlaying._sig = playingHtml;
    dom.seqPlaying.innerHTML = playingHtml;
  }
  if (dom.seqNext._sig !== nextHtml) {
    dom.seqNext._sig = nextHtml;
    dom.seqNext.innerHTML = nextHtml;
  }
}

function renderSnapshotState(t, valid, activeTrack) {
  const list = [];
  const add = (k, v) => list.push(`<div><span>${escapeHtml(k)}</span><b>${escapeHtml(v)}</b></div>`);
  add('Mode', MODE_NAMES[state.mode]);
  add('Corner', state.mode === 'keys'
    ? (effectiveCorner() === 'none' ? 'CUSTOM' : CORNER_NAMES[effectiveCorner()]) : '-');
  add('Column 8', state.mode === 'keys' ? COLUMN_VIEW_NAMES[displayedColumn8()] : '-');
  add('Keys track', state.mode === 'keys'
    ? `T${keysTrack() + 1}${state.keysTrackManual ? ` (manual; XY T${state.selectedTrack + 1})` : ' (follows XY)'}`
    : '-');
  add('Right column', state.rightAlt.mode === 'rows'
    ? `row launcher (page ${state.page ? '9-16' : '1-8'})`
    : state.rightAlt.mode === 'tracks'
      ? `track selector (page ${state.rightAlt.trackPage ? '9-16' : '1-8'})`
      : 'primary');
  add('64-step page', seqPageActive() ? `open, bars ${state.seqView ? '5-8' : '1-4'}` : 'closed');
  add('Seq last note', (() => {
    const track = seqTargetTrack();
    const tr = state.tracks[track];
    if (!tr) return '-';
    return tr.seqLastNote != null ? String(tr.seqLastNote) : `default ${tr.drum ? 53 : 60}`;
  })());
  add('REC', state.recording ? 'on' : 'off');
  add('Pattern bars', patternBarActive() ? (state.patternBar.down ? 'held' : 'latched') : 'off');
  add('Scene quant', sceneQuantOption().label);
  add('Scene cue', state.pendingScene ? `scene ${state.pendingScene.scene + 1} queued` : 'none');
  add('Song cue', state.pendingSong ? `slot ${state.pendingSong.slot + 1} queued` : 'none');
  add('Scene Label', state.sceneLabel.down ? (state.sceneLabel.target != null ? `scene ${state.sceneLabel.target + 1}` : 'held') : 'off');
  add('Mute view', patternMuteActive() ? (state.patternMute.down ? 'held' : 'latched') : 'off');
  add('Keys drum mute', !keysMuteAvailable() ? 'off'
    : keysAnyMuted() ? 'muted pad present'
    : keysMuteActive() ? (state.keysMute.down ? 'held' : 'latched') : 'idle');
  add('Seq held step', (() => {
    if (!seqHeldLive()) return 'none';
    const held = state.seqHeld;
    const tr = state.tracks[held.track];
    const notes = tr && tr.current < tr.count
      ? seqStepNotes(tr.patterns[tr.current], held.bar, held.step) : [];
    return `bar ${held.bar} step ${held.step + 1}: ${notes.map((n) => n.pitch).join(', ') || 'empty'}`;
  })());
  add('Pattern launch', keysLaunchActive()
    ? `${state.keysLaunch.down ? 'held' : 'latched'} (${keysLaunchPage() ? '9-16' : '1-8'})` : 'off');
  add('Store armed', state.snapshotArmed ? `${state.snapshotArmed.bank} S${state.snapshotArmed.slot + 1}` : 'none');
  add('Delete armed', state.snapshotDeleteArmed ? `${state.snapshotDeleteArmed.bank} S${state.snapshotDeleteArmed.slot + 1}` : 'none');
  const held = [];
  SNAPSHOT_BANKS.forEach((bank, bi) => { if (state.snapshotModulator[bi]) held.push(bank); });
  add('Modulator held', held.length ? held.join(', ') : 'none');
  add('Active filter snapshot', state.snapshotActive[0] != null ? `F S${state.snapshotActive[0] + 1}` : '-');
  add('Active parameter snapshot', state.snapshotActive[1] != null ? `S S${state.snapshotActive[1] + 1}` : '-');
  add('Active tape mix snapshot', state.snapshotActive[2] != null ? `T S${state.snapshotActive[2] + 1}` : '-');
  add('Active FX I send snapshot', state.snapshotActive[3] != null ? `X1 S${state.snapshotActive[3] + 1}` : '-');
  add('Active FX II send snapshot', state.snapshotActive[4] != null ? `X2 S${state.snapshotActive[4] + 1}` : '-');
  add('Track 11 mode', state.track11Mode === 'drums' ? 'Drums' : 'Keys');
  add('FX fader bank', state.fxFaderBank === 0 ? 'tracks 1-8' : 'tracks 9-16');
  add('Auto Capture Settings', state.autoCapture ? 'on' : 'off');
  add('Fader page', state.faders.hold ? `${state.faders.hold.mode} held` : state.faders.latch);
  add('Keys fader', state.keysFaderHold ? `${state.keysFaderHold.mode} held` : 'off');
  const trText = (bi) => {
    const tr = state.transitions[bi];
    if (!tr) return 'idle';
    return `${tr.bank} \u2192 S${tr.to + 1} (${Math.round(state.transitionProgress[bi] * 100)}%)`;
  };
  add('Transition filter', trText(0));
  add('Transition parameter', trText(1));
  add('Transition tape mix', trText(2));
  add('Transition FX I send', trText(3));
  add('Transition FX II send', trText(4));
  add('Undo', undoAvailable(activeTrack) ? 'available' : 'no');
  add('Active pattern', `${t.current + 1}/${t.count}${valid ? '' : ' (none)'}`);
  const html = list.join('');
  if (dom.snapshotState._sig !== html) {
    dom.snapshotState._sig = html;
    dom.snapshotState.innerHTML = html;
  }
}

function renderLogBox(el, entries, emptyText, fixedClass) {
  if (!el) return;
  const sig = entries.length
    ? `${entries.length}|${entries[0].t}${entries[0].text}|${entries[entries.length - 1].t}${entries[entries.length - 1].text}`
    : '0';
  if (el._sig === sig) return;
  el._sig = sig;
  if (!entries.length) {
    el.innerHTML = `<span class="log-empty">${escapeHtml(emptyText)}</span>`;
    return;
  }
  el.innerHTML = entries.map((e) => {
    const cls = e.cls || fixedClass || 'act';
    return `<div class="${cls}">[${escapeHtml(e.t)}] ${escapeHtml(e.text)}</div>`;
  }).join('');
  el.scrollTop = el.scrollHeight;
}

function renderLogs() {
  renderLogBox(dom.midiLog, state.midiLog, 'MIDI log is empty. Connect the OP-XY to see sent events.', '');
  renderLogBox(dom.actionLog, state.actionLog, 'No actions yet.', 'act');
}

function renderNow(now = performance.now()) {
  if (!state) return;
  updatePendingLaunches(now);
  updateTransitions(now);
  const frame = computeFrame();
  renderPads(frame);
  renderStatusAndPanels(frame);
  renderLogs();
  if (now - lastPersistMs > 1000) {
    lastPersistMs = now;
    persistProject();
  }
}

/* =========================================================================
 * Events, reset and start-up
 * ========================================================================= */

function toggleTransport() {
  const now = performance.now();
  const tr = state.transport;
  if (tr.playing) {
    tr.baseTicks = transportTicks(now);
    tr.anchorMs = null;
    tr.playing = false;
    logAction('Transport stopped');
  } else {
    tr.anchorMs = now;
    tr.playing = true;
    logAction('Transport playing');
  }
}

function cancelTransportTransitionIfManual(bank) {
  const tr = state.transitions[bankIndex(bank)];
  if (tr && tr.track === uiTrack()) {
    clearBankTransition(bank);
    logAction(`${bank} transition cancelled by manual edit`);
  }
}

function setupEvents() {
  dom.resetButton.addEventListener('click', resetEmulator);
  dom.playButton.addEventListener('click', () => { toggleTransport(); renderNow(); });
  // Long-press on touch screens must not open the browser context menu.
  document.addEventListener('contextmenu', (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest('.launchpad, .seq-grid, .btn')) ev.preventDefault();
  });
  if (dom.recButton) {
    dom.recButton.addEventListener('click', () => {
      state.recording = !state.recording;
      if (state.recording) updateRecordingTransport();
      logAction(`REC ${state.recording ? 'armed (transport playing)' : 'off'}`);
      renderNow();
    });
  }
  if (dom.sceneQuantSelect) {
    dom.sceneQuantSelect.addEventListener('change', () => {
      state.sceneQuant = clamp(Number(dom.sceneQuantSelect.value) || 0, 0, SCENE_QUANT_OPTIONS.length - 1);
      logAction(`Scene launch quantization: ${sceneQuantOption().label}`);
      renderNow();
    });
  }
  dom.bpmInput.addEventListener('change', () => {
    const v = clamp(parseInt(dom.bpmInput.value, 10) || 120, 20, 300);
    const now = performance.now();
    if (state.transport.playing) {
      state.transport.baseTicks = transportTicks(now);
      state.transport.anchorMs = now;
    }
    state.transport.bpm = v;
    dom.bpmInput.value = String(v);
    logAction(`Tempo ${v} BPM`);
    renderNow();
  });
  dom.holdSelect.addEventListener('change', () => {
    state.holdMs = Number(dom.holdSelect.value) || 350;
    logAction(`Long-press time ${state.holdMs} ms`);
    renderNow();
  });
  dom.trackSelect.addEventListener('change', () => {
    setSelectedTrack(Number(dom.trackSelect.value));
    renderNow();
  });
  dom.drumCheck.addEventListener('change', () => {
    const t = state.tracks[state.selectedTrack];
    const wasDrum = t.drum;
    t.drum = dom.drumCheck.checked;
    if (state.mode === 'keys') {
      resetKeysLayoutState(true);
      state.keysExpanded = false;
    }
    logAction(`T${state.selectedTrack + 1} marked ${t.drum ? 'drum' : 'instrument'}`);
    renderNow();
  });
  if (dom.modelSelect) {
    dom.modelSelect.addEventListener('change', () => {
      cancelAllPointers();
      endFaderModes();
      state.shiftHeld = false;
      state.model = dom.modelSelect.value === 'mini' ? 'mini' : 'pro';
      logAction(`Layout: Launchpad ${state.model === 'pro' ? 'Pro MK3' : 'Mini MK3'}`);
      renderNow();
    });
  }
  if (dom.padVelocity) {
    dom.padVelocity.addEventListener('input', () => {
      state.padVelocity = clamp(parseInt(dom.padVelocity.value, 10) || 100, 1, 127);
      if (dom.padVelocityVal) dom.padVelocityVal.textContent = String(state.padVelocity);
      renderNow();
    });
    dom.padVelocity.addEventListener('change', () => {
      logAction(`Pro pad velocity ${state.padVelocity}`);
      renderNow();
    });
  }
  dom.newBarsSelect.addEventListener('change', () => {
    state.newPatternBars = clamp(parseInt(dom.newBarsSelect.value, 10) || 1, 1, 8);
    logAction(`New pattern length ${state.newPatternBars} bar${state.newPatternBars === 1 ? '' : 's'}`);
    renderNow();
  });
  dom.filterOn.addEventListener('change', () => {
    const track = uiTrack();
    if (track >= 8) return;
    cancelTransportTransitionIfManual('filter');
    state.filterOn[track] = dom.filterOn.checked;
    logAction(`Filter ${dom.filterOn.checked ? 'on' : 'off'} T${track + 1}`);
    renderNow();
  });
  dom.filterType.addEventListener('change', () => {
    const track = uiTrack();
    if (track >= 8) return;
    cancelTransportTransitionIfManual('filter');
    state.filterType[track] = clamp(parseInt(dom.filterType.value, 10) || 0, 0, FILTER_TYPE_COUNT - 1);
    logAction(`Filter type ${state.filterType[track]} T${track + 1}`);
    renderNow();
  });
  dom.midiConnect.addEventListener('click', connectMidi);
  dom.midiOutput.addEventListener('change', () => {
    if (midi.access) midi.output = midi.access.outputs.get(dom.midiOutput.value) || null;
    else midi.output = null;
    midi.outputManualEmpty = !dom.midiOutput.value;
    logMidi('sys', `Output selected: ${midi.output ? (midi.output.name || midi.output.id) : 'none'}`);
    if (midi.access) refreshMidiStatus();
  });
  dom.midiInput.addEventListener('change', () => {
    midi.inputManualEmpty = !dom.midiInput.value;
    attachMidiInput();
    logMidi('sys', `Input listener: ${midi.input ? (midi.input.name || midi.input.id) : 'none'}`);
  });
  dom.seqNext.addEventListener('click', (ev) => {
    const cell = ev.target.closest('.seq-cell.next');
    if (!cell || !seqPageActive()) return;
    const bar = Number(cell.dataset.bar);
    const step = Number(cell.dataset.step);
    if (Number.isInteger(bar) && Number.isInteger(step) && step >= 0 && step < 16) {
      tapSeqStepAt(seqTargetTrack(), bar, step);
      renderNow();
    }
  });
  // Simulate a held XY key for the 64-step page: hold a step with the pointer
  // and press a computer key (or hold the Hold XY key button) to toggle that
  // pitch on the held step.
  window.addEventListener('keydown', (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat) return;
    const target = ev.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
    const offset = XY_KEYBOARD[ev.code];
    if (offset == null || keyboardHeldNotes.has(ev.code)) return;
    ev.preventDefault();
    const note = clamp(60 + offset, 0, 127);
    keyboardHeldNotes.set(ev.code, note);
    setXyNoteHeld(note, true);
  });
  window.addEventListener('keyup', (ev) => {
    if (!keyboardHeldNotes.has(ev.code)) return;
    const note = keyboardHeldNotes.get(ev.code);
    keyboardHeldNotes.delete(ev.code);
    setXyNoteHeld(note, false);
  });
  if (dom.xyKeyHold) {
    dom.xyKeyHold.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      if (xyButtonHeld) return;
      const note = clamp(parseInt(dom.xyKeyInput ? dom.xyKeyInput.value : '60', 10) || 60, 0, 127);
      xyButtonHeld = { pointerId: ev.pointerId, note };
      setXyNoteHeld(note, true);
    });
  }
  const endXyButton = (ev) => {
    if (!xyButtonHeld || xyButtonHeld.pointerId !== ev.pointerId) return;
    const note = xyButtonHeld.note;
    xyButtonHeld = null;
    setXyNoteHeld(note, false);
  };
  window.addEventListener('pointerup', endXyButton);
  window.addEventListener('pointercancel', endXyButton);
  window.addEventListener('pointerup', onPointerEnd);
  window.addEventListener('pointercancel', onPointerEnd);
  window.addEventListener('blur', () => {
    cancelAllPointers();
    clearSnapshotHolds();
    resetBarsPress();
    clearDoubleState();
    clearClearState();
    clearUndoPress();
    if (state.faders.hold) { restoreFaderRows(state.faders.hold.saved); state.faders.hold = null; }
    if (state.keysFaderHold) { restoreFaderRows(state.keysFaderHold.saved); state.keysFaderHold = null; }
    state.shiftHeld = false;
    for (const note of keyboardHeldNotes.values()) setXyNoteHeld(note, false);
    keyboardHeldNotes.clear();
    if (xyButtonHeld) { const note = xyButtonHeld.note; xyButtonHeld = null; setXyNoteHeld(note, false); }
    renderNow();
  });
}

function resetEmulator() {
  cancelAllPointers();
  try { localStorage.removeItem(PERSIST_KEY); } catch (err) { /* ignore */ }
  const savedMidiLog = state ? state.midiLog.slice() : [];
  const savedModel = state ? state.model : 'pro';
  const savedVelocity = state ? state.padVelocity : 100;
  state = createState();
  state.model = savedModel;
  state.padVelocity = savedVelocity;
  state.midiLog = savedMidiLog;
  if (dom.modelSelect) dom.modelSelect.value = state.model;
  if (dom.padVelocity) dom.padVelocity.value = String(state.padVelocity);
  if (dom.padVelocityVal) dom.padVelocityVal.textContent = String(state.padVelocity);
  if (dom.holdSelect) dom.holdSelect.value = '350';
  if (dom.bpmInput) dom.bpmInput.value = '120';
  if (dom.newBarsSelect) dom.newBarsSelect.value = '1';
  if (dom.sceneQuantSelect) dom.sceneQuantSelect.value = String(state.sceneQuant);
  logAction('Emulator reset');
  renderNow();
}

const PERSIST_KEY = 'launcxy.project.v1';
function serializeProject() {
  return {
    keyRoot: state.keyRoot,
    scaleIndex: state.scaleIndex,
    brain: state.brain,
    quantization: state.quantization,
    newPatternBars: state.newPatternBars,
    sceneQuant: state.sceneQuant,
    sceneOrder: state.sceneOrder,
    autoCapture: state.autoCapture,
    track11Mode: state.track11Mode,
    customBrainMask: state.customBrainMask,
    holdMs: state.holdMs,
    filterSnaps: state.filterSnaps,
    synthSnaps: state.synthSnaps,
    tapeSnaps: state.tapeSnaps,
    fx1Snaps: state.fx1Snaps,
    fx2Snaps: state.fx2Snaps,
    tapeMix: state.tapeMix,
    sendRows: state.tracks.map((t) => ({ send1: t.send1Row, send2: t.send2Row })),
  };
}
function persistProject() {
  try { localStorage.setItem(PERSIST_KEY, JSON.stringify(serializeProject())); } catch (err) { /* file:// or private mode */ }
}
function loadProject() {
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return;
    if (Number.isInteger(p.keyRoot)) state.keyRoot = clamp(p.keyRoot, 0, 11);
    if (Number.isInteger(p.scaleIndex)) state.scaleIndex = clamp(p.scaleIndex, 0, SCALE_NAMES.length - 1);
    if (typeof p.brain === 'boolean') state.brain = p.brain;
    if (Number.isInteger(p.quantization)) state.quantization = clamp(p.quantization, 0, 4);
    if (Number.isInteger(p.newPatternBars)) state.newPatternBars = clamp(p.newPatternBars, 1, 8);
    if (Number.isInteger(p.sceneQuant)) state.sceneQuant = clamp(p.sceneQuant, 0, SCENE_QUANT_OPTIONS.length - 1);
    if (Number.isInteger(p.sceneOrder)) state.sceneOrder = p.sceneOrder ? 1 : 0;
    if (typeof p.autoCapture === 'boolean') state.autoCapture = p.autoCapture;
    if (p.track11Mode === 'keys' || p.track11Mode === 'drums') state.track11Mode = p.track11Mode;
    if (Number.isInteger(p.customBrainMask)) state.customBrainMask = p.customBrainMask & 0xff;
    if (Number.isInteger(p.holdMs)) state.holdMs = clamp(p.holdMs, 50, 1000);
    const loadSnaps = (value, length, perTrack) => {
      if (!Array.isArray(value)) return null;
      if (perTrack) {
        if (value.length !== length) return null;
        return value.map((row) => Array.isArray(row) && row.length >= 7 ? row.slice(0, 7) : Array(7).fill(null));
      }
      return value.length >= 7 ? value.slice(0, 7) : null;
    };
    const fs = loadSnaps(p.filterSnaps, 16, true); if (fs) state.filterSnaps = fs;
    const ss = loadSnaps(p.synthSnaps, 16, true); if (ss) state.synthSnaps = ss;
    const ts = loadSnaps(p.tapeSnaps, 0, false); if (ts) state.tapeSnaps = ts;
    const f1 = loadSnaps(p.fx1Snaps, 0, false); if (f1) state.fx1Snaps = f1;
    const f2 = loadSnaps(p.fx2Snaps, 0, false); if (f2) state.fx2Snaps = f2;
    if (Array.isArray(p.tapeMix) && p.tapeMix.length >= 8)
      state.tapeMix = p.tapeMix.slice(0, 8).map((v) => clamp(v, 0, TAPE_MIX_LEVELS.length - 1));
    if (Array.isArray(p.sendRows) && p.sendRows.length === 16) {
      p.sendRows.forEach((row, i) => {
        if (!row) return;
        if (Number.isInteger(row.send1)) state.tracks[i].send1Row = clamp(row.send1, 0, 7);
        if (Number.isInteger(row.send2)) state.tracks[i].send2Row = clamp(row.send2, 0, 7);
      });
    }
  } catch (err) { /* ignore corrupt storage */ }
}
let lastPersistMs = 0;

function init() {
  state = createState();
  loadProject();
  buildDom();
  setupEvents();
  midiHelpText(midiEnvironmentProblems());
  refreshMidiPermissionHint();
  logAction('Emulator ready. LEDs are emulated locally; Web MIDI sends pad/CC input to the selected OP-XY output.');
  renderNow();
  const loop = (now) => {
    renderNow(now);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

init();
