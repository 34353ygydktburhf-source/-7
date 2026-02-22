
// ---------------- 1. QUANTUM BALANCER (MATH) ----------------
window.startQuantumBalancer = function (container) {
    let currentLevel = 1;
    let score = 0;

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>الميزان الذكي ⚖️ <span id="quant-lvl">1</span></h3>
        </div>
        <div class="game-area" style="position: relative; height: 500px; background: #e0f7fa; overflow: hidden; border-radius: 20px;">
            <div id="balance-beam" style="width: 80%; height: 10px; background: #555; position: absolute; top: 60%; left: 10%; transform-origin: center; transition: transform 0.5s ease-out;"></div>
            <div id="fulcrum" style="width: 0; height: 0; border-left: 20px solid transparent; border-right: 20px solid transparent; border-bottom: 40px solid #333; position: absolute; top: 60%; left: 50%; transform: translateX(-50%);"></div>
            
            <div id="left-pan" style="position: absolute; bottom: 40%; left: 10%; width: 100px; text-align: center;">
                <div id="left-val" style="font-size: 2rem; background: #fff; padding: 10px; border-radius: 10px; box-shadow: 0 4px 5px rgba(0,0,0,0.1);">?</div>
            </div>
            
            <div id="right-pan" style="position: absolute; bottom: 40%; right: 10%; width: 100px; text-align: center;">
                <div id="right-val" style="font-size: 2rem; background: #fff; padding: 10px; border-radius: 10px; box-shadow: 0 4px 5px rgba(0,0,0,0.1);">10</div>
            </div>
            
            <div id="weight-deck" style="position: absolute; bottom: 20px; width: 100%; display: flex; justify-content: center; gap: 10px;">
                <!-- Weights -->
            </div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('quant-lvl').textContent = window.progressSystem.numberToArabic(level);

        // Procedural scaling: higher levels use bigger numbers and more operators
        const maxVal = 10 + level * 5;
        const target = Math.floor(Math.random() * maxVal) + 1;

        document.getElementById('right-val').textContent = window.progressSystem.numberToArabic(target);
        document.getElementById('left-val').textContent = '؟';
        document.getElementById('balance-beam').style.transform = 'rotate(-15deg)';

        const deck = document.getElementById('weight-deck');
        deck.innerHTML = '';

        let options = [target];
        while (options.length < 4) {
            let r = target + Math.floor(Math.random() * 10) - 5;
            if (r > 0 && !options.includes(r)) options.push(r);
        }

        window.shuffleArray(options).forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'box-lift';
            btn.textContent = window.progressSystem.numberToArabic(opt);
            btn.style.cssText = 'width: 60px; height: 60px; background: #FF9800; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; cursor: pointer;';

            btn.onclick = () => {
                document.getElementById('left-val').textContent = window.progressSystem.numberToArabic(opt);
                checkBalance(opt, target);
            };
            deck.appendChild(btn);
        });
    }

    function checkBalance(val, target) {
        const beam = document.getElementById('balance-beam');
        if (val === target) {
            beam.style.transform = 'rotate(0deg)';
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('توازن مثالي! ⚖️', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(20, 'math');

            window.gameManager.setGameTimeout(() => {
                if (currentLevel < 45) loadLevel(currentLevel + 1);
                else {
                    alert('أستاذ الفيزياء العبقري! لقد أنهيت ٤٥ مستوى ⚛️✨');
                    window.gameManager.exitGame();
                }
            }, 1000);
        } else {
            const angle = val > target ? 15 : -15;
            beam.style.transform = `rotate(${angle}deg)`;
            if (window.audioManager) window.audioManager.playSound('wrong');
        }
    }
}

