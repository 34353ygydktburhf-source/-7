class GameManager {
    constructor() {
        this.currentGame = null;
        this.modal = document.getElementById('game-modal');
        this.gameContainer = document.getElementById('game-container');
        this.activeTimers = [];
        this.activeIntervals = [];

        const closeBtn = document.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.exitGame());
        }

        window.onclick = (event) => {
            if (event.target == this.modal) this.exitGame();
        }
    }

    // Proxy for setTimeout that tracks timers
    setGameTimeout(callback, delay) {
        const id = setTimeout(callback, delay);
        this.activeTimers.push(id);
        return id;
    }

    // Proxy for setInterval that tracks intervals
    setGameInterval(callback, delay) {
        const id = setInterval(callback, delay);
        this.activeIntervals.push(id);
        return id;
    }

    startGame(gameId) {
        this.exitGame(); // Cleanup any previous state

        if (!this.modal || !this.gameContainer) {
            console.error('Game modal elements not found on this page');
            return;
        }

        this.currentGame = gameId;
        this.modal.style.display = 'flex';
        this.gameContainer.innerHTML = `
            <div style="text-align:center; padding: 2rem;">
                <div class="spinner"></div>
                <p>جاري تحضير اللعبة...</p>
            </div>
        `;

        if (window.audioManager) window.audioManager.playSound('modalOpen');

        // Allow DOM to update before starting game
        setTimeout(() => {
            this.gameContainer.innerHTML = '';
            this.executeGameStart(gameId);
        }, 100);
    }

    executeGameStart(gameId) {
        switch (gameId) {
            case 'letterFishing':
                if (typeof startLetterFishingGame === 'function') startLetterFishingGame(this.gameContainer);
                break;
            case 'mathMarket':
                if (typeof startMathMarketGame === 'function') startMathMarketGame(this.gameContainer);
                break;
            case 'animalClass':
                if (typeof startAnimalClassGame === 'function') startAnimalClassGame(this.gameContainer);
                break;
            case 'englishMemory':
                if (typeof startEnglishMemoryGame === 'function') startEnglishMemoryGame(this.gameContainer);
                break;
            case 'drawingBoard':
                if (typeof startDrawingGame === 'function') startDrawingGame(this.gameContainer);
                break;
            case 'islamicPillars':
                if (typeof startIslamicPillarsGame === 'function') startIslamicPillarsGame(this.gameContainer);
                break;
            case 'wuduSteps':
                if (typeof startWuduGame === 'function') startWuduGame(this.gameContainer);
                break;
            case 'mannersSort':
                if (typeof startMannersGame === 'function') startMannersGame(this.gameContainer);
                break;
            case 'communityHelpers':
                if (typeof startCommunityHelpers === 'function') startCommunityHelpers(this.gameContainer);
                break;
            case 'flagMatch':
                if (typeof startFlagMatch === 'function') startFlagMatch(this.gameContainer);
                break;
            case 'socialMap':
                if (typeof startSocialMapGame === 'function') startSocialMapGame(this.gameContainer);
                break;
            case 'arabicSprint':
                if (typeof startArabicSprint === 'function') startArabicSprint(this.gameContainer);
                break;
            case 'mathPop':
                if (typeof startMathPop === 'function') startMathPop(this.gameContainer);
                break;
            case 'arabicPop':
                if (typeof startArabicPop === 'function') startArabicPop(this.gameContainer);
                break;
            case 'scienceLab':
                if (typeof startScienceLab === 'function') startScienceLab(this.gameContainer);
                break;
            case 'islamicHistory':
                if (typeof startIslamicHistory === 'function') startIslamicHistory(this.gameContainer);
                break;
            case 'animalDiscovery':
                if (typeof startAnimalDiscovery === 'function') startAnimalDiscovery(this.gameContainer);
                break;
            case 'spellingBee':
                if (typeof startSpellingBee === 'function') startSpellingBee(this.gameContainer);
                break;
            case 'mathMaze':
                if (typeof startMathMaze === 'function') startMathMaze(this.gameContainer);
                break;
            case 'shapeHunter':
                if (typeof startShapeHunter === 'function') startShapeHunter(this.gameContainer);
                break;
            case 'rhymeTime':
                if (typeof startRhymeTime === 'function') startRhymeTime(this.gameContainer);
                break;
            case 'sentenceTrain':
                if (typeof startSentenceTrain === 'function') startSentenceTrain(this.gameContainer);
                break;
            case 'weatherWatcher':
                if (typeof startWeatherWatcher === 'function') startWeatherWatcher(this.gameContainer);
                break;
            case 'foodChain':
                if (typeof startFoodChain === 'function') startFoodChain(this.gameContainer);
                break;
            case 'englishWordBuilder':
            case 'wordBuilder': // Fallback
                if (typeof startEnglishWordBuilder === 'function') startEnglishWordBuilder(this.gameContainer);
                break;
            case 'arabicWordBuilder':
                if (typeof startArabicWordBuilder === 'function') startArabicWordBuilder(this.gameContainer);
                break;
            case 'sunMoon':
                if (typeof startSunMoon === 'function') startSunMoon(this.gameContainer);
                break;
            case 'mathRocket':
                if (typeof startMathRocket === 'function') startMathRocket(this.gameContainer);
                break;
            case 'wordSearch':
                if (typeof startWordSearch === 'function') startWordSearch(this.gameContainer);
                break;
            case 'storyPuzzle':
                if (typeof startStoryPuzzle === 'function') startStoryPuzzle(this.gameContainer);
                break;
            case 'planetExplorer':
                if (typeof startPlanetExplorer === 'function') startPlanetExplorer(this.gameContainer);
                break;
            case 'dayNight':
                if (typeof startDayNight === 'function') startDayNight(this.gameContainer);
                break;
            // Innovation Games
            case 'quantumBalancer':
                if (typeof startQuantumBalancer === 'function') startQuantumBalancer(this.gameContainer);
                break;
            case 'echoCavern':
                if (typeof startEchoCavern === 'function') startEchoCavern(this.gameContainer);
                break;
            case 'microscopeMystery':
                if (typeof startMicroscopeMystery === 'function') startMicroscopeMystery(this.gameContainer);
                break;
            case 'inkFlow':
                if (typeof startInkFlow === 'function') startInkFlow(this.gameContainer);
                break;
            case 'botCoder':
                if (typeof startBotCoder === 'function') startBotCoder(this.gameContainer);
                break;
            case 'emotionMirror':
                if (typeof startEmotionMirror === 'function') startEmotionMirror(this.gameContainer);
                break;
            case 'letterGarden':
                if (typeof startLetterGarden === 'function') startLetterGarden(this.gameContainer);
                break;
            case 'numberSort':
                if (typeof startNumberSort === 'function') startNumberSort(this.gameContainer);
                break;
            case 'magnetMania':
                if (typeof startMagnetMania === 'function') startMagnetMania(this.gameContainer);
                break;
            case 'capitalCatch':
                if (typeof startCapitalCatch === 'function') startCapitalCatch(this.gameContainer);
                break;
            default:
                this.gameContainer.innerHTML = '<p>Game not found!</p>';
        }
    }

    exitGame() {
        if (window.audioManager) window.audioManager.playSound('modalClose');

        // Clear all tracked timers and intervals
        this.activeTimers.forEach(id => clearTimeout(id));
        this.activeIntervals.forEach(id => clearInterval(id));
        this.activeTimers = [];
        this.activeIntervals = [];

        this.currentGame = null;
        if (this.modal) this.modal.style.display = 'none';
        if (this.gameContainer) this.gameContainer.innerHTML = '';
        if (window.progressSystem) window.progressSystem.updateUI();
    }
}

window.startGame = function (gameId) {
    if (window.gameManager) window.gameManager.startGame(gameId);
    else console.error('Game Manager not loaded');
};
