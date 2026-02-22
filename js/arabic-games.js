function startLetterFishingGame(container) {
    let timeLeft = 60;
    let targetWord = '';
    let timerInterval;
    let currentLevel = 1;
    const maxLevels = 45;

    const levels = {
        1: { title: "المستوى الأول: كلمات قصيرة", words: ['أب', 'أم', 'يد', 'فم', 'جد', 'أخ', 'أخت', 'رب'], time: 45 },
        2: { title: "المستوى الثاني: كلمات ثلاثية", words: ['قلم', 'كتب', 'موز', 'تمر', 'أسد', 'بيت', 'نجم', 'بحر'], time: 60 },
        3: { title: "المستوى الثالث: كلمات طويلة", words: ['مدرسة', 'عصفور', 'حديقة', 'سيارة', 'طائرة', 'فراشة', 'تفاحة'], time: 90 },
        4: { title: "المستوى الرابع: حيوانات", words: ['ثعلب', 'تمساح', 'حصان', 'دجاجة', 'سنجاب', 'ضفدع', 'كلب'], time: 80 },
        5: { title: "المستوى الخامس: فواكه", words: ['برتقال', 'فراولة', 'بطيخ', 'كرز', 'خوخ', 'عنب', 'مانجو'], time: 70 },
        6: { title: "المستوى السادس: أشياء في البيت", words: ['سرير', 'طاولة', 'كرسي', 'نافذة', 'مصباح', 'ستارة', 'مفتاح'], time: 65 },
        7: { title: "المستوى السابع: أفعال", words: ['يقفز', 'يركض', 'يلعب', 'يقرأ', 'يرسم', 'يشرب', 'ينام'], time: 60 },
        8: { title: "المستوى الثامن: فصول السنة", words: ['شتاء', 'صيف', 'ربيع', 'خريف', 'مطر', 'شمس', 'ثلج'], time: 55 },
        9: { title: "المستوى التاسع: مهن", words: ['طبيب', 'معلم', 'مهندس', 'طيار', 'شرطي', 'خياط', 'نجار'], time: 50 },
        10: { title: "المستوى العاشر: فضاء", words: ['كوكب', 'قمر', 'شمس', 'نجم', 'أرض', 'فضاء', 'شهاب'], time: 45 },
        11: { title: "المستوى الحادي عشر: جمل قصيرة", words: ['أنا أحب أمي', 'العلم نور', 'أكلت التفاحة', 'الولد يلعب', 'السماء زرقاء'], time: 100 },
        12: { title: "المستوى الثاني عشر: صفات", words: ['كبير', 'صغير', 'طويل', 'قصير', 'جميل', 'سريع', 'ذكي'], time: 40 },
        13: { title: "المستوى الثالث عشر: التحدي الأخير", words: ['الاجتهاد سر النجاح', 'النظافة من الإيمان', 'القراءة تنير العقل'], time: 120 }
    };

    // Procedurally generate safe levels 14-43+
    const extraVocab = [
        'طاولة', 'كرسي', 'حاسوب', 'غرفة', 'نافذة', 'باب', 'لوحة', 'ساعة',
        'مكتب', 'سرير', 'خزانة', 'مرآة', 'سجادة', 'ستارة', 'مصباح', 'مروحة',
        'ثلاجة', 'غسالة', 'فرن', 'تلفاز', 'هاتف', 'مذياع', 'سيارة', 'شاحنة',
        'قطار', 'طائرة', 'سفينة', 'قارب', 'دراجة', 'حافلة', 'طريق', 'جسر'
    ];

    for (let i = 14; i <= 45; i++) {
        // Pick random word
        const word = extraVocab[(i) % extraVocab.length];
        levels[i] = {
            title: `المستوى ${window.progressSystem.numberToArabic(i)}: تحدي الكلمات`,
            words: [word],
            time: 50 + (i % 5) * 5
        };
    }

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3 id="ar-game-title">صيد الكلمات</h3>
            <div class="game-stats">
                <span>المستوى <span id="ar-lvl">١</span></span>
                <span>الوقت: <span id="ar-time">٤٥</span> ثانية</span>
            </div>
        </div>
        
        <div class="game-area" style="background: #E0F2F1; border-radius: 20px; padding: 1.5rem; position: relative; overflow: hidden; min-height: 350px;">
            <div id="ar-pond" style="height: 250px; position: relative; border: 3px solid rgba(0,0,0,0.05); border-radius: 15px; background: rgba(255,255,255,0.3);"></div>
            
            <div class="word-building" style="background: white; padding: 1.2rem; border-radius: 15px; margin-top: 1rem; box-shadow: 0 8px 15px rgba(0,0,0,0.05);">
                <h4 style="margin-bottom: 1rem; font-size: 1.2rem;">كون الكلمة: <span id="target-display" style="color: var(--arabic-color); font-size: 1.5rem; font-weight: 900;">---</span></h4>
                <div id="ar-slots" style="display: flex; gap: 10px; justify-content: center;"></div>
            </div>
        </div>
    </div>
    `;

    initLevel(1);

    function initLevel(lvl) {
        currentLevel = lvl;
        const config = levels[lvl];
        document.getElementById('ar-game-title').textContent = config.title;
        document.getElementById('ar-lvl').textContent = window.progressSystem.numberToArabic(lvl);
        timeLeft = config.time;

        targetWord = config.words[Math.floor(Math.random() * config.words.length)];
        document.getElementById('target-display').textContent = targetWord;

        setupBoard();
        startTimer();
    }

    function setupBoard() {
        const pond = document.getElementById('ar-pond');
        const slots = document.getElementById('ar-slots');
        pond.innerHTML = '';
        slots.innerHTML = '';

        // Slots
        for (let i = 0; i < targetWord.length; i++) {
            const slot = document.createElement('div');
            slot.className = 'word-slot';
            slot.dataset.index = i;
            slot.style.cssText = `width: 60px; height: 60px; border: 2px dashed #ccc; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 900; background: #fafafa;`;
            slot.ondragover = e => e.preventDefault();
            slot.ondrop = handleDrop;
            slots.appendChild(slot);
        }

        // Floating Letters
        const chars = targetWord.split('');
        const alphabet = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
        for (let i = 0; i < 8; i++) chars.push(alphabet[Math.floor(Math.random() * alphabet.length)]);

        chars.sort(() => Math.random() - 0.5);
        chars.forEach((char, i) => {
            const el = document.createElement('div');
            el.className = 'fishing-letter box-lift';
            el.textContent = char;
            el.draggable = true;
            el.id = `char-${i}`;
            el.style.cssText = `
                position: absolute; left: ${Math.random() * 85}%; top: ${Math.random() * 70}%;
                background: white; width: 55px; height: 55px; border-radius: 50%;
                display: flex; align-items: center; justify-content: center;
                font-size: 1.8rem; font-weight: 900; color: var(--arabic-color);
                box-shadow: 0 6px 15px rgba(0,0,0,0.12); cursor: grab;
                animation: parkFloat ${2 + Math.random()}s infinite ease-in-out;
                border: 2px solid rgba(0,0,0,0.05);
            `;
            el.ondragstart = e => {
                e.dataTransfer.setData('text', char);
                e.dataTransfer.setData('id', el.id);
                if (window.audioManager) window.audioManager.playSound('click');
            };
            pond.appendChild(el);
        });
    }

    function handleDrop(e) {
        e.preventDefault();
        const char = e.dataTransfer.getData('text');
        const id = e.dataTransfer.getData('id');
        const index = parseInt(e.target.dataset.index);

        if (targetWord[index] === char) {
            e.target.textContent = char;
            e.target.classList.add('correct');
            e.target.style.borderStyle = 'solid';
            e.target.style.borderColor = '#27ae60';
            document.getElementById(id).remove();
            if (window.audioManager) window.audioManager.playSound('correct');
            checkWin();
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            e.target.classList.add('error-shake');
            setTimeout(() => e.target.classList.remove('error-shake'), 300);
        }
    }

    function checkWin() {
        const slotsContainer = document.getElementById('ar-slots');
        if (!slotsContainer) return;
        const filled = Array.from(slotsContainer.querySelectorAll('.word-slot')).map(s => s.textContent).join('');
        if (filled === targetWord) {
            clearInterval(timerInterval);
            if (window.audioManager) window.audioManager.playSound('win');
            if (window.audioManager) window.audioManager.playSound('win');
            if (window.progressSystem) {
                window.progressSystem.addPoints(30, 'arabic');
                if (currentLevel === 5) window.progressSystem.unlockBadge('ar-5');
                if (currentLevel === 13) window.progressSystem.unlockBadge('ar-master');
            }

            if (currentLevel < maxLevels) {
                showNotification('بطل القراءة! إلى التحدي التالي', 'success');
                setTimeout(() => initLevel(currentLevel + 1), 1200);
            } else {
                triggerConfetti();
                alert('فزت بجميع المستويات! أصبت صياداً ماهراً للكلمات 🎣📖');
                if (window.gameManager) window.gameManager.exitGame();
            }
        }
    }

    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('ar-time').textContent = window.progressSystem.numberToArabic(timeLeft);
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                showNotification('انتهى الوقت! حاول مرة أخرى', 'error');
                initLevel(currentLevel);
            }
        }, 1000);
    }

    function triggerConfetti() {
        for (let i = 0; i < 30; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = Math.random() * 100 + 'vw';
            c.style.background = ['#26A69A', '#FF7043', '#FFD700'][Math.floor(Math.random() * 3)];
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 4000);
        }
    }
}

