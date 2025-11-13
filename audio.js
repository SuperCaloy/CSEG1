const audioManager = {
    sounds: {},
    
    currentMusic: null,
    
    assetPaths: {
        'music_tense': 'audio/music_tense.mp3',
        'music_comms': 'audio/music_comms.mp3',
        'music_memory': 'audio/music_memory.mp3',
        
        'sfx_alarm': 'audio/sfx_alarm.mp3',
        'sfx_select': 'audio/sfx_select.mp3',
        'sfx_glitch': 'audio/sfx_glitch.mp3',
        'sfx_static': 'audio/sfx_static.mp3'
    },

    loadAllAudio: function() {
        for (const key in this.assetPaths) {
            if (!this.sounds[key]) {
                const path = this.assetPaths[key];
                this.sounds[key] = new Audio(path);
            }
        }
    },

    playMusic: function(key) {
        if (!this.sounds[key]) return;

        const newMusic = this.sounds[key];
        
        if (this.currentMusic === newMusic) return; 

        if (this.currentMusic) {
            this.currentMusic.pause();
            this.currentMusic.currentTime = 0;
        }

        this.currentMusic = newMusic;
        this.currentMusic.loop = true;
        this.currentMusic.volume = 0.7;
        this.currentMusic.play().catch(e => console.error("Audio play failed:", e));
    },

    playSfx: function(key) {
        if (!this.sounds[key]) return;

        const sfx = this.sounds[key];
        sfx.currentTime = 0;
        sfx.volume = 1.0;
        sfx.play().catch(e => console.error("Audio play failed:", e));
    }
};