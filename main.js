// VERSION: 8.24.0-BRANDING-FIX
// ------------------------------------------------------------------
// GLOBAL TRANSITION & THEME SYSTEM
// ------------------------------------------------------------------
const TRANSITION_CSS = `
    #cy-transition {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        z-index: 9999; pointer-events: none;
        display: flex; flex-direction: column;
    }
    .cy-door {
        flex: 1; width: 100%; background: #050505;
        position: relative;
        transition: transform 0.6s cubic-bezier(0.8, 0, 0.2, 1);
        transform: scaleY(1);
        border-bottom: 1px solid #333;
        background-image: repeating-linear-gradient(45deg, #090909 0, #090909 10px, #050505 10px, #050505 20px);
    }
    .cy-door.top { transform-origin: top; border-bottom: 2px solid var(--p2-color, #00f0ff); box-shadow: 0 0 20px var(--p2-color-glow, rgba(0, 240, 255, 0.2)); }
    .cy-door.bottom { transform-origin: bottom; border-top: 2px solid var(--p1-color, #ff2a2a); box-shadow: 0 0 20px var(--p1-color-glow, rgba(255, 42, 42, 0.2)); }
    
    .cy-door::after {
        content: "LOADING // SYSTEM INIT";
        position: absolute; left: 50%; color: #444; font-family: 'Inter'; font-size: 10px; letter-spacing: 2px;
        transform: translateX(-50%);
    }
    .cy-door.top::after { bottom: 10px; }
    .cy-door.bottom::after { top: 10px; content: "ESTABLISHING UPLINK..."; }

    body.loaded #cy-transition .cy-door { transform: scaleY(0); }
    
    /* Glitch Keyframes */
    @keyframes glitch-skew {
        0% { transform: skew(0deg); }
        20% { transform: skew(-2deg); }
        40% { transform: skew(2deg); }
        60% { transform: skew(-1deg); }
        80% { transform: skew(1deg); }
        100% { transform: skew(0deg); }
    }
`;

class TransitionManager {
    constructor() {
        this.init();
    }

    playSfx(type) {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;

            const ctx = new AudioContext();
            const t = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            if (type === 'close') {
                // Heavy Servo & Slam
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(100, t);
                osc.frequency.exponentialRampToValueAtTime(40, t + 0.4);

                gain.gain.setValueAtTime(0.2, t);
                gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);

                osc.start(t);
                osc.stop(t + 0.5);

                // Sub-bass thump
                const sub = ctx.createOscillator();
                const subGain = ctx.createGain();
                sub.connect(subGain);
                subGain.connect(ctx.destination);
                sub.type = 'sine';
                sub.frequency.setValueAtTime(60, t);
                sub.frequency.exponentialRampToValueAtTime(30, t + 0.3);
                subGain.gain.setValueAtTime(0.5, t);
                subGain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
                sub.start(t);
                sub.stop(t + 0.4);

            } else if (type === 'open') {
                // High-tech pneumatic hiss
                osc.type = 'square';
                osc.frequency.setValueAtTime(800, t);
                osc.frequency.linearRampToValueAtTime(1200, t + 0.1);

                gain.gain.setValueAtTime(0.05, t);
                gain.gain.linearRampToValueAtTime(0, t + 0.15);

                osc.start(t);
                osc.stop(t + 0.2);
            }
        } catch (e) {
            // Ignore autoplay blocks on load
        }
    }

    init() {
        // Inject Styles
        const style = document.createElement('style');
        style.innerHTML = TRANSITION_CSS;
        document.head.appendChild(style);

        // Inject DOM
        const overlay = document.createElement('div');
        overlay.id = 'cy-transition';
        overlay.innerHTML = `<div class="cy-door top"></div><div class="cy-door bottom"></div>`;
        document.body.appendChild(overlay);

        // Play Entrance - WITHOUT SOUND to prevent mobile blocking
        setTimeout(() => {
            document.body.classList.add('loaded');
            // this.playSfx('open'); // Disabled for mobile auto-play policy
        }, 100);

        // Global Link Handler
        window.navigateWithTransition = (url) => {
            try { this.playSfx('close'); } catch (e) { }
            document.body.classList.remove('loaded');
            setTimeout(() => { window.location.href = url; }, 600);
        };

        // EXTRA MOBILE SAFETY: Force open doors after 2 seconds if something stalls
        setTimeout(() => {
            if (!document.body.classList.contains('loaded')) {
                document.body.classList.add('loaded');
                console.warn("System: Force-opened transition doors due to timeout.");
            }
        }, 2000);
    }
}

// Initialize immediately
new TransitionManager();



// ------------------------------------------------------------------
// CONFIG
// ------------------------------------------------------------------
// Mobile Performance Detection - Do this FIRST
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
const isDesktop = !isMobile;
let PERFORMANCE_MODE = isMobile; // Enable low-power mode on mobile

// Keep full resolution - scaling caused visual issues
let RENDER_SCALE = isMobile ? 0.7 : 1.0; // 720p optimized for mobile
const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1920;

const ARENA_CENTER_X = CANVAS_WIDTH / 2;
const ARENA_CENTER_Y = CANVAS_HEIGHT / 2;
const ARENA_RADIUS = 500;
let FIGHTER_RADIUS = 50; // Dynamic ball size
let GOAL_WIDTH = 260; // Default goal width set to 260 per user request
const BUMPER_RADIUS = 50;
const TRAIL_LENGTH = 32; // Increased to 32 for an epic, long shooting-star trail
const ITEM_RADIUS = 30;
let INITIAL_SPEED = 9;
let SCOREBOARD_SCALE = 1.0;

// Conquest Mode Config
const CONQUEST_ROWS = 20;
const CONQUEST_COLS = 12; // Narrower grid for vertical phone screen
const TILE_SIZE = CANVAS_WIDTH / CONQUEST_COLS;

// Performance settings - These are what really help on mobile
let PARTICLE_MULTIPLIER = PERFORMANCE_MODE ? 0.5 : 1.0; // Reduced particles on mobile (was 0)
let SHADOW_BLUR_MULTIPLIER = PERFORMANCE_MODE ? 0 : 1.0; // NO shadow on mobile (keep off for FPS)
let SKIP_GRID_ANIM = PERFORMANCE_MODE; // Skip animated grid on mobile
const TARGET_FPS = 60; // ERROR FIX: Always target 60FPS. 30FPS caused slow-motion physics.

// ARENA SHAPE & MODE CONFIG
let GAME_ARENA_SHAPE = 'circle';
let GAME_MODE = 'classic';
// Colors
let COLOR_NEON_BLUE = '#00f0ff';
let COLOR_NEON_RED = '#ff2a2a';
let TRAIL_ENABLED = true;
let GLOW_ENABLED = true;

try {
    const savedData = JSON.parse(localStorage.getItem('ballWarData') || '{}');
    if (savedData.trail_enabled !== undefined) TRAIL_ENABLED = savedData.trail_enabled;
    if (savedData.glow_enabled !== undefined) GLOW_ENABLED = savedData.glow_enabled;
    if (savedData.arena_shape) GAME_ARENA_SHAPE = savedData.arena_shape;
    if (savedData.game_mode) GAME_MODE = savedData.game_mode;
    if (savedData.ball_speed) INITIAL_SPEED = savedData.ball_speed;
    if (savedData.ball_radius) FIGHTER_RADIUS = savedData.ball_radius;
    if (savedData.p1_color) {
        COLOR_NEON_RED = savedData.p1_color;
        document.documentElement.style.setProperty('--p1-color', COLOR_NEON_RED);
        document.documentElement.style.setProperty('--p1-color-glow', COLOR_NEON_RED + '33');
    }
    if (savedData.p2_color) {
        COLOR_NEON_BLUE = savedData.p2_color;
        document.documentElement.style.setProperty('--p2-color', COLOR_NEON_BLUE);
        document.documentElement.style.setProperty('--p2-color-glow', COLOR_NEON_BLUE + '33');
    }

    // Safety check for football mode
    if (GAME_MODE === 'football') GAME_ARENA_SHAPE = 'circle';

    // Duration
    if (savedData.duration) {
        window.GAME_DURATION = parseInt(savedData.duration);
    } else {
        window.GAME_DURATION = 60; // Default
    }
} catch (e) {
    window.GAME_DURATION = 60;
}

// Manipulation Globals
let WINNER_PRESET = 'random'; // 'p1', 'p2'
let TARGET_WINNER_HEARTS = 3;
let RECORDING_FPS = 30; // 30 or 60

// Global state hooks for class access
let simulation, renderer, app;


// Russian Translation Support
const isRU = localStorage.getItem('pref_lang') === 'ru' || 
             (localStorage.getItem('pref_lang') === null && navigator.language.startsWith('ru'));
const T = (key) => {
    const LANG = isRU ? 'ru' : 'en';
    const map = {
        ru: {
            made_with: "СОЗДАНО С",
            ball_war: "БОЙ ШАРОВ",
            arena: "АРЕНА",
            get_it_google: "СКАЧАТЬ В GOOGLE PLAY",
            wins: " ПОБЕЖДАЕТ!",
            draw: "НИЧЬЯ!",
            stalemate: "НИЧЬЯ!", // Stalemate -> Ничья
            leader: "ЛИДЕР",
            start: "СТАРТ",
            finish: "ФИНИШ!"
        },
        en: {
            made_with: "MADE WITH",
            ball_war: "BALL WAR",
            arena: "ARENA",
            get_it_google: "GET IT ON GOOGLE PLAY",
            wins: " WINS!",
            draw: "IT'S A DRAW!",
            stalemate: "STALEMATE!",
            leader: "LEADER",
            start: "START",
            finish: "FINISH!"
        }
    };
    return map[LANG][key] || key;
};

// Colors
const COLOR_BG = '#080808';
const COLOR_GRID = '#141414';

// ------------------------------------------------------------------
// SHARED UTILS (RNG & Audio)
// ------------------------------------------------------------------
function mulberry32(a) {
    return function () {
        var t = a += 0x6D2B79F5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
}

function cyrb128(str) {
    let h1 = 1779033703, h2 = 3144134277,
        h3 = 1013904242, h4 = 2773480762;
    for (let i = 0, k; i < str.length; i++) {
        k = str.charCodeAt(i);
        h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
        h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
        h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
        h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
    }
    h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
    h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
    h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
    h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
    return [(h1 ^ h2 ^ h3 ^ h4) >>> 0, (h2 ^ h1) >>> 0, (h3 ^ h1) >>> 0, (h4 ^ h1) >>> 0];
}

class SoundManager {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.recordingDestination = null;
        this.audioPool = {}; // Stores pre-generated AudioBuffers
        this.isInitialized = false;

        // Recording State
        this.isRecording = false;
        this.recordingStartTime = 0;
        this.audioLogs = []; // Stores { time, bufferName, volume }

        // Throttle System (Prevents lag on many simultaneous sounds)
        this.throttle = {};
        this.MIN_INTERVAL = 30; // ms between same sound type (Reduced for snappier feel)
    }

    init() {
        if (this.ctx) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext({ latencyHint: 'interactive' });
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = 1.0;
            this.masterGain.connect(this.ctx.destination);
            
            // Allow capturing audio into video stream
            this.recordingDestination = this.ctx.createMediaStreamDestination();
            this.masterGain.connect(this.recordingDestination);

            // Generate buffers for playback AND for offline rendering later
            this._generateBuffers();
            this.isInitialized = true;
            console.log("SoundManager initialized.");
        } catch (e) {
            console.warn("Audio init failed:", e);
        }
    }


    resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }

    _generateBuffers() {
        if (!this.ctx) return;
        const sr = this.ctx.sampleRate;

        // Helper: Create a buffer from a math function
        const create = (duration, fillFn) => {
            const buffer = this.ctx.createBuffer(1, Math.ceil(sr * duration), sr);
            const data = buffer.getChannelData(0);
            fillFn(data, sr);
            return buffer;
        };

        // Helper: Noise Generator
        const makeNoise = (length) => {
            const raw = new Float32Array(length);
            for (let i = 0; i < length; i++) raw[i] = Math.random() * 2 - 1;
            return raw;
        };

        // BOUNCE - Glassy / Light Impact
        this.audioPool.bounce = create(0.1, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 45);
                const freq = 900 + 200 * Math.exp(-t * 30);
                data[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.9;
            }
        });

        // METAL BOUNCE - Light Crystal Chime
        this.audioPool.metalBounce = create(0.15, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 22);
                const chime = Math.sin(2 * Math.PI * 2500 * t) * 0.3 + Math.sin(2 * Math.PI * 3200 * t) * 0.15;
                data[i] = chime * env * 0.6;
            }
        });

        // PICKUP (Heart) - Sv / Balon (Selected Opt 2)
        this.audioPool.pickup = create(0.3, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 10);
                const freq = 400 + Math.sin(t * 100) * 100;
                data[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.8;
            }
        });

        // WEAPON - "Reload" sound
        this.audioPool.weapon = create(0.4, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = t < 0.1 ? t * 10 : Math.exp(-(t - 0.1) * 8);
                const grind = Math.sin(2 * Math.PI * 100 * t) * (Math.random());
                data[i] = grind * env * 0.5;
            }
        });

        // HIT - Extra Crunchy, Premium Impact
        this.audioPool.hit = create(0.25, (data, sr) => {
            const noise = makeNoise(data.length);
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 22);
                const sub = Math.sin(2 * Math.PI * (120 - 60 * t) * t);
                const crunch = noise[i] * 0.6 * Math.exp(-t * 40);
                const sig = sub + crunch;
                data[i] = Math.tanh(sig * 4) * env * 2.2;
            }
        });

        // EXPLODE - Modern Bubble Pop (Classic & Pixel Request)
        this.audioPool.explode = create(0.4, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                // Fast decay for a quick "plop"
                const env = Math.exp(-t * 25);
                // Frequency rises quickly simulating surface tension breaking
                const freq = 300 + 800 * t;
                data[i] = Math.sin(2 * Math.PI * freq * t) * env * 1.5;
            }
        });

        // WIN / VICTORY - Triumphant Fanfare (Selected Opt 1) - Volume Boosted
        this.audioPool.win = create(2.5, (data, sr) => {
            // Notes: C4(261.63), E4(329.63), G4(392.00), C5(523.25) - Triumphant Fanfare
            const notes = [261.63, 329.63, 392.00, 523.25];
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                let v = 0;
                notes.forEach((f, idx) => {
                    const st = idx * 0.12;
                    if (t > st) {
                        const lt = t - st;
                        const env = Math.exp(-lt * 2.5); // Slower decay for more epic feel
                        // Square wave + Sine layer for that classic but rich "Level Up/Victory" sound
                        const osc = Math.sin(2 * Math.PI * f * lt) + 0.5 * (Math.sin(2 * Math.PI * f * lt) > 0 ? 1 : -1) * 0.2;
                        v += osc * env;
                    }
                });
                data[i] = v * 0.35;
            }
        });

        // WEAPON: SAW - Mechanical Grinding
        this.audioPool.weapon_saw = create(0.4, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 5);
                // Low frequency modulated by high speed rattle
                const rattle = Math.sin(2 * Math.PI * 50 * t) * Math.sin(2 * Math.PI * 800 * t);
                data[i] = rattle * env * 0.4;
            }
        });

        // WEAPON: KATANA - Sharp Steel "Shing!"
        this.audioPool.weapon_katana = create(0.5, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 8);
                // High frequency slide (Metal resonance)
                const freq = 2000 + 4000 * t;
                data[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.25;
            }
        });

        // WEAPON: LIGHTSABER - Electric Hum
        this.audioPool.weapon_lightsaber = create(0.5, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 4);
                // 100Hz Humming + Random Spark Noise
                const hum = Math.sin(2 * Math.PI * 100 * t);
                const spark = (Math.random() - 0.5) * 0.8;
                data[i] = (hum * 0.7 + spark * 0.3) * env * 0.3;
            }
        });

        // GOAL - Custom External Sound (B64 from separate file to avoid CORS)
        const loadGoalSound = () => {
            if (window.GOAL_SOUND_B64) {
                try {
                    const binary_string = window.atob(window.GOAL_SOUND_B64);
                    const len = binary_string.length;
                    const bytes = new Uint8Array(len);
                    for (let i = 0; i < len; i++) {
                        bytes[i] = binary_string.charCodeAt(i);
                    }
                    this.ctx.decodeAudioData(bytes.buffer, (buffer) => {
                        this.audioPool.goal = buffer;
                        console.log("Goalsound Base64 decoded successfully from external data script.");
                    }, (e) => console.log("Error decoding goalsound b64", e));
                } catch (err) {
                    console.error("Failed to process goalsound B64", err);
                }
            } else {
                console.log("GOAL_SOUND_B64 not found, using fallback cheer.");
                this.audioPool.goal = create(2.0, (data, sr) => {
                    const noise = makeNoise(data.length);
                    for (let i = 0; i < data.length; i++) {
                        const t = i / sr;
                        const env = t < 0.2 ? t / 0.2 : Math.exp(-(t - 0.2) * 1.5);
                        const filter = Math.sin(2 * Math.PI * (400 + 100 * Math.sin(t * 5)) * t);
                        data[i] = noise[i] * filter * env * 0.8;
                    }
                });
            }
        };
        loadGoalSound();

        // COUNTDOWN - Perksif Blok (Selected Opt 3) - Volume Boosted
        this.audioPool.countdown = create(0.15, (data, sr) => {
            const noise = makeNoise(data.length);
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 30);
                data[i] = (Math.sin(2 * Math.PI * 1500 * t) + noise[i] * 0.2) * env * 1.5;
            }
        });

        // FIGHT (GO!) - Powerful Gong - Volume Boosted
        this.audioPool.fight = create(1.5, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 2.5);
                const val = Math.sin(2 * Math.PI * 300 * t) + Math.sin(2 * Math.PI * 300 * 2.5 * t) * 0.5 + Math.sin(2 * Math.PI * 300 * 4 * t) * 0.2;
                data[i] = val * env * 0.6;
            }
        });

        console.log("Audio buffers re-generated (DISTINCT WEAPONS + CLEAR WIN).");
    }

    startRecordingMode() {
        this.isRecording = true;
        this.recordingStartTime = this.ctx ? this.ctx.currentTime : 0;
        this.audioLogs = [];
        console.log("Audio Recording Mode Started.");
    }

    stopRecordingMode() {
        this.isRecording = false;
    }

    // Play buffer (live) and log it (for recording)
    _play(bufferName, volume = 1.0) {
        if (!this.ctx || !this.audioPool[bufferName]) return;

        // 1. Throttle logic for LIVE playback (Keep recording logs full)
        const now = Date.now();
        if (this.throttle[bufferName] && now - this.throttle[bufferName] < this.MIN_INTERVAL) {
            // Log for recording even if throttled live, so replay video is perfect
            // OPTIMIZATION: Limit total logs to prevent OOM on long race replays (max 1000 events)
            if (this.isRecording && this.audioLogs.length < 1000) {
                this.audioLogs.push({
                    buffer: bufferName,
                    time: this.ctx.currentTime - this.recordingStartTime,
                    volume: volume
                });
            }
            return;
        }
        this.throttle[bufferName] = now;

        // 2. Live Playback
        try {
            if (this.ctx.state === 'suspended') this.ctx.resume();
            const source = this.ctx.createBufferSource();
            const gain = this.ctx.createGain();
            source.buffer = this.audioPool[bufferName];
            gain.gain.value = volume;
            source.connect(gain);
            gain.connect(this.masterGain);
            source.start();
        } catch (e) { }

        // 3. Log for Recording (Max 1000 events to save memory)
        if (this.isRecording && this.audioLogs.length < 1000) {
            this.audioLogs.push({
                buffer: bufferName,
                time: this.ctx.currentTime - this.recordingStartTime,
                volume: volume
            });
        }
    }

    // RENDER FINAL WAV FOR FLUTTER (Optimized for Memory)
    async renderAudio(duration) {
        if (this.audioLogs.length === 0) return null;
        console.log(`Rendering audio... events: ${this.audioLogs.length}, duration: ${duration}s`);

        try {
            const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
            const targetSR = 22050; // Use lower SR to save memory
            const offlineCtx = new OfflineContext(1, Math.ceil(targetSR * duration), targetSR);

            // Re-create and cache buffers for offline context
            const offlineBufferCache = new Map();
            const getBuffer = (name) => {
                if (offlineBufferCache.has(name)) return offlineBufferCache.get(name);
                const original = this.audioPool[name];
                if (!original) return null;
                const newBuf = offlineCtx.createBuffer(1, original.length, original.sampleRate);
                newBuf.copyToChannel(original.getChannelData(0), 0);
                offlineBufferCache.set(name, newBuf);
                return newBuf;
            };

            // Optimization: Limit the number of concurrent sounds to prevent memory spikes
            // During race mode, many tiny hits can happen. We keep the most recent ones if needed,
            // but for render, we just schedule them all but cache the buffers.
            const AUDIO_SYNC_OFFSET = 0.25;
            this.audioLogs.forEach(log => {
                const buf = getBuffer(log.buffer);
                const startTime = log.time + AUDIO_SYNC_OFFSET;
                if (buf && startTime < duration) {
                    const src = offlineCtx.createBufferSource();
                    src.buffer = buf;
                    const gain = offlineCtx.createGain();
                    gain.gain.value = log.volume;
                    src.connect(gain);
                    gain.connect(offlineCtx.destination);
                    src.start(Math.max(0, startTime));
                }
            });

            // Start rendering
            const renderedBuffer = await offlineCtx.startRendering();

            // Explicitly clear cache and logs to free memory before conversion
            offlineBufferCache.clear();

            // Convert to WAV -> ArrayBuffer (Binary)
            const wavBinary = this._bufferToWav(renderedBuffer);
            return wavBinary;
        } catch (e) {
            console.error("Audio rendering failed:", e);
            return null;
        }
    }

    // Simplified Binary WAV export
    _bufferToWav(audioBuffer) {
        const numOfChan = audioBuffer.numberOfChannels;
        const length = audioBuffer.length * numOfChan * 2 + 44;
        const buffer = new ArrayBuffer(length);
        const view = new DataView(buffer);
        let sample, offset = 0, pos = 0;

        const setUint16 = (data) => { view.setUint16(pos, data, true); pos += 2; };
        const setUint32 = (data) => { view.setUint32(pos, data, true); pos += 4; };

        setUint32(0x46464952); setUint32(length - 8); setUint32(0x45564157);
        setUint32(0x20746d66); setUint32(16); setUint16(1); setUint16(numOfChan);
        setUint32(audioBuffer.sampleRate); setUint32(audioBuffer.sampleRate * 2 * numOfChan);
        setUint16(numOfChan * 2); setUint16(16); setUint32(0x61746164); setUint32(length - pos - 4);

        const channels = [];
        for (let i = 0; i < audioBuffer.numberOfChannels; i++) channels.push(audioBuffer.getChannelData(i));
        while (pos < length) {
            for (let i = 0; i < numOfChan; i++) {
                sample = Math.max(-1, Math.min(1, channels[i][offset]));
                sample = (sample < 0 ? sample * 0x8000 : sample * 0x7FFF) | 0;
                view.setInt16(pos, sample, true);
                pos += 2;
            }
            offset++;
        }
        return new Uint8Array(buffer);
    }

    sfxBounce(speed = 10) { this._play('bounce', Math.min(1.0, speed / 8)); }

    sfxMetalBounce(speed = 10) { this._play('metalBounce', Math.min(1.0, speed / 8)); }

    sfxCollectHeart() { this._play('pickup', 0.6); }

    sfxCollectWeapon(type) {
        let snd = 'weapon_saw';
        // 'saw' is default, check others
        if (type === 'katana') snd = 'weapon_katana';
        else if (type === 'lightsaber') snd = 'weapon_lightsaber';

        // Fallback check if simple 'weapon' exists (compatibility)
        if (!this.audioPool[snd] && this.audioPool['weapon']) snd = 'weapon';

        this._play(snd, 0.6);
    }

    sfxHit() { this._play('hit', 0.8); }

    sfxExplode() { this._play('explode', 1.0); }

    sfxWin() { this._play('win', 0.7); }

    sfxGoal() { this._play('goal', 1.0); }

    sfxCountdown() { this._play('countdown', 0.5); }

    sfxFight() { this._play('fight', 0.6); }

    getStream() { return this.recordingDestination?.stream; }
}



