class AudioManager {
    constructor() {
        this.storage = new LocalStorageManager();
        this.audioCtx = null;

        // Synthesized Sound Definitions
        this.sounds = {
            click: { type: 'sine', freq: 600, duration: 0.1 },
            correct: { type: 'sine', freq: 880, duration: 0.1, sequence: [880, 1100] },
            wrong: { type: 'sawtooth', freq: 150, duration: 0.3 },
            win: { type: 'square', sequence: [523, 659, 783, 1046], duration: 0.15 },
            levelUp: { type: 'triangle', sequence: [440, 554, 659, 880], duration: 0.2 },
            parkBubble: { type: 'sine', sequence: [1200, 1500, 1800], duration: 0.03 },
            bubble: { type: 'sine', freq: 1200, duration: 0.05 },
            // New UI Sounds
            modalOpen: { type: 'sine', sequence: [400, 600, 800], duration: 0.1 },
            modalClose: { type: 'sine', sequence: [800, 600, 400], duration: 0.1 },
            ambientFlow: { type: 'sine', freq: 300, duration: 0.5, sequence: [300, 310, 290, 305] }, // "River" like soft flow
            // Expansion Sounds
            roar: { type: 'sawtooth', freq: 60, duration: 0.8, sequence: [60, 80, 50] },
            trumpet: { type: 'sine', freq: 400, duration: 0.5, sequence: [400, 500, 600] },
            chatter: { type: 'sine', freq: 800, duration: 0.1, sequence: [800, 900, 800, 900] },
            hiss: { type: 'sine', freq: 3000, duration: 0.5 },
            squawk: { type: 'sawtooth', freq: 200, duration: 0.3, sequence: [200, 400, 200] },
            spell: { type: 'sine', freq: 1000, duration: 0.05, sequence: [1000, 1200] }
        };

        this.loadSettings();

        // Initialize context on first user interaction
        const initHandler = () => {
            this.initContext();
            document.removeEventListener('click', initHandler);
            document.removeEventListener('touchstart', initHandler);
        };
        document.addEventListener('click', initHandler);
        document.addEventListener('touchstart', initHandler);
    }

    initContext() {
        if (!this.audioCtx) {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }
    }

    playSound(soundName) {
        if (!this.soundEnabled || !this.sounds[soundName]) return;

        this.initContext();
        if (!this.audioCtx) return;

        const sound = this.sounds[soundName];
        if (sound.sequence) {
            this.playSequence(sound.sequence, sound.type, sound.duration || 0.1);
        } else {
            this.playTone(sound.freq, sound.type, sound.duration);
        }
    }

    playTone(freq, type, duration, startTime = 0) {
        if (!this.audioCtx) return;

        try {
            const osc = this.audioCtx.createOscillator();
            const gainNode = this.audioCtx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime + startTime);

            gainNode.gain.setValueAtTime(0.04, this.audioCtx.currentTime + startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.005, this.audioCtx.currentTime + startTime + duration);

            osc.connect(gainNode);
            gainNode.connect(this.audioCtx.destination);

            osc.start(this.audioCtx.currentTime + startTime);
            osc.stop(this.audioCtx.currentTime + startTime + duration);
        } catch (e) {
            console.error('Tone playback failed:', e);
        }
    }

    playSequence(notes, type, noteDuration) {
        notes.forEach((note, index) => {
            this.playTone(note, type, noteDuration, index * (noteDuration * 0.8));
        });
    }

    playHoverSound() {
        this.playSound('click');
    }

    loadSettings() {
        const settings = this.storage.getAudioSettings();
        this.soundEnabled = settings.soundEnabled;
        this.musicEnabled = settings.musicEnabled;
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        this.saveSettings();
        return this.soundEnabled;
    }

    saveSettings() {
        this.storage.saveAudioSettings({
            soundEnabled: this.soundEnabled,
            musicEnabled: this.musicEnabled,
            soundVolume: 1,
            musicVolume: 1
        });
    }
}
