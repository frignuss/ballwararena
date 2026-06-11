// BALL WAR ARENA - ZEN PHYSICS ENGINE (AUDIO ENHANCED)
// Specialized for YouTube Satisfying Content

let CANVAS_WIDTH = 1920;
let CANVAS_HEIGHT = 1080;
let ARENA_RADIUS = 500;
let ARENA_CENTER_X = CANVAS_WIDTH / 2;
let ARENA_CENTER_Y = CANVAS_HEIGHT / 2;
const BALL_RADIUS = 20;
const INITIAL_SPEED = 6;
const MAX_BALLS = 500;

const COLORS = ['#ff2a2a', '#00eaff', '#22ff22', '#ffcc00', '#ff00ff', '#ffffff'];

let app, container, balls = [], marks = [];
let ballCountEl;
let soundManager;
let GAME_MODE = 'single'; 
let CURRENT_RES = 'pc'; // 'pc' or 'mobile'

// --- RECORDING SYSTEM ---
let mediaRecorder = null;
let videoChunks = [];
let isRecording = false;

// 1. SOUND MANAGER
class ZenSoundManager {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.recordingDestination = null;
        this.audioPool = {};
        this.throttle = {};
        this.MIN_INTERVAL = 40;
    }
    init() {
        if (this.ctx) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext({ latencyHint: 'interactive' });
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 1.0;
        this.masterGain.connect(this.ctx.destination);
        
        this.recordingDestination = this.ctx.createMediaStreamDestination();
        this.masterGain.connect(this.recordingDestination);
        
        this._generateBuffers();
    }
    _generateBuffers() {
        const sr = this.ctx.sampleRate;
        const create = (duration, fillFn) => {
            const buffer = this.ctx.createBuffer(1, Math.ceil(sr * duration), sr);
            const data = buffer.getChannelData(0);
            fillFn(data, sr);
            return buffer;
        };
        this.audioPool.bounce = create(0.1, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 45);
                const freq = 900 + 200 * Math.exp(-t * 30);
                data[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.9;
            }
        });
        this.audioPool.ballHit = create(0.12, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 30);
                const freq = 1200 + 400 * Math.exp(-t * 20);
                data[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.7;
            }
        });
        this.audioPool.spawn = create(0.3, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 15);
                const chime = Math.sin(2 * Math.PI * 2500 * t) * 0.3 + Math.sin(2 * Math.PI * 3200 * t) * 0.15;
                data[i] = chime * env * 0.8;
            }
        });
        this.audioPool.despawn = create(0.2, (data, sr) => {
            for (let i = 0; i < data.length; i++) {
                const t = i / sr;
                const env = Math.exp(-t * 20);
                const slide = Math.sin(2 * Math.PI * (1000 - 800 * t) * t);
                data[i] = slide * env * 0.6;
            }
        });
    }
    play(name, volume = 1.0) {
        if (!this.ctx || !this.audioPool[name]) return;
        const now = Date.now();
        if (this.throttle[name] && now - this.throttle[name] < this.MIN_INTERVAL) return;
        this.throttle[name] = now;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const source = this.ctx.createBufferSource();
        source.buffer = this.audioPool[name];
        const gain = this.ctx.createGain();
        gain.gain.value = volume;
        source.connect(gain);
        gain.connect(this.masterGain);
        source.start();
    }
}