// ------------------------------------------------------------------
// GAME CLASSES (Fighter, Item, Env)
// ------------------------------------------------------------------
class Item {
    constructor(type, x, y) {
        this.type = type;
        this.x = x; this.y = y;
        this.spawnAnim = 0; this.rot = 0;
    }
    update() {
        if (this.spawnAnim < 1) this.spawnAnim += 0.05;
        this.rot += 0.05;
    }
    draw(ctx) {
        const scale = Math.min(1, this.spawnAnim);
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        // Skip shadow on mobile for performance
        if (!PERFORMANCE_MODE) {
            ctx.shadowBlur = 20;
            ctx.shadowColor = this.type === 'heart' ? COLOR_NEON_RED : '#fff';
        }

        if (this.type === 'heart') {
            const floatY = Math.sin(this.rot * 2) * 8;
            ctx.translate(0, floatY);
            ctx.fillStyle = '#ff0040';
            ctx.beginPath();
            const size = ITEM_RADIUS;
            ctx.moveTo(0, size * 0.3);
            ctx.bezierCurveTo(-size, -size * 0.5, -size, -size, 0, -size * 0.6);
            ctx.bezierCurveTo(size, -size, size, -size * 0.5, 0, size * 0.3);
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(-10, -15, 6, 0, Math.PI * 2); ctx.fill();
        } else if (this.type === 'bomb') {
            const pulse = 1 + Math.sin(this.rot * 10) * 0.1;
            ctx.scale(pulse, pulse);
            ctx.fillStyle = '#222'; ctx.strokeStyle = '#444'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, 0, ITEM_RADIUS, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '20px Inter'; ctx.textAlign = 'center'; ctx.fillText('X', 0, 7);
        } else {
            ctx.rotate(this.rot);
            ctx.fillStyle = '#ccc'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
            ctx.beginPath();
            const teeth = 8; const outer = ITEM_RADIUS; const inner = ITEM_RADIUS * 0.6;
            for (let i = 0; i < teeth * 2; i++) {
                const a = (Math.PI * 2 * i) / (teeth * 2);
                const r = (i % 2 === 0) ? outer : inner;
                ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f00'; ctx.beginPath(); ctx.arc(0, 0, ITEM_RADIUS * 0.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
}

class Particle {
    constructor(x, y, color, speed, life, type = 'spark') {
        this.init(x, y, color, speed, life, type);
    }

    init(x, y, color, speed, life, type = 'spark') {
        this.type = type;
        this.x = x; this.y = y; this.color = color;
        this.life = life; this.maxLife = life;
        const angle = Math.random() * Math.PI * 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        if (type === 'shockwave' || type === 'ring') {
            this.size = 10;
        } else if (type === 'bubble') {
            this.size = 20 + Math.random() * 30; // Random starting bubble size
            // Gentle floating movement, biased upwards
            this.vx = (Math.random() - 0.5) * 8;
            this.vy = (Math.random() - 0.5) * 8 - 4;
        } else if (type === 'line') {
            this.size = 30 + Math.random() * 30; // Length
            this.width = 2 + Math.random() * 3;  // Thickness
            this.angle = Math.atan2(this.vy, this.vx);
        } else if (type === 'shatter') {
            this.size = 6 + Math.random() * 10; // Polygon size
            this.rotSpeed = (Math.random() - 0.5) * 0.4;
            this.rotation = Math.random() * Math.PI * 2;
        } else {
            this.size = Math.random() * 8 + 3;
        }
    }
    update() {
        this.x += this.vx; this.y += this.vy;
        // Smoother, floating particle decay
        this.life -= PERFORMANCE_MODE ? 2 : 0.8;
        if (this.type === 'shockwave') {
            this.size += PERFORMANCE_MODE ? 15 : 12;
        } else if (this.type === 'ring') {
            this.size += 25; // More intense!
            this.vx *= 0.85; this.vy *= 0.85;
        } else if (this.type === 'bubble') {
            this.size += 1.5; // Bubble slowly expands before popping
            this.vx *= 0.95; this.vy *= 0.95; // Gentle float deceleration
        } else if (this.type === 'shatter') {
            this.size *= 0.96;
            this.rotation += this.rotSpeed || 0;
            this.vx *= 0.96; this.vy *= 0.96; // Air resistance for shards
        } else {
            // Slower size decay for a sparklier, more vivid lingering effect
            this.size *= PERFORMANCE_MODE ? 0.85 : 0.95;
        }
    }
    draw(ctx) {
        if (PERFORMANCE_MODE && this.life % 2 === 0) return;
        ctx.globalAlpha = this.life / this.maxLife;
        ctx.fillStyle = this.color;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1.0;
    }
}

class Fighter {
    constructor(id, name, img, startX, startY, color, rng) {
        this.id = id; this.name = name; this.img = img;
        this.x = startX; this.y = startY;
        this.radius = FIGHTER_RADIUS; this.baseColor = color;
        const angle = rng() * Math.PI * 2;
        this.vx = Math.cos(angle) * INITIAL_SPEED; this.vy = Math.sin(angle) * INITIAL_SPEED;
        this.life = 5; this.weapon = null; this.hasBomb = false; this.weaponAngle = 0;
        this.invincible = 0; this.hitFlash = 0;
        this.trail = []; // Circular buffer array
        this.trailHead = 0; // Current newest point index
    }

    update(rng, items, opponent, env) {
        // Record trail (O(1) Circular Buffer)
        // Record EVERY frame to prevent dotted trailing
        if (this.trail.length < TRAIL_LENGTH) {
            this.trail.push({ x: this.x, y: this.y });
            this.trailHead = this.trail.length - 1;
        } else {
            this.trailHead = (this.trailHead + 1) % TRAIL_LENGTH;
            this.trail[this.trailHead].x = this.x;
            this.trail[this.trailHead].y = this.y;
        }
        if (this.invincible > 0) this.invincible--;
        if (this.hitFlash > 0) this.hitFlash--;

        // --- INVISIBLE MANIPULATION (Smart Outcome Steering) ---
        if (typeof WINNER_PRESET !== 'undefined' && WINNER_PRESET !== 'random') {
            const isWinner = (WINNER_PRESET === 'p1' && this.id === 1) || (WINNER_PRESET === 'p2' && this.id === 2);
            const isLoser = (WINNER_PRESET === 'p1' && this.id === 2) || (WINNER_PRESET === 'p2' && this.id === 1);
            const winnerLife = isWinner ? this.life : opponent.life;
            const targetMet = winnerLife <= TARGET_WINNER_HEARTS;
            const baseForce = 0.04;

            if (!targetMet) {
                if (isLoser) {
                    let nearestSaw = null; let minDistSq = Infinity;
                    items.forEach(it => {
                        if (it.type === 'saw') {
                            const dSq = (it.x - this.x) ** 2 + (it.y - this.y) ** 2;
                            if (dSq < minDistSq) { minDistSq = dSq; nearestSaw = it; }
                        }
                    });
                    if (nearestSaw) {
                        const dx = nearestSaw.x - this.x; const dy = nearestSaw.y - this.y;
                        const d = Math.sqrt(minDistSq);
                        if (d > 5) { this.vx += (dx / d) * baseForce; this.vy += (dy / d) * baseForce; }
                    }
                } else if (isWinner) {
                    let nearestSaw = null; let nearestHeart = null;
                    let minSawDSq = Infinity; let minHeartDSq = Infinity;
                    items.forEach(it => {
                        const dSq = (it.x - this.x) ** 2 + (it.y - this.y) ** 2;
                        if (it.type === 'saw') { if (dSq < minSawDSq) { minSawDSq = dSq; nearestSaw = it; } }
                        else if (it.type === 'heart') { if (dSq < minHeartDSq) { minHeartDSq = dSq; nearestHeart = it; } }
                    });

                    if (nearestSaw && minSawDSq < 300 * 300) {
                        const dx = this.x - nearestSaw.x; const dy = this.y - nearestSaw.y;
                        const d = Math.sqrt(minSawDSq);
                        this.vx += (dx / d) * baseForce; this.vy += (dy / d) * baseForce;
                    }
                    if (nearestHeart) {
                        const dx = nearestHeart.x - this.x; const dy = nearestHeart.y - this.y;
                        const d = Math.sqrt(minHeartDSq);
                        this.vx += (dx / d) * baseForce; this.vy += (dy / d) * baseForce;
                    }
                }
            } else {
                if (isWinner) {
                    let nearestSaw = null; let minDistSq = Infinity;
                    items.forEach(it => {
                        if (it.type === 'saw') {
                            const dSq = (it.x - this.x) ** 2 + (it.y - this.y) ** 2;
                            if (dSq < minDistSq) { minDistSq = dSq; nearestSaw = it; }
                        }
                    });
                    if (nearestSaw) {
                        const dx = nearestSaw.x - this.x; const dy = this.y - nearestSaw.y;
                        const d = Math.sqrt(minDistSq);
                        if (d > 5) { this.vx += (dx / d) * (baseForce * 1.5); this.vy += (dy / d) * (baseForce * 1.5); }
                    }
                } else if (isLoser) {
                    const item = items[0];
                    if (item) {
                        const dx = this.x - item.x; const dy = this.y - item.y;
                        const dSq = dx * dx + dy * dy;
                        if (dSq < 250 * 250) {
                            const d = Math.sqrt(dSq);
                            this.vx += (dx / d) * baseForce; this.vy += (dy / d) * baseForce;
                        }
                    }
                    if (opponent.weapon) {
                        const dx = this.x - opponent.x; const dy = this.y - opponent.y;
                        const dSq = dx * dx + dy * dy;
                        if (dSq < 350 * 350) {
                            const d = Math.sqrt(dSq);
                            this.vx += (dx / d) * (baseForce * 0.5); this.vy += (dy / d) * (baseForce * 0.5);
                        }
                    }
                }
            }
        }

        // 2. Constant Speed (Inertia) - SKIP FOR RACE (Let gravity work)
        if (GAME_MODE !== 'race') {
            const currentSpeed = Math.hypot(this.vx, this.vy);
            const targetSpeed = INITIAL_SPEED + (this.weapon ? 3 : 0);
            if (Math.abs(currentSpeed - targetSpeed) > 0.1) {
                const f = 0.95 + (targetSpeed / currentSpeed) * 0.05;
                this.vx *= f; this.vy *= f;
            }
            // Standard update (Race handles strictly inside physics, Conquest rewinds so we apply here first)
            this.x += this.vx; this.y += this.vy;
        }

        // MODE SPECIFIC PHYSICS
        if (GAME_MODE === 'conquest' && typeof simulation !== 'undefined' && simulation) {
            return simulation.updateConquestPhysics(this);
        }
        if (GAME_MODE === 'race' && typeof simulation !== 'undefined' && simulation) {
            return simulation.updateRacePhysics(this);
        }

        // Wall Bounce (Classic, Football, Pixel)
        let bounced = false;
        if (GAME_ARENA_SHAPE === 'square') {
            const left = ARENA_CENTER_X - ARENA_RADIUS;
            const right = ARENA_CENTER_X + ARENA_RADIUS;
            const top = ARENA_CENTER_Y - ARENA_RADIUS;
            const bottom = ARENA_CENTER_Y + ARENA_RADIUS;

            const applyJitter = () => {
                this.vx += (rng() - 0.5) * 0.2;
                this.vy += (rng() - 0.5) * 0.2;
            };

            if (this.x - this.radius < left) {
                this.vx *= -1; this.x = left + this.radius; bounced = true; applyJitter();
            } else if (this.x + this.radius > right) {
                this.vx *= -1; this.x = right - this.radius; bounced = true; applyJitter();
            }
            if (this.y - this.radius < top) {
                this.vy *= -1; this.y = top + this.radius; bounced = true; applyJitter();
            } else if (this.y + this.radius > bottom) {
                this.vy *= -1; this.y = bottom - this.radius; bounced = true; applyJitter();
            }
        } else {
            const dx = this.x - ARENA_CENTER_X;
            const dy = this.y - ARENA_CENTER_Y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // UNIVERSAL BOUNDARY & GOAL LOGIC (Unified Clean Version)
            // Fixes "balls escaping" by using Hard Clamping on all collisions.

            // Force Zero Rotation for Physics to match Visuals
            const rot = 0; // simulation ? simulation.arenaRotation : 0;
            const cx = ARENA_CENTER_X;
            const cy = ARENA_CENTER_Y;
            const cos = Math.cos(-rot);
            const sin = Math.sin(-rot);

            const dxWorld = this.x - cx;
            const dyWorld = this.y - cy;

            // Local Pos relative to center
            const lx = dxWorld * cos - dyWorld * sin;
            const ly = dxWorld * sin + dyWorld * cos;

            // Check Main Arena Circle
            if (dist + this.radius > ARENA_RADIUS) {
                let isGoalChannel = false;

                if (GAME_MODE === 'football') {
                    // Goal Width Check (STRICT & BOTTOM GOAL ONLY)
                    // Adjusted for better hitbox: easier for balls to slip in
                    if (ly > 0 && Math.abs(lx) < GOAL_WIDTH / 2) {
                        isGoalChannel = true;

                        // We are in the goal channel.
                        // Check GOAL LINE CROSSING (Scoring)

                        // Check BACK NET (Containment)
                        const GOAL_DEPTH = 120;
                        const backNetLimit = ARENA_RADIUS + GOAL_DEPTH;
                        const absY = Math.abs(ly);

                        // Y-Constraint (Back Wall)
                        if (absY + this.radius > backNetLimit) {
                            const sign = ly > 0 ? 1 : -1;
                            // Clamp Position
                            const limitY = backNetLimit - this.radius;
                            // Rotate back to global (Trivial if rot=0)
                            this.y = cy + (lx * sin + (limitY * sign) * cos);

                            // Bounce V
                            this.vy *= -0.5;
                            this.vx *= 0.9;
                            bounced = true;
                        }

                        // X-Constraint (Side Net)
                        const absX = Math.abs(lx);
                        const sideNetLimit = GOAL_WIDTH / 2;
                        if (absX + this.radius > sideNetLimit) {
                            const sign = lx > 0 ? 1 : -1;
                            // Clamp X Local
                            const limitX = sign * (sideNetLimit - this.radius);
                            // Transform local X to global
                            // Global = Center + Rotated(Local)
                            // Local = (limitX, ly)
                            this.x = cx + (limitX * cos - ly * sin);
                            this.y = cy + (limitX * sin + ly * cos);

                            this.vx *= -0.5;
                            bounced = true;
                        }

                        // Check GOAL TRIGGER
                        // FIX: Trigger immediately when center passes the line (more responsive)
                        if (Math.abs(ly) > ARENA_RADIUS) {
                            return "goal";
                        }
                    }
                }

                // MAIN WALL COLLISION (If not in goal channel)
                if (!isGoalChannel) {
                    // CLASSIC PHYSICS (Hard Clamp)
                    const pen = (dist + this.radius) - ARENA_RADIUS;

                    // Normal Vector
                    const nx = dx / dist;
                    const ny = dy / dist;

                    // 1. Hard Position Clamp (Prevents escaping)
                    this.x -= nx * pen;
                    this.y -= ny * pen;

                    // 2. Velocity Reflection (Elastic)
                    const dot = this.vx * nx + this.vy * ny;
                    if (dot > 0) {
                        this.vx -= 2 * dot * nx;
                        this.vy -= 2 * dot * ny;

                        // Add slight jitter to prevent sticking
                        const jitter = (rng() - 0.5) * 0.1;
                        this.vx += jitter;
                        this.vy -= jitter;
                    }
                    bounced = true;
                }
            }

            // Central Bumper Collision (Football Mode only)
            if (GAME_MODE === 'football') {
                const bdx = this.x - ARENA_CENTER_X;
                const bdy = this.y - ARENA_CENTER_Y;
                const bdist = Math.hypot(bdx, bdy);
                const btouch = this.radius + BUMPER_RADIUS;
                if (bdist < btouch) {
                    const bnx = bdx / bdist; const bny = bdy / bdist;
                    const bdot = this.vx * bnx + this.vy * bny;
                    if (bdot < 0) { // Moving towards bumper
                        const jitter = (rng() - 0.5) * 0.4;
                        this.vx = (this.vx - 2 * bdot * bnx) + jitter;
                        this.vy = (this.vy - 2 * bdot * bny) - jitter;
                    }
                    this.x = ARENA_CENTER_X + bnx * btouch;
                    this.y = ARENA_CENTER_Y + bny * btouch;
                    bounced = true;
                }
            }
        }
        if (bounced) return true;


        if (this.weapon) {
            this.weaponAngle += (this.weapon === 'saw') ? 0.3 : 0.08; // Swords swing slower
            if (this.weapon !== 'saw') {
                // Keep the sword pointing outwards relative to rotation
                // Actually the rotation property of the sprite handles this in PixiBridge
                // Here we just update the "orbit" angle
            }
        }
        return false;
    }

    takeDamage() {
        this.life--;
        this.invincible = 60;
        this.hitFlash = 10;
    }

    heal() {
        if (this.life < 5) this.life++;
    }

    draw(ctx) {
        ctx.save();

        // Only draw trails if not in performance mode or draw less frequently
        if (!PERFORMANCE_MODE) {
            ctx.globalCompositeOperation = 'screen';
            for (let i = 0; i < this.trail.length; i += 2) {
                const idx = (this.trailHead - i + this.trail.length) % this.trail.length;
                const t = this.trail[idx];
                const alpha = (i / this.trail.length) * 0.2;
                ctx.fillStyle = this.baseColor;
                ctx.globalAlpha = alpha;
                ctx.beginPath(); ctx.arc(t.x, t.y, t.r || this.radius, 0, Math.PI * 2); ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-over';
        }
        ctx.globalAlpha = 1.0;

        ctx.translate(this.x, this.y);
        if (this.invincible > 0 && Math.floor(this.invincible / 4) % 2 === 0) ctx.globalAlpha = 0.4;

        if (this.hasSaw) {
            ctx.save(); ctx.rotate(this.sawAngle);
            if (!PERFORMANCE_MODE) {
                ctx.shadowBlur = 25 * SHADOW_BLUR_MULTIPLIER; ctx.shadowColor = '#f00';
            }
            ctx.beginPath();
            const teeth = PERFORMANCE_MODE ? 8 : 12; // Less teeth on mobile
            const outer = this.radius * 1.6; const inner = this.radius * 1.3;
            for (let i = 0; i < teeth * 2; i++) {
                const a = (Math.PI * 2 * i) / (teeth * 2);
                const r = (i % 2 === 0) ? outer : inner;
                ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.closePath();
            // Skip gradients on mobile
            if (PERFORMANCE_MODE) {
                ctx.fillStyle = '#aaa';
            } else {
                const g = ctx.createRadialGradient(0, 0, inner, 0, 0, outer);
                g.addColorStop(0, '#555'); g.addColorStop(1, '#fff');
                ctx.fillStyle = g;
            }
            ctx.fill();
            ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.stroke();
            ctx.restore();
        }

        // Reduce shadow blur on mobile
        if (!PERFORMANCE_MODE) {
            if (this.hitFlash > 0) { ctx.shadowColor = '#fff'; ctx.shadowBlur = 60; }
            else { ctx.shadowColor = this.baseColor; ctx.shadowBlur = 20; }
        }

        ctx.beginPath(); ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
        ctx.save(); ctx.clip();
        ctx.fillStyle = this.baseColor; ctx.fill();
        if (this.img) ctx.drawImage(this.img, -this.radius, -this.radius, this.radius * 2, this.radius * 2);
        ctx.restore();

        // Skip gradient overlay on mobile
        if (!PERFORMANCE_MODE) {
            const gg = ctx.createLinearGradient(-this.radius, -this.radius, this.radius, this.radius);
            gg.addColorStop(0, 'rgba(255,255,255,0.4)'); gg.addColorStop(0.5, 'transparent'); gg.addColorStop(1, 'rgba(0,0,0,0.4)');
            ctx.fillStyle = gg; ctx.fill();
        }
        ctx.restore();
    }
}

// ------------------------------------------------------------------
// BATTLE SIMULATION LOGIC
// ------------------------------------------------------------------
class Goalkeeper {
    constructor() {
        this.radius = 40;
        this.x = ARENA_CENTER_X;
        this.y = ARENA_CENTER_Y + ARENA_RADIUS - 70; // Slightly adjusted for better alignment
        this.t = 0;
        this.speed = 0.035;
        this.range = (GOAL_WIDTH / 2) - 15;
    }
    update() {
        this.t += this.speed;
        this.x = ARENA_CENTER_X + Math.sin(this.t) * this.range;
    }
}

class BattleSimulation {
    constructor(seed, img1, img2, name1, name2, audio, gameSpeed = 1.0) {
        const seedStr = seed || Date.now().toString();
        this.seed = seedStr;
        const seedHash = cyrb128(seedStr);
        this.rng = mulberry32(seedHash[0]);
        this.frame = 0;
        this.finished = false;
        this.particles = [];
        this.items = [];
        this.spawnTimer = 200;
        this.audio = audio;
        this.gameSpeed = gameSpeed;
        this.isReplay = (seed === 'replay_active' || !!window.IS_HQ_RENDER); // HQ Render flag

        // Initial Spawn Positions
        let startY1, startY2;

        if (GAME_MODE === 'race') {
            // Race starts at top (Full Screen Width)
            startY1 = 200;
            startY2 = 200;
            // Spawn spread out
            this.f1 = new Fighter(1, name1, img1, CANVAS_WIDTH * 0.3, startY1, COLOR_NEON_RED, this.rng);
            this.f2 = new Fighter(2, name2, img2, CANVAS_WIDTH * 0.7, startY2, COLOR_NEON_BLUE, this.rng);
        } else if (GAME_MODE === 'football') {
            // Football starts
            startY1 = ARENA_CENTER_Y + 300;
            startY2 = ARENA_CENTER_Y - 300;
            this.f1 = new Fighter(1, name1, img1, ARENA_CENTER_X, startY1, COLOR_NEON_RED, this.rng);
            this.f2 = new Fighter(2, name2, img2, ARENA_CENTER_X, startY2, COLOR_NEON_BLUE, this.rng);
        } else {
            // Classic/Conquest
            startY1 = ARENA_CENTER_Y + 200;
            startY2 = ARENA_CENTER_Y - 200;
            this.f1 = new Fighter(1, name1, img1, ARENA_CENTER_X, startY1, COLOR_NEON_RED, this.rng);
            this.f2 = new Fighter(2, name2, img2, ARENA_CENTER_X, startY2, COLOR_NEON_BLUE, this.rng);
        }
        this.deadFighter = null;
        this.endTimer = 0;
        this.winnerText = "";
        this.shake = 0;
        this.arenaRotation = 0; // Dynamic rotation angle

        // Football score
        this.scores = { p1: 0, p2: 0 };
        this.isGoalSequence = false;
        this.goalTimer = 60;
        this.gk = null; // Goalkeeper removed
        this.goalNetShake = 0; // RECENT FIX: Ensure net is drawn initially
        this.goalImpactX = ARENA_CENTER_X; // Track where the ball hit the goal

        // Recording System (For Flutter Video Generation)
        this.replayLog = [];
        this.currentFrameEvents = [];
        this.config = {
            mode: GAME_MODE,
            arenaShape: GAME_ARENA_SHAPE,
            goalWidth: GOAL_WIDTH,
            fighterRadius: FIGHTER_RADIUS,
            initialSpeed: INITIAL_SPEED,
            p1: { name: name1, color: COLOR_NEON_RED },
            p2: { name: name2, color: COLOR_NEON_BLUE },
            gameSpeed: this.gameSpeed
        };

        if (GAME_MODE === 'conquest') {
            this.initConquestGrid();
            // Reposition fighters for vertical play

            this.f1.x = ARENA_CENTER_X;
            this.f1.y = CANVAS_HEIGHT - 300;
            this.f2.x = ARENA_CENTER_X;
            this.f2.y = 300;
        }

        // RACE MODE: PROCEDURAL OBSTACLES (Enhanced)
        this.raceObstacles = [];
        if (GAME_MODE === 'race') {
            const courseLength = 30000; // Doubled from 15000
            const centerX = CANVAS_WIDTH / 2;
            let currentY = 600;

            const isOverlapping = (x, y, r) => {
                for (let o of this.raceObstacles) {
                    const dist = Math.hypot(x - o.x, y - o.y);
                    const otherR = o.r || (o.w ? o.w / 2 : 50) || 50;
                    // INCREASED BUFFER: Ensure ball can actually pass!
                    // Max ball radius is ~90 (180 diameter). 220 ensures at least 220px gap.
                    if (dist < (r + otherR + 220)) return true;
                }
                return false;
            };

            while (currentY < courseLength - 800) {
                // 1. Force Edge Guards (Anti-Cheese) - Optional separate pass
                if (this.rng() < 0.4) {
                    const side = this.rng() < 0.5 ? 80 : CANVAS_WIDTH - 80;
                    const y = currentY + (this.rng() - 0.5) * 100;
                    if (!isOverlapping(side, y, 70)) {
                        this.raceObstacles.push({ type: 'circle', x: side, y, r: 50 + this.rng() * 20 });
                    }
                }

                // 2. Main Obstacle
                const typeRand = this.rng();
                if (typeRand < 0.25) {
                    // rotating bar or windmill
                    const x = centerX + (this.rng() - 0.5) * 900;
                    if (!isOverlapping(x, currentY, 100)) {
                        const isWindmill = this.rng() < 0.3; // 30% chance for windmill
                        this.raceObstacles.push({
                            type: isWindmill ? 'windmill' : 'bar',
                            x, y: currentY,
                            len: (isWindmill ? 550 : 450) + this.rng() * 250,
                            angle: this.rng() * Math.PI,
                            rotSpeed: (0.01 + this.rng() * 0.02) * (this.rng() < 0.5 ? 1 : -1)
                        });
                    }
                } else if (typeRand < 0.5) {
                    // circles
                    const count = Math.floor(2 + this.rng() * 3);
                    for (let i = 0; i < count; i++) {
                        const x = centerX + (this.rng() - 0.5) * 1000;
                        const y = currentY + (this.rng() - 0.5) * 150;
                        const r = 30 + this.rng() * 40;
                        if (!isOverlapping(x, y, r)) {
                            this.raceObstacles.push({ type: 'circle', x, y, r });
                        }
                    }
                } else if (typeRand < 0.75) {
                    // moving block
                    const w = 200 + this.rng() * 150;
                    const startX = centerX + (this.rng() - 0.5) * 800;
                    if (!isOverlapping(startX, currentY, w / 2)) {
                        this.raceObstacles.push({
                            type: 'moving_block',
                            x: startX, y: currentY, w, h: 40,
                            minX: Math.max(0, startX - 450), maxX: Math.min(CANVAS_WIDTH, startX + 450),
                            vx: (3 + this.rng() * 3) * (this.rng() < 0.5 ? 1 : -1)
                        });
                    }
                } else {
                    // pulsing circle
                    const x = centerX + (this.rng() - 0.5) * 950;
                    if (!isOverlapping(x, currentY, 90)) {
                        this.raceObstacles.push({
                            type: 'pulsing_circle',
                            x, y: currentY,
                            baseR: 50 + this.rng() * 40,
                            pulseSpeed: 0.05 + this.rng() * 0.05,
                            phase: this.rng() * Math.PI * 2,
                            r: 50
                        });
                    }
                }

                currentY += 250 + this.rng() * 150; // Progress
            }

            // 3. FINAL BOSS OBSTACLE (Just before new finish line at 30000)
            this.raceObstacles.push({
                type: 'windmill',
                x: centerX,
                y: 29500,
                len: 1000, // Even larger!
                angle: 0,
                rotSpeed: 0.04 * (this.rng() < 0.5 ? 1 : -1)
            });
        }
    }

    resetPositions() {
        if (GAME_MODE === 'football' || GAME_MODE === 'conquest') {
            // Vertical Spawn (Football/Conquest)
            this.f1.x = ARENA_CENTER_X;
            this.f1.y = ARENA_CENTER_Y + 250; // P1 Bottom

            this.f2.x = ARENA_CENTER_X;
            this.f2.y = ARENA_CENTER_Y - 250; // P2 Top
        } else {
            // Horizontal Spawn (Classic)
            this.f1.x = ARENA_CENTER_X - 250; this.f1.y = ARENA_CENTER_Y;
            this.f2.x = ARENA_CENTER_X + 250; this.f2.y = ARENA_CENTER_Y;
        }

        const a1 = this.rng() * Math.PI * 2;
        this.f1.vx = Math.cos(a1) * INITIAL_SPEED; this.f1.vy = Math.sin(a1) * INITIAL_SPEED;
        const a2 = this.rng() * Math.PI * 2;
        this.f2.vx = Math.cos(a2) * INITIAL_SPEED; this.f2.vy = Math.sin(a2) * INITIAL_SPEED;

        this.f1.weapon = null; this.f1.hasBomb = false;
        this.f2.weapon = null; this.f2.hasBomb = false;
        this.items = [];
    }

    initConquestGrid() {
        this.grid = [];
        // 0 = P1 (Red/Bottom), 1 = P2 (Blue/Top)
        for (let r = 0; r < CONQUEST_ROWS; r++) {
            const row = [];
            for (let c = 0; c < CONQUEST_COLS; c++) {
                // Top half is P2, Bottom half is P1
                row.push(r < CONQUEST_ROWS / 2 ? 1 : 0);
            }
            this.grid.push(row);
        }
    }

    update() {
        if (this.finished) return;

        this.frame++;
        this.currentFrameEvents = [];

        // GOAL SEQUENCE LOGIC (Check this FIRST to pause physics)
        if (this.isGoalSequence) {
            this.goalTimer--;
            if (this.goalTimer <= 0) {
                this.isGoalSequence = false;
                this.resetPositions();
            }
            // Continue recording but skip physics
            const frameData = {
                f1: { x: this.f1.x, y: this.f1.y, vx: 0, vy: 0, life: this.f1.life, weapon: this.f1.weapon, weaponAngle: this.f1.weaponAngle },
                f2: { x: this.f2.x, y: this.f2.y, vx: 0, vy: 0, life: this.f2.life, weapon: this.f2.weapon, weaponAngle: this.f2.weaponAngle },
                items: this.items.map(it => ({ type: it.type, x: it.x, y: it.y })),
                gk: null,
                scores: { p1: this.scores.p1, p2: this.scores.p2 },
                events: []
            };
            this.replayLog.push(frameData);
            return; // STOP HERE -> No Physics Update during celebration
        }

        // Rotate Arena Disabled (Fixing visual/physics mismatch)
        // if (GAME_MODE === 'football' && !this.finished) {
        //     this.arenaRotation += 0.01;
        // }

        // Record State (Skip during HQ Render to save memory)
        if (!this.isReplay) {
            const frameData = {
                f1: { x: this.f1.x, y: this.f1.y, vx: this.f1.vx, vy: this.f1.vy, life: this.f1.life, weapon: this.f1.weapon, weaponAngle: this.f1.weaponAngle },
                f2: { x: this.f2.x, y: this.f2.y, vx: this.f2.vx, vy: this.f2.vy, life: this.f2.life, weapon: this.f2.weapon, weaponAngle: this.f2.weaponAngle },
                items: this.items.map(it => ({ type: it.type, x: it.x, y: it.y })),
                gk: this.gk ? { x: this.gk.x, y: this.gk.y } : null,
                scores: { p1: this.scores.p1, p2: this.scores.p2 },
                events: this.currentFrameEvents
            };
            this.replayLog.push(frameData);
        }

        // 60 Second Countdown for Football Mode
        if (GAME_MODE === 'football' && this.frame >= 60 * 60) {
            this.finished = true;
            if (this.scores.p1 > this.scores.p2) { this.winnerId = 1; this.winnerText = (this.f1.name || "PLAYER 1").toUpperCase() + " WINS!"; }
            else if (this.scores.p2 > this.scores.p1) { this.winnerId = 2; this.winnerText = (this.f2.name || "PLAYER 2").toUpperCase() + " WINS!"; }
            else { this.winnerId = 0; this.winnerText = "IT'S A DRAW!"; }
            this.audio.sfxWin();
            this.stopRecordingWithDelay();
            return;
        }

        // Conquest Win Condition (Domination OR Time)
        if (GAME_MODE === 'conquest') {
            if (this.frame % 10 === 0) {
                let p1Count = 0;
                let total = CONQUEST_ROWS * CONQUEST_COLS;
                for (let r = 0; r < CONQUEST_ROWS; r++) {
                    for (let c = 0; c < CONQUEST_COLS; c++) {
                        if (this.grid[r][c] === 0) p1Count++;
                    }
                }
                this.p1Percent = (p1Count / total) * 100;
            }
            const p1Pct = this.p1Percent || 50;

            if (!this.finished) {
                if (p1Pct >= 100) {
                    this.winnerId = 1; this.killFighter(this.f2, this.f1);
                    this.winnerText = (this.f1.name || "PLAYER 1").toUpperCase() + " WINS!";
                    this.audio.sfxWin(); // Add Win Sound
                    this.stopRecordingWithDelay();
                } else if (p1Pct <= 0) {
                    this.winnerId = 2; this.killFighter(this.f1, this.f2);
                    this.winnerText = (this.f2.name || "PLAYER 2").toUpperCase() + " WINS!";
                    this.audio.sfxWin(); // Add Win Sound
                    this.stopRecordingWithDelay();
                }

                const maxFrames = window.GAME_DURATION * 60;
                if (!this.finished && this.frame >= maxFrames) {
                    if (p1Pct > 50) {
                        this.winnerId = 1; this.killFighter(this.f2, this.f1);
                        this.winnerText = (this.f1.name || "PLAYER 1").toUpperCase() + " WINS!";
                    } else if (p1Pct < 50) {
                        this.winnerId = 2; this.killFighter(this.f1, this.f2);
                        this.winnerText = (this.f2.name || "PLAYER 2").toUpperCase() + " WINS!";
                    } else {
                        this.winnerText = "TERRITORY STALEMATE!";
                    }
                    this.finished = true;
                    this.audio.sfxWin(); // Add Win Sound
                    this.stopRecordingWithDelay();
                }
            }
        }

        // RACE MODE UPDATES (Animations)
        if (GAME_MODE === 'race') {
            const FINISH_LINE = 30000;
            // 1. Obstacle Animation & Movement
            this.raceObstacles.forEach(obs => {
                if (obs.type === 'bar' || obs.type === 'windmill') {
                    obs.angle += obs.rotSpeed * this.gameSpeed;
                } else if (obs.type === 'gate') {
                    obs.phase += 0.03 * this.gameSpeed;
                    obs.gap = 150 + Math.sin(obs.phase) * 200;
                } else if (obs.type === 'moving_block') {
                    obs.x += obs.vx * this.gameSpeed;
                    if (obs.x < obs.minX || obs.x > obs.maxX) {
                        obs.vx *= -1;
                        obs.x = Math.max(obs.minX, Math.min(obs.x, obs.maxX));
                    }
                } else if (obs.type === 'pulsing_circle') {
                    obs.phase += obs.pulseSpeed * this.gameSpeed;
                    obs.r = obs.baseR + Math.sin(obs.phase) * (obs.baseR * 0.3);
                }
            });

            // 2. Win Condition
            if (!this.finished) {
                if (this.f1.y > FINISH_LINE + 50) {
                    this.winnerId = 1;
                    this.winnerText = (this.f1.name || "PLAYER 1").toUpperCase() + " WINS!";
                    this.finished = true;
                    this.audio.sfxWin();
                    this.stopRecordingWithDelay();
                } else if (this.f2.y > FINISH_LINE + 50) {
                    this.winnerId = 2;
                    this.winnerText = (this.f2.name || "PLAYER 2").toUpperCase() + " WINS!";
                    this.finished = true;
                    this.audio.sfxWin();
                    this.stopRecordingWithDelay();
                }
            }
        }

        if (this.shake > 0) this.shake *= 0.9;

        if (this.deadFighter) {
            this.endTimer++;
            this.particles.forEach((p, i) => { p.update(); if (p.life <= 0) this.particles.splice(i, 1); });
            if (this.endTimer > 1) { // Stop almost immediately
                this.finished = true;
                this.audio.sfxWin();
                this.stopRecordingWithDelay();
            }
            return;
        }

        // ITEM SPAWNING (Classic Mode Only)
        if (GAME_MODE === 'classic') {
            // If arena is empty, ensure at least one item (usually a saw) spawns rapidly
            if (this.items.length === 0 && this.spawnTimer > 60) {
                this.spawnTimer = 60;
            }
        }

        // Manipulation check for damage
        const WIN_MOD_ACTIVE = typeof WINNER_PRESET !== 'undefined' && WINNER_PRESET !== 'random';

        // Conquest spawn pacing
        if (this.config.mode === 'conquest' && this.items.length < 1 && this.spawnTimer > 180) {
            this.spawnTimer = 180; // Wait at least 3 seconds if empty
        }

        if (this.spawnTimer > 0) {
            this.spawnTimer--;
        } else {
            // SPWNING LOGIC
            if (this.config.mode === 'conquest') {
                // Strategic bomb spawn: Target anywhere on the board randomly (not just border)
                if (this.items.length < 2 && this.rng() < 0.8) {
                    const spawnX = TILE_SIZE + this.rng() * (CANVAS_WIDTH - TILE_SIZE * 2);
                    const spawnY = (CANVAS_HEIGHT - (CONQUEST_ROWS * TILE_SIZE)) / 2 + TILE_SIZE + this.rng() * ((CONQUEST_ROWS - 2) * TILE_SIZE);

                    this.items.push(new Item('bomb', spawnX, spawnY));
                    this.spawnTimer = 180 + this.rng() * 180;
                }
            } else if (this.config.mode !== 'football' && this.config.mode !== 'race') {
                if (this.items.length === 0 || this.rng() < 0.005) {
                    let type = 'saw';
                    const weapons = ['saw', 'katana', 'lightsaber'];
                    let x, y;


                    // PURE RANDOM SPAWN (Fair Play)
                    const randWeapon = weapons[Math.floor(this.rng() * weapons.length)];
                    type = (this.items.length === 0 || this.rng() < 0.75) ? randWeapon : 'heart';

                    if (GAME_ARENA_SHAPE === 'square') {
                        x = ARENA_CENTER_X + (this.rng() - 0.5) * (ARENA_RADIUS * 2 - 120);
                        y = ARENA_CENTER_Y + (this.rng() - 0.5) * (ARENA_RADIUS * 2 - 120);
                    } else {
                        const a = this.rng() * Math.PI * 2;
                        const r = this.rng() * (ARENA_RADIUS - 120);
                        x = ARENA_CENTER_X + Math.cos(a) * r;
                        y = ARENA_CENTER_Y + Math.sin(a) * r;
                    }

                    this.items.push(new Item(type, x, y));
                    this.spawnTimer = 240 + Math.floor(this.rng() * 240);
                }
            }
        }

        // GOALKEEPER LOGIC (Football Mode Only)
        // A moving obstacle guarding the bottom goal
        if (GAME_MODE === 'football') {
            if (!this.gk) {
                this.gk = {
                    x: ARENA_CENTER_X,
                    y: ARENA_CENTER_Y + 410,
                    w: 100, h: 20,
                    vx: 3,
                    range: 160,
                    cooldown: 0 // Init cooldown
                }

                // CRITICAL FIX: Ensure obstacles are sorted by Y for the physics optimization to work (This logic belongs in INIT, not here, but safe to remove/move)
                // this.raceObstacles.sort((a, b) => a.y - b.y); // Removed here, already moved to init/Race check.
            }

            // Patrol Movement
            this.gk.x += this.gk.vx;
            if (this.gk.x > ARENA_CENTER_X + this.gk.range) this.gk.vx = -Math.abs(this.gk.vx);
            else if (this.gk.x < ARENA_CENTER_X - this.gk.range) this.gk.vx = Math.abs(this.gk.vx);

            // Cooldown prevents infinite collision loops (Lag Fix)
            if (this.gk.cooldown > 0) this.gk.cooldown--;

            // GK Physics: Hard Wall Bounce
            const checkGK = (f) => {
                if (this.gk.cooldown > 0) return;

                // AABB (Paddle) vs Circle (Ball)
                const closestX = Math.max(this.gk.x - this.gk.w / 2, Math.min(f.x, this.gk.x + this.gk.w / 2));
                const closestY = Math.max(this.gk.y - this.gk.h / 2, Math.min(f.y, this.gk.y + this.gk.h / 2));
                const dx = f.x - closestX;
                const dy = f.y - closestY;
                const distSq = dx * dx + dy * dy;

                // TOLERANCE: Allow ball to overlap slightly (0.8 * radius) for "solid hit" feel
                // Prevents "air collision" feeling
                const hitDist = f.radius * 0.9;

                if (distSq < hitDist * hitDist) {
                    // Collision Detected: Repel strongly
                    f.vy = -Math.abs(f.vy) * 1.5 - 8; // Forceful push back (-Y)
                    f.y = this.gk.y - this.gk.h / 2 - f.radius + 5; // Push out but keep visual contact briefly

                    // FX
                    this.audio.sfxMetalBounce();
                    this.spawnImpactParticles(closestX, closestY, '#00eaff', 1.0); // Cyan sparks
                    this.shake = 5;

                    this.gk.cooldown = 15; // Wait 15 frames (~250ms)
                }
            };
            checkGK(this.f1);
            checkGK(this.f2);
        }

        const w1 = this.f1.update(this.rng, this.items, this.f2, this);
        const w2 = this.f2.update(this.rng, this.items, this.f1, this);

        if (GAME_MODE === 'football' && !this.isGoalSequence) {
            if (w1 === "goal" || w2 === "goal") {
                this.isGoalSequence = true;
                this.goalTimer = 60;
                this.shake = 0; // Removed screen shake
                this.goalNetShake = 45; // Energetic net shake
                this.goalImpactX = w1 === "goal" ? this.f1.x : this.f2.x; // Record where the ball hit
                this.audio.sfxGoal();
                this.currentFrameEvents.push({ type: 'goal', scorer: w1 === "goal" ? 1 : 2 });

                // Scorer is the ball that entered the goal
                if (w1 === "goal") this.scores.p1++;
                else if (w2 === "goal") this.scores.p2++;

                // Golden Starburst Particles
                for (let i = 0; i < 30; i++) {
                    const a = this.rng() * Math.PI * 2;
                    const v = 5 + this.rng() * 10;
                    this.particles.push(new Particle(ARENA_CENTER_X, ARENA_CENTER_Y + ARENA_RADIUS + 40, '#ffaa00', v, 40));
                }

                this.f1.vx = this.f1.vy = this.f2.vx = this.f2.vy = 0;
            }
        }

        if (this.isGoalSequence) {
            this.goalTimer--;
            if (this.goalTimer <= 0) {
                this.isGoalSequence = false;
                this.resetPositions();
            }
            return;
        }

        if (w1 === true) this.audio.sfxBounce();
        if (w2 === true) this.audio.sfxBounce();

        const dx = this.f1.x - this.f2.x; const dy = this.f1.y - this.f2.y;
        const distSq = dx * dx + dy * dy; const touch = this.f1.radius + this.f2.radius;

        if (distSq < touch * touch) {
            const dist = Math.sqrt(distSq);
            const nx = dx / dist; const ny = dy / dist;
            let pen = (touch - dist) * 0.5;

            // RACE MODE FIX: Cap penetration resolution to prevent "teleporting"
            // High speeds cause deep overlap in one frame. Instant snap-out causes camera jitter.
            if (GAME_MODE === 'race') {
                pen = Math.min(pen, 5); // Max 5px correction per frame
            }

            this.f1.x += nx * pen; this.f1.y += ny * pen;
            this.f2.x -= nx * pen; this.f2.y -= ny * pen;

            // Hit-Stop Removed - Classic Physics
            // We keep screen shake for feedback but remove the freeze
            const impactSpeed = Math.hypot(this.f1.vx - this.f2.vx, this.f1.vy - this.f2.vy);
            if (impactSpeed > 10) {
                this.shake = 3;
            }

            // Elastic collision formula with Restitution control
            const dvx = this.f1.vx - this.f2.vx; const dvy = this.f1.vy - this.f2.vy;
            let force = dvx * nx + dvy * ny;

            // Dampen collision relative velocity
            // In Race Mode, reduce bounciness significantly so they don't fly off screen
            const restitution = (GAME_MODE === 'race') ? 0.4 : 1.0;
            force *= restitution;

            // Apply Impulse
            this.f1.vx -= force * nx; this.f1.vy -= force * ny;
            this.f2.vx += force * nx; this.f2.vy += force * ny;

            // Play strong sound for ball-to-ball collision based on impact speed
            this.audio.sfxBounce(Math.max(10, impactSpeed * 2));

            let damageDealt = false;
            // CHECK DEATH ON HIT (Pure Physics - No Cheating/Invincibility)
            // 1. SAW DAMAGE (Body Contact)
            // Only deal damage on body contact if weapon is a SAW
            if (damageDealt === false) {
                if (this.f1.weapon === 'saw' && this.f2.invincible === 0) {
                    this.f2.takeDamage();
                    if (this.f2.life <= 0) this.killFighter(this.f2, this.f1);
                    else this.triggerHit(this.f2.x, this.f2.y, this.f2.baseColor);
                    this.currentFrameEvents.push({ type: 'damage', victim: 2, x: this.f2.x, y: this.f2.y });
                    this.f1.weapon = null; damageDealt = true;
                } else if (this.f2.weapon === 'saw' && this.f1.invincible === 0) {
                    this.f1.takeDamage();
                    if (this.f1.life <= 0) this.killFighter(this.f1, this.f2);
                    else this.triggerHit(this.f1.x, this.f1.y, this.f1.baseColor);
                    this.currentFrameEvents.push({ type: 'damage', victim: 1, x: this.f1.x, y: this.f1.y });
                    this.f2.weapon = null; damageDealt = true;
                }
            }

            if (!damageDealt) {
                this.audio.sfxBounce();
                const mx = (this.f1.x + this.f2.x) / 2; const my = (this.f1.y + this.f2.y) / 2;
                this.spawnImpactParticles(mx, my, '#fff', 0.3); // Subtle bounce (reduced glare)
            }
        }

        // 2. SWORD DAMAGE (Line Segment Collision)
        // Check if ANY part of the blade hits opponent
        // SHUFFLE ORDER: Randomize check order to prevent P1 advantage in simultaneous hits
        const fightersToCheck = (this.rng() < 0.5) ? [this.f1, this.f2] : [this.f2, this.f1];

        fightersToCheck.forEach((attacker) => {
            const victim = (attacker === this.f1) ? this.f2 : this.f1;
            if (victim.invincible > 0 || (attacker.weapon !== 'katana' && attacker.weapon !== 'lightsaber')) return;

            // Geometry
            const angle = attacker.weaponAngle;
            const orbitR = attacker.radius - 20;
            // FIX: Visual scale is 1.6, so physical length must match (140 * 1.6 = 224).
            // User requested better hit detection at the tip, so we extend it slightly for "phantom range" forgiveness.
            const bladeLen = 240;

            // Start of Blade (near handle)
            const sx = attacker.x + Math.cos(angle) * orbitR;
            const sy = attacker.y + Math.sin(angle) * orbitR;

            // End of Blade (Tip)
            const ex = attacker.x + Math.cos(angle) * (orbitR + bladeLen);
            const ey = attacker.y + Math.sin(angle) * (orbitR + bladeLen);

            // Line Segment to Circle Collision Check
            const vx = ex - sx; const vy = ey - sy; // Line Vector
            const wx = victim.x - sx; const wy = victim.y - sy; // Vector to Circle

            const lenSq = vx * vx + vy * vy;
            // Projection
            const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq));

            // Closest point
            const cx = sx + t * vx;
            const cy = sy + t * vy;

            // Distance check (Hit Tolerance)
            // Lightsaber is thicker, give it more generous hitbox. Katana also buffed for consistency.
            const hitTolerance = (attacker.weapon === 'lightsaber') ? 40 : 25;
            const totalR = victim.radius + hitTolerance;
            const dx = victim.x - cx;
            const dy = victim.y - cy;

            if (dx * dx + dy * dy < totalR * totalR) {
                victim.takeDamage();
                if (victim.life <= 0) this.killFighter(victim, attacker);
                else this.triggerHit(victim.x, victim.y, victim.baseColor);
                this.currentFrameEvents.push({ type: 'damage', victim: victim.id, x: victim.x, y: victim.y });

                attacker.weapon = null; // Break sword on hit
            }
        });

        for (let i = this.items.length - 1; i >= 0; i--) {
            let item = this.items[i];
            item.update();
            const r = ITEM_RADIUS + FIGHTER_RADIUS;
            const dx1 = this.f1.x - item.x; const dy1 = this.f1.y - item.y;
            const dx2 = this.f2.x - item.x; const dy2 = this.f2.y - item.y;

            if (dx1 * dx1 + dy1 * dy1 < r * r) {
                this.pickup(this.f1, this.f2, item); this.items.splice(i, 1);
            } else if (dx2 * dx2 + dy2 * dy2 < r * r) {
                this.pickup(this.f2, this.f1, item); this.items.splice(i, 1);
            }
        }

        // OPTIMIZATION: Dynamic Load Balancing
        // Prevents FPS drops by clearing effects faster when screen is busy
        if (!this.particlePool) this.particlePool = [];
        const pCount = this.particles.length;
        const overload = pCount > 60; // Soft Limit: trigger faster decay

        if (pCount > 100) {
            // Hard Limit: Emergency Clean (Keep max 100)
            const removed = this.particles.splice(0, pCount - 100);
            for (let i = 0; i < removed.length; i++) this.particlePool.push(removed[i]);
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update();

            // If crowded, particles die 3x faster to free up resources
            if (overload) p.life -= 2;

            // RACE MODE OPTIMIZATION: Particles fade faster to reduce draw calls
            if (GAME_MODE === 'race') p.life -= 1;

            if (p.life <= 0) {
                this.particlePool.push(p);
                // O(1) Swapping removal
                this.particles[i] = this.particles[this.particles.length - 1];
                this.particles.pop();
            }
        }

        // 5. RACE RUBBER BANDING (Off-Screen Teleportation Catch-up)
        if (GAME_MODE === 'race') {
            const leader = this.f1.y > this.f2.y ? this.f1 : this.f2;
            const trailer = this.f1.y > this.f2.y ? this.f2 : this.f1;
            const distY = leader.y - trailer.y;

            // Eer top 2500 piksel geride kalrsa (kameradan tamamen koptuu an)
            if (distY > 2500) {
                // Liderin 800 piksel arkasna (kamerann hemen st boluuna) gizlice nla
                trailer.y = leader.y - 800;

                // X koordinatn ekrann ortalarna doru gvenli bir yere koy ki duvara skmasn
                trailer.x = (CANVAS_WIDTH / 2) + (Math.random() * 100 - 50);

                // Lidenden biraz daha hzl aa d ivmesi ver ki o ivmeyle kadraja szlsn
                trailer.vy = Math.max(leader.vy, 10) + 5;
                trailer.vx = (Math.random() * 4) - 2; // hafif sa-sol
            }
        }
    }

    // BattleSimulation helper for rich impacts
    spawnImpactParticles(x, y, color, intensity = 1, isKill = false) {
        if (!this.particlePool) this.particlePool = [];

        const spawn = (x, y, c, spd, l, t) => {
            if (this.particlePool.length > 0) {
                const p = this.particlePool.pop();
                p.init(x, y, c, spd, l, t);
                this.particles.push(p);
            } else {
                this.particles.push(new Particle(x, y, c, spd, l, t));
            }
        };

        const multiplier = PERFORMANCE_MODE ? 1 : 2; // Extra chaos on desktop
        const baseIntensity = PERFORMANCE_MODE && intensity > 1 ? 1 : intensity;
        const count = Math.floor(10 * baseIntensity * multiplier);

        for (let i = 0; i < count; i++) {
            // Core sparks
            spawn(x, y, color, 5 + Math.random() * 10, 30 + Math.random() * 20, 'spark');
            // Fast lines
            if (!isKill && Math.random() < 0.5) {
                spawn(x, y, '#fff', 15 + Math.random() * 20, 15, 'line');
            }
        }

        // Heavy impacts (Goals, Explosions, High-speed hits)
        if (intensity > 1.2) {
            spawn(x, y, color, 0, 45, 'ring'); // Epic neon ring expansion
            spawn(x, y, '#fff', 0, 30, 'shockwave');

            // Shattered glass spikes
            if (!isKill) {
                const shatterCount = Math.floor(6 * baseIntensity * multiplier);
                for (let i = 0; i < shatterCount; i++) {
                    spawn(x, y, '#ffffff', 8 + Math.random() * 12, 25 + Math.random() * 10, 'shatter');
                    spawn(x, y, color, 5 + Math.random() * 10, 30 + Math.random() * 15, 'shatter');
                }
            }
        } else if (intensity > 0.5) {
            // Normal hits get slight shockwave
            spawn(x, y, color, 0, 35, 'shockwave');
        }
    }

    killFighter(victim, killer) {
        this.deadFighter = victim;
        this.winnerId = killer.id;
        this.shake = 0;
        this.audio.sfxExplode();
        this.winnerText = killer.name.toUpperCase() + " WINS";
        this.currentFrameEvents.push({ type: 'kill', victim: victim.id, x: victim.x, y: victim.y });

        if (this.config.mode === 'classic' || this.config.mode === 'pixel') {
            // Modern Bubble Pop Effect
            if (!this.particlePool) this.particlePool = [];
            const bubbleCount = PERFORMANCE_MODE ? 15 : 30;
            for (let i = 0; i < bubbleCount; i++) {
                let r = this.particlePool.length > 0 ? this.particlePool.pop() : new Particle();
                // Randomly mix victim color and white for bubbles
                const col = Math.random() > 0.3 ? victim.baseColor : '#ffffff';
                r.init(victim.x, victim.y, col, 0, 30 + Math.random() * 20, 'bubble');
                this.particles.push(r);
            }
        } else {
            // Massive epic death explosion (Optimized for Mobile)
            this.spawnImpactParticles(victim.x, victim.y, victim.baseColor, 5.0, true);
            this.spawnImpactParticles(victim.x, victim.y, '#fff', 3.0, true);

            // Huge Expanding Energy Ring
            if (!this.particlePool) this.particlePool = [];
            let r = this.particlePool.length > 0 ? this.particlePool.pop() : new Particle();
            r.init(victim.x, victim.y, victim.baseColor, 0, 60, 'ring'); // Long life ring
            this.particles.push(r);

            let r2 = this.particlePool.length > 0 ? this.particlePool.pop() : new Particle();
            r2.init(victim.x, victim.y, '#ffffff', 0, 45, 'ring');
            this.particles.push(r2);
        }
    }

    triggerHit(x, y, color) {
        this.audio.sfxHit();
        this.shake = 25;
        this.spawnImpactParticles(x, y, color, 2.0); // Heavy impact
    }

    stopRecordingWithDelay() {
        if (this.recordingStopTriggered) return;
        this.recordingStopTriggered = true;
        setTimeout(() => {
            if (typeof stopRecording === 'function') stopRecording();
        }, 2000);
    }

    pickup(p, other, item) {
        if (item.type === 'heart') {
            this.audio.sfxCollectHeart();
            p.heal();
            this.spawnImpactParticles(p.x, p.y, '#0f0', 1.5);
        } else if (item.type === 'bomb') {
            if (this.config.mode === 'conquest') {
                // DON'T explode yet. Let the ball hold the bomb!
                this.audio.sfxCollectWeapon && this.audio.sfxCollectWeapon('bomb');
                p.hasBomb = true;
            } else {
                this.audio.sfxExplode();
                this.shake = 30;
                // Bomb VFX for other modes (though classic usually doesn't have bombs, just in case)
                this.spawnImpactParticles(item.x, item.y, p.baseColor, 3.0);
                this.particles.push(new Particle(item.x, item.y, '#fff', 0, 60, 'shockwave'));
            }
        } else {
            this.audio.sfxCollectWeapon(item.type);
            p.weapon = item.type; other.weapon = null;
            this.spawnImpactParticles(p.x, p.y, '#f00', 1.5);
        }
    }


    updatePixelPhysics(f) {
        // Disabled: Use standard square/circle bounds natively to prevent invisible wall bugs.
        return false;
    }

    updateConquestPhysics(f) {
        // Improved Physics Engine 2.0 (Closest Point Collision)
        // Solves "corner clipping" by finding the closest point on the AABB rect
        const totalVX = f.vx;
        const totalVY = f.vy;
        f.x -= totalVX;
        f.y -= totalVY;

        const speed = Math.hypot(totalVX, totalVY);
        // Safety: Limit steps to 50 max to prevent infinite loops if speed is invalid
        const steps = Math.min(50, Math.max(1, Math.ceil(speed / 4)));
        const stepVX = totalVX / steps;
        const stepVY = totalVY / steps;

        let totalBounced = false;

        for (let s = 0; s < steps; s++) {
            f.x += stepVX;
            f.y += stepVY;

            let stepBounced = false;
            const r = f.radius;

            // 1. Screen Boundaries
            if (f.x - r < 0) { f.x = r; f.vx = Math.abs(f.vx); stepBounced = true; this.audio.sfxBounce(Math.abs(f.vx)); }
            else if (f.x + r > CANVAS_WIDTH) { f.x = CANVAS_WIDTH - r; f.vx = -Math.abs(f.vx); stepBounced = true; this.audio.sfxBounce(Math.abs(f.vx)); }
            if (f.y - r < 0) { f.y = r; f.vy = Math.abs(f.vy); stepBounced = true; this.audio.sfxBounce(Math.abs(f.vy)); }
            else if (f.y + r > CANVAS_HEIGHT) { f.y = CANVAS_HEIGHT - r; f.vy = -Math.abs(f.vy); stepBounced = true; this.audio.sfxBounce(Math.abs(f.vy)); }

            // 1.5 Circular Obstacles
            const barriers = [
                { x: ARENA_CENTER_X, y: ARENA_CENTER_Y - 400, r: 60 },
                { x: ARENA_CENTER_X, y: ARENA_CENTER_Y + 400, r: 60 }
            ];
            for (let b of barriers) {
                const dx = f.x - b.x;
                const dy = f.y - b.y;
                // OPTIMIZATION: Check Squared Distance first (Avoid Sqrt)
                const distSq = dx * dx + dy * dy;
                const minDist = b.r + f.radius;
                const minDistSq = minDist * minDist;

                if (distSq < minDistSq) {
                    const dist = Math.sqrt(distSq); // Only calc sqrt if collision true
                    const nx = dx / dist;
                    const ny = dy / dist;
                    const push = minDist - dist;
                    f.x += nx * push;
                    f.y += ny * push;

                    const dot = f.vx * nx + f.vy * ny;
                    f.vx -= 2 * dot * nx;
                    f.vy -= 2 * dot * ny;
                    stepBounced = true;
                    this.audio.sfxMetalBounce(speed);
                }
            }

            // 2. Grid Interaction (AABB Closest Point)
            const gridOffsetY = (CANVAS_HEIGHT - (CONQUEST_ROWS * TILE_SIZE)) / 2;
            const centerCol = Math.floor(f.x / TILE_SIZE);
            const centerRow = Math.floor((f.y - gridOffsetY) / TILE_SIZE);

            for (let rOff = -1; rOff <= 1; rOff++) {
                for (let cOff = -1; cOff <= 1; cOff++) {
                    const row = centerRow + rOff;
                    const col = centerCol + cOff;

                    if (row >= 0 && row < CONQUEST_ROWS && col >= 0 && col < CONQUEST_COLS) {
                        const cellOwner = this.grid[row][col];
                        const myId = (f.id === 1 ? 0 : 1);

                        // If cell is owned by OPPONENT, it is solid
                        if (cellOwner !== myId) {
                            const tileX = col * TILE_SIZE;
                            const tileY = row * TILE_SIZE + gridOffsetY;

                            // CLOSEST POINT ALGORITHM
                            const closestX = Math.max(tileX, Math.min(f.x, tileX + TILE_SIZE));
                            const closestY = Math.max(tileY, Math.min(f.y, tileY + TILE_SIZE));

                            const dx = f.x - closestX;
                            const dy = f.y - closestY;
                            const distanceSquared = dx * dx + dy * dy;

                            // Check collision
                            if (distanceSquared < (r * r)) {
                                if (f.hasBomb) {
                                    // HUGE EXPLOSION! Claim massive territory!
                                    f.hasBomb = false;
                                    this.audio.sfxExplode && this.audio.sfxExplode();
                                    this.shake = 35;
                                    this.spawnImpactParticles(f.x, f.y, f.baseColor, 4.0);
                                    this.particles.push(new Particle(f.x, f.y, '#fff', 0, 100, 'shockwave'));

                                    const blastRadius = 600;
                                    const blastRadiusSq = blastRadius * blastRadius;

                                    // OPTIMIZATION: Bounding Box for Explosion (prevents checking entire map)
                                    const minC = Math.max(0, Math.floor((f.x - blastRadius) / TILE_SIZE));
                                    const maxC = Math.min(CONQUEST_COLS - 1, Math.ceil((f.x + blastRadius) / TILE_SIZE));
                                    const minR = Math.max(0, Math.floor((f.y - blastRadius - gridOffsetY) / TILE_SIZE));
                                    const maxR = Math.min(CONQUEST_ROWS - 1, Math.ceil((f.y + blastRadius - gridOffsetY) / TILE_SIZE));

                                    for (let br = minR; br <= maxR; br++) {
                                        for (let bc = minC; bc <= maxC; bc++) {
                                            const btx = bc * TILE_SIZE + TILE_SIZE / 2;
                                            const bty = br * TILE_SIZE + TILE_SIZE / 2 + gridOffsetY;
                                            const bdx = btx - f.x;
                                            const bdy = bty - f.y;
                                            if (bdx * bdx + bdy * bdy < blastRadiusSq) {
                                                this.grid[br][bc] = myId;
                                            }
                                        }
                                    }
                                } else {
                                    // Claim the tile! (Normal logic)
                                    this.grid[row][col] = myId;
                                }

                                // Resolve Collision
                                // Nudge out along the normal vector formed by closest point -> circle center
                                let distance = Math.sqrt(distanceSquared);
                                // Edge case: Center exact (distance = 0)
                                let nx, ny;
                                if (distance < 0.1) {
                                    distance = 0.1;
                                    nx = 1; ny = 0; // Arbitrary push direction
                                } else {
                                    nx = dx / distance;
                                    ny = dy / distance;
                                }

                                const overlap = r - distance;
                                f.x += nx * overlap;
                                f.y += ny * overlap;

                                // Bounce
                                const dot = f.vx * nx + f.vy * ny;
                                f.vx -= 2 * dot * nx;
                                f.vy -= 2 * dot * ny;

                                // Add slight chaos/jitter to prevent glueing
                                f.vx += (Math.random() - 0.5) * 0.5;
                                f.vy += (Math.random() - 0.5) * 0.5;

                                // Play sound (Now handled by SoundManager throttle for better response)
                                this.audio.sfxHit();
                                if (this.particles.length < 60) {
                                    this.particles.push(new Particle(closestX, closestY, f.baseColor, 5, 20));
                                }

                                stepBounced = true;
                                totalBounced = true;
                            }
                        }
                    }
                }
            }
            if (stepBounced) {
                // Don't break immediately, allow multi-collision resolving for corners
                // But usually break is safer for stability
                break;
            }
        }
        return totalBounced;
    }

    updateRacePhysics(f) {
        // 1. Basic Movement & Limits (Physics Step)
        f.vy += 0.28 * this.gameSpeed; // Gravity scaled by game speed
        f.vx *= 0.98; // Friction X
        f.vy *= 0.99; // Drag Y

        const MAX_SPEED = 18;
        // Fast approximation for speed limit (Avoid sqrt if possible)
        const speedSq = f.vx * f.vx + f.vy * f.vy;
        if (speedSq > MAX_SPEED * MAX_SPEED) {
            const scale = MAX_SPEED / Math.sqrt(speedSq);
            f.vx *= scale;
            f.vy *= scale;
        }

        f.x += f.vx;
        f.y += f.vy;

        const r = f.radius;

        // 2. Optimized Obstacle Collision (Single Pass for Mobile)
        // No localObs array allocation. Iterate only relevant range.

        let frameHit = false;

        // Optimization: Binary Search or Grid look up is overkill for <1000 items,
        // but linear scan with early exit is perfectly fine here since they are sorted by Y.
        // We scan a window of +/- 600px around the player.

        const scanRange = 1000; // Increased range to prevent object popping
        const pY = f.y;

        // Find Start Index Optimization (Optional but good)
        // Since obstacles are sorted by Y, we can just scan the array.
        // For 500 items, iteration is fast.

        for (let i = 0; i < this.raceObstacles.length; i++) {
            const obs = this.raceObstacles[i];

            // Y-Sorting Check: Stop if too far ahead
            if (obs.y > pY + scanRange) break;
            // Skip if too far behind
            if (obs.y < pY - scanRange) continue;

            // Collision Check
            let hit = false;
            let nx = 0, ny = 0, dist = 0, pen = 0;

            if (obs.type === 'circle' || obs.type === 'pulsing_circle') {
                const dy = pY - obs.y;
                const dx = f.x - obs.x;
                // Quick Box Check
                if (Math.abs(dx) > r + obs.r || Math.abs(dy) > r + obs.r) continue;

                const distSq = dx * dx + dy * dy;
                const radSum = r + obs.r;

                if (distSq < radSum * radSum) {
                    dist = Math.sqrt(distSq) || 0.001;
                    nx = dx / dist; ny = dy / dist;
                    pen = radSum - dist;
                    hit = true;
                }
            } else if (obs.type === 'bar' || obs.type === 'windmill') {
                // Simplified Line Segment Collision (Treat as Capsule)
                // Only do full check if within bounding circle
                const halfLen = obs.len / 2;
                const boundingR = halfLen + r;

                if (Math.abs(f.x - obs.x) > boundingR || Math.abs(pY - obs.y) > boundingR) continue;

                const arms = (obs.type === 'windmill') ? 2 : 1;
                for (let arm = 0; arm < arms; arm++) {
                    const angle = obs.angle + (arm * Math.PI / 2);
                    const cA = Math.cos(angle);
                    const sA = Math.sin(angle);

                    // Segment Start/End
                    const x1 = obs.x - cA * halfLen;
                    const y1 = obs.y - sA * halfLen;
                    const x2 = obs.x + cA * halfLen;
                    const y2 = obs.y + sA * halfLen;

                    // Point Line Distance
                    const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2 || 0.001;
                    let t = ((f.x - x1) * (x2 - x1) + (pY - y1) * (y2 - y1)) / l2;
                    t = Math.max(0, Math.min(1, t));

                    const cx = x1 + t * (x2 - x1);
                    const cy = y1 + t * (y2 - y1);

                    const dx = f.x - cx;
                    const dy = pY - cy;
                    const d2 = dx * dx + dy * dy;

                    if (d2 < r * r) {
                        dist = Math.sqrt(d2) || 0.001;
                        nx = dx / dist; ny = dy / dist;
                        pen = r - dist;
                        hit = true;

                        // Rotational Impulse
                        const rx = cx - obs.x;
                        const ry = cy - obs.y;
                        const vpx = -obs.rotSpeed * ry; // Tangential Velocity X
                        const vpy = obs.rotSpeed * rx;  // Tangential Velocity Y

                        f.vx += vpx * 0.5; // Transfer rotation momentum
                        f.vy += vpy * 0.5;
                        break; // Only collide with one arm per frame
                    }
                }
            } else if (obs.type === 'moving_block') {
                const halfW = obs.w / 2;
                const halfH = obs.h / 2;
                if (Math.abs(f.x - obs.x) > halfW + r || Math.abs(pY - obs.y) > halfH + r) continue;

                const closestX = Math.max(obs.x - halfW, Math.min(f.x, obs.x + halfW));
                const closestY = Math.max(obs.y - halfH, Math.min(pY, obs.y + halfH));
                const dx = f.x - closestX;
                const dy = pY - closestY;
                const d2 = dx * dx + dy * dy;

                if (d2 < r * r) {
                    dist = Math.sqrt(d2) || 0.001;
                    nx = dx / dist; ny = dy / dist;
                    pen = r - dist;
                    hit = true;
                    // Transfer block velocity
                    f.vx += (obs.vx || 0) * 0.2;
                }
            }

            // Resolve Collision
            if (hit) {
                // Correct Position
                f.x += nx * pen;
                f.y += ny * pen;

                // Bounce Response (Simple reflection)
                const dot = f.vx * nx + f.vy * ny;
                if (dot < 0) {
                    // Elasticity 0.5 for Race Mode (Less bouncy, more controlled)
                    const e = 1.6;
                    f.vx -= e * dot * nx;
                    f.vy -= e * dot * ny;

                    // Friction
                    const tx = -ny; const ty = nx;
                    const tDot = f.vx * tx + f.vy * ty;
                    f.vx -= tDot * tx * 0.1;
                    f.vy -= tDot * ty * 0.1;

                    // AUDIO FIX: Only play bounce sound if moving fast enough (Not stuck)
                    const leadY = Math.max(this.f1.y, this.f2.y);
                    // Allow sound if this ball is the leader OR within 50px of leader
                    if ((Math.abs(f.vy) > 1 || Math.abs(f.vx) > 1) && f.y >= leadY - 50) this.audio.sfxMetalBounce();
                }
                frameHit = true;
            }
        }

        // 3. Wall Constraints
        const lw = 0, rw = CANVAS_WIDTH;
        if (f.x - r < lw) {
            f.x = lw + r; frameHit = true;
            f.vx = Math.abs(f.vx) * 0.8 + 2;
            const leadY = Math.max(this.f1.y, this.f2.y);
            if (Math.abs(f.vx) > 3 && f.y >= leadY - 50) this.audio.sfxBounce();
        } else if (f.x + r > rw) {
            f.x = rw - r; frameHit = true;
            f.vx = -Math.abs(f.vx) * 0.8 - 2;
            const leadY = Math.max(this.f1.y, this.f2.y);
            if (Math.abs(f.vx) > 3 && f.y >= leadY - 50) this.audio.sfxBounce();
        }

        // 4. Anti-Stuck Logic (Simplified)
        if (frameHit) {
            const vSq = f.vx * f.vx + f.vy * f.vy;
            if (vSq < 1.0) {
                f.stuckTimer = (f.stuckTimer || 0) + 1;
                if (f.stuckTimer > 20) {
                    // Nudge towards center
                    const dir = (f.x < CANVAS_WIDTH / 2) ? 1 : -1;
                    f.vx += dir * 2;
                    f.vy -= 2; // Pop up
                    f.stuckTimer = 0;
                }
            } else {
                f.stuckTimer = 0;
            }
        } else {
            f.stuckTimer = 0;
        }
    }
}

// ------------------------------------------------------------------
// PAGE SPECIFIC INITIALIZATION
// ------------------------------------------------------------------

// ------------------------------------------------------------------
// PAGE SPECIFIC INITIALIZATION - PIXIJS OPTIMIZED RENDERER
// ------------------------------------------------------------------
if (document.getElementById('game-container')) {

    const gameDiv = document.getElementById('game-container');
    const loadingInd = document.getElementById('loading-indicator');

    // 1.1 UI & OVERLAY SETUP
    const btnBack = document.getElementById('btn-abort');
    if (btnBack) {
        btnBack.onclick = (e) => {
            e.preventDefault();
            window.navigateWithTransition('play.php');
        };
    }


    // 1.2 PIXIJS CORE ENGINE
    // app is now global
    try {
        if (typeof PIXI === 'undefined') throw new Error("PixiJS library missing");

        app = new PIXI.Application({
            width: CANVAS_WIDTH * RENDER_SCALE,
            height: CANVAS_HEIGHT * RENDER_SCALE,
            backgroundColor: 0x050505,
            antialias: !isMobile,
            resolution: 1,
            autoDensity: true,
            powerPreference: 'high-performance'
        });

        // Scale everything to stay in logical 1080x1920 units
        app.stage.scale.set(RENDER_SCALE);

        // Ensure canvas fills container visually
        app.view.style.width = "100%";
        app.view.style.height = "100%";

        gameDiv.appendChild(app.view);
        if (loadingInd) loadingInd.remove();
    } catch (err) {
        console.error("Renderer Init Error:", err);
        if (loadingInd) loadingInd.innerHTML = `<span style="color:red">INIT ERROR: ${err.message}</span>`;
    }

    // 1.3 TEXTURE CACHE SYSTEM (Avoids real-time Graphics.clear calls)
    const TextureCache = {
        saws: new Map(),
        hearts: null,
        bomb: null,
        fighters: new Map(),
        particles: new Map(),

        generate(renderer) {
            const g = new PIXI.Graphics();

            // Enhanced Saw Texture (Metallic High-Tech Look)
            g.clear();
            const teeth = 12;
            const outer = FIGHTER_RADIUS * 1.6;
            const inner = FIGHTER_RADIUS * 1.3;

            // Outer Blade Body
            g.lineStyle(2, 0x000000);
            g.beginFill(0xcccccc); // Metallic Silver
            for (let i = 0; i < teeth * 2; i++) {
                const a = (Math.PI * 2 * i) / (teeth * 2);
                const r = (i % 2 === 0) ? outer : inner;
                if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
                else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            g.closePath(); g.endFill();

            // Inner metallic ring
            g.lineStyle(1, 0x444444);
            g.beginFill(0xeeeeee);
            g.drawCircle(0, 0, inner * 0.9);
            g.endFill();

            // Center Hazard Hub
            g.lineStyle(0);
            g.beginFill(0xff2a2a); // Red center
            g.drawCircle(0, 0, inner * 0.3);
            g.endFill();

            // Glow for saw
            g.lineStyle(6, 0xff0000, 0.4);
            g.drawCircle(0, 0, outer + 4);

            this.saws.set('default', renderer.generateTexture(g));

            // Katana Texture (Realistic - Traditional Look)
            g.clear();
            g.lineStyle(1, 0x999999); g.beginFill(0xE0E0E0); // Steel
            g.moveTo(0, 30); g.quadraticCurveTo(12, -70, 0, -140); g.quadraticCurveTo(-4, -70, -6, 30); g.endFill();
            // Hamon
            g.lineStyle(1, 0xFFFFFF, 0.5); g.moveTo(-2, 28); g.quadraticCurveTo(8, -60, 0, -135);
            // Tsuba
            g.lineStyle(0); g.beginFill(0xD4AF37); g.drawRect(-16, 30, 32, 5); g.endFill();
            // Tsuka
            g.beginFill(0x111111); g.drawRect(-7, 35, 14, 40); g.endFill();
            // Diamond Pattern
            g.beginFill(0xEEEEEE);
            for (let i = 0; i < 3; i++) { g.drawCircle(0, 42 + (i * 10), 2); }
            g.endFill();
            // Kashira
            g.beginFill(0xD4AF37); g.drawRect(-7, 72, 14, 5); g.endFill();
            this.saws.set('katana', renderer.generateTexture(g));

            // Lightsaber Texture (Massive Glow)
            g.clear();
            // Glow (Very Wide)
            g.lineStyle(22, 0x00ff00, 0.4); g.moveTo(0, 30); g.lineTo(0, -130);
            // Core (Thick)
            g.lineStyle(10, 0xffffff, 0.9); g.moveTo(0, 30); g.lineTo(0, -128);
            // Handle
            g.lineStyle(0); g.beginFill(0x444444); g.drawRect(-7, 30, 14, 25);
            g.beginFill(0x000000); g.drawRect(-6, 40, 12, 5);
            this.saws.set('lightsaber', renderer.generateTexture(g));

            // Heart Texture (White base for correct tinting)
            g.clear();
            g.beginFill(0xffffff);
            const hs = ITEM_RADIUS;
            g.moveTo(0, hs * 0.3);
            g.bezierCurveTo(-hs, -hs * 0.5, -hs, -hs, 0, -hs * 0.6);
            g.bezierCurveTo(hs, -hs, hs, -hs * 0.5, 0, hs * 0.3);
            g.endFill();
            this.hearts = renderer.generateTexture(g);

            // Flag Texture for Race Mode
            g.clear();
            g.beginFill(0x000000); g.drawRect(0, 0, 4, 40); g.endFill(); // Pole
            g.beginFill(0xffffff); g.drawRect(4, 0, 24, 16); g.endFill(); // Flag
            g.lineStyle(1, 0x000000);
            g.moveTo(4, 8); g.lineTo(28, 8);
            g.moveTo(10, 0); g.lineTo(10, 16);
            g.moveTo(16, 0); g.lineTo(16, 16);
            g.moveTo(22, 0); g.lineTo(22, 16);
            this.flag = renderer.generateTexture(g);

            // Particle Textures
            ['#fff', COLOR_NEON_RED, COLOR_NEON_BLUE, '#ffaa00', '#0f0'].forEach(c => {
                g.clear(); g.beginFill(parseInt(c.replace('#', '0x')) || 0xffffff);
                g.drawCircle(0, 0, 8); g.endFill();
                this.particles.set(c, renderer.generateTexture(g));
            });

            // Shockwave Texture (Solid fade) - Base radius 50
            g.clear();
            g.beginFill(0xffffff, 0.4);
            g.drawCircle(0, 0, 50);
            g.endFill();
            this.particles.set('shockwave', renderer.generateTexture(g));

            // Ring Texture (Hollow glowing line) - Base radius 50
            g.clear();
            g.lineStyle(6, 0xffffff, 1);
            g.drawCircle(0, 0, 50);
            this.particles.set('ring', renderer.generateTexture(g));

            // Line Texture (Rectangle) - Base 40x4
            g.clear();
            g.beginFill(0xffffff);
            g.drawRect(0, -2, 40, 4);
            g.endFill();
            this.particles.set('line', renderer.generateTexture(g));

            // Shatter Texture (Triangle/Shard)
            g.clear();
            g.beginFill(0xffffff);
            g.moveTo(0, -10);
            g.lineTo(8, 10);
            g.lineTo(-8, 10);
            g.closePath();
            g.endFill();
            this.particles.set('shatter', renderer.generateTexture(g));

            // Bomb Texture (Brighter Neon)
            g.clear();
            g.lineStyle(3, 0x00ff00); // Neon Green Border
            g.beginFill(0x222222);
            g.drawCircle(0, 0, ITEM_RADIUS + 5);
            g.endFill();
            // Fuse/Wick
            g.lineStyle(4, 0xffaa00);
            g.moveTo(0, -ITEM_RADIUS);
            g.lineTo(12, -ITEM_RADIUS - 15);
            // Core skull/bomb icon
            g.lineStyle(0); g.beginFill(0xffaa00, 0.8);
            g.drawCircle(0, 0, 10);
            g.endFill();
            this.bomb = renderer.generateTexture(g);

            // OPTIMIZATION 2: Smooth Flat Sprite for Trails instead of heavy glowing
            g.clear();
            g.beginFill(0xffffff, 1);
            g.drawCircle(0, 0, 16); // Clean solid circle, no multiple layers of alpha
            g.endFill();
            this.trailSprite = renderer.generateTexture(g);

            // RACE MODE OBSTACLES CACHE
            // 1. Circle Obstacle
            g.clear();
            g.beginFill(0x333333); g.lineStyle(4, 0xffffff, 0.8);
            g.drawCircle(0, 0, 50); g.endFill();
            g.lineStyle(2, 0xffffff, 0.2); g.drawCircle(0, 0, 35);
            this.raceCircle = renderer.generateTexture(g);

            // 2. Bar / Windmill Base
            g.clear();
            g.beginFill(0x222222); g.lineStyle(6, 0xffffff, 0.9);
            g.drawRoundedRect(-250, -15, 500, 30, 15);
            g.endFill();
            g.lineStyle(2, 0xffffff, 0.3); g.moveTo(-230, 0); g.lineTo(230, 0);
            this.raceBar = renderer.generateTexture(g);

            // 3. Moving Block
            g.clear();
            g.beginFill(0x00b4ff, 0.2); g.lineStyle(4, 0x00eaff, 1);
            g.drawRoundedRect(-150, -20, 300, 40, 8); g.endFill();
            g.beginFill(0x00eaff); g.drawRect(-10, -15, 20, 30); g.endFill();
            this.raceBlock = renderer.generateTexture(g);

            // 4. Pulsing Circle (Base)
            g.clear();
            g.beginFill(0xff3300, 0.3); g.lineStyle(4, 0xff5500, 1);
            g.drawCircle(0, 0, 60); g.endFill();
            g.lineStyle(2, 0xffaa00, 0.5); g.drawCircle(0, 0, 36);
            this.racePulse = renderer.generateTexture(g);

            // 5. Track Segment (1080x1000)
            g.clear();
            // Borders
            g.lineStyle(12, 0xffffff, 0.9);
            g.moveTo(0, 0); g.lineTo(0, 1000);
            g.moveTo(CANVAS_WIDTH, 0); g.lineTo(CANVAS_WIDTH, 1000);
            // Dashed Line
            g.lineStyle(4, 0xffffff, 0.1);
            for (let y = 0; y < 1000; y += 200) {
                g.moveTo(CANVAS_WIDTH / 2, y); g.lineTo(CANVAS_WIDTH / 2, y + 100);
            }
            this.raceTrack = renderer.generateTexture(g);
        }
    };

    // 1.4 PIXI RENDERER BRIDGE
    class PixiBridge {
        constructor(app, sim) {
            this.app = app;
            this.sim = sim;
            this.bgContainer = new PIXI.Container();
            this.bgContainer.cacheAsBitmap = true;
            this.app.stage.addChild(this.bgContainer);
            this.worldContainer = new PIXI.Container();
            this.app.stage.addChild(this.worldContainer);
            this.uiContainer = new PIXI.Container();
            this.app.stage.addChild(this.uiContainer);

            this.layers = {
                arena: new PIXI.Container(),
                trails: new PIXI.Container(), // Changed from Graphics to Container for sprite pooling
                items: new PIXI.Container(),
                fighters: new PIXI.Container(),
                particles: new PIXI.Container(),
                ui: this.uiContainer
            };

            this.worldContainer.addChild(this.layers.arena);
            this.worldContainer.addChild(this.layers.trails);
            this.worldContainer.addChild(this.layers.items);
            this.worldContainer.addChild(this.layers.fighters);
            this.worldContainer.addChild(this.layers.particles);

            this.fighterSprites = new Map();
            this.itemSprites = new Map();
            this.itemPool = [];
            this.activeItemSprites = [];
            this.particlePool = [];
            this.activeParticles = [];
            this.raceObsSprites = [];

            // OPTIMIZATION: Trail Pooling
            this.trailPool = [];
            this.activeTrailSpritesFactor1 = [];
            this.activeTrailSpritesFactor2 = [];

            this.initArena();
            if (GAME_MODE === 'football') {
                this.layers.arena.position.set(ARENA_CENTER_X, ARENA_CENTER_Y);
                this.layers.arena.pivot.set(ARENA_CENTER_X, ARENA_CENTER_Y);
            }

            // OPTIMIZATION: Cache static arena (DISABLED for CONQUEST and FOOTBALL to allow dynamic rendering)
            if (GAME_MODE !== 'race' && GAME_MODE !== 'conquest' && GAME_MODE !== 'football') {
                this.layers.arena.cacheAsBitmap = true;
            }

            this.initHUD();
        }

        initArena() {
            const g = new PIXI.Graphics();
            if (GAME_MODE === 'race') {
                // STATIC BACKGROUND & BRANDING (Behind the scrolling track)
                const bg = new PIXI.Graphics();
                bg.beginFill(0x111111);
                bg.drawRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
                bg.endFill();
                this.bgContainer.addChild(bg);

                const brandStyle = { fontFamily: 'Inter', fontWeight: '900', fill: 0xffffff, align: 'center' };
                const t0 = new PIXI.Text('MADE WITH', { ...brandStyle, fontSize: 44, letterSpacing: 12 });
                const t1 = new PIXI.Text('BALL WAR', { ...brandStyle, fontSize: 140, letterSpacing: 2 });
                const t2 = new PIXI.Text('ARENA', { ...brandStyle, fontSize: 110, letterSpacing: 8 });
                const t3 = new PIXI.Text('GET IT ON GOOGLE PLAY', { ...brandStyle, fontSize: 36, letterSpacing: 4, fill: 0x3DDC84 }); // Android Green

                t0.anchor.set(0.5); t1.anchor.set(0.5); t2.anchor.set(0.5); t3.anchor.set(0.5);
                t0.position.set(ARENA_CENTER_X, ARENA_CENTER_Y - 180);
                t1.position.set(ARENA_CENTER_X, ARENA_CENTER_Y - 95);
                t2.position.set(ARENA_CENTER_X, ARENA_CENTER_Y + 15);
                t3.position.set(ARENA_CENTER_X + 25, ARENA_CENTER_Y + 120);

                // Google Play Icon (Simple Triangle)
                const icon = new PIXI.Graphics();
                icon.beginFill(0x3DDC84);
                icon.moveTo(0, 0); icon.lineTo(28, 16); icon.lineTo(0, 32); icon.endFill();
                icon.position.set(t3.x - (t3.width / 2) - 45, t3.y - 16);

                // Increased visibility for branding
                t0.alpha = 0.6;
                t1.alpha = t2.alpha = 0.5; // Increased from 0.4
                t3.alpha = icon.alpha = 0.5; // Increased from 0.2
                this.bgContainer.addChild(t0, t1, t2, t3, icon);

                const finishY = 30000;

                // OPTIMIZED TRACK: Use viewport-sized TilingSprite parented to static BG container
                this.trackSprite = new PIXI.TilingSprite(TextureCache.raceTrack, CANVAS_WIDTH, CANVAS_HEIGHT);
                this.bgContainer.addChild(this.trackSprite);
                this.bgContainer.cacheAsBitmap = false; // Disable cache to allow scrolling

                // Finish Line (Moves with arena)
                const fg = new PIXI.Graphics();
                fg.lineStyle(0);
                const boxW = CANVAS_WIDTH / 20;
                for (let i = 0; i < 20; i++) {
                    fg.beginFill(i % 2 === 0 ? 0xffffff : 0x000000);
                    fg.drawRect(i * boxW, finishY, boxW, 50);
                    fg.beginFill(i % 2 !== 0 ? 0xffffff : 0x000000);
                    fg.drawRect(i * boxW, finishY + 50, boxW, 50);
                    fg.endFill();
                }
                this.layers.arena.addChild(fg);

                this.sim.raceObstacles.forEach(obs => {
                    let sprite;
                    if (obs.type === 'circle') {
                        sprite = new PIXI.Sprite(TextureCache.raceCircle);
                        sprite.anchor.set(0.5);
                        sprite.scale.set(obs.r / 50); // Scale relative to 50px base
                    } else if (obs.type === 'bar' || obs.type === 'windmill') {
                        sprite = new PIXI.Sprite(TextureCache.raceBar);
                        sprite.anchor.set(0.5);
                        sprite.scale.set(obs.len / 500, 1.0);
                        if (obs.type === 'windmill') {
                            const s2 = new PIXI.Sprite(TextureCache.raceBar);
                            s2.anchor.set(0.5); s2.rotation = Math.PI / 2;
                            s2.scale.set(obs.len / 500, 1.0);
                            const container = new PIXI.Container();
                            container.addChild(sprite, s2);
                            sprite = container;
                        }
                    } else if (obs.type === 'moving_block') {
                        sprite = new PIXI.Sprite(TextureCache.raceBlock);
                        sprite.anchor.set(0.5);
                        sprite.scale.set(obs.w / 300, obs.h / 40);
                    } else if (obs.type === 'pulsing_circle') {
                        sprite = new PIXI.Sprite(TextureCache.racePulse);
                        sprite.anchor.set(0.5);
                        sprite.scale.set(obs.baseR / 60);
                    } else {
                        sprite = new PIXI.Graphics(); // Fallback
                    }
                    sprite.position.set(obs.x, obs.y);
                    if (obs.angle) sprite.rotation = obs.angle;
                    this.layers.arena.addChild(sprite);
                    this.raceObsSprites.push({ sprite, data: obs });
                });
                return;
            }

            // 1. FLOOR (Background)
            // Premium deep blue-black base
            g.beginFill(0x050510);
            g.drawRect(-CANVAS_WIDTH * 2, -CANVAS_HEIGHT * 2, CANVAS_WIDTH * 4, CANVAS_HEIGHT * 4);
            g.endFill();

            // Nebula/Stars Parallax Layer
            this.bgStars = new PIXI.Graphics();
            this.bgStars.beginFill(0xffffff, 0.4);
            for (let i = 0; i < 300; i++) {
                const sx = (Math.random() - 0.5) * CANVAS_WIDTH * 3;
                const sy = (Math.random() - 0.5) * CANVAS_HEIGHT * 3;
                const size = Math.random() * 2.5 + 0.5;
                this.bgStars.drawCircle(sx, sy, size);
            }
            this.bgStars.endFill();

            // Nebula glow spots
            this.bgStars.beginFill(parseInt(COLOR_NEON_BLUE.replace('#', '0x')), 0.03);
            this.bgStars.drawCircle(-400, -500, 600);
            this.bgStars.drawCircle(800, 400, 400);
            this.bgStars.endFill();
            this.bgStars.beginFill(parseInt(COLOR_NEON_RED.replace('#', '0x')), 0.03);
            this.bgStars.drawCircle(600, -300, 700);
            this.bgStars.drawCircle(-500, 800, 500);
            this.bgStars.endFill();

            // Generate texture for performance
            const starsSprite = new PIXI.Sprite(this.app.renderer.generateTexture(this.bgStars));
            starsSprite.anchor.set(0.5);
            // We'll move this loosely with the camera later
            this.parallaxLayer = starsSprite;
            this.layers.arena.addChild(this.parallaxLayer);

            // Now draw the actual arena grid/bounds on top of the black+stars
            // No need to fill the arena with solid color if we want stars to show, 
            // but we can add a very faint tint specific to the arena area.

            if (GAME_ARENA_SHAPE === 'square' || GAME_MODE === 'conquest') {
                g.beginFill(0x0a0a15, 0.6); // Slightly lighter inside arena
                g.drawRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
                g.endFill();
            } else {
                g.beginFill(0x0a0a15, 0.6);
                g.drawCircle(0, 0, ARENA_RADIUS);
                g.endFill();
            }

            // 2. MODE SPECIFIC DRAWING
            if (GAME_MODE === 'conquest') {
                g.lineStyle(20, 0x444444);
                g.drawRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

                // Helper for Pylons
                const drawPylon = (x, y, color) => {
                    g.lineStyle(6, color, 0.6);
                    g.beginFill(0x111111);
                    g.drawCircle(x, y, 60);
                    g.endFill();
                    g.lineStyle(2, 0xffffff, 0.3);
                    g.drawCircle(x, y, 45);
                    g.lineStyle(0);
                    g.beginFill(color, 0.8);
                    g.drawCircle(x, y, 15);
                    g.endFill();
                    g.beginFill(0xffffff);
                    g.drawCircle(x, y, 6);
                    g.endFill();
                };
                drawPylon(CANVAS_WIDTH / 2, (CANVAS_HEIGHT / 2) - 400, parseInt(COLOR_NEON_BLUE.replace('#', '0x')));
                drawPylon(CANVAS_WIDTH / 2, (CANVAS_HEIGHT / 2) + 400, parseInt(COLOR_NEON_RED.replace('#', '0x')));
            } else {

                // CLASSIC / FOOTBALL / OTHERS
                g.lineStyle(2, 0x222222, 0.3);
                const step = 100;

                if (GAME_ARENA_SHAPE === 'square') {
                    for (let x = -ARENA_RADIUS; x <= ARENA_RADIUS; x += step) { g.moveTo(x, -ARENA_RADIUS); g.lineTo(x, ARENA_RADIUS); }
                    for (let y = -ARENA_RADIUS; y <= ARENA_RADIUS; y += step) { g.moveTo(-ARENA_RADIUS, y); g.lineTo(ARENA_RADIUS, y); }
                } else {
                    for (let x = -ARENA_RADIUS; x <= ARENA_RADIUS; x += step) {
                        const h = Math.sqrt(Math.max(0, ARENA_RADIUS * ARENA_RADIUS - x * x));
                        g.moveTo(x, -h); g.lineTo(x, h);
                    }
                    for (let y = -ARENA_RADIUS; y <= ARENA_RADIUS; y += step) {
                        const w = Math.sqrt(Math.max(0, ARENA_RADIUS * ARENA_RADIUS - y * y));
                        g.moveTo(-w, y); g.lineTo(w, y);
                    }
                }

                // Border
                g.lineStyle(12, 0x00b4ff, 0.8);
                if (GAME_ARENA_SHAPE === 'square') {
                    g.drawRect(-ARENA_RADIUS, -ARENA_RADIUS, ARENA_RADIUS * 2, ARENA_RADIUS * 2);
                } else {
                    if (GAME_MODE === 'football') {
                        // Arc logic (Safety clamp to prevent NaN crash if width > arena)
                        const gw = GOAL_WIDTH;
                        const safeGW = Math.min(gw, ARENA_RADIUS * 1.95);
                        const gap = Math.asin((safeGW / 2) / ARENA_RADIUS);
                        const startA = Math.PI / 2 + gap;
                        const endA = Math.PI / 2 - gap;
                        g.moveTo(Math.cos(startA) * ARENA_RADIUS, Math.sin(startA) * ARENA_RADIUS);
                        g.arc(0, 0, ARENA_RADIUS, startA, endA);
                    } else {
                        g.drawCircle(0, 0, ARENA_RADIUS);
                    }
                }
            }

            // 3. SPRITE GENERATION (For Conquest/Classic/Football)
            const arenaBase = new PIXI.Sprite(this.app.renderer.generateTexture(g));
            if (GAME_MODE === 'conquest') {
                arenaBase.anchor.set(0);
                arenaBase.position.set(0, 0);
            } else {
                arenaBase.anchor.set(0.5);
                arenaBase.position.set(ARENA_CENTER_X, ARENA_CENTER_Y);
            }
            this.layers.arena.addChild(arenaBase);

            // 3.1 DRAW STANDALONE PYLONS FOR PHYSICS OBSTACLES
            const shouldHavePylons = GAME_MODE === 'conquest';
            if (shouldHavePylons) {
                const pylonG = new PIXI.Graphics();
                const drawStandAlonePylon = (x, y, color) => {
                    pylonG.lineStyle(6, color, 0.6);
                    pylonG.beginFill(0x111111);
                    pylonG.drawCircle(x, y, 60);
                    pylonG.endFill();
                    pylonG.lineStyle(2, 0xffffff, 0.3);
                    pylonG.drawCircle(x, y, 45);
                    pylonG.lineStyle(0);
                    pylonG.beginFill(color, 0.8);
                    pylonG.drawCircle(x, y, 15);
                    pylonG.endFill();
                    pylonG.beginFill(0xffffff);
                    pylonG.drawCircle(x, y, 6);
                    pylonG.endFill();
                };
                drawStandAlonePylon(ARENA_CENTER_X, ARENA_CENTER_Y - 400, parseInt(COLOR_NEON_BLUE.replace('#', '0x')));
                drawStandAlonePylon(ARENA_CENTER_X, ARENA_CENTER_Y + 400, parseInt(COLOR_NEON_RED.replace('#', '0x')));
                this.layers.arena.addChild(pylonG);
            }

            // 4. FOOTBALL EXTRAS
            if (GAME_MODE === 'football') {
                this.goalObj = new PIXI.Graphics();
                this.goalWidth = GOAL_WIDTH;
                const angle = Math.asin(this.goalWidth / 2 / ARENA_RADIUS);
                this.gy = ARENA_CENTER_Y + (Math.cos(angle) * ARENA_RADIUS);
                this.gx = ARENA_CENTER_X - (this.goalWidth / 2);

                this.drawGoalNet(0);
                this.layers.arena.addChild(this.goalObj);

                const bumper = new PIXI.Graphics();
                bumper.lineStyle(4, 0xffffff, 0.8);
                bumper.beginFill(0x111111);
                bumper.drawCircle(ARENA_CENTER_X, ARENA_CENTER_Y, BUMPER_RADIUS);
                bumper.endFill();
                this.layers.arena.addChild(bumper);
            }

            // 5. BRANDING
            if (GAME_MODE !== 'race') {
                const brandStyle = { fontFamily: 'Inter', fontWeight: '900', fill: 0xffffff, align: 'center' };
                const t0 = new PIXI.Text('MADE WITH', { ...brandStyle, fontSize: 44, letterSpacing: 12 });
                const t1 = new PIXI.Text('BALL WAR', { ...brandStyle, fontSize: 140, letterSpacing: 2 });
                const t2 = new PIXI.Text('ARENA', { ...brandStyle, fontSize: 110, letterSpacing: 8 });
                t0.anchor.set(0.5); t1.anchor.set(0.5); t2.anchor.set(0.5);
                t0.position.set(ARENA_CENTER_X, ARENA_CENTER_Y - 180);
                t1.position.set(ARENA_CENTER_X, ARENA_CENTER_Y - 95);
                t2.position.set(ARENA_CENTER_X, ARENA_CENTER_Y + 15);
                t0.alpha = 0.5;
                t1.alpha = t2.alpha = 0.4;
                const t3 = new PIXI.Text('GET IT ON GOOGLE PLAY', { ...brandStyle, fontSize: 36, letterSpacing: 4, fill: 0x3DDC84 });
                t3.anchor.set(0.5); t3.position.set(ARENA_CENTER_X + 25, ARENA_CENTER_Y + 120);

                const icon = new PIXI.Graphics();
                icon.beginFill(0x3DDC84);
                icon.moveTo(0, 0); icon.lineTo(28, 16); icon.lineTo(0, 32); icon.endFill();
                icon.position.set(t3.x - (t3.width / 2) - 45, t3.y - 16);

                t0.alpha = 0.6;
                t1.alpha = t2.alpha = 0.5;
                t3.alpha = icon.alpha = 0.5;
                this.layers.arena.addChild(t0, t1, t2, t3, icon);
            }
        }

        drawGoalNet(shakeAmp) {
            if (!this.goalObj) return;
            this.goalObj.clear();
            const gw = this.goalWidth;
            const gx = this.gx;
            const gy = this.gy;
            const height = 120;
            const time = Date.now() * 0.001;

            // Outer shadow / floor backing (Semi-transparent)
            this.goalObj.beginFill(0x000000, 0.4);
            this.goalObj.lineStyle(0);
            this.goalObj.drawRect(gx, gy, gw, height);
            this.goalObj.endFill();

            // Realistic Post Finish (Thick, solid, futuristic material) = Trace Left, Back, Right
            this.goalObj.lineStyle(8, 0xf0f8ff, 1.0); // Bright shiny metallic
            this.goalObj.moveTo(gx, gy);                   // Front Left
            this.goalObj.lineTo(gx, gy + height);          // Back Left
            this.goalObj.lineTo(gx + gw, gy + height);     // Back Right
            this.goalObj.lineTo(gx + gw, gy);              // Front Right

            // Draw Dynamic Stretching Net
            this.goalObj.lineStyle(2, 0xeeeeee, 0.5); // White net
            const step = PERFORMANCE_MODE ? 24 : 12; // Lower geometry density on mobile for performance

            const impactX = this.sim.goalImpactX || (gx + gw / 2);

            // Wobble physics formula: Use shakeAmp decaying to create a cosine spring wobble
            // Also add a tiny constant sway even when shakeAmp is 0
            const swayX = Math.sin(time * 2) * 2;
            const wobbleY = Math.cos((45 - shakeAmp) * 0.5) * shakeAmp * 1.5;
            const wobbleX = Math.sin((45 - shakeAmp) * 0.4) * (shakeAmp / 4) + swayX;

            // Vertical strings
            for (let x = gx + step; x < gx + gw; x += step) {
                this.goalObj.moveTo(x, gy);

                const dist = Math.abs(x - impactX);
                const influence = Math.max(0, 1 - dist / (gw / 1.5));

                let stretchY = influence * wobbleY;
                let stretchX = (influence * wobbleX) + Math.sin(time + x / 50) * 2;

                // Curve line gracefully
                this.goalObj.quadraticCurveTo(x + stretchX, gy + height / 2 + stretchY / 2, x + stretchX, gy + height + stretchY);
            }

            // Horizontal strings
            for (let y = gy + step; y < gy + height; y += step) {
                const yFactor = (y - gy) / height;
                this.goalObj.moveTo(gx, y);

                const stretchY = wobbleY * yFactor * 0.8;
                const stretchX = wobbleX * yFactor;

                // Pull horizontal strings
                this.goalObj.quadraticCurveTo(impactX + stretchX, y + stretchY, gx + gw, y);
            }
        }

        initHUD() {
            const style = {
                fontFamily: 'Rajdhani',
                fontSize: 44,
                fontWeight: '800',
                fill: 0xffffff,
                dropShadow: true,
                dropShadowColor: 0x000000,
                dropShadowBlur: 4,
                dropShadowDistance: 2,
                stroke: 0x000000,
                strokeThickness: 2
            };

            this.p1Name = new PIXI.Text((this.sim.f1.name || "PLAYER 1").toUpperCase(), style);
            this.p2Name = new PIXI.Text((this.sim.f2.name || "PLAYER 2").toUpperCase(), style);
            this.p1Name.position.set(60, 80);
            this.p1Name.style.fill = [0xffffff, 0xaaaaaa]; // Subtle gradient

            this.p2Name.anchor.set(1, 0);
            this.p2Name.position.set(CANVAS_WIDTH - 60, 80);
            this.p2Name.style.fill = [0xffffff, 0xaaaaaa];

            const timerStyle = {
                fontFamily: 'Inter',
                fontSize: 60,
                fontWeight: '900',
                fill: 0xffffff,
                dropShadow: true,
                dropShadowColor: 0x00d2ff,
                dropShadowBlur: 10,
                dropShadowDistance: 0,
                stroke: 0x000000,
                strokeThickness: 4
            };

            this.timerText = new PIXI.Text("00", timerStyle);
            this.timerText.anchor.set(0.5, 0);
            this.timerText.position.set(CANVAS_WIDTH / 2, 100);

            this.layers.ui.addChild(this.p1Name, this.p2Name, this.timerText);

            // Heart Containers
            this.h1Container = new PIXI.Container();
            this.h2Container = new PIXI.Container();
            this.h1Container.position.set(60, 140);
            this.h2Container.position.set(CANVAS_WIDTH - 60, 140);
            this.layers.ui.addChild(this.h1Container, this.h2Container);

            // Scores for Football Mode
            if (GAME_MODE === 'football') {
                const scoreStyle = { fontFamily: 'Inter', fontSize: 80, fontWeight: '900', fill: 0xffffff };
                this.scoreText = new PIXI.Text("0 - 0", scoreStyle);
                this.scoreText.anchor.set(0.5);
                this.scoreText.position.set(CANVAS_WIDTH / 2, 80);
                this.scoreText.visible = false; // Hide by default, Football uses TV Scoreboard
                this.layers.ui.addChild(this.scoreText);
            }
        }

        updateHUD() {
            // Hide all specialized boards initially
            if (this.clBoard) this.clBoard.visible = false;
            if (this.fbBoard) this.fbBoard.visible = false;
            if (this.pxBoard) this.pxBoard.visible = false;
            if (this.rcBoard) this.rcBoard.visible = false;

            if (GAME_MODE === 'football') {
                if (this.h1Container) this.h1Container.visible = false;
                if (this.h2Container) this.h2Container.visible = false;
                this.updateFootballScoreboard();

                // Hide generic elements
                if (this.timerText) this.timerText.visible = false;
                if (this.scoreText) this.scoreText.visible = false;
                if (this.p1Name) this.p1Name.visible = false;
                if (this.p2Name) this.p2Name.visible = false;
            } else if (GAME_MODE === 'conquest') {
                this.h1Container.visible = this.h2Container.visible = false;
                this.updatePixelScoreboard();

                // Hide generic elements
                if (this.timerText) this.timerText.visible = false;
                if (this.p1Name) this.p1Name.visible = false;
                if (this.p2Name) this.p2Name.visible = false;
                // Old conquest texts cleanup if they exist
                if (this.p1PercentText) this.p1PercentText.visible = false;
                if (this.p2PercentText) this.p2PercentText.visible = false;
                if (this.progressBarContainer) this.progressBarContainer.visible = false;
                if (this.progressBar) this.progressBar.visible = false;
            } else if (GAME_MODE === 'race') {
                // No HUD for Race Mode as requested
                if (this.h1Container) this.h1Container.visible = false;
                if (this.h2Container) this.h2Container.visible = false;
                if (this.timerText) this.timerText.visible = false;
                if (this.p1Name) this.p1Name.visible = false;
                if (this.p2Name) this.p2Name.visible = false;
            } else {
                // Classic Mode
                if (this.timerText) this.timerText.visible = false;
                if (this.h1Container) this.h1Container.visible = false;
                if (this.h2Container) this.h2Container.visible = false;
                if (this.p1Name) this.p1Name.visible = false;
                if (this.p2Name) this.p2Name.visible = false;

                this.updateClassicScoreboard();
            }
        }

        renderHearts(container, count, color, left) {
            // Optimization: Only redraw hearts if count changed
            if (container.lastCount === count) return;
            container.lastCount = count;
            container.removeChildren();
            const s = 35, g = 12;

            // Use the provided color for hearts
            let heartColor = parseInt(color.replace('#', '0x'));

            for (let i = 0; i < 5; i++) {
                const heart = new PIXI.Sprite(TextureCache.hearts);
                heart.width = heart.height = s;
                heart.tint = (i < count) ? heartColor : 0x222222; // Slightly darker empty hearts
                heart.x = left ? i * (s + g) : -i * (s + g) - s;
                container.addChild(heart);
            }
        }

        updateFootballScoreboard() {
            if (!this.fbBoard) {
                // INIT SCOREBOARD (Modern Minimalist)
                this.fbBoard = new PIXI.Container();

                const bg = new PIXI.Graphics();
                bg.beginFill(0x000000, 0.7); // Flat dark background
                bg.drawRoundedRect(-80, 0, 160, 60, 16);
                bg.endFill();

                this.fbBoard.addChild(bg);
                this.fbBoard.position.set(CANVAS_WIDTH / 2, 85);

                // Team Avatars
                const createAvatar = (f, x, colorHex, id) => {
                    const c = new PIXI.Container();
                    c.isAvatar = true; c.playerId = id;
                    const col = parseInt(colorHex.replace('#', '0x'));

                    const ball = new PIXI.Graphics().beginFill(col).drawCircle(0, 0, 16).endFill();
                    c.addChild(ball);

                    if (f.img) {
                        const s = PIXI.Sprite.from(f.img);
                        s.anchor.set(0.5);
                        const resize = () => {
                            if (s.texture.width < 2) return;
                            const scale = Math.max(32 / s.texture.width, 32 / s.texture.height);
                            s.scale.set(scale);
                        };
                        if (s.texture.valid && s.texture.width > 1) resize();
                        else s.texture.on('update', resize);

                        s.mask = new PIXI.Graphics().beginFill(0xffffff).drawCircle(0, 0, 16).endFill();
                        c.addChild(s.mask, s);
                    }
                    const border = new PIXI.Graphics().lineStyle(3, col).drawCircle(0, 0, 16);
                    c.addChild(border);

                    c.position.set(x, 30);
                    return c;
                };

                this.fbBoard.addChild(createAvatar(this.sim.f1, -110, COLOR_NEON_RED, 1));
                this.fbBoard.addChild(createAvatar(this.sim.f2, 110, COLOR_NEON_BLUE, 2));

                const styleScore = { fontFamily: 'Inter', fontSize: 32, fontWeight: '900', fill: '#ffffff', letterSpacing: 4, dropShadow: true, dropShadowBlur: 10, dropShadowColor: '#ffffff', dropShadowAlpha: 0.3 };
                const styleTime = { fontFamily: 'Inter', fontSize: 16, fontWeight: '800', fill: '#ffcc00', letterSpacing: 1 };

                this.fbScoreText = new PIXI.Text("0 - 0", styleScore);
                this.fbScoreText.anchor.set(0.5, 0.5);
                this.fbScoreText.position.set(0, 24);

                this.fbTimeText = new PIXI.Text("0'", styleTime);
                this.fbTimeText.anchor.set(0.5, 0.5);
                this.fbTimeText.position.set(0, 48);

                this.fbBoard.addChild(this.fbScoreText, this.fbTimeText);
                this.fbBoard.scale.set(2.1);
                this.layers.ui.addChild(this.fbBoard);
            }

            // UPDATE
            const s1 = this.sim.scores.p1;
            const s2 = this.sim.scores.p2;
            const scoreStr = `${s1} - ${s2}`;
            if (this.fbScoreText && this.fbScoreText.text !== scoreStr) this.fbScoreText.text = scoreStr;
            this.fbBoard.scale.set(2.1 * SCOREBOARD_SCALE);
            this.fbBoard.visible = true;

            // Ensure avatar ring colors are correct
            this.fbBoard.children.forEach((child, i) => {
                if (child.isAvatar) {
                    const ring = child.getChildAt(0);
                    if (ring) ring.tint = parseInt((child.playerId === 1 ? COLOR_NEON_RED : COLOR_NEON_BLUE).replace('#', '0x'));
                }
            });

            // SOCCER TIME SCALING (1' -> 90')
            // Simplified: Just show minutes (1' to 90')
            const totalFrames = (window.GAME_DURATION || 60) * 60;
            const progress = Math.min(1, this.sim.frame / totalFrames);

            const soccerMin = Math.max(0, Math.ceil(progress * 90));
            const timeStr = `${soccerMin}'`; // e.g. "45'"

            if (this.fbTimeText.text !== timeStr) this.fbTimeText.text = timeStr;
            this.fbBoard.visible = true;
        }

        updateClassicScoreboard() {
            if (!this.clBoard) {
                this.clBoard = new PIXI.Container();

                // 1. Modern Minimal Panel
                const bg = new PIXI.Graphics();
                bg.beginFill(0x000000, 0.7);
                bg.drawRoundedRect(-200, 0, 400, 70, 16);
                bg.endFill();

                this.clBoard.addChild(bg);
                this.clBoard.scale.set(1.7);
                this.clBoard.position.set(CANVAS_WIDTH / 2, 85);

                // 2. Timer (Center)
                const styleTime = { fontFamily: 'Inter', fontSize: 44, fontWeight: '900', fill: '#ffffff', dropShadow: true, dropShadowBlur: 12, dropShadowColor: '#ffffff44', dropShadowAlpha: 0.5 };
                this.clTimer = new PIXI.Text("00", styleTime);
                this.clTimer.anchor.set(0.5);
                this.clTimer.position.set(0, 35);
                this.clBoard.addChild(this.clTimer);

                // 3. Names
                const styleBase = { fontFamily: 'Inter', fontSize: 18, fontWeight: '900', letterSpacing: 1 };
                this.clP1Name = new PIXI.Text((this.sim.f1.name || "P1").toUpperCase(), { ...styleBase, fill: COLOR_NEON_RED });
                this.clP1Name.anchor.set(0, 0.5);
                this.clP1Name.position.set(-140, 20);
                this.clBoard.addChild(this.clP1Name);

                this.clP2Name = new PIXI.Text((this.sim.f2.name || "P2").toUpperCase(), { ...styleBase, fill: COLOR_NEON_BLUE });
                this.clP2Name.anchor.set(1, 0.5);
                this.clP2Name.position.set(140, 20);
                this.clBoard.addChild(this.clP2Name);

                // 4. Avatars (Edges)
                this.clP1 = new PIXI.Container(); this.clP1.position.set(-170, 35);
                this.clP2 = new PIXI.Container(); this.clP2.position.set(170, 35);

                const createAvatar = (f, parent) => {
                    const c = parseInt(f.baseColor.replace('#', '0x'));
                    const g = new PIXI.Graphics();
                    g.lineStyle(3, c).drawCircle(0, 0, 20);
                    if (f.img) {
                        const s = PIXI.Sprite.from(f.img);
                        s.anchor.set(0.5);
                        const resize = () => {
                            if (s.texture.width < 2) return;
                            const scale = Math.max(36 / s.texture.width, 36 / s.texture.height);
                            s.scale.set(scale);
                        };
                        if (s.texture.valid && s.texture.width > 1) resize();
                        else s.texture.on('update', resize);

                        s.mask = new PIXI.Graphics().beginFill(0xffffff).drawCircle(0, 0, 18).endFill();
                        g.addChild(s.mask, s);
                    } else {
                        g.beginFill(c).drawCircle(0, 0, 16).endFill();
                    }
                    parent.addChild(g);
                };
                createAvatar(this.sim.f1, this.clP1);
                createAvatar(this.sim.f2, this.clP2);
                this.clBoard.addChild(this.clP1, this.clP2);
                this.layers.ui.addChild(this.clBoard);
            }
            this.clBoard.visible = true;

            const n1 = (this.sim.f1.name || "P1").toUpperCase();
            const n2 = (this.sim.f2.name || "P2").toUpperCase();
            if (this.clP1Name.text !== n1) this.clP1Name.text = n1;
            if (this.clP2Name.text !== n2) this.clP2Name.text = n2;
            this.clP1Name.style.fill = COLOR_NEON_RED;
            this.clP2Name.style.fill = COLOR_NEON_BLUE;
            this.clBoard.scale.set(1.7 * SCOREBOARD_SCALE);

            const displayTime = Math.floor(this.sim.frame / 60).toString().padStart(2, '0');
            if (this.clTimer.text !== displayTime) this.clTimer.text = displayTime;

            const drawHearts = (board, count, color, isRight) => {
                const name = isRight ? 'hearts2' : 'hearts1';
                let container = board.getChildByName(name);
                if (!container) {
                    container = new PIXI.Container();
                    container.name = name;
                    board.addChild(container);

                    const startX = isRight ? 135 : -135;
                    const dir = isRight ? -1 : 1;

                    for (let i = 0; i < 5; i++) {
                        const h = new PIXI.Sprite(TextureCache.hearts);
                        h.width = h.height = 14;
                        h.anchor.set(0.5);
                        // Moved down slightly to avoid overlap with large ring borders
                        h.position.set(startX + (i * 18 * dir), 52);
                        container.addChild(h);
                    }
                }

                if (container.lastVal === count) return;
                container.lastVal = count;

                const col = parseInt(color.replace('#', '0x'));
                const emptyCol = 0x444444;

                container.children.forEach((h, i) => {
                    if (i < count) {
                        h.tint = col; h.alpha = 1;
                    } else {
                        h.tint = emptyCol; h.alpha = 0.5;
                    }
                });
            };

            drawHearts(this.clBoard, this.sim.f1.life, COLOR_NEON_RED, false);
            drawHearts(this.clBoard, this.sim.f2.life, COLOR_NEON_BLUE, true);
        }

        updateRaceScoreboard() {
            if (!this.rcBoard) {
                this.rcBoard = new PIXI.Container();

                // 1. Tech Panel (Flat Modern)
                const bg = new PIXI.Graphics();
                bg.beginFill(0x000000, 0.7);
                bg.drawRoundedRect(-240, 0, 480, 90, 16);
                bg.endFill();

                // Progress Tracks
                const trackY1 = 40, trackY2 = 65;
                bg.lineStyle(0);
                bg.beginFill(0x222222);
                bg.drawRoundedRect(-140, trackY1 - 4, 300, 8, 4); // P1 Track
                bg.drawRoundedRect(-140, trackY2 - 4, 300, 8, 4); // P2 Track
                bg.endFill();

                // Scale markers (0%, 50%, 100%)
                const styleMarker = { fontFamily: 'Inter', fontSize: 12, fontWeight: '800', fill: 0x888888 };
                [-140, 10, 160].forEach((x, i) => {
                    const label = new PIXI.Text(i === 0 ? "0%" : i === 1 ? "50%" : "100%", styleMarker);
                    label.anchor.set(0.5, 0);
                    label.position.set(x, 16);
                    bg.addChild(label);
                });

                this.rcBoard.addChild(bg);

                // 2. Labels
                const styleName = { fontFamily: 'Inter', fontSize: 18, fontWeight: '900', letterSpacing: 0 };
                this.rcP1Name = new PIXI.Text((this.sim.f1.name || "P1").toUpperCase(), { ...styleName, fill: COLOR_NEON_RED });
                this.rcP1Name.anchor.set(1, 0.5);
                this.rcP1Name.position.set(-155, trackY1);

                this.rcP2Name = new PIXI.Text((this.sim.f2.name || "P2").toUpperCase(), { ...styleName, fill: COLOR_NEON_BLUE });
                this.rcP2Name.anchor.set(1, 0.5);
                this.rcP2Name.position.set(-155, trackY2);

                this.rcP1Pct = new PIXI.Text("0%", { ...styleName, fontSize: 11, fill: 0xaaaaaa });
                this.rcP1Pct.anchor.set(0, 0.5);
                this.rcP1Pct.position.set(175, trackY1);

                this.rcP2Pct = new PIXI.Text("0%", { ...styleName, fontSize: 11, fill: 0xaaaaaa });
                this.rcP2Pct.anchor.set(0, 0.5);
                this.rcP2Pct.position.set(175, trackY2);

                this.rcBoard.addChild(this.rcP1Name, this.rcP2Name, this.rcP1Pct, this.rcP2Pct);

                // 3. Avatars
                const createDot = (color) => {
                    const d = new PIXI.Graphics();
                    d.beginFill(parseInt(color.replace('#', '0x')));
                    d.drawCircle(0, 0, 10);
                    d.endFill();
                    d.lineStyle(2, 0xffffff, 0.9);
                    d.drawCircle(0, 0, 12);
                    // Add glow sprite
                    const glow = new PIXI.Sprite(TextureCache.trailSprite);
                    glow.anchor.set(0.5); glow.scale.set(0.5); glow.tint = parseInt(color.replace('#', '0x')); glow.alpha = 0.5;
                    d.addChildAt(glow, 0);
                    return d;
                };
                this.rcP1Dot = createDot(COLOR_NEON_RED);
                this.rcP2Dot = createDot(COLOR_NEON_BLUE);
                this.rcBoard.addChild(this.rcP1Dot, this.rcP2Dot);

                // 4. Leader Icon
                this.rcLeaderIcon = new PIXI.Text("? LEADER", { fontFamily: 'Rajdhani', fontSize: 12, fontWeight: '700', fill: 0xffd700 });
                this.rcLeaderIcon.anchor.set(1, 0);
                this.rcLeaderIcon.position.set(220, 10);
                this.rcBoard.addChild(this.rcLeaderIcon);

                // 5. Distance Center
                this.rcDistText = new PIXI.Text(T('start'), {
                    fontFamily: 'Inter', fontSize: 22, fontWeight: '900', fill: '#ffffff', letterSpacing: 1, dropShadow: true, dropShadowBlur: 8, dropShadowColor: '#ffffff44', dropShadowAlpha: 0.5
                });
                this.rcDistText.anchor.set(0.5, 0);
                this.rcDistText.position.set(0, 8);
                this.rcBoard.addChild(this.rcDistText);

                this.rcBoard.scale.set(1.7);
                this.rcBoard.position.set(CANVAS_WIDTH / 2, 100);
                this.layers.ui.addChild(this.rcBoard);
            }
            this.rcBoard.visible = true;

            const FINISH_LINE = 30000;
            const trackWidth = 300;
            const startX = -140;

            const p1Val = Math.min(1, Math.max(0, this.sim.f1.y / FINISH_LINE));
            const p2Val = Math.min(1, Math.max(0, this.sim.f2.y / FINISH_LINE));

            this.rcP1Dot.position.set(startX + p1Val * trackWidth, 45);
            this.rcP2Dot.position.set(startX + p2Val * trackWidth, 80);

            this.rcP1Pct.text = Math.floor(p1Val * 100) + "%";
            this.rcP2Pct.text = Math.floor(p2Val * 100) + "%";

            // Leader logic
            const p1Ahead = this.sim.f1.y > this.sim.f2.y;
            this.rcLeaderIcon.position.y = p1Ahead ? 40 : 75;
            this.rcLeaderIcon.text = "? LEADER";

            const bestDist = Math.floor(Math.max(this.sim.f1.y, this.sim.f2.y));
            const remaining = Math.max(0, FINISH_LINE - bestDist);
            const distStr = remaining <= 0 ? "FINISH!" : `${remaining}m`;

            if (this.rcDistText.text !== distStr) this.rcDistText.text = distStr;
        }

        updatePixelScoreboard() {
            if (!this.pxBoard) {
                this.pxBoard = new PIXI.Container();

                const bg = new PIXI.Graphics();
                bg.beginFill(0x000000, 0.7);
                bg.drawRoundedRect(-240, 0, 480, 80, 16);
                bg.endFill();

                this.pxBoard.addChild(bg);
                this.pxBoard.scale.set(1.6);
                this.pxBoard.position.set(CANVAS_WIDTH / 2, 90);

                const styleTime = { fontFamily: 'Inter', fontSize: 36, fontWeight: '900', fill: '#ffffff', dropShadow: true, dropShadowBlur: 10, dropShadowAlpha: 0.5 };
                this.pxTimer = new PIXI.Text("60", styleTime);
                this.pxTimer.anchor.set(0.5);
                this.pxTimer.position.set(0, 30);
                this.pxBoard.addChild(this.pxTimer);

                const styleBase = { fontFamily: 'Inter', fontSize: 17, fontWeight: '900', letterSpacing: 0 };

                this.pxP1Name = new PIXI.Text((this.sim.f1.name || "P1").toUpperCase(), { ...styleBase, fill: COLOR_NEON_RED });
                this.pxP1Name.anchor.set(0, 0.5);
                this.pxP1Name.position.set(-180, 22);

                this.pxP1Label = new PIXI.Text("50%", { ...styleBase, fontSize: 13, fill: '#ffffff' });
                this.pxP1Label.anchor.set(0, 0.5);
                this.pxP1Label.position.set(-180, 42);

                this.pxP2Name = new PIXI.Text((this.sim.f2.name || "P2").toUpperCase(), { ...styleBase, fill: COLOR_NEON_BLUE });
                this.pxP2Name.anchor.set(1, 0.5);
                this.pxP2Name.position.set(180, 22);

                this.pxP2Label = new PIXI.Text("50%", { ...styleBase, fontSize: 13, fill: '#ffffff' });
                this.pxP2Label.anchor.set(1, 0.5);
                this.pxP2Label.position.set(180, 42);

                this.pxBoard.addChild(this.pxP1Name, this.pxP1Label, this.pxP2Name, this.pxP2Label);

                this.pxP1 = new PIXI.Container(); this.pxP1.position.set(-210, 32);
                this.pxP2 = new PIXI.Container(); this.pxP2.position.set(210, 32);

                const createAvatar = (f, parent) => {
                    const c = parseInt(f.baseColor.replace('#', '0x'));
                    const g = new PIXI.Graphics();
                    g.lineStyle(3, c).drawCircle(0, 0, 18);
                    if (f.img) {
                        const s = PIXI.Sprite.from(f.img);
                        s.anchor.set(0.5);
                        const resize = () => {
                            if (s.texture.width < 2) return;
                            const scale = Math.max(32 / s.texture.width, 32 / s.texture.height);
                            s.scale.set(scale);
                        };
                        if (s.texture.valid && s.texture.width > 1) resize();
                        else s.texture.on('update', resize);

                        s.mask = new PIXI.Graphics().beginFill(0xffffff).drawCircle(0, 0, 16).endFill();
                        g.addChild(s.mask, s);
                    } else {
                        g.beginFill(c).drawCircle(0, 0, 14).endFill();
                    }
                    parent.addChild(g);
                };
                createAvatar(this.sim.f1, this.pxP1);
                createAvatar(this.sim.f2, this.pxP2);
                this.pxBoard.addChild(this.pxP1, this.pxP2);

                // 5. Dual Progress Bar
                const barWidth = 440;
                const barHeight = 8;
                const barY = 60;

                const barBg = new PIXI.Graphics();
                barBg.beginFill(0x222222);
                barBg.drawRect(-barWidth / 2, barY, barWidth, barHeight);
                barBg.endFill();
                this.pxBoard.addChild(barBg);

                this.pxBar = new PIXI.Graphics();
                this.pxBoard.addChild(this.pxBar);

                this.layers.ui.addChild(this.pxBoard);
            }
            this.pxBoard.visible = true;

            // Updates
            const n1 = (this.sim.f1.name || "P1").toUpperCase();
            const n2 = (this.sim.f2.name || "P2").toUpperCase();
            if (this.pxP1Name.text !== n1) this.pxP1Name.text = n1;
            if (this.pxP2Name.text !== n2) this.pxP2Name.text = n2;
            this.pxP1Name.style.fill = COLOR_NEON_RED;
            this.pxP2Name.style.fill = COLOR_NEON_BLUE;
            this.pxBoard.scale.set(1.6 * SCOREBOARD_SCALE);

            const timeLeft = Math.max(0, window.GAME_DURATION - Math.floor(this.sim.frame / 60));
            if (this.pxTimer.text !== timeLeft.toString()) this.pxTimer.text = timeLeft.toString();

            const p1Val = Math.round(this.sim.p1Percent);
            const p2Val = 100 - p1Val;
            const p1Str = p1Val + "%";
            const p2Str = p2Val + "%";

            if (this.pxP1Label.text !== p1Str) {
                this.pxP1Label.text = p1Str;
                this.pxP2Label.text = p2Str;

                const barWidth = 440, barHeight = 8, barY = 60;
                const c1 = parseInt(COLOR_NEON_RED.replace('#', '0x'));
                const c2 = parseInt(COLOR_NEON_BLUE.replace('#', '0x'));

                this.pxBar.clear();
                this.pxBar.beginFill(c1);
                this.pxBar.drawRect(-barWidth / 2, barY, barWidth * (p1Val / 100), barHeight);
                this.pxBar.endFill();
                this.pxBar.beginFill(c2);
                this.pxBar.drawRect(-barWidth / 2 + (barWidth * (p1Val / 100)), barY, barWidth * (p2Val / 100), barHeight);
                this.pxBar.endFill();
            }
        }

        sync() {
            // 1. Calculate Camera Target (Logic)
            let targetCamX = 0;
            let targetCamY = 0;

            if (GAME_MODE === 'race') {
                const leadY = Math.max(this.sim.f1.y, this.sim.f2.y);
                targetCamY = Math.min(0, -leadY + 350);
                this.camY = targetCamY;

                // Update Scrolling Background
                if (this.trackSprite) {
                    this.trackSprite.tilePosition.y = targetCamY;
                }
            }

            // 2. Apply Camera & Shake to World Container
            if (this.sim.shake > 0.5) {
                // PERFORMANCE FIX: Use Math.floor to avoid expensive sub-pixel rendering for high-frequency shake
                this.worldContainer.x = Math.floor(targetCamX + (Math.random() - 0.5) * this.sim.shake);
                this.worldContainer.y = Math.floor(targetCamY + (Math.random() - 0.5) * this.sim.shake);
            } else {
                this.worldContainer.x = Math.floor(targetCamX);
                this.worldContainer.y = Math.floor(targetCamY);
            }

            this.updateHUD();

            // Sync Goalkeeper (Visuals)
            if (this.sim.gk && GAME_MODE === 'football') {
                if (!this.gkSprite) {
                    const g = new PIXI.Graphics();
                    const w = this.sim.gk.w, h = this.sim.gk.h;

                    // Design: Neon Enforcer Paddle
                    // 1. Glow Aura
                    g.beginFill(0x00eaff, 0.25);
                    g.drawRoundedRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 16);
                    g.endFill();

                    // 2. Main Body (Dark Metal)
                    g.beginFill(0x111111);
                    g.lineStyle(2, 0x00eaff, 1);
                    g.drawRoundedRect(-w / 2, -h / 2, w, h, 8);
                    g.endFill();

                    // 3. Energy Core (Animated Stripe visual)
                    g.beginFill(0x00eaff);
                    g.drawRect(-15, -h / 2 + 4, 30, h - 8);
                    g.endFill();

                    this.gkSprite = new PIXI.Sprite(this.app.renderer.generateTexture(g));
                    this.gkSprite.anchor.set(0.5);
                    this.layers.fighters.addChild(this.gkSprite); // Add to fighters layer for depth
                }
                this.gkSprite.visible = true;
                this.gkSprite.position.set(this.sim.gk.x, this.sim.gk.y);
            } else if (this.gkSprite) {
                this.gkSprite.visible = false;
            }

            // 1.5 DYNAMIC TRAILS (Shooting Star Effect - OPTIMIZED with Sprite Pooling)
            // Move active trail sprites back to pool
            this.activeTrailSpritesFactor1.forEach(s => { s.visible = false; this.trailPool.push(s); });
            this.activeTrailSpritesFactor2.forEach(s => { s.visible = false; this.trailPool.push(s); });
            this.activeTrailSpritesFactor1 = [];
            this.activeTrailSpritesFactor2 = [];

            // UI LAYER PERFORMANCE: Frame skipping causes severe UI flicker. We now render it smoothly.
            const skipTrailFrame = false;

            if (TRAIL_ENABLED && !skipTrailFrame) {
                [this.sim.f1, this.sim.f2].forEach((f, i) => {
                    if (f.trail && f.trail.length > 0) {
                        const colorHex = f.baseColor || ((i === 0) ? COLOR_NEON_RED : COLOR_NEON_BLUE);
                        const color = parseInt(colorHex.replace('#', '0x'));
                        const activeList = (i === 0) ? this.activeTrailSpritesFactor1 : this.activeTrailSpritesFactor2;

                        for (let j = 0; j < f.trail.length; j++) {
                            const idx = (f.trailHead - j + f.trail.length) % f.trail.length;
                            const p = f.trail[idx];
                            const ratio = 1 - (j / f.trail.length);

                            let s = this.trailPool.pop();
                            if (!s) {
                                s = new PIXI.Sprite(TextureCache.trailSprite);
                                s.anchor.set(0.5);
                                this.layers.trails.addChild(s); // Add to trails container, NOT cached arena
                            }

                            s.visible = true;
                            s.tint = color;
                            s.alpha = 0.3 * (ratio * ratio); // Quadratic fade for a smooth dissipating tail
                            s.position.set(p.x, p.y);
                            s.scale.set((f.radius / 16) * ratio * 0.9); // Starts slightly smaller than the ball and tapers perfectly
                            activeList.push(s);
                        }
                    }
                });
            }

            // Sync Fighters
            [this.sim.f1, this.sim.f2].forEach(f => {
                let wrap = this.fighterSprites.get(f.id);
                if (!wrap) {
                    wrap = {
                        container: new PIXI.Container(),
                        body: new PIXI.Sprite(),
                        weapon: new PIXI.Sprite(),
                        bombIcon: new PIXI.Sprite() // Added bomb indicator
                    };
                    const g = new PIXI.Graphics();
                    const baseCol = parseInt(f.baseColor.replace('#', '0x'));

                    // Invisible bounds pad for generating texture smoothly
                    g.beginFill(0x000000, 0); g.drawCircle(0, 0, f.radius + 10); g.endFill();

                    // 1. Sleek Shadow / Darker base
                    g.beginFill(0x000000, 0.4); g.drawCircle(-2, 4, f.radius); g.endFill();

                    // 2. Main Color Sphere
                    g.beginFill(baseCol); g.drawCircle(0, 0, f.radius); g.endFill();

                    // 3. 3D Glass Highlight (Top Curve)
                    g.beginFill(0xffffff, 0.35);
                    g.drawEllipse(0, -f.radius * 0.45, f.radius * 0.6, f.radius * 0.25);
                    g.endFill();

                    // 4. White premium border
                    g.lineStyle(4, 0xffffff, 0.9);
                    g.drawCircle(0, 0, f.radius);

                    // 5. Soft Radial Bloom Glow (Premium Effect)
                    const glowTex = new PIXI.Graphics();
                    const maxR = f.radius * 2.8; 
                    const steps = 12;
                    for (let step = steps; step > 0; step--) {
                        let r = (step / steps) * maxR;
                        let alphaBase = Math.pow(1 - (step / steps), 1.5);
                        glowTex.beginFill(baseCol, 0.4 * alphaBase);
                        glowTex.drawCircle(0, 0, r);
                        glowTex.endFill();
                    }

                    wrap.glow = new PIXI.Sprite(this.app.renderer.generateTexture(glowTex));
                    wrap.glow.anchor.set(0.5);
                    wrap.glow.blendMode = PIXI.BLEND_MODES.ADD;
                    wrap.glow.alpha = 0.7; // Boosted alpha as the gradient itself is softer
                    wrap.glow.visible = GLOW_ENABLED;

                    wrap.body.texture = this.app.renderer.generateTexture(g);
                    wrap.body.anchor.set(0.5);
                    wrap.weapon.anchor.set(0.5);
                    wrap.weapon.visible = false;

                    wrap.bombIcon.texture = TextureCache.bomb;
                    wrap.bombIcon.anchor.set(0.5);
                    wrap.bombIcon.scale.set(0.8);
                    wrap.bombIcon.visible = false;

                    wrap.container.addChild(wrap.glow, wrap.weapon, wrap.body, wrap.bombIcon);

                    if (f.img) {
                        const avatar = PIXI.Sprite.from(f.img);
                        avatar.anchor.set(0.5);
                        const targetD = f.radius * 2 - 8;
                        const resize = () => {
                            if (avatar.texture.width < 2) return;
                            const scale = Math.max(targetD / avatar.texture.width, targetD / avatar.texture.height);
                            avatar.scale.set(scale);
                        };
                        if (avatar.texture.valid && avatar.texture.width > 1) resize();
                        else avatar.texture.on('update', resize);

                        const mask = new PIXI.Graphics().beginFill(0xffffff).drawCircle(0, 0, f.radius - 4).endFill();
                        avatar.mask = mask;
                        wrap.container.addChild(mask, avatar);
                    }

                    this.layers.fighters.addChild(wrap.container);
                    this.fighterSprites.set(f.id, wrap);
                }

                wrap.container.position.set(f.x, f.y);
                wrap.container.alpha = (f.invincible > 0 && Math.floor(this.sim.frame / 4) % 2 === 0) ? 0.4 : 1;

                // Squash and Stretch Hit Effect (Juicy Physics)
                if (f.hitFlash > 0) {
                    const squash = f.hitFlash / 10; // 1 to 0
                    // Flatten on Y, stretch on X based on intensity to simulate rubber impact
                    wrap.body.scale.set(1 + squash * 0.25, 1 - squash * 0.25);
                    // Flash the color entirely white
                    wrap.body.tint = Math.random() > 0.5 ? 0xffffff : parseInt(f.baseColor.replace('#', '0x'));
                    wrap.glow.alpha = 1.0; // Parlama darbe anında güçlensin
                    wrap.glow.scale.set(1 + squash * 0.5);
                } else {
                    wrap.body.scale.set(1);
                    wrap.body.tint = 0xffffff; // Reset tint
                    wrap.glow.alpha = 0.5;
                    wrap.glow.scale.set(1 + Math.sin(this.sim.frame * 0.1) * 0.05); // Hafif nefes alma efekti
                }

                // Weapon Sync
                if (f.weapon) {
                    wrap.weapon.visible = true;
                    // Switch texture if needed
                    const texName = (f.weapon === 'saw') ? 'default' : f.weapon;
                    const targetTex = TextureCache.saws.get(texName);
                    if (wrap.weapon.texture !== targetTex) wrap.weapon.texture = targetTex;

                    if (f.weapon === 'saw') {
                        wrap.weapon.scale.set(1);
                        wrap.weapon.position.set(0, 0);
                        wrap.weapon.rotation = f.weaponAngle;
                        // Ensure saw is behind body if wanted, or on top. Currently added before body (behind).
                    } else {
                        // Swords orbit around & are BIGGER
                        wrap.weapon.scale.set(1.6); // 60% bigger/thicker
                        const orbitR = f.radius + 10;
                        wrap.weapon.position.set(
                            Math.cos(f.weaponAngle) * orbitR,
                            Math.sin(f.weaponAngle) * orbitR
                        );
                        // Points outwards
                        wrap.weapon.rotation = f.weaponAngle + Math.PI / 2;
                    }
                } else {
                    wrap.weapon.visible = false;
                }

                // Bomb Status Icon Sync
                if (f.hasBomb) {
                    wrap.bombIcon.visible = true;
                    // Float right above the player, and pulse its scale slightly
                    wrap.bombIcon.position.set(0, -f.radius - 25);
                    wrap.bombIcon.scale.set(0.8 + Math.sin(this.sim.frame * 0.1) * 0.1);
                    wrap.bombIcon.tint = 0xff3333; // make it flash a bit angry
                } else {
                    wrap.bombIcon.visible = false;
                }

                // Real-time Scaling Preview
                const baseRadius = 50;
                wrap.container.scale.set(f.radius / baseRadius);

                if (f === this.sim.deadFighter) wrap.container.visible = false;
            });

            // Sync Items (Optimized with Pooling)
            // 1. Recycle active item sprites
            this.activeItemSprites.forEach(s => {
                s.visible = false;
                this.itemPool.push(s);
            });
            this.activeItemSprites = [];

            // 2. Map current simulation items to sprites
            this.sim.items.forEach(item => {
                let s = this.itemPool.pop();
                if (!s) {
                    s = new PIXI.Sprite();
                    s.anchor.set(0.5);
                    this.layers.items.addChild(s);
                }

                let tex;
                if (item.type === 'heart') tex = TextureCache.hearts;
                else if (item.type === 'bomb') tex = TextureCache.bomb;
                else if (item.type === 'katana') tex = TextureCache.saws.get('katana');
                else if (item.type === 'lightsaber') tex = TextureCache.saws.get('lightsaber');
                else tex = TextureCache.saws.get('default');

                s.texture = tex;
                s.visible = true;
                s.position.set(item.x, item.y);

                let scale = Math.min(1, item.spawnAnim) * (item.type === 'heart' ? 1 : 0.6);
                if (item.type === 'bomb') {
                    scale = Math.min(1, item.spawnAnim) * (0.8 + Math.sin(this.sim.frame * 0.2) * 0.15);
                }
                s.scale.set(scale);
                if (['saw', 'katana', 'lightsaber'].includes(item.type)) s.rotation = item.rot;

                this.activeItemSprites.push(s);
            });

            // Sync Particles (Advanced Visuals - Optimized with Pooling)
            // 1. Move active sprites to pool for reuse
            this.activeParticles.forEach(s => {
                s.visible = false;
                this.particlePool.push(s);
            });
            this.activeParticles = [];

            // 2. Assign sprites to current simulation particles
            this.sim.particles.forEach((p, idx) => {
                // PERFORMANCE FIX: Stricter mobile limits + frame skipping
                if (PERFORMANCE_MODE) {
                    if (idx > 300) return; // Strict hard limit for mobile display
                    if (p.life % 2 === 0 && p.type !== 'shockwave') return; // Skip 50% update for simple sparks
                }

                let s = this.particlePool.pop();
                if (!s) {
                    s = new PIXI.Sprite();
                    s.blendMode = PIXI.BLEND_MODES.ADD; // Stunning additive neon rendering without performance cost
                    this.layers.particles.addChild(s);
                }

                // Determine Texture
                let tex;
                if (p.type === 'shockwave') tex = TextureCache.particles.get('shockwave');
                else if (p.type === 'ring') tex = TextureCache.particles.get('ring');
                else if (p.type === 'bubble') tex = TextureCache.particles.get('ring'); // Reuse hollow ring for bubble look
                else if (p.type === 'line') tex = TextureCache.particles.get('line');
                else if (p.type === 'shatter') tex = TextureCache.particles.get('shatter');
                else tex = TextureCache.particles.get(p.color) || TextureCache.particles.get('#fff');

                s.texture = tex;
                s.visible = true;

                // Opacity curve: Fast fade at the end
                const lifeRatio = p.life / p.maxLife;
                s.alpha = lifeRatio < 0.3 ? lifeRatio * 2 : lifeRatio;
                s.position.set(p.x, p.y);

                // Color/Tint logic
                const isSpecial = ['shockwave', 'ring', 'bubble', 'line', 'shatter'].includes(p.type);
                const tintColor = isSpecial && p.color ? parseInt(p.color.replace('#', '0x')) : 0xffffff;
                s.tint = tintColor;

                if (p.type === 'shockwave' || p.type === 'ring' || p.type === 'bubble') {
                    s.anchor.set(0.5);
                    // Scale texture (base radius 50 -> size is target radius)
                    s.scale.set(p.size / 50);
                    s.rotation = 0;
                } else if (p.type === 'line') {
                    s.anchor.set(0, 0.5);
                    s.rotation = p.angle;
                    s.width = p.size; // Size in Particle is length for lines
                    s.height = p.width; // Width in Particle is thickness
                } else if (p.type === 'shatter') {
                    s.anchor.set(0.5);
                    s.rotation = p.rotation || 0;
                    s.scale.set(p.size / 10); // Standard scale
                } else {
                    s.anchor.set(0.5);
                    s.rotation = 0;
                    s.scale.set(p.size / 10); // Standard scale
                }

                this.activeParticles.push(s);
            });

            if (GAME_MODE === 'conquest') {
                this.drawConquestGrid();
            }

            if (GAME_MODE === 'football') {
                if (this.sim.goalNetShake > 0) {
                    this.sim.goalNetShake *= 0.94; // Slower decay for more WOW factor
                    if (this.sim.goalNetShake < 0.2) this.sim.goalNetShake = 0;
                }
                this.drawGoalNet(this.sim.goalNetShake);
            }

            // Arena Rotation Disabled for Football Mode
            // if (this.sim.config.mode === 'football') {
            //    this.layers.arena.rotation = this.sim.arenaRotation;
            // }

            // 7. RACE OBSTACLES SYNC (OPTIMIZED)
            if (GAME_MODE === 'race') {
                const leadY = Math.max(this.sim.f1.y, this.sim.f2.y);
                const VIEW_DIST = 2000; // Tightened from 3000 to save GPU

                // Efficient Loop: Start from approximate index if sorted, or just iterate with early break
                // Since this.raceObsSprites is same order as this.raceObstacles (sorted by Y), we can skip.

                // Find visible range start (approximate)
                // We just iterate all because N < 500 is fast for simple bounds check in JS logic,
                // BUT updating PIXI transform is slow. So we skip update if forced invisible.

                let visibleCount = 0;
                this.raceObsSprites.forEach(item => {
                    const { sprite, data } = item;

                    // Optimization: Simple Y-Distance Check
                    // If way off screen, hide and SKIP matrix update
                    const distY = data.y - leadY;

                    if (distY > VIEW_DIST || distY < -VIEW_DIST) {
                        if (sprite.visible) sprite.visible = false;
                        return; // Skip math
                    }

                    if (!sprite.visible) sprite.visible = true;

                    // Update Poses only if visible
                    // sprite.position.y is already set, but we handle dynamic updates:

                    if (data.type === 'bar' || data.type === 'windmill') {
                        sprite.rotation = data.angle;
                    } else if (data.type === 'moving_block') {
                        sprite.position.x = data.x;
                    } else if (data.type === 'pulsing_circle') {
                        const scale = data.r / data.baseR;
                        sprite.scale.set(scale);
                    }
                    visibleCount++;
                });
            }

            this.updateHUD();

            // GOAL EFFECT & FLASH
            if (this.sim.isGoalSequence) {
                if (!this.goalFlashShown) {
                    this.goalFlashShown = true;
                    this.showGoalEffect();
                    // Screen Flash Overlay
                    const flash = new PIXI.Graphics().beginFill(0xffffff, 0.4).drawRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT).endFill();
                    this.layers.ui.addChild(flash);
                    setTimeout(() => this.layers.ui.removeChild(flash), 100);
                }
            } else {
                this.goalFlashShown = false;
            }

            if (this.sim.finished && !this.endScreenShown) {
                // VICTORY FLASH
                if (!this.victoryFlashShown) {
                    this.victoryFlashShown = true;

                    // Format text to only show the winner name or DRAW/STALEMATE
                    let rawText = this.sim.winnerText.toUpperCase();
                    if (rawText.includes(" WINS!")) rawText = rawText.replace(" WINS!", T('wins'));
                    if (rawText.includes(" DRAW!")) rawText = T('draw');
                    if (rawText.includes(" STALEMATE")) rawText = T('stalemate');
                    if (rawText.includes(" WINS")) rawText = rawText.replace(" WINS", T('wins'));

                    const winnerColor = this.sim.winnerId === 1 ? this.sim.f1.baseColor : this.sim.f2.baseColor;
                    const isDraw = rawText === T('draw') || rawText.includes(T('stalemate'));
                    const fillC = isDraw ? 0xffffff : parseInt(winnerColor.replace('#', '0x'));

                    const style = {
                        fontFamily: 'Inter', fontSize: 120, fontWeight: '900', fontStyle: 'normal',
                        fill: fillC, stroke: 0x000000, strokeThickness: 16,
                        dropShadow: true, dropShadowDistance: 15, dropShadowAngle: Math.PI / 4, dropShadowBlur: 15, dropShadowColor: 0x000000, dropShadowAlpha: 0.9,
                        letterSpacing: 2, padding: 40
                    };

                    const winText = new PIXI.Text(rawText, style);
                    winText.anchor.set(0.5);
                    winText.position.set(ARENA_CENTER_X, ARENA_CENTER_Y);

                    winText.scale.set(0.1);
                    winText.alpha = 0;

                    this.layers.ui.addChild(winText);

                    let winFrame = 0;
                    const animateWin = () => {
                        winFrame++;
                        if (!winText.destroyed) {
                            if (winFrame < 15) {
                                winText.scale.set(0.1 + (winFrame / 15) * 1.1); // Pop to 1.2
                                winText.alpha = winFrame / 15;
                            } else if (winFrame < 30) {
                                winText.scale.set(1.2 - ((winFrame - 15) / 15) * 0.2); // Settle down to 1.0
                            } else {
                                winText.scale.set(1.0 + Math.sin(winFrame * 0.1) * 0.05); // Smooth breathing
                            }

                            if (winFrame < 100) {
                                requestAnimationFrame(animateWin);
                            }
                        }
                    };
                    requestAnimationFrame(animateWin);
                }

                let cleanDesc = this.sim.winnerText.toUpperCase();
                if (cleanDesc.includes(" WINS!")) cleanDesc = cleanDesc.replace(" WINS!", T('wins'));
                else if (cleanDesc.includes(" WINS")) cleanDesc = cleanDesc.replace(" WINS", T('wins'));
                else if (cleanDesc.includes(" DRAW!")) cleanDesc = T('draw');
                else if (cleanDesc.includes(" STALEMATE")) cleanDesc = T('stalemate');
                
                let winDesc = cleanDesc;
                if (this.sim.config.mode === 'football') {
                    winDesc = `${this.sim.scores.p1} - ${this.sim.scores.p2}\n${cleanDesc}`;
                }
                setTimeout(() => this.showEndOverlay(winDesc), 1500);
                this.endScreenShown = true;
            }
        }
        drawConquestGrid() {
            if (!this.tileSprites) {
                this.tileSprites = [];
                const gridContainer = new PIXI.Container();
                gridContainer.y = (CANVAS_HEIGHT - (CONQUEST_ROWS * TILE_SIZE)) / 2;
                this.layers.arena.addChild(gridContainer);

                const c1 = parseInt(COLOR_NEON_RED.replace('#', '0x'));
                const c2 = parseInt(COLOR_NEON_BLUE.replace('#', '0x'));

                // Generate a reliable solid tile texture using Graphics (PIXI.Texture.WHITE is unreliable on some mobile WebGL)
                const tileGfx = new PIXI.Graphics();
                tileGfx.beginFill(0xffffff);
                tileGfx.drawRect(0, 0, 4, 4);
                tileGfx.endFill();
                const tileTexture = this.app.renderer.generateTexture(tileGfx);
                tileGfx.destroy();

                for (let r = 0; r < CONQUEST_ROWS; r++) {
                    this.tileSprites[r] = [];
                    for (let c = 0; c < CONQUEST_COLS; c++) {
                        const sprite = new PIXI.Sprite(tileTexture);
                        sprite.width = TILE_SIZE;
                        sprite.height = TILE_SIZE;
                        sprite.x = c * TILE_SIZE;
                        sprite.y = r * TILE_SIZE;
                        sprite.alpha = 0.45; // Higher visibility for mobile

                        const val = this.sim.grid[r][c];
                        sprite.tint = (val === 0 ? c1 : c2);
                        sprite._lastVal = val; // Store state for dirty checking

                        gridContainer.addChild(sprite);
                        this.tileSprites[r][c] = sprite;
                    }
                }
            } else {
                // UPDATE LOOP: Only update color if value changed (Dirty Check)
                const c1 = parseInt(COLOR_NEON_RED.replace('#', '0x'));
                const c2 = parseInt(COLOR_NEON_BLUE.replace('#', '0x'));

                for (let r = 0; r < CONQUEST_ROWS; r++) {
                    for (let c = 0; c < CONQUEST_COLS; c++) {
                        const val = this.sim.grid[r][c];
                        const sprite = this.tileSprites[r][c];
                        if (sprite._lastVal !== val) {
                            sprite.tint = (val === 0 ? c1 : c2);
                            sprite._lastVal = val;
                        }
                    }
                }
            }
        }




        showGoalEffect() {
            const goalContainer = new PIXI.Container();

            // Background Glow
            const glow = new PIXI.Graphics();
            glow.beginFill(0xffaa00, 0.3);
            glow.drawCircle(0, 0, 200);
            glow.endFill();

            // BlurFilter is very expensive on mobile GPUs, disable in performance mode
            if (!PERFORMANCE_MODE) {
                glow.filters = [new PIXI.filters.BlurFilter(30)];
            }
            goalContainer.addChild(glow);

            // Modern Goal Text with Gradient & Neon Effect
            const text = new PIXI.Text("GOAL!!!", {
                fontFamily: 'Inter',
                fontSize: 160,
                fontWeight: '900',
                fontStyle: 'italic',
                fill: [0xffffff, 0xffaa00], // White to Gold gradient
                stroke: 0x000000,
                strokeThickness: 12,
                dropShadow: true,
                dropShadowColor: 0xff4400,
                dropShadowAlpha: 0.8,
                dropShadowBlur: 20,
                dropShadowDistance: 0
            });
            text.anchor.set(0.5);
            goalContainer.addChild(text);

            goalContainer.position.set(ARENA_CENTER_X, ARENA_CENTER_Y);
            goalContainer.scale.set(0.1);
            goalContainer.alpha = 0;
            this.layers.ui.addChild(goalContainer);

            // Animation Loop (Manual Ticker Logic for this specific effect)
            let frame = 0;
            const animate = () => {
                frame++;
                if (frame < 10) {
                    // Zoom In
                    goalContainer.scale.set(0.1 + (frame / 10) * 1.1);
                    goalContainer.alpha = (frame / 10);
                } else if (frame < 50) {
                    // Subtle shaking and pulse
                    goalContainer.scale.set(1.2 + Math.sin(frame * 0.2) * 0.05);
                    text.rotation = Math.sin(frame * 0.5) * 0.02;
                } else {
                    // Zoom Out & Fade
                    goalContainer.scale.set(1.2 + (frame - 50) * 0.1);
                    goalContainer.alpha = 1 - (frame - 50) / 10;
                }

                if (frame < 60) {
                    requestAnimationFrame(animate);
                } else {
                    this.layers.ui.removeChild(goalContainer);
                }
            };
            requestAnimationFrame(animate);
        }

        showEndOverlay() {
            this.endScreenShown = true;

            // Create a DOM overlay for results (matching main menu light theme)
            const overlay = document.createElement('div');
            overlay.id = 'results-overlay';
            overlay.style.cssText = `
                position:absolute; top:0; left:0; width:100%; height:100%;
                background: #f2f4f8;
                display:flex; flex-direction:column; justify-content:center; align-items:center;
                z-index:9999999; font-family:'Rajdhani'; color:#1a1d21;
                opacity: 0; transform: scale(0.95); transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
                overflow: hidden;
            `;

            // Animated Background Grid (Injected directly for encapsulation)
            const gridBg = document.createElement('div');
            gridBg.style.cssText = `
                position: absolute; top: -50px; left: -50px; width: calc(100% + 100px); height: calc(100% + 100px);
                background-image: linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
                background-size: 50px 50px; z-index: -1; animation: gridScroll 20s linear infinite;
            `;
            overlay.appendChild(gridBg);

            // Trigger animation next frame
            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                overlay.style.transform = 'scale(1)';
            });

            let winDesc = this.sim.winnerText;
            if (GAME_MODE === 'football') {
                winDesc = `${this.sim.scores.p1} - ${this.sim.scores.p2}\n${this.sim.winnerText}`;
            }

            let htmlWinColor = '#1a1d21';
            if (this.sim.winnerId === 1) htmlWinColor = COLOR_NEON_RED;
            else if (this.sim.winnerId === 2) htmlWinColor = COLOR_NEON_BLUE;
            if (this.sim.winnerText === "IT'S A DRAW!" || this.sim.winnerText.includes("STALEMATE")) htmlWinColor = '#1a1d21';

            // HTML Structure
            const contentDiv = document.createElement('div');
            contentDiv.style.cssText = "display:flex; flex-direction:column; align-items:center; gap:25px; z-index:10; width:100%; max-width:400px; padding:20px;";

            contentDiv.innerHTML = `
                <div style="font-family:'Inter'; font-size:12px; color:#889096; letter-spacing:4px; font-weight:700;">BATTLE CONCLUDED</div>
                
                <div style="font-family:'Orbitron'; font-size:48px; font-weight:900; text-align:center; line-height:1.1; color:${htmlWinColor}; margin-bottom:20px; text-shadow: 0 4px 15px ${htmlWinColor}44;">
                    ${winDesc.replace('\n', '<br>')}
                </div>
                
                <button id="btn-save-video" style="
                    width:100%; padding:18px; border:none; border-radius:16px;
                    background: #ff6600; color: white;
                    font-family:'Inter'; font-weight:700; font-size:14px; letter-spacing:1px;
                    box-shadow: 0 10px 20px rgba(255, 102, 0, 0.3);
                    cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px;
                    transition: transform 0.2s;
                ">
                    <span></span> SAVE REPLAY
                </button>

                <button id="btn-end-menu" style="
                    width:100%; padding:18px; border:none; border-radius:16px;
                    background: white; color: #1a1d21;
                    font-family:'Inter'; font-weight:700; font-size:14px; letter-spacing:1px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
                    cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px;
                    transition: transform 0.2s; border: 1px solid #e1e4e8;
                ">
                    <span></span> RETURN TO MENU
                </button>
            `;

            overlay.appendChild(contentDiv);
            document.body.appendChild(overlay);

            // Button Animations
            const addBounce = (btn) => {
                btn.onmousedown = () => btn.style.transform = "scale(0.96)";
                btn.onmouseup = () => btn.style.transform = "scale(1)";
                btn.ontouchstart = () => btn.style.transform = "scale(0.96)";
                btn.ontouchend = () => btn.style.transform = "scale(1)";
            };
            addBounce(document.getElementById('btn-save-video'));
            addBounce(document.getElementById('btn-end-menu'));

            // Ensure ticker is stopped but KEEP the recorder running so blob is captured.
            if (app && app.ticker) app.ticker.stop();

            const saveBtn = document.getElementById('btn-save-video');
            saveBtn.onclick = () => {
                if (saveBtn.disabled) return;

                const triggerHQ = () => {
                    saveBtn.disabled = true;
                    saveBtn.innerText = "INITIALIZING HQ RENDER...";
                    createLoadingOverlay();
                    startHighQualityRender(
                        (pct, status) => updateLoadingProgress(pct, status),
                        async (blob, ext, hqDuration) => {
                            if (blob) {
                                await downloadVideo(blob, ext, hqDuration);
                                // The downloadVideo function now handles the success UI and reload
                            } else {
                                alert("Render Failed - Missing Seed or Data");
                                window.location.reload();
                            }
                        }
                    );
                };

                const processExport = () => {
                    if (recordedBlob && recordedBlob.size > 0) {
                        saveBtn.disabled = true;
                        saveBtn.innerText = ">> SAVING...";
                        if (typeof createLoadingOverlay === 'function') createLoadingOverlay();
                        updateLoadingProgress(10, "INITIALIZING EXPORT...");

                        downloadVideo().then(success => {
                            if (!success) {
                                saveBtn.disabled = false;
                                saveBtn.innerText = "SAVE FAILED";
                            }
                        });
                    } else {
                        triggerHQ();
                    }
                };

                if (mediaRecorder && mediaRecorder.state !== 'inactive') {
                    saveBtn.innerText = ">> FINALIZING...";
                    saveBtn.disabled = true;
                    mediaRecorder.stop();
                    const checkInterval = setInterval(() => {
                        if (recordedBlob && recordedBlob.size > 0) {
                            clearInterval(checkInterval);
                            processExport();
                        }
                    }, 200);
                } else {
                    processExport();
                }
            };
            // Menu Handler
            document.getElementById('btn-end-menu').onclick = () => {
                window.location.href = 'play.php';
            };
        }
    }