// ---------------- NEW GAME: WORD BUILDER ----------------
function startArabicWordBuilder(container) {
    let currentLevel = 1;

    // Pictures and words
    const puzzles = [
        { word: 'فيل', img: '🐘' },
        { word: 'نحلة', img: '🐝' },
        { word: 'زهرة', img: '🌸' },
        { word: 'شجرة', img: '🌳' },
        { word: 'كتاب', img: '📖' },
        { word: 'قلم', img: '🖊️' },
        { word: 'تاج', img: '👑' },
        { word: 'سمكة', img: '🐟' },
        { word: 'كرة', img: '⚽' },
        { word: 'بيت', img: '🏠' },
        { word: 'قمر', img: '🌙' },
        { word: 'شمس', img: '☀️' },
        { word: 'بحر', img: '🌊' },
        { word: 'جبل', img: '🏔️' },
        { word: 'عين', img: '👁️' },
        { word: 'فم', img: '👄' },
        { word: 'يد', img: '✋' },
        { word: 'رجل', img: '🦶' },
        { word: 'باب', img: '🚪' },
        { word: 'كرسي', img: '🪑' },
        { word: 'سرير', img: '🛏️' },
        { word: 'مكتب', img: '🖥️' },
        { word: 'ساعة', img: '⏰' },
        // Expanded to 45+
        { word: 'مفتاح', img: '🔑' },
        { word: 'سيارة', img: '🚗' },
        { word: 'نجم', img: '⭐' },
        { word: 'خبز', img: '🍞' },
        { word: 'لحم', img: '🥩' },
        { word: 'حليب', img: '🥛' },
        { word: 'كلب', img: '🐕' },
        { word: 'قطة', img: '🐈' },
        { word: 'أسد', img: '🦁' },
        { word: 'جمل', img: '🐪' },
        { word: 'بطة', img: '🦆' },
        { word: 'أرنب', img: '🐇' },
        { word: 'عصفور', img: '🐦' },
        { word: 'طائرة', img: '✈️' },
        { word: 'قطار', img: '🚆' },
        { word: 'دراجة', img: '🚲' },
        { word: 'تفاحة', img: '🍎' },
        { word: 'موز', img: '🍌' },
        { word: 'عنب', img: '🍇' },
        { word: 'علم', img: '🏳️' },
        { word: 'خروف', img: '🐑' },
        { word: 'حصان', img: '🐎' }
    ];

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>باني الكلمات <span id="build-lvl">١</span></h3>
        </div>
        <div class="game-area" style="text-align: center; padding: 2rem;">
            <div id="build-img" class="box-lift" style="font-size: 6rem; margin-bottom: 2rem; display: inline-block; padding: 1rem; background: white; border-radius: 20px;">
                ...
            </div>
            
            <div id="build-answer" style="display: flex; gap: 10px; justify-content: center; min-height: 60px; margin-bottom: 2rem;">
                <!-- Letter slots -->
            </div>
            
            <div id="keyboard" style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; max-width: 600px; margin: 0 auto;">
                <!-- Keys -->
            </div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('build-lvl').textContent = window.progressSystem.numberToArabic(level);

        const puzzle = puzzles[(level - 1) % puzzles.length];
        const word = puzzle.word;

        document.getElementById('build-img').textContent = puzzle.img;

        const ansDiv = document.getElementById('build-answer');
        ansDiv.innerHTML = '';
        const keyboard = document.getElementById('keyboard');
        keyboard.innerHTML = '';

        // Create Scrambled Keys (Correct chars + decoys)
        let chars = word.split('');
        const alphabet = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
        for (let i = 0; i < 4; i++) chars.push(alphabet[Math.floor(Math.random() * alphabet.length)]);
        chars.sort(() => Math.random() - 0.5);

        // Setup placeholders
        let solvedChars = [];
        word.split('').forEach(() => {
            const span = document.createElement('span');
            span.className = 'char-box';
            span.style.cssText = 'width: 50px; height: 50px; background: #eee; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; border-bottom: 3px solid #ccc;';
            ansDiv.appendChild(span);
        });

        chars.forEach(char => {
            const btn = document.createElement('button');
            btn.className = 'btn box-lift';
            btn.textContent = char;
            btn.style.cssText = 'width: 50px; height: 50px; padding: 0; font-size: 1.5rem; border-radius: 10px; border: 1px solid #ddd; background: white;';

            btn.onclick = () => {
                if (window.audioManager) window.audioManager.playSound('click');
                // Find first empty slot
                if (solvedChars.length < word.length) {
                    const idx = solvedChars.length;
                    const slot = ansDiv.children[idx];

                    slot.textContent = char;
                    solvedChars.push(char);

                    btn.disabled = true;
                    btn.style.opacity = '0.5';
                    btn.dataset.usedIndex = idx; // Store logic to revert if needed

                    if (solvedChars.length === word.length) {
                        checkAnswer(word);
                    }
                }
            };
            keyboard.appendChild(btn);
        });

        // Allow deleting last char
        ansDiv.onclick = () => {
            if (solvedChars.length > 0) {
                const lastChar = solvedChars.pop();
                const idx = solvedChars.length;
                ansDiv.children[idx].textContent = '';
                // Re-enable button
                const buttons = Array.from(keyboard.children);
                const btnToEnable = buttons.find(b => b.textContent === lastChar && b.disabled);
                if (btnToEnable) {
                    btnToEnable.disabled = false;
                    btnToEnable.style.opacity = '1';
                }
            }
        };
    }

    function checkAnswer(target) {
        const attempt = document.getElementById('build-answer').innerText.replace(/\n/g, '');
        const ansDiv = document.getElementById('build-answer');
        const attemptStr = Array.from(ansDiv.children).map(c => c.textContent).join('');

        if (attemptStr === target) {
            if (window.audioManager) window.audioManager.playSound('correct');
            if (window.progressSystem) window.progressSystem.addPoints(15, 'arabic');
            showNotification('كلمة صحيحة! أحسنت 🌟', 'success');
            setTimeout(() => {
                if (currentLevel < 45) loadLevel(currentLevel + 1);
                else {
                    alert('باني الكلمات المحترف! ٤٥ مستوى! 🏗️');
                    if (window.gameManager) window.gameManager.exitGame();
                }
            }, 1000);
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            ansDiv.classList.add('error-shake');
            setTimeout(() => {
                ansDiv.classList.remove('error-shake');
                // Clear board
                ansDiv.innerHTML = '';
                // Rebuild placeholders
                target.split('').forEach(() => {
                    const span = document.createElement('span');
                    span.className = 'char-box';
                    span.style.cssText = 'width: 50px; height: 50px; background: #eee; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; border-bottom: 3px solid #ccc;';
                    ansDiv.appendChild(span);
                });
                // Reset keys
                Array.from(document.getElementById('keyboard').children).forEach(b => {
                    b.disabled = false;
                    b.style.opacity = '1';
                });
                solvedChars = []; // Reset solved chars state
            }, 800);
        }
    }
}

