/**
 * Sprint Games - Fast paced reaction games
 * Contains: Math Pop
 */

// Math Pop Game (Balloon Popping)
window.startMathPop = function (container) {
    let score = 0;
    let level = 1;
    let balloons = [];
    let gameLoop;
    let spawnInterval;
    let gameActive = true;

    // Game configurations per level type
    const challenges = [
        { type: 'even', label: 'الأعداد الزوجية', color: '#3498db', check: (n) => n % 2 === 0 },
        { type: 'odd', label: 'الأعداد الفردية', color: '#9b59b6', check: (n) => n % 2 !== 0 },
        { type: 'gt5', label: 'أكبر من 5', color: '#e67e22', check: (n) => n > 5 },
        { type: 'lt5', label: 'أصغر من 5', color: '#2ecc71', check: (n) => n < 5 },
        { type: 'ten', label: 'مجموعهما 10', color: '#e74c3c', check: (n, target) => n + target === 10 } // Special case handling required, keeping simple for now
    ];

    let currentChallenge = challenges[0];

    container.innerHTML = `
    <div class="game-ui" style="background: linear-gradient(#87CEEB, #E0F7FA); overflow: hidden;">
        <div class="game-header">
            <h3>فرقعة الأرقام 🎈</h3>
            <div class="game-stats">
                <span>المستوى <span id="pop-lvl">١</span></span>
                <span>النقاط: <span id="pop-score">٠</span></span>
            </div>
        </div>
        
        <div style="text-align: center; padding: 1rem; background: rgba(255,255,255,0.8); border-radius: 15px; margin: 10px auto; max-width: 80%; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
            <p style="font-size: 1.2rem; color: #333; margin: 0;">فرقع فقط:</p>
            <h2 id="challenge-text" style="color: ${currentChallenge.color}; font-size: 2rem; margin: 0.5rem 0;">${currentChallenge.label}</h2>
        </div>

        <div id="game-area" style="position: relative; height: 100%; flex: 1; overflow: hidden; touch-action: none;">
            <!-- Balloons spawn here -->
        </div>
    </div>
    `;

    const area = document.getElementById('game-area');

    function startGame() {
        gameActive = true;
        updateChallenge();

        // Game Loop
        gameLoop = window.gameManager.setGameInterval(() => {
            if (!gameActive) return;
            moveBalloons();
        }, 50);

        // Spawn Loop
        spawnInterval = window.gameManager.setGameInterval(() => {
            if (!gameActive) return;
            spawnBalloon();
        }, 1500 - (level * 100)); // Faster spawn as levels go up
    }

    function updateChallenge() {
        // Pick random challenge based on level logic or random
        currentChallenge = challenges[Math.floor(Math.random() * (level > 2 ? 4 : 2))];
        const txt = document.getElementById('challenge-text');
        txt.textContent = currentChallenge.label;
        txt.style.color = currentChallenge.color;

        // Visual feedback for change
        txt.style.animation = 'none';
        txt.offsetHeight; /* trigger reflow */
        txt.style.animation = 'popIn 0.5s';
    }

    function spawnBalloon() {
        const balloon = document.createElement('div');
        const num = Math.floor(Math.random() * 20) + 1;
        const isTarget = currentChallenge.check(num);

        balloon.className = 'balloon';
        balloon.style.cssText = `
            position: absolute;
            bottom: -60px;
            left: ${Math.random() * 80 + 10}%;
            width: 50px;
            height: 70px;
            background: ${getColor()};
            border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 1.2rem;
            cursor: pointer;
            box-shadow: inset -5px -5px 10px rgba(0,0,0,0.1);
            transition: transform 0.1s;
            user-select: none;
        `;

        // String for balloon tie
        const tie = document.createElement('div');
        tie.style.cssText = `position: absolute; bottom: -10px; left: 50%; transform: translateX(-50%); width: 2px; height: 20px; background: rgba(0,0,0,0.3);`;
        balloon.appendChild(tie);

        // Text
        const text = document.createElement('span');
        text.textContent = window.progressSystem.numberToArabic(num);
        balloon.appendChild(text);

        balloon.dataset.num = num;
        balloon.dataset.speed = 2 + (level * 0.5) + Math.random();

        balloon.onmousedown = (e) => popBalloon(balloon, num, isTarget, e);
        balloon.ontouchstart = (e) => popBalloon(balloon, num, isTarget, e);

        area.appendChild(balloon);
        balloons.push(balloon);
    }

    function popBalloon(el, num, isTarget, e) {
        if (!gameActive || el.classList.contains('popped')) return;

        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }

        el.classList.add('popped');

        if (isTarget) {
            if (window.audioManager) window.audioManager.playSound('pop'); // Ensure pop sound exists or use click
            score += 10;
            document.getElementById('pop-score').textContent = window.progressSystem.numberToArabic(score);

            // Visual pop effect
            el.style.transform = 'scale(1.5)';
            el.style.opacity = '0';

            // Check level up
            if (score > 0 && score % 100 === 0) {
                levelUp();
            }
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            score = Math.max(0, score - 5);
            document.getElementById('pop-score').textContent = window.progressSystem.numberToArabic(score);
            el.style.background = '#000'; // Feedback for wrong
            el.style.transform = 'scale(0.8)';

            // Shake screen
            const ui = document.querySelector('.game-ui');
            ui.classList.add('error-shake');
            setTimeout(() => ui.classList.remove('error-shake'), 300);
        }

        setTimeout(() => {
            if (el.parentNode) el.remove();
            balloons = balloons.filter(b => b !== el);
        }, 200);
    }

    function moveBalloons() {
        balloons.forEach((b, index) => {
            let bottom = parseFloat(b.style.bottom || -60);
            bottom += parseFloat(b.dataset.speed);
            b.style.bottom = bottom + 'px';

            if (bottom > area.offsetHeight + 60) {
                b.remove();
                balloons[index] = null;
            }
        });
        balloons = balloons.filter(b => b !== null);
    }

    function getColor() {
        const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    function levelUp() {
        if (level >= 45) {
            finishGame();
            return;
        }
        level++;
        document.getElementById('pop-lvl').textContent = window.progressSystem.numberToArabic(level);
        if (window.audioManager) window.audioManager.playSound('levelUp');
        showNotification('مستوى جديد! أسرع! 🚀', 'success');
        updateChallenge();
        if (window.progressSystem) window.progressSystem.addPoints(50, 'math');
    }

    function finishGame() {
        gameActive = false;
        if (gameLoop) clearInterval(gameLoop);
        if (spawnInterval) clearInterval(spawnInterval);

        triggerConfetti();
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; background: linear-gradient(#87CEEB, #E0F7FA); height: 100%;">
                <h1 style="font-size: 3rem; color: #2c3e50;">بطل الحساب السريع! 🎈🏆</h1>
                <p style="font-size: 1.5rem;">لقد أتممت ٤٥ مستوى في فرقعة الأرقام</p>
                <div style="font-size: 8rem; margin: 2rem;">🌟</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()" style="padding: 1rem 3rem; font-size: 1.5rem;">خروج واستلام الجوائز</button>
            </div>
        `;
    }

    // Add cleanup to exit
    const originalExit = window.gameManager.exitGame; // We shouldn't maximize this approach, better to rely on class cleanup
    // The GameManager class calls exitGame which runs checking for timers. 
    // Since we used setGameInterval, they will be cleared automatically.

    startGame();
};