// 2. RNG
const rng = (function(a) {
    return function() {
        var t = a += 0x6D2B79F5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
})(Date.now());

// 3. BALL CLASS
class Ball {
    constructor(x, y, color) {
        this.x = x; this.y = y;
        this.vx = (rng() - 0.5) * INITIAL_SPEED * 2;
        this.vy = (rng() - 0.5) * INITIAL_SPEED * 2;
        this.radius = BALL_RADIUS;
        this.color = color;
        this.colorHex = parseInt(color.replace('#', '0x'));
        
        this.container = new PIXI.Container();
        this.trail = new PIXI.Graphics();
        this.history = [];
        this.maxHistory = 15;
        
        this.sprite = new PIXI.Graphics();
        this.sprite.beginFill(0xffffff);
        this.sprite.drawCircle(0, 0, this.radius);
        this.sprite.endFill();
        this.sprite.tint = this.colorHex;

        this.glow = new PIXI.Graphics();
        this.glow.beginFill(this.colorHex, 0.25);
        this.glow.drawCircle(0, 0, this.radius + 8);
        this.glow.endFill();
        
        this.container.addChild(this.trail);
        this.container.addChild(this.glow);
        this.container.addChild(this.sprite);
        container.addChild(this.container);
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        const currentSpeed = Math.hypot(this.vx, this.vy);
        const targetSpeed = INITIAL_SPEED + Math.min(balls.length * 0.005, 4);
        if (currentSpeed > 0.1) {
            const scale = targetSpeed / currentSpeed;
            this.vx *= scale; this.vy *= scale;
        }

        const dx = this.x - ARENA_CENTER_X;
        const dy = this.y - ARENA_CENTER_Y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist + this.radius > ARENA_RADIUS) {
            const nx = dx / dist; const ny = dy / dist;
            const overlap = (dist + this.radius) - ARENA_RADIUS;
            this.x -= nx * overlap; this.y -= ny * overlap;
            const dot = this.vx * nx + this.vy * ny;
            this.vx -= 2 * dot * nx; this.vy -= 2 * dot * ny;
            this.vx += (rng() - 0.5) * 0.5;
            this.vy += (rng() - 0.5) * 0.5;
            soundManager.play('bounce', Math.min(1.0, currentSpeed / 10));
        }

        this.history.unshift({x: this.x, y: this.y});
        if (this.history.length > this.maxHistory) this.history.pop();
        this.drawTrail();
        this.container.position.set(this.x, this.y);
    }

    drawTrail() {
        this.trail.clear();
        if (this.history.length < 2) return;
        for (let i = 0; i < this.history.length - 1; i++) {
            const alpha = 1 - (i / this.maxHistory);
            this.trail.lineStyle(this.radius * alpha * 0.8, this.colorHex, alpha * 0.3);
            this.trail.moveTo(this.history[i].x - this.x, this.history[i].y - this.y);
            this.trail.lineTo(this.history[i+1].x - this.x, this.history[i+1].y - this.y);
        }
    }

    remove() {
        container.removeChild(this.container);
        this.container.destroy({ children: true });
    }
}

// 4. MARK CLASS (Handles both + and -)
class Mark {
    constructor() {
        this.type = 'plus'; 
        this.sprite = new PIXI.Graphics();
        container.addChild(this.sprite);
        this.spawn();
    }

    spawn() {
        const a = rng() * Math.PI * 2;
        const r = rng() * (ARENA_RADIUS - 100);
        this.x = ARENA_CENTER_X + Math.cos(a) * r;
        this.y = ARENA_CENTER_Y + Math.sin(a) * r;
        this.radius = 18;

        if (GAME_MODE === 'dual' && balls.length >= 2) {
            this.type = rng() < 0.5 ? 'plus' : 'minus';
        } else {
            this.type = 'plus';
        }
        this.draw();
    }

    draw() {
        this.sprite.clear();
        const color = this.type === 'plus' ? 0xffffff : 0xff3333;
        
        this.sprite.lineStyle(3, color, 0.9);
        this.sprite.drawCircle(this.x, this.y, this.radius);
        this.sprite.moveTo(this.x - 12, this.y); 
        this.sprite.lineTo(this.x + 12, this.y);
        if (this.type === 'plus') {
            this.sprite.moveTo(this.x, this.y - 12); 
            this.sprite.lineTo(this.x, this.y + 12);
        }
        this.sprite.lineStyle(0);
        this.sprite.beginFill(color, 0.2);
        this.sprite.drawCircle(this.x, this.y, this.radius + 5);
        this.sprite.endFill();
    }

    checkHit(ball, ballIdx) {
        const dx = ball.x - this.x;
        const dy = ball.y - this.y;
        if (Math.sqrt(dx * dx + dy * dy) < ball.radius + this.radius) {
            if (this.type === 'plus') {
                if (balls.length < MAX_BALLS) {
                    balls.push(new Ball(this.x, this.y, COLORS[Math.floor(rng() * COLORS.length)]));
                    soundManager.play('spawn', 0.8);
                }
            } else {
                if (balls.length > 1) {
                    ball.remove();
                    balls.splice(ballIdx, 1);
                    soundManager.play('despawn', 0.8);
                }
            }
            ballCountEl.innerText = balls.length;
            this.spawn();
            return true;
        }
        return false;
    }
}