// ---------------- NEW GAME: SUN & MOON ----------------
function startSunMoon(container) {
    let currentLevel = 1;
    let score = 0;

    // Words data
    const sunWords = ['شمس', 'نور', 'سماء', 'رجل', 'زهرة', 'توت', 'ثعلب', 'دب', 'ذيل', 'زيت', 'سمك', 'شجر', 'طير', 'ظفر', 'ليمون', 'نمر', 'تين', 'ذهب', 'رسام', 'زيتون', 'سيف', 'شمعة', 'صابون', 'ضفدع', 'طبيب', 'ظرف', 'لحم', 'نجمة'];
    const moonWords = ['قمر', 'بحر', 'أرض', 'باب', 'جمل', 'حليب', 'خوخ', 'عين', 'غزال', 'فم', 'كتاب', 'ماء', 'هدهد', 'يد', 'أرنب', 'بطة', 'جزر', 'حوت', 'خروف', 'علم', 'غراب', 'فراشة', 'كلب', 'موز', 'هاتف', 'وردة', 'يمامة'];

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>الشمس والقمر <span id="sm-lvl">١</span></h3>
            <div class="game-stats">النقاط: <span id="sm-score">٠</span></div>
        </div>
        
        <div class="game-area" style="padding: 1rem;">
            <p style="text-align: center; margin-bottom: 1.5rem;">اسحب الكلمة إلى اللام الشمسية أو القمرية!</p>
            
            <div style="display: flex; justify-content: space-around; margin-bottom: 2rem; gap: 1rem;">
                <div id="sun-zone" style="flex: 1; background: #FFF9C4; border: 3px dashed #FBC02d; border-radius: 20px; min-height: 200px; display: flex; flex-direction: column; align-items: center; padding: 1rem;">
                    <div style="font-size: 4rem; margin-bottom: 0.5rem;">☀️</div>
                    <h3>لام شمسية</h3>
                </div>
                <div id="moon-zone" style="flex: 1; background: #E3F2FD; border: 3px dashed #2196F3; border-radius: 20px; min-height: 200px; display: flex; flex-direction: column; align-items: center; padding: 1rem;">
                    <div style="font-size: 4rem; margin-bottom: 0.5rem;">🌙</div>
                    <h3>لام قمرية</h3>
                </div>
            </div>
            
            <div id="word-deck" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; input-height: 80px;">
                <!-- Word Cards -->
            </div>
        </div>
    </div>
    `;

    const sunZone = document.getElementById('sun-zone');
    const moonZone = document.getElementById('moon-zone');
    [sunZone, moonZone].forEach(z => {
        z.ondragover = e => e.preventDefault();
        z.ondrop = handleDrop;
    });

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('sm-lvl').textContent = window.progressSystem.numberToArabic(level);

        const deck = document.getElementById('word-deck');
        deck.innerHTML = '';

        // Pick 4 words (mixed)
        let levelWords = [];
        for (let i = 0; i < 2; i++) levelWords.push({ word: sunWords[Math.floor(Math.random() * sunWords.length)], type: 'sun' });
        for (let i = 0; i < 2; i++) levelWords.push({ word: moonWords[Math.floor(Math.random() * moonWords.length)], type: 'moon' });

        window.shuffleArray(levelWords).forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'box-lift';
            card.textContent = "ال" + item.word;
            card.draggable = true;
            card.id = 'word-' + idx;
            card.dataset.type = item.type;
            card.style.cssText = 'background: white; padding: 0.8rem 1.5rem; border-radius: 15px; font-weight: bold; cursor: grab; font-size: 1.2rem; border: 2px solid #ccc;';

            card.ondragstart = e => {
                e.dataTransfer.setData('id', card.id);
                e.dataTransfer.setData('type', item.type);
                if (window.audioManager) window.audioManager.playSound('click');
            };

            // Click support for mobile?
            card.onclick = () => {
                // Simple toggle or prompt? Drag is better. 
                // For now stick to drag.
            };

            deck.appendChild(card);
        });
    }

    function handleDrop(e) {
        e.preventDefault();
        const id = e.dataTransfer.getData('id');
        const type = e.dataTransfer.getData('type');
        const targetZone = e.currentTarget.id === 'sun-zone' ? 'sun' : 'moon';

        if (type === targetZone) {
            if (window.audioManager) window.audioManager.playSound('correct');
            score += 10;
            document.getElementById('sm-score').textContent = window.progressSystem.numberToArabic(score);
            if (window.progressSystem) window.progressSystem.addPoints(10, 'arabic');

            document.getElementById(id).remove();

            if (document.getElementById('word-deck').children.length === 0) {
                showNotification('ممتاز! 🌟', 'success');
                setTimeout(() => {
                    if (currentLevel < 45) loadLevel(currentLevel + 1);
                    else {
                        alert('خبير اللغة العربية! ٤٥ مستوى! 🕌');
                        if (window.gameManager) window.gameManager.exitGame();
                    }
                }, 1000);
            }
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('خطأ! حاول في المجموعة الأخرى', 'error');
        }
    }
}

// ---------------- NEW GAME: LETTER GARDEN ----------------
function startLetterGarden(container) {
    let currentLevel = 1;
    let plants = [];
    const alphabet = ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'هـ', 'و', 'ي'];

    container.innerHTML = `
    <div class="game-ui" style="background: linear-gradient(#87CEEB, #90EE90); border-radius: 20px; overflow: hidden; position: relative;">
        <div class="game-header" style="background: rgba(255,255,255,0.3);">
            <h3>حديقة الحروف - Letter Garden <span id="garden-lvl">١</span></h3>
        </div>
        <div class="game-area" style="height: 450px; position: relative;">
            <div id="pots-container" style="display: flex; justify-content: center; gap: 2rem; padding-top: 150px;">
                <!-- Pots here -->
            </div>
            <div id="watering-can" style="position: absolute; font-size: 5rem; top: 50px; left: 50%; transform: translateX(-50%); cursor: pointer; transition: all 0.3s; z-index: 10;">
                🚿
            </div>
            <div style="text-align: center; position: absolute; bottom: 20px; width: 100%;">
                <p style="font-size: 1.5rem; color: #5d4037; font-weight: 800;">اسقِ الوعاء لتنمو الحروف! 🌱</p>
                <div id="garden-target" style="font-size: 2rem; background: white; display: inline-block; padding: 0.5rem 2rem; border-radius: 50px; margin-top: 10px; border: 3px solid #4CAF50;">
                    ابحث عن: <span id="target-char" style="color: #e67e22;">...</span>
                </div>
            </div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('garden-lvl').textContent = window.progressSystem.numberToArabic(level);
        const pots = document.getElementById('pots-container');
        pots.innerHTML = '';

        const targetIdx = Math.floor(Math.random() * (alphabet.length - 2));
        const targetChar = alphabet[targetIdx];
        document.getElementById('target-char').textContent = targetChar;

        const options = window.shuffleArray([
            targetChar,
            alphabet[targetIdx + 1],
            alphabet[Math.max(0, targetIdx - 1)]
        ]);

        options.forEach(char => {
            const potWrap = document.createElement('div');
            potWrap.style.textAlign = 'center';

            const plant = document.createElement('div');
            plant.style.fontSize = '0';
            plant.style.transition = 'all 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            plant.textContent = char;

            const pot = document.createElement('div');
            pot.className = 'box-lift';
            pot.style.fontSize = '4rem';
            pot.style.cursor = 'pointer';
            pot.textContent = '🏺';

            pot.onclick = () => {
                // Move watering can
                const can = document.getElementById('watering-can');
                const rect = pot.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();

                can.style.left = (rect.left - containerRect.left + rect.width / 2) + 'px';
                can.style.top = (rect.top - containerRect.top - 80) + 'px';

                if (window.audioManager) window.audioManager.playSound('click');

                window.gameManager.setGameTimeout(() => {
                    plant.style.fontSize = '5rem';
                    plant.style.marginTop = '-50px';

                    window.gameManager.setGameTimeout(() => {
                        if (char === targetChar) {
                            if (window.audioManager) window.audioManager.playSound('win');
                            showNotification('أحسنت! لقد نمت الحرف!', 'success');
                            if (window.progressSystem) window.progressSystem.addPoints(15, 'arabic');

                            window.gameManager.setGameTimeout(() => {
                                if (level < 45) loadLevel(level + 1);
                                else {
                                    alert('مخلص الحديقة العجيب! ٤٥ مستوى! 🌸');
                                    window.gameManager.exitGame();
                                }
                            }, 1500);
                        } else {
                            if (window.audioManager) window.audioManager.playSound('wrong');
                            showNotification('ليس هذا الحرف، حاول مجدداً', 'error');
                            window.gameManager.setGameTimeout(() => {
                                plant.style.fontSize = '0';
                                plant.style.marginTop = '0';
                            }, 1000);
                        }
                    }, 500);
                }, 500);
            };

            potWrap.appendChild(plant);
            potWrap.appendChild(pot);
            pots.appendChild(potWrap);
        });
    }
}