    // 1.5 GAME LIFECYCLE HANDLERS
    // simulation and renderer are now global
    const state = { audio: new SoundManager() };

    // VIDEO RECORDING SYSTEM (Optimized MediaRecorder)
    // -------------------------------------------------------------
    let mediaRecorder = null;
    let videoChunks = [];
    let recordedBlob = null;
    let recordedExt = 'webm';

    let recStartTime = 0;
    let recDuration = 0;

    function startRecording() {
        try {
            if (!app || !app.view) return;
            console.log("Starting Audio-Logged Recording...");

            if (state.audio) {
                state.audio.init();
                state.audio.resume();
                state.audio.startRecordingMode();
            }

            videoChunks = [];
            recordedBlob = null;
            recStartTime = Date.now();

            const videoStream = app.view.captureStream(RECORDING_FPS);
            const tracks = [...videoStream.getVideoTracks()];
            
            if (state.audio && state.audio.recordingDestination) {
                const audioTracks = state.audio.recordingDestination.stream.getAudioTracks();
                if (audioTracks.length > 0) {
                    tracks.push(audioTracks[0]);
                }
            }
            
            const combinedStream = new MediaStream(tracks);

            const types = [
                'video/mp4; codecs="avc1.42E01E, mp4a.40.2"', // High compatibility Baseline / AAC
                'video/mp4; codecs="avc1.4D401E, mp4a.40.2"', // Main Profile
                'video/mp4; codecs=avc1',
                'video/mp4',
                'video/webm;codecs=h264'
            ];
            let mime = 'video/webm';
            for (let t of types) { if (MediaRecorder.isTypeSupported(t)) { mime = t; break; } }

            recordedExt = mime.includes('mp4') ? 'mp4' : 'webm';
            console.log("Recording MIME:", mime);

            mediaRecorder = new MediaRecorder(combinedStream, {
                mimeType: mime,
                videoBitsPerSecond: RECORDING_FPS === 60 ? 4000000 : 2000000,
                audioBitsPerSecond: 128000
            });

            // SAFETY: Stop recording if it exceeds 150s to prevent OOM
            setTimeout(() => {
                if (mediaRecorder && mediaRecorder.state === 'recording') {
                    console.warn("Safety: Stopping long recording (>150s)");
                    mediaRecorder.stop();
                }
            }, 150000);

            mediaRecorder.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) videoChunks.push(e.data);
            };