// 5. MODES & RESOLUTIONS
window.setMode = (mode) => {
    GAME_MODE = mode;
    document.getElementById('btn-single').classList.toggle('active', mode === 'single');
    document.getElementById('btn-dual').classList.toggle('active', mode === 'dual');
    marks.forEach(m => m.spawn());
};

window.setResolution = (res) => {
    CURRENT_RES = res;
    document.getElementById('res-pc').classList.toggle('active', res === 'pc');
    document.getElementById('res-mobile').classList.toggle('active', res === 'mobile');
    
    if (res === 'pc') {
        CANVAS_WIDTH = 1920; CANVAS_HEIGHT = 1080;
        ARENA_RADIUS = 500;
    } else {
        CANVAS_WIDTH = 1080; CANVAS_HEIGHT = 1920;
        ARENA_RADIUS = 450;
    }
    
    ARENA_CENTER_X = CANVAS_WIDTH / 2;
    ARENA_CENTER_Y = CANVAS_HEIGHT / 2;
    
    // Hard Re-init for resolution
    if (app) {
        app.renderer.resize(CANVAS_WIDTH, CANVAS_HEIGHT);
        resetArena();
    }
};

function resetArena() {
    container.removeChildren();
    
    const bg = new PIXI.Graphics();
    bg.lineStyle(12, 0x1a1a1a);
    bg.drawCircle(ARENA_CENTER_X, ARENA_CENTER_Y, ARENA_RADIUS);
    bg.lineStyle(1, 0x111111);
    for(let i=0; i<CANVAS_WIDTH; i+=150) { bg.moveTo(i, 0); bg.lineTo(i, CANVAS_HEIGHT); }
    for(let j=0; j<CANVAS_HEIGHT; j+=150) { bg.moveTo(0, j); bg.lineTo(CANVAS_WIDTH, j); }
    container.addChild(bg);
    
    balls.forEach(b => b.remove());
    balls = [];
    marks = [];
    
    balls.push(new Ball(ARENA_CENTER_X, ARENA_CENTER_Y, COLORS[1]));
    marks.push(new Mark()); marks.push(new Mark());
    
    // MODERN BRANDING / ADVERTISING (ENGLISH ONLY - GREEN VERSION)
    const brandStyleMain = { fontFamily: 'Orbitron', fontWeight: '900', fill: 0xffffff, align: 'center' };
    const brandStyleSub = { fontFamily: 'Inter', fontWeight: '700', fill: 0xffffff, align: 'center' };
    const brandContainer = new PIXI.Container();
    
    // English Only Texts
    const mText = new PIXI.Text('MADE WITH', { ...brandStyleMain, fontSize: 16, letterSpacing: 10, fill: 0x888888 });
    const bwText = new PIXI.Text('BALL WAR ARENA', { ...brandStyleMain, fontSize: 72, letterSpacing: 2, fill: 0xff6600 });
    
    const gpText = new PIXI.Text("GET IT ON GOOGLE PLAY STORE", { 
        ...brandStyleSub,
        fontSize: 16, 
        fill: 0xffffff, 
        letterSpacing: 2
    });
    
    mText.anchor.set(0.5); bwText.anchor.set(0.5); gpText.anchor.set(0.5);
    
    mText.position.set(0, -90);
    bwText.position.set(0, 0);
    gpText.position.set(0, 80);
    
    mText.alpha = 0.4; 
    bwText.alpha = 0.4; 
    
    // Modern Green Play Store Button
    const gpBox = new PIXI.Graphics();
    gpBox.beginFill(0x34A853, 0.8); // Modern Play Store Green
    const boxW = gpText.width + 50;
    const boxH = gpText.height + 20;
    gpBox.drawRoundedRect(-boxW/2, -boxH/2 + 80, boxW, boxH, 10);
    gpBox.endFill();
    
    // Subtle glow for the green button
    gpBox.lineStyle(2, 0x34A853, 1);
    gpBox.drawRoundedRect(-boxW/2 - 4, -boxH/2 + 80 - 4, boxW + 8, boxH + 8, 12);
    
    brandContainer.addChild(mText, bwText, gpBox, gpText);
    brandContainer.position.set(ARENA_CENTER_X, ARENA_CENTER_Y);
    container.addChildAt(brandContainer, 1); 

    ballCountEl.innerText = balls.length;
    resize();
}