// ---------------- NEW GAME: ARABIC SPRINT ----------------
// ---------------- NEW GAME: ARABIC SPRINT ----------------
function startArabicSprint(container) {
    const vocab = [
        { q: "تفاحة", a: "Apple" }, { q: "كتاب", a: "Book" }, { q: "قلم", a: "Pen" },
        { q: "مدرسة", a: "School" }, { q: "بيت", a: "House" }, { q: "شمس", a: "Sun" },
        { q: "قمر", a: "Moon" }, { q: "بحر", a: "Sea" }, { q: "جبل", a: "Mountain" },
        { q: "نجم", a: "Star" }, { q: "سماء", a: "Sky" }, { q: "ماء", a: "Water" },
        { q: "نار", a: "Fire" }, { q: "أرض", a: "Earth" }, { q: "شجرة", a: "Tree" },
        { q: "وردة", a: "Flower" }, { q: "أسد", a: "Lion" }, { q: "قطة", a: "Cat" },
        { q: "كلب", a: "Dog" }, { q: "طائر", a: "Bird" }, { q: "سمكة", a: "Fish" },
        { q: "خبز", a: "Bread" }, { q: "حليب", a: "Milk" }, { q: "عصير", a: "Juice" },
        { q: "سيارة", a: "Car" }, { q: "طائرة", a: "Airplane" }, { q: "قطار", a: "Train" },
        { q: "ساعة", a: "Clock" }, { q: "حقيبة", a: "Bag" }, { q: "مفتاح", a: "Key" },
        { q: "أحمر", a: "Red" }, { q: "أزرق", a: "Blue" }, { q: "أخضر", a: "Green" },
        { q: "أصفر", a: "Yellow" }, { q: "أسود", a: "Black" }, { q: "أبيض", a: "White" },
        { q: "رأس", a: "Head" }, { q: "يد", a: "Hand" }, { q: "عين", a: "Eye" },
        { q: "أب", a: "Father" }, { q: "أم", a: "Mother" }, { q: "أخ", a: "Brother" },
        { q: "أخت", a: "Sister" }, { q: "طعام", a: "Food" }, { q: "لحم", a: "Meat" },
        { q: "أرز", a: "Rice" }, { q: "يركض", a: "Run" }, { q: "يسبح", a: "Swim" },
        { q: "يقفز", a: "Jump" }, { q: "ينام", a: "Sleep" }, { q: "يأكل", a: "Eat" }
    ];

    let score = 0;
    let timeLeft = 30;

    // Shuffle the entire deck at the start using the global utility
    let deck = window.shuffleArray([...vocab]);
    let currentIdx = 0;

    container.innerHTML = `
        <div class="game-ui" style="text-align: center; padding: 20px;">
            <div class="game-header">
                <h3>سريع الحروف ⚡</h3>
                <div class="game-stats">
                    <span class="score">النقاط: <span id="sprint-score">٠</span></span>
                    <span class="time">الوقت: <span id="sprint-time">${timeLeft}</span></span>
                </div>
            </div>
            <div class="game-area" style="background: #fff9c4; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 350px; border-radius: 20px;">
                <div id="q-word" style="font-size: 4rem; color: var(--arabic-color); font-weight: 800; margin-bottom: 2rem; transition: transform 0.3s;">...</div>
                <div id="options-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; width: 100%; max-width: 450px;"></div>
            </div>
        </div>
    `;

    const timer = window.gameManager.setGameInterval(() => {
        timeLeft--;
        const timeEl = document.getElementById('sprint-time');
        if (timeEl) timeEl.innerText = window.progressSystem.numberToArabic(timeLeft);
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);

    function nextQuestion() {
        if (currentIdx >= deck.length) {
            // Reshuffle if we run out of words
            deck = [...vocab].sort(() => Math.random() - 0.5);
            currentIdx = 0;
        }

        const item = deck[currentIdx++];
        const qEl = document.getElementById('q-word');
        if (qEl) {
            qEl.style.transform = 'scale(0.8)';
            setTimeout(() => qEl.style.transform = 'scale(1)', 50);
            qEl.innerText = item.q;
        }

        const options = [item.a];
        while (options.length < 4) {
            const rand = vocab[Math.floor(Math.random() * vocab.length)].a;
            if (!options.includes(rand)) options.push(rand);
        }
        options.sort(() => Math.random() - 0.5);

        const grid = document.getElementById('options-grid');
        if (grid) {
            grid.innerHTML = options.map(opt => `
                <button class="btn box-lift" onclick="checkSprintAnswer('${opt}', '${item.a}')" style="font-size: 1.2rem; padding: 1.5rem; border: 2px solid rgba(0,0,0,0.05);">${opt}</button>
            `).join('');
        }
    }

    window.checkSprintAnswer = (selected, correct) => {
        if (selected === correct) {
            score += 10;
            const scoreEl = document.getElementById('sprint-score');
            if (scoreEl) scoreEl.innerText = window.progressSystem.numberToArabic(score);
            if (window.audioManager) window.audioManager.playSound('correct');
            nextQuestion();
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            // Visual feedback for wrong answer
            if (event.target) {
                event.target.style.background = '#ffcdd2';
                setTimeout(() => { if (event.target) event.target.style.background = ''; }, 300);
            }
        }
    };

    function endGame() {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; animation: slideInUp 0.5s ease-out;">
                <h2 style="font-size: 3rem; color: var(--primary);">انتهى الوقت! 🏁</h2>
                <div style="font-size: 5rem; margin: 1rem 0;">⭐</div>
                <p style="font-size: 1.5rem; margin-bottom: 2rem;">جمعت ${window.progressSystem.numberToArabic(score)} نقطة تعليمية يا بطل!</p>
                <button class="btn btn-primary" onclick="completeSprint(${score})" style="padding: 1rem 3rem; font-size: 1.5rem;">استلام الجوائز 🏆</button>
            </div>
        `;
    }

    window.completeSprint = (finalScore) => {
        window.progressSystem.addPoints(finalScore);
        window.gameManager.exitGame();
    };

    nextQuestion();
}

// ---------------- NEW GAME: ARABIC POP (BALLOON POPPING) ----------------
window.startArabicPop = function (container) {
    let score = 0;
    let level = 1;
    let balloons = [];
    let gameLoop;
    let spawnInterval;
    let gameActive = true;

    const challenges = [
        { type: 'dots1', label: 'حروف بنقطة واحدة', check: (c) => ['ب', 'ج', 'خ', 'ذ', 'ز', 'ض', 'ظ', 'غ', 'ف', 'ن'].includes(c) },
        { type: 'dots2', label: 'حروف بنقطتين', check: (c) => ['ت', 'ق', 'ي'].includes(c) },
        { type: 'dots3', label: 'حروف بثلاث نقاط', check: (c) => ['ث', 'ش'].includes(c) },
        { type: 'noDots', label: 'حروف بدون نقاط', check: (c) => ['أ', 'ح', 'د', 'ر', 'س', 'ص', 'ط', 'ع', 'ك', 'ل', 'م', 'هـ', 'و'].includes(c) }
    ];

    let currentChallenge = challenges[0];

    container.innerHTML = `
    <div class="game-ui" style="background: linear-gradient(#e1f5fe, #fff9c4); overflow: hidden;">
        <div class="game-header">
            <h3>فرقعة الحروف 🎈</h3>
            <div class="game-stats">
                <span>المستوى <span id="arpop-lvl">١</span></span>
                <span>النقاط: <span id="arpop-score">٠</span></span>
            </div>
        </div>
        
        <div style="text-align: center; padding: 1rem; background: rgba(255,255,255,0.8); border-radius: 15px; margin: 10px auto; max-width: 80%; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
            <p style="font-size: 1.2rem; color: #333; margin: 0;">فرقع فقط:</p>
            <h2 id="ar-challenge-text" style="color: #e67e22; font-size: 2rem; margin: 0.5rem 0;">${currentChallenge.label}</h2>
        </div>

        <div id="ar-game-area" style="position: relative; height: 100%; flex: 1; overflow: hidden; touch-action: none;">
        </div>
    </div>
    `;

    const area = document.getElementById('ar-game-area');

    function startGame() {
        gameActive = true;
        updateChallenge();

        gameLoop = window.gameManager.setGameInterval(() => {
            if (!gameActive) return;
            moveBalloons();
        }, 50);

        spawnInterval = window.gameManager.setGameInterval(() => {
            if (!gameActive) return;
            spawnBalloon();
        }, 1500 - (level * 100));
    }

    function updateChallenge() {
        currentChallenge = challenges[Math.floor(Math.random() * challenges.length)];
        const textEl = document.getElementById('ar-challenge-text');
        if (textEl) textEl.textContent = currentChallenge.label;
    }

    function spawnBalloon() {
        const alphabet = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
        const char = alphabet[Math.floor(Math.random() * alphabet.length)];
        const isTarget = currentChallenge.check(char);

        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.cssText = `
            position: absolute; bottom: -60px; left: ${Math.random() * 80 + 10}%;
            width: 60px; height: 80px; background: ${getColor()};
            border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
            display: flex; align-items: center; justify-content: center;
            color: white; font-weight: bold; font-size: 1.8rem; cursor: pointer;
            box-shadow: inset -5px -5px 10px rgba(0,0,0,0.1);
        `;

        const text = document.createElement('span');
        text.textContent = char;
        balloon.appendChild(text);

        balloon.dataset.speed = 2 + (level * 0.4) + Math.random();
        balloon.onmousedown = () => popArabicBalloon(balloon, isTarget);

        area.appendChild(balloon);
        balloons.push(balloon);
    }

    window.popArabicBalloon = (el, isTarget) => {
        if (!gameActive || el.classList.contains('popped')) return;
        el.classList.add('popped');

        if (isTarget) {
            if (window.audioManager) window.audioManager.playSound('pop');
            score += 10;
            const scoreEl = document.getElementById('arpop-score');
            if (scoreEl) scoreEl.textContent = window.progressSystem.numberToArabic(score);
            el.style.transform = 'scale(1.5)';
            el.style.opacity = '0';
            if (score > 0 && score % 100 === 0) levelUp();
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            score = Math.max(0, score - 5);
            const scoreEl = document.getElementById('arpop-score');
            if (scoreEl) scoreEl.textContent = window.progressSystem.numberToArabic(score);
            el.style.background = '#000';
            el.style.transform = 'scale(0.8)';
        }

        setTimeout(() => {
            if (el.parentNode) el.remove();
            balloons = balloons.filter(b => b !== el);
        }, 200);
    }

    function moveBalloons() {
        balloons.forEach((b, idx) => {
            let bottom = parseFloat(b.style.bottom || -60);
            bottom += parseFloat(b.dataset.speed);
            b.style.bottom = bottom + 'px';
            if (bottom > area.offsetHeight + 100) {
                b.remove();
                balloons[idx] = null;
            }
        });
        balloons = balloons.filter(b => b !== null);
    }

    function getColor() {
        return ['#f44336', '#2196f3', '#4caf50', '#ff9800', '#9c27b0'][Math.floor(Math.random() * 5)];
    }

    function levelUp() {
        if (level >= 45) { finishPopGame(); return; }
        level++;
        const lvlEl = document.getElementById('arpop-lvl');
        if (lvlEl) lvlEl.textContent = window.progressSystem.numberToArabic(level);
        if (window.audioManager) window.audioManager.playSound('levelUp');
        showNotification('مستوى جديد! أسرع! 🚀', 'success');
        updateChallenge();
        if (window.progressSystem) window.progressSystem.addPoints(50, 'arabic');
    }

    function finishPopGame() {
        gameActive = false;
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; background: #e1f5fe; height: 100%;">
                <h1>بطل فرقعة الحروف! 🎈🏆</h1>
                <p>لقد أتممت ٤٥ مستوى بنجاح</p>
                <div style="font-size: 8rem; margin: 2rem;">👑</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">خروج</button>
            </div>
        `;
    }

    startGame();
};