            mediaRecorder.onstop = () => {
                recordedBlob = new Blob(videoChunks, { type: mime });
                recDuration = (Date.now() - recStartTime) / 1000;
                console.log("Recording Finished. Size:", recordedBlob.size, "Duration:", recDuration);
                if (state.audio) state.audio.stopRecordingMode();
            };

            mediaRecorder.start();
        } catch (e) {
            console.error("Recording Error:", e);
        }
    }

    function stopRecording() {
        try {
            if (mediaRecorder && mediaRecorder.state !== 'inactive') {
                mediaRecorder.stop();
            }
            if (state.audio) state.audio.stopRecordingMode();
        } catch (e) { }
    }

    async function downloadVideo(blobOverride = null, extOverride = null, durationOverride = null) {
        const targetBlob = blobOverride || recordedBlob;
        const targetExt = extOverride || recordedExt;
        const duration = durationOverride || recDuration || 10.0;

        if (!targetBlob || targetBlob.size === 0) {
            console.error("No blob found");
            return false;
        }

        console.log("Exporting Video (Async)... Duration:", duration);

        try {
            // 1. Render High Quality Audio (ONLY for Mobile Flutter Export)
            let audioBinary = null;
            if (window.flutter_inappwebview && state.audio && state.audio.audioLogs.length > 0) {
                console.log("Rendering Audio Track...");
                if (typeof updateLoadingProgress === 'function') {
                    updateLoadingProgress(30, "MIXING HIGH-QUALITY AUDIO...");
                }
                audioBinary = await state.audio.renderAudio(duration + 0.5); // Returns Uint8Array

                // CRITICAL: Give browser a breath to GC audio logs and buffers
                await new Promise(r => setTimeout(r, 600));
                state.audio.audioLogs = [];
            }

            if (typeof updateLoadingProgress === 'function') {
                updateLoadingProgress(70, "COMPILING VIDEO STREAM...");
            }

            // 2. Send to Flutter via Base64 chunks (JSON integer arrays crash the bridge)
            if (window.flutter_inappwebview) {
                console.log("Transmitting data via Base64 Chunked Bridge...");
                const transferId = Math.random().toString(36).substring(7);

                // Helper: Convert Uint8Array to Base64 string (bridge-safe)
                const uint8ToBase64 = (uint8Array) => {
                    let binaryStr = '';
                    const len = uint8Array.length;
                    for (let i = 0; i < len; i++) {
                        binaryStr += String.fromCharCode(uint8Array[i]);
                    }
                    return btoa(binaryStr);
                };

                // Stream from Blob in small base64 chunks
                const sendChunkedFromBlob = async (name, blob, baseProgress, maxProgressRange) => {
                    if (!blob || blob.size === 0) return;
                    const CHUNK_SIZE = 1024 * 256; // 256KB raw = ~341KB base64
                    const totalChunks = Math.ceil(blob.size / CHUNK_SIZE);

                    for (let i = 0; i < totalChunks; i++) {
                        const start = i * CHUNK_SIZE;
                        const end = Math.min(start + CHUNK_SIZE, blob.size);
                        const chunkBlob = blob.slice(start, end);

                        const chunkArrayBuffer = await chunkBlob.arrayBuffer();
                        const chunkUint8 = new Uint8Array(chunkArrayBuffer);
                        const chunkBase64 = uint8ToBase64(chunkUint8);

                        const chunkProgress = Math.floor(baseProgress + ((i / totalChunks) * maxProgressRange));
                        updateLoadingProgress(chunkProgress, `SENDING ${name.toUpperCase()} DATA (${Math.floor(((i + 1) / totalChunks) * 100)}%)...`);

                        await window.flutter_inappwebview.callHandler('receiveChunk', name, chunkBase64, i, totalChunks, transferId);
                        await new Promise(r => setTimeout(r, 10)); // Allow GC
                    }
                };

                // Stream from Uint8Array in small base64 chunks
                const sendChunkedFromArray = async (name, bytes, baseProgress, maxProgressRange) => {
                    if (!bytes) return;
                    const CHUNK_SIZE = 1024 * 256; // 256KB
                    const totalChunks = Math.ceil(bytes.length / CHUNK_SIZE);

                    for (let i = 0; i < totalChunks; i++) {
                        const start = i * CHUNK_SIZE;
                        const end = Math.min(start + CHUNK_SIZE, bytes.length);
                        const chunk = bytes.slice(start, end);
                        const chunkBase64 = uint8ToBase64(chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk));

                        const chunkProgress = Math.floor(baseProgress + ((i / totalChunks) * maxProgressRange));
                        updateLoadingProgress(chunkProgress, `SENDING ${name.toUpperCase()} DATA (${Math.floor(((i + 1) / totalChunks) * 100)}%)...`);

                        await window.flutter_inappwebview.callHandler('receiveChunk', name, chunkBase64, i, totalChunks, transferId);
                        await new Promise(r => setTimeout(r, 10)); // Allow GC
                    }
                };

                await sendChunkedFromBlob('video', targetBlob, 70, 20);
                await sendChunkedFromArray('audio', audioBinary, 90, 5);

                updateLoadingProgress(95, "FINALIZING SAVE...");
                console.log("Transmission Complete. Requesting Native Save ID:", transferId);
                const result = await window.flutter_inappwebview.callHandler('finalizeSaveWithAudio', transferId, targetExt);

                if (result === "ERROR") throw new Error("Native Processing Failed");

                // CRITICAL Cleanup
                if (recordedBlob) recordedBlob = null;
                audioBinary = null;
                state.audio.audioLogs = [];
                // REMOVED AUTO-RELOAD: Let the user see the success message or error
            } else {
                console.log("Browser Mode Detect");
                setTimeout(() => {
                    const a = document.createElement('a');
                    a.style.display = 'none';
                    const url = window.URL.createObjectURL(targetBlob);
                    a.href = url;
                    a.download = `BallWarArena_Replay.${targetExt}`;
                    document.body.appendChild(a);
                    a.click();
                    window.URL.revokeObjectURL(url);

                    // Show success on overlay and reload for desktop too
                    const ov = document.getElementById('loading-overlay');
                    if (ov) {
                        ov.innerHTML = `
                            <div style="font-size:30px; margin-bottom:20px;">🎉</div>
                            <div style="font-family:'Inter'; font-weight:900; letter-spacing:2px; color: #fff;">VIDEO SAVED!</div>
                            <div style="margin-top:10px; color:#aaa; font-size:12px;">Returning to Menu in 3s...</div>
                        `;
                    }
                    setTimeout(() => {
                        window.location.href = window.flutter_inappwebview ? 'index.html' : 'play.php';
                    }, 3000);
                }, 1000);
            }
            return true;
        } catch (e) {
            console.error("Export failed:", e);
            if (typeof updateLoadingProgress === 'function') {
                updateLoadingProgress(0, "ERROR: " + (e.message || "Transfer Failed"));
            }
            return false;
        }
    }

    // --- LOADING OVERLAY UI ---
    // --- NEW LOADING OVERLAY REDESIGN (CYBERPUNK) ---
    function createLoadingOverlay() {
        const old = document.getElementById('loading-overlay');
        if (old) old.remove();

        const ov = document.createElement('div');
        ov.id = 'loading-overlay';
        ov.style.cssText = `
            position: fixed !important; top: 0 !important; left: 0 !important; width: 100% !important; height: 100% !important;
            background: #000000 !important; 
            z-index: 2147483647 !important;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            font-family: 'Inter', sans-serif; color: #fff;
            background-image: 
                radial-gradient(circle at 50% 50%, #111 0%, #000 70%),
                linear-gradient(0deg, rgba(0, 240, 255, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 240, 255, 0.05) 1px, transparent 1px);
            background-size: 100% 100%, 40px 40px, 40px 40px;
        `;
        ov.innerHTML = `
            <style>
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                @keyframes pulse-neon { 0%, 100% { text-shadow: 0 0 10px #00f0ff, 0 0 20px #00f0ff; } 50% { text-shadow: 0 0 5px #00f0ff, 0 0 10px #00f0ff; } }
                .loader-ring {
                    width: 80px; height: 80px;
                    border: 4px solid rgba(0, 240, 255, 0.1);
                    border-top: 4px solid #00f0ff;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
                    margin-bottom: 30px;
                }
            </style>
            
            <div class="loader-ring"></div>

            <div style="font-size: 24px; font-weight: 900; letter-spacing: 4px; color: #fff; text-transform:uppercase; animation: pulse-neon 2s infinite;">
                PROCESSING
            </div>
            
            <div id="loading-status" style="font-size: 12px; color: #888; letter-spacing: 2px; margin-top: 10px; margin-bottom: 40px; font-weight: 500;">
                INITIALIZING RENDER PROTOCOL...
            </div>

            <!-- Cyberpunk Progress Bar -->
            <div style="width: 80%; max-width: 320px; height: 20px; background: #111; border: 1px solid #333; position: relative;">
                <div id="loading-bar" style="width: 0%; height: 100%; background: #00f0ff; box-shadow: 0 0 15px #00f0ff;"></div>
            </div>
            
            <div id="loading-pct" style="margin-top: 15px; font-weight:bold; font-size: 14px; color: #00f0ff; font-family: monospace;">0%</div>
            
            <div style="margin-top: 60px; font-size: 10px; color: #444; letter-spacing: 1px; text-transform: uppercase; text-align: center; line-height: 1.6;">
                <span style="color:#666">SYSTEM:</span> DON'T CLOSE THE APP<br>
                <span style="color:#666">TASK:</span> HIGH QUALITY RENDERING
            </div>
        `;
        document.body.appendChild(ov);
    }

    function updateLoadingProgress(pct, statusText) {
        const bar = document.getElementById('loading-bar');
        const txt = document.getElementById('loading-pct');
        const status = document.getElementById('loading-status');

        if (bar && txt) {
            bar.style.width = pct + "%";
            txt.innerText = ">> " + Math.floor(pct) + "% <<";
        }
        if (status && statusText) {
            status.innerHTML = statusText.toUpperCase();
            if (statusText.includes("Saving")) {
                status.style.color = "#00ff00";
            }
        }
    }

    function removeLoadingOverlay() {
        // Do not remove, let reload handle it to prevent flicker
        const status = document.getElementById('loading-status');
        if (status) status.innerHTML = "DONE. RELOADING...";
    }

    // --- DETERMINISTIC REPLAY RENDERER ---
    function startHighQualityRender(onProgress, onDone) {
        console.log("Starting HQ Render...");

        try {
            // 1. ULTRA QUALITY SETTINGS FOR VIDEO
            const backupSettings = {
                perf: PERFORMANCE_MODE,
                part: PARTICLE_MULTIPLIER,
                shadow: SHADOW_BLUR_MULTIPLIER,
                skip: SKIP_GRID_ANIM
            };

            // Enable MAX Quality for Video
            PERFORMANCE_MODE = false;
            PARTICLE_MULTIPLIER = 1.5; // More particles!
            SHADOW_BLUR_MULTIPLIER = 1.0; // Shadows ON
            SKIP_GRID_ANIM = false;

            // 4K 60FPS UPGRADE FOR BROWSER (Desktop)
            // If we are on desktop browser, we force 2x scale for 4K (2160x3840)
            // 1.5x scale (1620x2880) is ultra-sharp but much more stable for encoders
            const isDesktop = !window.flutter_inappwebview && !isMobile;
            const hqScale = isDesktop ? 1.5 : RENDER_SCALE;
            
            if (isDesktop) {
                console.log("HQ Render: Applying 4K Desktop Scale (2.0x)");
                app.renderer.resize(CANVAS_WIDTH * hqScale, CANVAS_HEIGHT * hqScale);
                app.stage.scale.set(hqScale);
            }

            // Force refresh textures for HQ only if cache is empty
            if (!TextureCache.saw) TextureCache.generate(app.renderer);
            
            // PRE-WARM AUDIO: Generate all buffers before render to avoid micro-stutter on first hit
            if (state.audio) state.audio.init();

            const data = JSON.parse(localStorage.getItem('ballWarData') || '{}');

            if (!data.seed) {
                console.error("No replay data found in localStorage");
                onDone(null, 'webm');
                return;
            }

            // RESTORE REPLAY CONFIG (Physics)
            if (data.replay_FIGHTER_RADIUS) FIGHTER_RADIUS = data.replay_FIGHTER_RADIUS;
            if (data.replay_INITIAL_SPEED) INITIAL_SPEED = data.replay_INITIAL_SPEED;
            if (data.replay_GAME_MODE) GAME_MODE = data.replay_GAME_MODE;
            if (data.replay_GAME_DURATION) window.GAME_DURATION = data.replay_GAME_DURATION;
            if (data.replay_GOAL_WIDTH) GOAL_WIDTH = data.replay_GOAL_WIDTH;
            if (data.replay_ARENA_SHAPE) GAME_ARENA_SHAPE = data.replay_ARENA_SHAPE;
            const gameSpeed = data.replay_GAME_SPEED || data.replay_gameSpeed || 1.0;
            window.IS_HQ_RENDER = true;

            // Note: BattleSimulation constructor usually handles RNG seed, but globals affect physics logic
            const replaySim = new BattleSimulation(data.seed, data.replay_P1_IMG || data.img1, data.replay_P2_IMG || data.img2, data.replay_P1_NAME || data.name1, data.replay_P2_NAME || data.name2, state.audio, gameSpeed);

            app.ticker.stop();

            // CLEAN STAGE TO PREVENT GHOSTING (Double HUD/Arena)
            try {
                if (app.stage && typeof app.stage.removeChildren === 'function') {
                    app.stage.removeChildren();
                } else {
                    while (app.stage.children.length > 0) {
                        app.stage.removeChild(app.stage.children[0]);
                    }
                }
            } catch (stageErr) {
                console.warn("Stage clear warning:", stageErr);
            }

            simulation = replaySim;
            renderer = new PixiBridge(app, simulation);
            renderer.sync();

            const canvas = app.view;
            if (!canvas) {
                console.error("Canvas not found");
                onDone(null, 'webm');
                return;
            }

            const videoStream = canvas.captureStream(60); // HQ render always 60fps
            const tracks = [...videoStream.getVideoTracks()];

            if (state.audio && state.audio.recordingDestination) {
                const audioStream = state.audio.recordingDestination.stream;
                const audioTracks = audioStream.getAudioTracks();

                if (audioTracks.length > 0) {
                    console.log("HQ Render: Audio track detected. Merging...");
                    const audioTrack = audioTracks[0];
                    audioTrack.enabled = true; // Force enabled for capture
                    tracks.push(audioTrack);
                } else {
                    console.warn("HQ Render: No audio tracks found in destination!");
                }
            }

            const combinedStream = new MediaStream(tracks);

            // FORMAT: Prefer MP4/H.264 with AAC for widest mobile/social compatibility
            const types = [
                'video/mp4; codecs="avc1.42E01E, mp4a.40.2"',
                'video/mp4; codecs="avc1.4D401E, mp4a.40.2"',
                'video/mp4; codecs=avc1',
                'video/mp4',
                'video/webm;codecs=h264'
            ];
            let mime = '';
            for (let t of types) {
                if (MediaRecorder.isTypeSupported(t)) { mime = t; break; }
            }
            if (!mime) mime = 'video/webm';

            console.log("Exporting with MIME:", mime);
            const ext = mime.includes('mp4') ? 'mp4' : 'webm';

            let recorder;
            try {
                // BITRATE OPTIMIZATION: 
                // BROWSER (Desktop): 10Mbps (High Quality yet stable)
                const hqDuration = (GAME_MODE === 'race') ? 90 : window.GAME_DURATION;
                let bitrate = isDesktop ? 10000000 : 3000000;
                if (!isDesktop) {
                    if (GAME_MODE === 'race') bitrate = 1500000;
                    else if (hqDuration > 100) bitrate = 1200000;
                    else if (hqDuration > 60) bitrate = 1800000;
                }

                recorder = new MediaRecorder(combinedStream, {
                    mimeType: mime,
                    videoBitsPerSecond: bitrate,
                    audioBitsPerSecond: 128000
                });
            } catch (e) {
                console.warn("MediaRecorder init failed, trying fallback:", e);
                try {
                    recorder = new MediaRecorder(combinedStream);
                } catch (e2) {
                    console.error("MediaRecorder completely failed:", e2);
                    onDone(null, 'webm');
                    return;
                }
            }

            const chunks = [];

            recorder.ondataavailable = e => {
                if (e.data && e.data.size > 0) chunks.push(e.data);
            };

            recorder.onerror = (e) => {
                console.error("MediaRecorder error:", e);
                onDone(null, 'webm');
            };

            recorder.onstop = () => {
                console.log("Recording stopped, chunks:", chunks.length);
                if (chunks.length === 0) {
                    console.error("No chunks recorded!");
                    onDone(null, 'webm');
                    return;
                }
                const blob = new Blob(chunks, { type: mime });
                console.log("Blob created:", blob.size, "bytes");

                // Restore Settings (Just in case, though reload happens anyway)
                PERFORMANCE_MODE = backupSettings.perf;
                PARTICLE_MULTIPLIER = backupSettings.part;
                SHADOW_BLUR_MULTIPLIER = backupSettings.shadow;
                SKIP_GRID_ANIM = backupSettings.skip;

                // UPDATE UI: SAVING
                if (typeof updateLoadingProgress === 'function') {
                    updateLoadingProgress(100, "Saving to Gallery...");
                }

                const finalDuration = frames / 60;
                onDone(blob, ext, finalDuration);

                // RELOAD DELAY: Removed auto-reload because it might be killing the process too early.
                // The main handler in downloadVideo now handles the reload after success.
                console.log("Video chunk processing done.");
            };

            // Start recording. 1000ms timeslice is standard and stable.
            recorder.start(1000);
            console.log("Recording started...");

            let frames = 0;
            const baseDuration = (GAME_MODE === 'race') ? Math.min(120, Math.max(90, window.GAME_DURATION)) : window.GAME_DURATION;
            const MAX_FRAMES = baseDuration * 60 + 120;
            const TARGET_FPS = 60; 
            const FRAME_MS = 1000 / TARGET_FPS;

            function renderStep() {
                const startTime = performance.now();
                try {
                    if (simulation.finished || frames > MAX_FRAMES) {
                        console.log("Render complete, frames:", frames);
                        if (recorder.state === 'recording') {
                            if (typeof updateLoadingProgress === 'function') {
                                updateLoadingProgress(100, "Finalizing Video...");
                            }
                            recorder.requestData();
                            setTimeout(() => recorder.stop(), 500); // 500ms buffer for last chunks
                        }
                        return;
                    }

                    // 1:1 Simulation to Render Ratio (60 FPS)
                    simulation.update();

                    renderer.sync();
                    renderer.updateHUD();

                    // CRITICAL: Actually render to canvas
                    app.renderer.render(app.stage);

                    frames++; // Count simulation frames
                    // ULTIMATE OPTIMIZATION: Throttle UI updates to once per 10 frames to prevent crash
                    if (onProgress && frames % 10 === 0) {
                        onProgress((frames / MAX_FRAMES) * 100, `Frame: ${frames}/${MAX_FRAMES}`);
                    }

                    // Calculate delay to lock to 60 FPS
                    const elapsed = performance.now() - startTime;
                    const delay = Math.max(0, FRAME_MS - elapsed);

                    setTimeout(renderStep, delay);
                } catch (renderError) {
                    console.error("Render step error:", renderError);
                    if (recorder.state === 'recording') {
                        recorder.stop();
                    }
                }
            }

            // WARM UP: 100ms delay before renderStep allows the MediaRecorder to 
            // process its first 'start' event chunk so the audio/video tracks are perfectly aligned
            setTimeout(renderStep, 100);

        } catch (error) {
            console.error("startHighQualityRender error:", error);
            onDone(null, 'webm');
        }
    }


    function initBattle() {
        try {
            window.IS_HQ_RENDER = false;
            const data = JSON.parse(localStorage.getItem('ballWarData') || '{}');
            state.audio.init();
            TextureCache.generate(app.renderer);
            // 1. Initialize Simulation
            // NEW: Enhanced randomization for Race Mode.
            // Uses high-precision clock + random salt to ensure unique seeds every time.
            const randomSalt = Math.random().toString(36).substring(2, 10);
            const seed = (Date.now() + "_" + randomSalt);

            console.log("Starting Battle with Seed:", seed, "Speed:", data.game_speed); // Debug
            simulation = new BattleSimulation(seed, data.img1, data.img2, data.name1, data.name2, state.audio, data.game_speed || 1.0);
            renderer = new PixiBridge(app, simulation);
            renderer.sync();
            renderer.updateHUD();
        } catch (e) {
            console.error("Initialization Error:", e);
        }
    }

    function runBattle() {
        try {
            // Countdown Logic
            const countStyle = {
                fontFamily: 'Orbitron', fontSize: 200, fontWeight: '900',
                fill: 0xffffff, stroke: 0x000000, strokeThickness: 14,
                dropShadow: true, dropShadowDistance: 12, dropShadowAngle: Math.PI / 4,
                dropShadowBlur: 10, dropShadowColor: 0x000000, dropShadowAlpha: 0.9,
                letterSpacing: 5
            };
            const countText = new PIXI.Text('3', countStyle);
            countText.anchor.set(0.5); countText.position.set(ARENA_CENTER_X, ARENA_CENTER_Y);
            app.stage.addChild(countText);

            let count = 3;
            const countInterval = setInterval(() => {
                count--;
                if (count > 0) {
                    countText.text = count;
                    state.audio.sfxCountdown();
                } else if (count === 0) {
                    countText.text = "FIGHT!";
                    countText.style.fill = 0xff0040;
                    state.audio.sfxFight();
                } else {
                    clearInterval(countInterval);
                    app.stage.removeChild(countText);
                    startRecording();
                }
            }, 1000);

            // Continuous sync but NO simulation update during countdown
            const countdownSync = () => {
                renderer.sync();
                renderer.updateHUD();
                if (count <= -1) {
                    app.ticker.remove(countdownSync);
                    const battleLoop = (delta) => {
                        if (simulation.finished) {
                            app.ticker.remove(battleLoop);
                            return;
                        }
                        simulation.update();
                        renderer.sync();
                        renderer.updateHUD();
                    };
                    app.ticker.add(battleLoop);
                }
            };
            app.ticker.add(countdownSync);
            state.audio.sfxCountdown();
        } catch (e) {
            console.error(e);
        }
    }

    // Initialize immediately so user can see the balls behind the overlay
    initBattle();

    const startOverlay = document.createElement('div');
    startOverlay.id = 'battle-overlay';
    startOverlay.style.cssText = `
        position:absolute; top:0; left:0; width:100%; height:100%;
        background: rgba(242, 244, 248, 0.2);
        backdrop-filter: blur(2px);
        transform: translateZ(0); will-change: transform, backdrop-filter;
        display:flex; flex-direction: column; justify-content:center; align-items:center;
        z-index:999999; color:#1a1d21; font-family:'Inter';
        user-select:none; -webkit-tap-highlight-color:transparent;
        transition: opacity 0.4s;
    `;
    startOverlay.innerHTML = `
        <div style="text-align:center; margin-bottom: 30px;">
            <div style="font-size:12px; color: #ff6600; letter-spacing: 5px; margin-bottom: 5px; font-weight: 800; animation: pulse 1.5s infinite;">
            </div>
            <div id="btn-tap-fight" style="font-size:44px; font-weight: 900; letter-spacing: 2px; color: #1a1d21; text-shadow: 0 5px 15px rgba(0,0,0,0.1); cursor: pointer; padding: 15px; transition: 0.2s;">
                TAP TO FIGHT
            </div>
        </div>

        <div style="width: 85%; max-width: 420px; background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(12px); transform: translateZ(0); will-change: transform, backdrop-filter; padding: 25px; border-radius: 16px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); border: 1px solid rgba(255,255,255,0.5); display: flex; flex-direction: column; gap: 20px;">
            
            <!-- SIZE & SPEED -->
            <div style="display: grid; grid-template-columns: ${GAME_MODE === 'race' ? '1fr' : '1fr 1fr'}; gap: 15px;">
                <div>
                    <div style="display:flex; justify-content: space-between; font-size: 10px; color: #889096; margin-bottom: 8px; letter-spacing: 1px; font-weight: 700;">
                        BALL SIZE <span id="ov-radius-val">50</span>
                    </div>
                    <input type="range" id="ov-radius-slider" min="30" max="90" value="${FIGHTER_RADIUS}" style="width: 100%;">
                </div>
                ${GAME_MODE === 'race' ? '' : `
                <div>
                    <div style="display:flex; justify-content: space-between; font-size: 10px; color: #889096; margin-bottom: 8px; letter-spacing: 1px; font-weight: 700;">
                        SPEED <span id="ov-speed-val" style="color: #ff6600;">9</span>
                    </div>
                    <input type="range" id="ov-speed-slider" min="5" max="35" value="${INITIAL_SPEED}" style="width: 100%;">
                </div>
                `}
            </div>

            ${GAME_MODE === 'football' ? `
            <div>
                 <div style="display:flex; justify-content: space-between; font-size: 10px; color: #889096; margin-bottom: 8px; letter-spacing: 1px; font-weight: 700;">
                     GOAL WIDTH <span id="ov-goal-val">${GOAL_WIDTH}</span>
                 </div>
                 <input type="range" id="ov-goal-slider" min="150" max="400" step="10" value="${GOAL_WIDTH}" style="width: 100%;">
            </div>
            ` : ``}

            <!-- WINNER SELECTION (Classic Only) -->
            ${GAME_MODE === 'conquest' ? `
            <div>
                 <div style="font-size: 10px; color: #1a1d21; margin-bottom: 10px; letter-spacing: 2px; text-align: center; opacity: 0.8; font-weight: 800;">BATTLE DURATION</div>
                 <div style="display:flex; justify-content: space-between; font-size: 10px; color: #889096; margin-bottom: 4px;">
                    <span id="ov-time-val">60s</span>
                 </div>
                 <input type="range" id="ov-time-slider" min="30" max="180" step="30" value="60" style="width: 100%;">
                 <div style="display:flex; justify-content: space-between; font-size: 9px; color: #555; margin-top:2px;">
                    <span>30s</span><span>180s</span>
                 </div>
            </div>
            ` : ``}

            <!-- SCOREBOARD SIZE (Except Race Mode) -->
            ${GAME_MODE !== 'race' ? `
            <div>
                 <div style="display:flex; justify-content: space-between; font-size: 10px; color: #889096; margin-bottom: 8px; letter-spacing: 1px; font-weight: 700;">
                     SCOREBOARD SIZE <span id="ov-score-scale-val">${SCOREBOARD_SCALE.toFixed(1)}x</span>
                 </div>
                 <input type="range" id="ov-score-scale-slider" min="0.5" max="2.0" step="0.1" value="${SCOREBOARD_SCALE}" style="width: 100%;">
            </div>
            ` : ``}

            <div style="margin-top: 5px;">
                <div style="display:flex; justify-content: space-between; font-size: 10px; color: #889096; margin-bottom: 8px; letter-spacing: 1px; font-weight: 700;">
                    VIDEO FPS <span id="ov-fps-val" style="color: #1a1d21;">30</span>
                </div>
                <div style="display: flex; gap: 10px;">
                    <button class="ov-btn active" id="btn-fps-30">30 FPS</button>
                    <button class="ov-btn" id="btn-fps-60">60 FPS</button>
                </div>
            </div>

            <button id="ov-btn-menu" style="margin-top: 10px; background: transparent; border: 1px solid #ced4da; color: #889096; padding: 12px; font-family: 'Inter'; font-size: 10px; letter-spacing: 2px; cursor: pointer; border-radius: 8px; transition: 0.3s; font-weight: 700;">
                BACK TO MENU
            </button>
        </div >

    <style>
        @keyframes pulse {
            0 % { opacity: 0.5; transform: scale(0.98); }
                50% {opacity: 1; transform: scale(1); }
        100% {opacity: 0.5; transform: scale(0.98); }
            }
        #btn-tap-fight:hover {transform: scale(1.05); }
        #ov-btn-menu:hover {border - color: #ff6600; color: #ff6600; }
        .ov-btn {
            flex: 1; background: #fff; border: 1px solid #e1e4e8; color: #1a1d21;
        padding: 12px 5px; font-family: 'Inter'; font-size: 9px; font-weight: 700;
        cursor: pointer; transition: 0.2s; border-radius: 8px;
            }
        .ov-btn.active {border - color: #ff6600; color: #fff; background: #ff6600; box-shadow: 0 4px 10px rgba(255, 102, 0, 0.3); }
        input[type=range] {-webkit - appearance: none; background: #e1e4e8; height: 6px; border-radius: 3px; outline: none; }
        input[type=range]::-webkit-slider-thumb {-webkit - appearance: none; width: 22px; height: 22px; background: #fff; border-radius: 50%; border: 4px solid #ff6600; cursor: pointer; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
    </style>
`;
    document.body.appendChild(startOverlay);

    // --- Overlay Interactions ---
    const rSlider = document.getElementById('ov-radius-slider');
    const sSlider = document.getElementById('ov-speed-slider');
    const rVal = document.getElementById('ov-radius-val');
    const sVal = document.getElementById('ov-speed-val');
    const goalSlider = document.getElementById('ov-goal-slider');
    const goalVal = document.getElementById('ov-goal-val');
    const btnFight = document.getElementById('btn-tap-fight');
    const btnMenu = document.getElementById('ov-btn-menu');

    btnMenu.onclick = (e) => {
        e.stopPropagation();
        window.location.href = 'play.php';
    };

    rSlider.oninput = (e) => {
        FIGHTER_RADIUS = parseInt(e.target.value);
        rVal.textContent = FIGHTER_RADIUS;
        // Update live preview
        if (simulation) {
            simulation.f1.radius = FIGHTER_RADIUS;
            simulation.f2.radius = FIGHTER_RADIUS;
            // Force visual sync
            renderer.sync();
        }
    };
    rSlider.onclick = (e) => e.stopPropagation();

    if (sSlider) {
        sSlider.oninput = (e) => {
            INITIAL_SPEED = parseInt(e.target.value);
            if (sVal) sVal.textContent = INITIAL_SPEED;
            // Update live
            if (simulation) {
                simulation.f1.vx = (simulation.f1.vx > 0 ? 1 : -1) * INITIAL_SPEED;
                simulation.f1.vy = (simulation.f1.vy > 0 ? 1 : -1) * INITIAL_SPEED;
                simulation.f2.vx = (simulation.f2.vx > 0 ? 1 : -1) * INITIAL_SPEED;
                simulation.f2.vy = (simulation.f2.vy > 0 ? 1 : -1) * INITIAL_SPEED;
            }
        };
        sSlider.onclick = (e) => e.stopPropagation();
    }

    // Conquest Time Logic
    const timeSlider = document.getElementById('ov-time-slider');
    if (timeSlider) {
        timeSlider.value = window.GAME_DURATION;
        document.getElementById('ov-time-val').textContent = window.GAME_DURATION + "s";
        timeSlider.oninput = (e) => {
            window.GAME_DURATION = parseInt(e.target.value);
            document.getElementById('ov-time-val').textContent = window.GAME_DURATION + "s";
            renderer.updateHUD();
        };
        timeSlider.onclick = (e) => e.stopPropagation();
    }

    const scoreScaleSlider = document.getElementById('ov-score-scale-slider');
    const scoreScaleVal = document.getElementById('ov-score-scale-val');
    if (scoreScaleSlider) {
        scoreScaleSlider.oninput = () => {
            SCOREBOARD_SCALE = parseFloat(scoreScaleSlider.value);
            scoreScaleVal.innerText = SCOREBOARD_SCALE.toFixed(1) + 'x';
            renderer.updateHUD();
            renderer.sync();
        };
        scoreScaleSlider.onclick = (e) => e.stopPropagation();
    }

    if (goalSlider) {
        goalSlider.oninput = () => {
            GOAL_WIDTH = parseInt(goalSlider.value);
            goalVal.innerText = GOAL_WIDTH;
            if (simulation && simulation.gk) {
                simulation.gk.range = (GOAL_WIDTH / 2) - 15;
            }
            // If dragging, just destroy the dynamic goal net parts and let sync() rebuild them smoothly
            // instead of doing an extremely heavy initArena() 60 times a second.
            if (renderer && renderer.goalContainer) {
                renderer.goalContainer.destroy({ children: true });
                renderer.goalContainer = null;
            }
        };
        // Only do the heavy full arena rebuild when user RELEASES the slider
        goalSlider.onchange = () => {
            if (renderer) {
                renderer.layers.arena.cacheAsBitmap = false;
                renderer.layers.arena.children.forEach(c => c.destroy && c.destroy({ children: true, texture: true }));
                renderer.layers.arena.removeChildren();
                renderer.initArena();
                if (GAME_MODE !== 'race' && GAME_MODE !== 'conquest') {
                    requestAnimationFrame(() => {
                        renderer.layers.arena.cacheAsBitmap = true;
                    });
                }
            }
        };
        goalSlider.onclick = (e) => e.stopPropagation();
    }

    // FPS Logic
    const fpsBtns = {
        30: document.getElementById('btn-fps-30'),
        60: document.getElementById('btn-fps-60')
    };
    const fpsVal = document.getElementById('ov-fps-val');

    function setFps(val) {
        RECORDING_FPS = val;
        if (fpsVal) fpsVal.innerText = val;
        if (fpsBtns[30]) Object.values(fpsBtns).forEach(b => b.classList.remove('active'));
        if (fpsBtns[val]) fpsBtns[val].classList.add('active');
    }

    if (fpsBtns[30]) {
        fpsBtns[30].onclick = (e) => { e.stopPropagation(); setFps(30); };
        fpsBtns[60].onclick = (e) => { e.stopPropagation(); setFps(60); };
    }

    // Winner Preset Logic
    const winBtns = {
        random: document.getElementById('win-random'),
        p1: document.getElementById('win-p1'),
        p2: document.getElementById('win-p2')
    };
    const hContainer = document.getElementById('ov-hearts-container');
    const hSlider = document.getElementById('ov-hearts-slider');
    const hVal = document.getElementById('ov-hearts-val');

    function setWinner(type) {
        WINNER_PRESET = type;
        if (winBtns.random) Object.values(winBtns).forEach(b => b.classList.remove('active'));
        if (winBtns[type]) winBtns[type].classList.add('active');

        if (type === 'random') {
            if (hContainer) hContainer.style.display = 'none';
        } else {
            if (hContainer) {
                hContainer.style.display = 'block';
                // Trigger slider update to set hearts
                hSlider.oninput({ target: hSlider });
            }
        }
    }

    if (winBtns.random) {
        winBtns.random.onclick = (e) => { e.stopPropagation(); setWinner('random'); };
        winBtns.p1.onclick = (e) => { e.stopPropagation(); setWinner('p1'); };
        winBtns.p2.onclick = (e) => { e.stopPropagation(); setWinner('p2'); };

        hSlider.oninput = (e) => {
            TARGET_WINNER_HEARTS = parseInt(e.target.value);
            hVal.textContent = TARGET_WINNER_HEARTS;
        };
        hSlider.onclick = (e) => e.stopPropagation();
    }

    btnFight.onclick = () => {
        // SAVE CURRENT CONFIG FOR REPLAY
        try {
            const currentData = JSON.parse(localStorage.getItem('ballWarData') || '{}');
            const replayConfig = {
                ...currentData,
                seed: simulation.seed,
                replay_P1_IMG: currentData.img1,
                replay_P2_IMG: currentData.img2,
                replay_P1_NAME: currentData.name1,
                replay_P2_NAME: currentData.name2,
                replay_FIGHTER_RADIUS: FIGHTER_RADIUS,
                replay_INITIAL_SPEED: INITIAL_SPEED,
                replay_GAME_MODE: GAME_MODE,
                replay_GAME_DURATION: window.GAME_DURATION,
                replay_GOAL_WIDTH: GOAL_WIDTH,
                replay_ARENA_SHAPE: GAME_ARENA_SHAPE,
                replay_WINNER_PRESET: WINNER_PRESET,
                replay_TARGET_WINNER_HEARTS: TARGET_WINNER_HEARTS,
                replay_CONQUEST_ROWS: window.CONQUEST_ROWS || 20,
                replay_CONQUEST_COLS: window.CONQUEST_COLS || 12,
                replay_GAME_SPEED: currentData.game_speed || 1.0
            };
            localStorage.setItem('ballWarData', JSON.stringify(replayConfig));
        } catch (e) {
            console.error("Failed to save replay config:", e);
        }

        startOverlay.style.opacity = '0';
        setTimeout(() => startOverlay.remove(), 400);
        state.audio.resume();
        runBattle();
    };

    // 1.6 WINDOW ADAPTIVITY
    function resize() {
        const w = document.documentElement.clientWidth;
        const h = document.documentElement.clientHeight;
        const targetRatio = 1080 / 1920;
        let finalW, finalH;
        if (w / h > targetRatio) { finalH = h; finalW = finalH * targetRatio; }
        else { finalW = w; finalH = finalW / targetRatio; }
        gameDiv.style.width = finalW + 'px';
        gameDiv.style.height = finalH + 'px';
    }

    window.addEventListener('resize', resize);
    resize();
}