// 6. RECORDING
window.toggleRecording = () => {
    if (!isRecording) startRecording();
    else stopRecording();
};

function startRecording() {
    if (!app || !app.view) return;
    soundManager.init();
    
    videoChunks = [];
    const videoStream = app.view.captureStream(60);
    const audioTrack = soundManager.recordingDestination.stream.getAudioTracks()[0];
    const combined = new MediaStream([videoStream.getVideoTracks()[0], audioTrack]);
    
    // PRIORITY: MP4 (H.264) -> WEBM
    const types = [
        'video/mp4; codecs="avc1.42E01E, mp4a.40.2"',
        'video/mp4',
        'video/webm;codecs=h264',
        'video/webm'
    ];
    let mime = 'video/webm';
    for (let t of types) { if (MediaRecorder.isTypeSupported(t)) { mime = t; break; } }
    const ext = mime.includes('mp4') ? 'mp4' : 'webm';
    
    console.log("Recording with MIME:", mime);

    mediaRecorder = new MediaRecorder(combined, {
        mimeType: mime,
        videoBitsPerSecond: 12000000 // Higher bitrate for ultra-smoothness (12 Mbps)
    });
    
    mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) videoChunks.push(e.data); };
    mediaRecorder.onstop = () => {
        const blob = new Blob(videoChunks, { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `ZenMode_${CURRENT_RES}_${Date.now()}.${ext}`;
        a.click();
    };
    
    mediaRecorder.start();
    isRecording = true;
    document.getElementById('rec-btn').classList.add('recording');
}

function stopRecording() {
    if (mediaRecorder) mediaRecorder.stop();
    isRecording = false;
    document.getElementById('rec-btn').classList.remove('recording');
}

function init() {
    soundManager = new ZenSoundManager();
    window.addEventListener('click', () => soundManager.init(), { once: true });

    app = new PIXI.Application({
        width: CANVAS_WIDTH, height: CANVAS_HEIGHT,
        backgroundColor: 0x050505, antialias: true
    });
    document.getElementById('game-container').appendChild(app.view);
    ballCountEl = document.getElementById('ball-count');
    container = new PIXI.Container();
    app.stage.addChild(container);

    resetArena();

    app.ticker.add(() => {
        for (let i = balls.length - 1; i >= 0; i--) {
            const ball = balls[i];
            ball.update();
            let removed = false;
            marks.forEach(mark => {
                if (!removed && mark.checkHit(ball, i)) removed = true;
            });
            if (removed) continue;
        }

        for (let i = 0; i < balls.length; i++) {
            for (let j = i + 1; j < balls.length; j++) {
                const b1 = balls[i]; const b2 = balls[j];
                const dx = b2.x - b1.x; const dy = b2.y - b1.y;
                const d2 = dx * dx + dy * dy;
                const mind = b1.radius + b2.radius;
                if (d2 < mind * mind) {
                    const dist = Math.sqrt(d2);
                    const nx = dx / dist; const ny = dy / dist;
                    const overlap = mind - dist;
                    b1.x -= nx * overlap / 2; b1.y -= ny * overlap / 2;
                    b2.x += nx * overlap / 2; b2.y += ny * overlap / 2;
                    const v1n = b1.vx * nx + b1.vy * ny;
                    const v2n = b2.vx * nx + b2.vy * ny;
                    if (v1n - v2n > 0) {
                        const impulse = v1n - v2n;
                        b1.vx -= impulse * nx; b1.vy -= impulse * ny;
                        b2.vx += impulse * nx; b2.vy += impulse * ny;
                        soundManager.play('ballHit', Math.min(0.6, impulse / 10));
                    }
                }
            }
        }
    });

    window.addEventListener('resize', resize);
    resize();
}

function resize() {
    const w = window.innerWidth; const h = window.innerHeight;
    const ratio = CANVAS_WIDTH / CANVAS_HEIGHT;
    if (w / h > ratio) { app.view.style.width = (h * ratio) + 'px'; app.view.style.height = h + 'px'; }
    else { app.view.style.width = w + 'px'; app.view.style.height = (w / ratio) + 'px'; }
}

init();
