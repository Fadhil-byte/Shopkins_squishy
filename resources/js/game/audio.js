// Procedural Web Audio API ASMR Engine — 8 Squish Mode Profiles + Level Up & End-of-Day SFX!

class AsmrAudioEngine {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.enabled = true;
        this.noiseBuffer = null;

        this.activeSquish = null;
        this.activeRise = null;
        this.crinkleTimer = null;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return false;
            this.ctx = new AudioCtx();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = this.enabled ? 0.88 : 0;
            this.masterGain.connect(this.ctx.destination);
            this.noiseBuffer = this._createFoamNoiseBuffer(3.0);
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        return true;
    }

    setEnabled(enabled) {
        this.enabled = Boolean(enabled);
        if (this.masterGain && this.ctx) {
            this.masterGain.gain.setTargetAtTime(this.enabled ? 0.88 : 0, this.ctx.currentTime, 0.03);
        }
        if (!this.enabled) {
            this.stopSquish();
            this.stopRise();
        }
    }

    _createFoamNoiseBuffer(seconds) {
        const sampleRate = this.ctx.sampleRate;
        const length = Math.floor(sampleRate * seconds);
        const buffer = this.ctx.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);

        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < length; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.095;
            b6 = white * 0.115926;
        }
        return buffer;
    }

    _playFoamCrinkle(intensity = 0.5, baseFreq = 1600) {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;

        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(baseFreq + Math.random() * 1700, now);
        filter.Q.value = 3.0;

        const gain = this.ctx.createGain();
        const peak = (0.045 + Math.random() * 0.065) * intensity;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 0.011);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055 + Math.random() * 0.04);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        src.start(now, Math.random() * 1.6, 0.12);
    }

    // 8 Distinct ASMR Squish Sound Profiles!
    startSquish(mode = 'poke', riseSpeedFactor = 1.0) {
        if (!this.enabled || !this.init()) return;
        this.stopRise();
        this.stopSquish();

        const now = this.ctx.currentTime;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;

        const bandpass = this.ctx.createBiquadFilter();
        bandpass.type = 'bandpass';

        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        const noiseGain = this.ctx.createGain();

        if (mode === 'smash') {
            bandpass.frequency.setValueAtTime(1500, now);
            bandpass.frequency.exponentialRampToValueAtTime(280, now + 0.25);
            bandpass.Q.value = 1.1;

            osc.type = 'sine';
            osc.frequency.setValueAtTime(175, now);
            osc.frequency.exponentialRampToValueAtTime(45, now + 0.19);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.24, now + 0.015);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.32, now + 0.03);
            noiseGain.gain.setTargetAtTime(0.06, now + 0.2, 0.15);
        } else if (mode === 'pinch') {
            // Cute two-finger cheek pinch squeak + crisp foam pucker!
            bandpass.frequency.setValueAtTime(1750, now);
            bandpass.frequency.exponentialRampToValueAtTime(680, now + 0.32);
            bandpass.Q.value = 2.8;

            osc.type = 'sine';
            osc.frequency.setValueAtTime(340, now);
            osc.frequency.exponentialRampToValueAtTime(580, now + 0.12);
            osc.frequency.exponentialRampToValueAtTime(290, now + 0.22);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.09, now + 0.025);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.2, now + 0.04);
            noiseGain.gain.setTargetAtTime(0.07, now + 0.24, 0.18);
        } else if (mode === 'roll') {
            // Rolling pin wooden knead sweep
            bandpass.frequency.setValueAtTime(780, now);
            bandpass.frequency.linearRampToValueAtTime(460, now + 0.5);
            bandpass.Q.value = 1.7;

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(110, now);
            osc.frequency.exponentialRampToValueAtTime(68, now + 0.25);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.11, now + 0.03);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.27);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.24, now + 0.06);
            noiseGain.gain.setTargetAtTime(0.14, now + 0.3, 0.22);
        } else if (mode === 'shake') {
            // Bouncy jelly pudding shake wobble!
            bandpass.frequency.setValueAtTime(1050, now);
            bandpass.Q.value = 2.2;

            osc.type = 'sine';
            osc.frequency.setValueAtTime(165, now);
            osc.frequency.linearRampToValueAtTime(255, now + 0.09);
            osc.frequency.linearRampToValueAtTime(155, now + 0.18);
            osc.frequency.linearRampToValueAtTime(240, now + 0.27);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.12, now + 0.03);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.31);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.16, now + 0.05);
            noiseGain.gain.setTargetAtTime(0.1, now + 0.25, 0.18);
        } else if (mode === 'fist') {
            bandpass.frequency.setValueAtTime(920, now);
            bandpass.frequency.exponentialRampToValueAtTime(260, now + 0.75);
            bandpass.Q.value = 1.5;

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(120, now);
            osc.frequency.exponentialRampToValueAtTime(52, now + 0.28);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.14, now + 0.04);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.28, now + 0.08);
            noiseGain.gain.setTargetAtTime(0.11, now + 0.4, 0.25);
        } else if (mode === 'stretch') {
            bandpass.frequency.setValueAtTime(680, now);
            bandpass.frequency.linearRampToValueAtTime(1280, now + 0.55);
            bandpass.Q.value = 2.6;

            osc.type = 'sine';
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.linearRampToValueAtTime(240, now + 0.24);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.08, now + 0.04);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.18, now + 0.07);
            noiseGain.gain.setTargetAtTime(0.09, now + 0.35, 0.2);
        } else if (mode === 'twist') {
            bandpass.frequency.setValueAtTime(1350, now);
            bandpass.frequency.exponentialRampToValueAtTime(480, now + 0.6);
            bandpass.Q.value = 2.4;

            osc.type = 'sine';
            osc.frequency.setValueAtTime(190, now);
            osc.frequency.exponentialRampToValueAtTime(95, now + 0.2);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.07, now + 0.03);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.22, now + 0.06);
            noiseGain.gain.setTargetAtTime(0.1, now + 0.3, 0.22);
        } else {
            bandpass.frequency.setValueAtTime(1250, now);
            bandpass.frequency.exponentialRampToValueAtTime(420, now + 0.45);
            bandpass.Q.value = 1.9;

            osc.type = 'sine';
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(72, now + 0.16);
            oscGain.gain.setValueAtTime(0.001, now);
            oscGain.gain.linearRampToValueAtTime(0.1, now + 0.02);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

            noiseGain.gain.setValueAtTime(0.001, now);
            noiseGain.gain.linearRampToValueAtTime(0.22, now + 0.04);
            noiseGain.gain.setTargetAtTime(0.07, now + 0.28, 0.2);
        }

        src.connect(bandpass);
        bandpass.connect(noiseGain);
        noiseGain.connect(this.masterGain);

        osc.connect(oscGain);
        oscGain.connect(this.masterGain);

        src.start(now, Math.random() * 1.2);
        osc.start(now);
        osc.stop(now + 0.33);

        this.activeSquish = { src, bandpass, noiseGain, mode };

        let ticks = 0;
        const baseCrinkleFreq = mode === 'fist' ? 1200 : mode === 'pinch' ? 2100 : 1600;
        this._playFoamCrinkle(mode === 'fist' ? 1.1 : 0.85, baseCrinkleFreq);
        this.crinkleTimer = window.setInterval(() => {
            ticks++;
            if (ticks > 20) return;
            this._playFoamCrinkle(Math.max(0.25, 0.9 - ticks * 0.035) * riseSpeedFactor, baseCrinkleFreq);
        }, mode === 'roll' || mode === 'shake' ? 68 : 80);
    }

    modulateSquish(depth, dragSpeed = 0) {
        if (!this.activeSquish || !this.ctx) return;
        const now = this.ctx.currentTime;
        const freq = 300 + (1 - depth) * 720 + Math.min(680, dragSpeed * 0.5);
        this.activeSquish.bandpass.frequency.setTargetAtTime(freq, now, 0.04);
        if (dragSpeed > 150 && Math.random() < 0.35) {
            this._playFoamCrinkle(0.6, 1800);
        }
    }

    stopSquish() {
        if (this.crinkleTimer) {
            clearInterval(this.crinkleTimer);
            this.crinkleTimer = null;
        }
        if (this.activeSquish && this.ctx) {
            const { src, noiseGain } = this.activeSquish;
            const now = this.ctx.currentTime;
            try {
                noiseGain.gain.cancelScheduledValues(now);
                noiseGain.gain.setTargetAtTime(0.0001, now, 0.04);
                src.stop(now + 0.16);
            } catch (_) {}
            this.activeSquish = null;
        }
    }

    startSlowRiseSound(durationSec = 3.0, initialDepth = 0.8, mode = 'poke') {
        if (!this.enabled || !this.init()) return;
        this.stopSquish();
        this.stopRise();

        const now = this.ctx.currentTime;
        const clampedDur = Math.max(0.45, Math.min(7.2, durationSec * Math.max(0.35, initialDepth)));

        if (durationSec <= 1.3 || mode === 'shake') {
            const boing = this.ctx.createOscillator();
            const bGain = this.ctx.createGain();
            boing.type = 'sine';
            boing.frequency.setValueAtTime(145, now);
            boing.frequency.exponentialRampToValueAtTime(295, now + 0.14);
            boing.frequency.exponentialRampToValueAtTime(185, now + 0.28);
            bGain.gain.setValueAtTime(0.001, now);
            bGain.gain.linearRampToValueAtTime(0.11, now + 0.02);
            bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
            boing.connect(bGain);
            bGain.connect(this.masterGain);
            boing.start(now);
            boing.stop(now + 0.34);
        }

        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(520, now);
        filter.frequency.exponentialRampToValueAtTime(1680, now + clampedDur * 0.75);
        filter.Q.value = 1.9;

        const gain = this.ctx.createGain();
        const peak = 0.15 * Math.min(1, initialDepth + 0.2);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peak, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + clampedDur);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        src.start(now, Math.random());
        src.stop(now + clampedDur + 0.08);

        this._playFoamCrinkle(0.65);
        this.activeRise = { src, gain };
    }

    stopRise() {
        if (this.activeRise && this.ctx) {
            const { src, gain } = this.activeRise;
            const now = this.ctx.currentTime;
            try {
                gain.gain.cancelScheduledValues(now);
                gain.gain.setTargetAtTime(0.0001, now, 0.04);
                src.stop(now + 0.15);
            } catch (_) {}
            this.activeRise = null;
        }
    }

    playPop(pitch = 1.0) {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320 * pitch, now);
        osc.frequency.exponentialRampToValueAtTime(640 * pitch, now + 0.075);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playCashRegister(isPerfect = true) {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;
        const notes = isPerfect ? [784, 987.77, 1318.5] : [659.25, 880];
        notes.forEach((freq, idx) => {
            const t = now + idx * 0.075;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.16, t + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(t);
            osc.stop(t + 0.36);
        });
    }

    playLevelUpFanfare() {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
            const t = now + idx * 0.08;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.18, t + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(t);
            osc.stop(t + 0.48);
        });
    }

    playDayEndBell() {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;
        [880, 659.25, 523.25].forEach((freq, idx) => {
            const t = now + idx * 0.16;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.12, t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(t);
            osc.stop(t + 0.58);
        });
    }

    playShopBell() {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;
        [1046.5, 1318.5].forEach((freq, idx) => {
            const t = now + idx * 0.11;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.09, t + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(t);
            osc.stop(t + 0.44);
        });
    }

    playUpgradeChime() {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
            const t = now + idx * 0.065;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.15, t + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(t);
            osc.stop(t + 0.4);
        });
    }

    playSoftReject() {
        if (!this.enabled || !this.init()) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.18);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.12, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.24);
    }
}

export const audioEngine = new AsmrAudioEngine();