// ---------------- 2. ECHO CAVERN (ENGLISH/AUDIO) ----------------
window.startEchoCavern = function (container) {
    let currentLevel = 1;
    let targetX = 50;

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>Echo Cavern 🦇 <span id="echo-lvl">1</span></h3>
            <p>Listen for the echo... Click the hidden bat! 🔊</p>
        </div>
        <div id="cave-area" style="height: 400px; background: #000; position: relative; border-radius: 20px; overflow: hidden; cursor: crosshair;">
            <div id="sonar-wave" style="position: absolute; bottom: 0; left: 50%; width: 2px; height: 2px; background: rgba(255,255,255,0.5); border-radius: 50%; transition: all 1s;"></div>
            <button class="btn btn-primary" style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 10;" id="ping-btn">🔊 Play Sound</button>
        </div>
    </div>
    `;

    document.getElementById('ping-btn').onclick = playSignal;

    function playSignal() {
        const wave = document.getElementById('sonar-wave');
        wave.style.left = targetX + '%';
        wave.style.bottom = '50%';
        wave.style.width = '300px';
        wave.style.height = '300px';
        wave.style.opacity = '0';
        wave.style.transform = 'translate(-50%, 50%) scale(2)';

        setTimeout(() => {
            wave.style.transition = 'none';
            wave.style.width = '2px';
            wave.style.height = '2px';
            wave.style.opacity = '1';
            wave.style.transform = 'none';
            setTimeout(() => wave.style.transition = 'all 1s', 50);
        }, 1000);

        if (window.audioManager) window.audioManager.playSound('click');
    };

    document.getElementById('cave-area').onclick = (e) => {
        if (e.target.tagName === 'BUTTON') return;
        const rect = e.currentTarget.getBoundingClientRect();
        const clickX = ((e.clientX - rect.left) / rect.width) * 100;

        if (Math.abs(clickX - targetX) < 10) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('Found it! 🦇', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(15, 'english');

            const creature = document.createElement('div');
            creature.textContent = '🦇';
            creature.style.cssText = `position: absolute; left: ${targetX}%; top: 50%; font-size: 3rem; transform: translate(-50%, -50%);`;
            document.getElementById('cave-area').appendChild(creature);

            setTimeout(() => {
                if (currentLevel < 45) {
                    currentLevel++;
                    targetX = 10 + Math.random() * 80;
                    document.getElementById('echo-lvl').textContent = currentLevel;
                    creature.remove();
                } else {
                    alert('Master of Sound! 🦇🏆');
                    window.gameManager.exitGame();
                }
            }, 1500);
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
        }
    };
}

// ---------------- 3. MICROSCOPE MYSTERY (SCIENCE) ----------------
window.startMicroscopeMystery = function (container) {
    let currentLevel = 1;
    let targetFocus = 50;
    const samples = [
        { name: 'ورقة نبات', img: '🌿', fact: 'تستخدم البلاستيدات لصنع الغذاء!' },
        { name: 'قطرة دم', img: '🩸', fact: 'تنقل الأكسجين لجميع خلايا جسمك.' },
        { name: 'جناح فراشة', img: '🦋', fact: 'مكون من حراشف صغيرة تعكس الضوء.' },
        { name: 'شعرة إنسان', img: '💇', fact: 'مكونة من بروتين يسمى الكيراتين.' },
        { name: 'نملة صغيرة', img: '🐜', fact: 'تمتلك قرون استشعار قوية جداً.' },
        { name: 'خلية بصل', img: '🧅', fact: 'تظهر فيها النواة والجدار الخلوي بوضوح.' }
    ];

    function loadLevel(level) {
        const sample = samples[(level - 1) % samples.length];
        targetFocus = 20 + Math.random() * 60;

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header"><h3>المجهر 🔬 مستوى ${window.progressSystem.numberToArabic(level)}</h3></div>
            <div class="game-area" style="display: flex; gap: 2rem; align-items: center; justify-content: center;">
                <div id="lens-view" style="width: 320px; height: 320px; background: #000; border-radius: 50%; border: 12px solid #333; overflow: hidden; position: relative; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 50px #000;">
                    <div id="sample-obj" style="font-size: 15rem; filter: blur(25px); opacity: 0.3;">${sample.img}</div>
                </div>
                
                <div style="flex: 1; display: flex; flex-direction: column; gap: 1.5rem; max-width: 300px;">
                    <div style="background: #f5f5f5; padding: 1rem; border-radius: 15px; border: 2px solid #ddd;">
                        <label style="font-weight: 800; display: block; margin-bottom: 0.5rem;">التركيز (Focus)</label>
                        <input type="range" min="0" max="100" value="0" id="focus-slider" style="width: 100%;">
                    </div>
                    
                    <div id="identify-panel" style="display: none; animation: popIn 0.5s;">
                        <p style="font-weight: 800;">ماذا تلاحظ في العينة؟</p>
                        <div id="options" style="display: flex; flex-wrap: wrap; gap: 0.5rem;"></div>
                    </div>
                </div>
            </div>
        </div>
        `;

        const slider = document.getElementById('focus-slider');
        const obj = document.getElementById('sample-obj');
        const panel = document.getElementById('identify-panel');
        const optsGrid = document.getElementById('options');

        slider.oninput = (e) => {
            const val = parseInt(e.target.value);
            const dist = Math.abs(val - targetFocus);
            obj.style.filter = `blur(${dist / 2}px)`;
            obj.style.opacity = Math.max(0.1, 1 - (dist / 100));

            if (dist < 8) {
                panel.style.display = 'block';
                if (optsGrid.children.length === 0) renderOptions();
            } else {
                panel.style.display = 'none';
                optsGrid.innerHTML = '';
            }
        };

        function renderOptions() {
            const choices = window.shuffleArray([sample.name, 'صخرة', 'قطعة بلاستيك', 'غبار']);
            choices.forEach(c => {
                const btn = document.createElement('button');
                btn.className = 'btn box-lift';
                btn.textContent = c;
                btn.onclick = () => {
                    if (c === sample.name) {
                        if (window.audioManager) window.audioManager.playSound('win');
                        showNotification(sample.fact, 'success');
                        if (window.progressSystem) window.progressSystem.addPoints(25, 'science');

                        setTimeout(() => {
                            if (level < 45) loadLevel(level + 1);
                            else {
                                alert('العالم الكبير! لقد أكملت ٤٥ عينة مجهرية 🔬✨');
                                window.gameManager.exitGame();
                            }
                        }, 2000);
                    } else {
                        if (window.audioManager) window.audioManager.playSound('wrong');
                    }
                };
                optsGrid.appendChild(btn);
            });
        }
    }

    loadLevel(1);
}

