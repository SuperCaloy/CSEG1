document.addEventListener('DOMContentLoaded', () => {

    const startMenu = document.getElementById('start-menu');
    const pauseMenu = document.getElementById('pause-menu');
    const gameContainer = document.getElementById('game-container');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resumeBtn = document.getElementById('resume-btn');
    const quitBtn = document.getElementById('quit-btn');
    const sceneImage = document.getElementById('scene-image');
    const narrativeText = document.getElementById('narrative-text');
    const choiceContainer = document.getElementById('choice-container');
    const statusAris = document.getElementById('status-aris');
    const statusLogs = document.getElementById('status-logs');

    let worldState = {};
    let isAudioLoaded = false;

    function initGame() {
        worldState = {
            aris: { status: 'STABLE' },
            logs: { status: 'SECURE' }
        };
        updateUI();
        showNode('start');
    }

    function updateUI() {
        statusAris.textContent = worldState.aris.status;
        statusLogs.textContent = worldState.logs.status;
        statusAris.style.color = (worldState.aris.status === 'CRITICAL') ? '#F00' : '#0F0';
        statusLogs.style.color = (worldState.logs.status === 'CORRUPTED') ? '#F00' : '#0F0';
    }

    function parseText(text) {
        if (!text) return "";
        return text
            .replace('[ARIS_STATUS]', worldState.aris.status)
            .replace('[LOGS_STATUS]', worldState.logs.status);
    }

    const TEXT_FADE_IN_MS = 500;
    const CHOICE_DELAY_MS = 1200; 

    function showNode(nodeName) {
        
        // --- *** THIS IS THE NEW FIX *** ---
        // If the 'start' node is ever called, it means a new game.
        // We must reset the worldState *before* doing anything else.
        if (nodeName === 'start') {
            worldState = {
                aris: { status: 'STABLE' },
                logs: { status: 'SECURE' }
            };
        }
        // --- *** END FIX *** ---

        const node = storyData[nodeName];

        if (node.onChoice) {
            node.onChoice(worldState);
        }

        if (node.music) {
            audioManager.playMusic(node.music);
        }
        if (node.sfx) {
            audioManager.playSfx(node.sfx);
        }

        if (node.image) {
            sceneImage.style.backgroundImage = `url(${node.image})`;
        }

        narrativeText.style.opacity = 0;
        choiceContainer.style.opacity = 0;
        choiceContainer.innerHTML = ''; 
        
        // Now this will read the newly reset state if it was 'start'
        updateUI();

        setTimeout(() => {
            narrativeText.className = node.textClass || '';
            narrativeText.textContent = parseText(node.text);
            narrativeText.style.opacity = 1;
        }, TEXT_FADE_IN_MS);

        setTimeout(() => {
            node.choices.forEach(choice => {
                if (choice.condition && !choice.condition(worldState)) {
                    return;
                }
                
                const button = document.createElement('button');
                button.textContent = choice.text;
                button.classList.add('choice-btn');
                
                button.addEventListener('click', () => {
                    audioManager.playSfx('sfx_select');
                    
                    showNode(choice.target);
                });
                choiceContainer.appendChild(button);
            });
            
            choiceContainer.style.opacity = 1;
            
        }, CHOICE_DELAY_MS);
    }

    startBtn.addEventListener('click', () => {
        if (!isAudioLoaded) {
            audioManager.loadAllAudio();
            isAudioLoaded = true;
        }

        startMenu.classList.remove('active');
        gameContainer.classList.add('active');
        // initGame() is now only for the very first start
        initGame();
    });

    pauseBtn.addEventListener('click', () => {
        pauseMenu.classList.add('active');
    });

    resumeBtn.addEventListener('click', () => {
        pauseMenu.classList.remove('active');
    });

    quitBtn.addEventListener('click', () => {
        pauseMenu.classList.remove('active');
        gameContainer.classList.remove('active');
        startMenu.classList.add('active');
        
        if (audioManager.currentMusic) {
            audioManager.currentMusic.pause();
            audioManager.currentMusic.currentTime = 0;
            audioManager.currentMusic = null;
        }
    });
});