// ---------------- 4. INK FLOW (ARABIC) ----------------
window.startInkFlow = function (container) {
    let currentLevel = 1;
    const alphabets = ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'هـ', 'و', 'ي'];

    function loadAlphabet(level) {
        const char = alphabets[(level - 1) % alphabets.length];
        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header"><h3>خطاط الحروف ✒️ مستوى ${window.progressSystem.numberToArabic(level)}</h3></div>
            <div class="game-area" style="text-align: center; background: #fdf5e6; padding: 20px; border-radius: 20px; border: 4px double #d2b48c;">
                <canvas id="ink-canvas" width="400" height="400" style="background: #fff; border: 2px solid #8b4513; border-radius: 10px; cursor: url('pen_cursor.png'), pointer; box-shadow: 0 10px 20px rgba(0,0,0,0.1);"></canvas>
                <p style="font-size: 1.5rem; color: #8b4513; margin-top: 1rem; font-weight: 800;">ارسم حرف "${char}" بدقة!</p>
                <button class="btn btn-primary" onclick="window.clearCanvas()">مسح</button>
            </div>
        </div>
        `;

        const cvs = document.getElementById('ink-canvas');
        const ctx = cvs.getContext('2d');
        ctx.font = '300px "Amiri", serif';
        ctx.fillStyle = '#f0f0f0';
        ctx.textAlign = 'center';
        ctx.fillText(char, 200, 320);

        let isDrawing = false;
        cvs.onmousedown = () => isDrawing = true;
        cvs.onmouseup = () => { isDrawing = false; checkCompletion(); };
        cvs.onmousemove = (e) => {
            if (!isDrawing) return;
            const rect = cvs.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            ctx.fillStyle = '#2c3e50';
            ctx.beginPath();
            ctx.arc(x, y, 8, 0, Math.PI * 2);
            ctx.fill();
        };

        window.clearCanvas = () => {
            ctx.clearRect(0, 0, 400, 400);
            ctx.fillStyle = '#f0f0f0';
            ctx.fillText(char, 200, 320);
        };

        function checkCompletion() {
            // Simplified: points after 2 seconds of drawing
            setTimeout(() => {
                if (window.audioManager) window.audioManager.playSound('correct');
                showNotification('خطاط مبدع! ✒️✨', 'success');
                if (window.progressSystem) window.progressSystem.addPoints(20, 'arabic');

                setTimeout(() => {
                    if (level < 45) loadAlphabet(level + 1);
                    else {
                        alert('عبقري الخط العربي! 📚🥇');
                        window.gameManager.exitGame();
                    }
                }, 1500);
            }, 2000);
        }
    }
    loadAlphabet(1);
}

// 5. and 6. Moved to math-games.js and social-games.js

