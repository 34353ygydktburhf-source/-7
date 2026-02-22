window.startAnimalClassGame = function (container) {
    const levels = [
        {
            id: 1,
            title: "موطن الحيوانات",
            type: "habitat",
            categories: [
                { id: 'land', label: 'يابسة', icon: 'fa-tree', color: '#8D6E63' },
                { id: 'sea', label: 'ماء', icon: 'fa-water', color: '#42A5F5' },
                { id: 'sky', label: 'هواء', icon: 'fa-cloud', color: '#90CAF9' }
            ],
            questions: [
                { name: 'أسد', ans: 'land', icon: '🦁' },
                { name: 'سمكة', ans: 'sea', icon: '🐟' },
                { name: 'عصفور', ans: 'sky', icon: '🐦' },
                { name: 'جمل', ans: 'land', icon: '🐪' },
                { name: 'أخطبوط', ans: 'sea', icon: '🐙' },
                { name: 'بومة', ans: 'sky', icon: '🦉' }
            ]
        },
        {
            id: 2,
            title: "ماذا يأكلون؟",
            type: "diet",
            categories: [
                { id: 'herb', label: 'أعشاب', icon: 'fa-leaf', color: '#66BB6A' },
                { id: 'carn', label: 'لحوم', icon: 'fa-drumstick-bite', color: '#EF5350' }
            ],
            questions: [
                { name: 'أرنب', ans: 'herb', icon: '🐇' },
                { name: 'أسد', ans: 'carn', icon: '🦁' },
                { name: 'بقرة', ans: 'herb', icon: '🐄' },
                { name: 'نمر', ans: 'carn', icon: '🐅' },
                { name: 'فيل', ans: 'herb', icon: '🐘' },
                { name: 'قرش', ans: 'carn', icon: '🦈' }
            ]
        },
        {
            id: 3,
            title: "أجزاء النبات",
            type: "plants",
            categories: [
                { id: 'root', label: 'جذور', icon: 'fa-seedling', color: '#795548' },
                { id: 'leaf', label: 'أوراق', icon: 'fa-leaf', color: '#4CAF50' },
                { id: 'flower', label: 'أزهار', icon: 'fa-fan', color: '#E91E63' }
            ],
            questions: [
                { name: 'تمتص الماء', ans: 'root', icon: '🌱' },
                { name: 'تصنع الغذاء', ans: 'leaf', icon: '🍃' },
                { name: 'تنتج البذور', ans: 'flower', icon: '🌸' }
            ]
        },
        {
            id: 4,
            title: "حالة الطقس",
            type: "weather",
            categories: [
                { id: 'sunny', label: 'مشمس', icon: 'fa-sun', color: '#FFEB3B' },
                { id: 'rainy', label: 'ماطر', icon: 'fa-cloud-showers-heavy', color: '#2196F3' },
                { id: 'snowy', label: 'مثلج', icon: 'fa-snowflake', color: '#B3E5FC' }
            ],
            questions: [
                { name: 'شمس قوية', ans: 'sunny', icon: '☀️' },
                { name: 'غيوم ومطر', ans: 'rainy', icon: '🌧️' },
                { name: 'ثلج وبرد', ans: 'snowy', icon: '❄️' }
            ]
        },
        {
            id: 5,
            title: "المجموعة الشمسية",
            type: "space",
            categories: [
                { id: 'planet', label: 'كوكب', icon: 'fa-globe', color: '#2196F3' },
                { id: 'star', label: 'نجم', icon: 'fa-star', color: '#FFD700' }
            ],
            questions: [
                { name: 'الأرض', ans: 'planet', icon: '🌍' },
                { name: 'الشمس', ans: 'star', icon: '☀️' },
                { name: 'المريخ', ans: 'planet', icon: '🔴' }
            ]
        },
        {
            id: 6,
            title: "جسم الإنسان",
            type: "body",
            categories: [
                { id: 'sense', label: 'حواس', icon: 'fa-eye', color: '#FF9800' },
                { id: 'organ', label: 'أعضاء', icon: 'fa-heart', color: '#F44336' }
            ],
            questions: [
                { name: 'العين', ans: 'sense', icon: '👁️' },
                { name: 'القلب', ans: 'organ', icon: '❤️' },
                { name: 'الأذن', ans: 'sense', icon: '👂' },
                { name: 'المعدة', ans: 'organ', icon: '🍱' }
            ]
        },
        {
            id: 7,
            title: "خصائص المواد",
            type: "materials",
            categories: [
                { id: 'hard', label: 'صلب', icon: 'fa-cube', color: '#9E9E9E' },
                { id: 'liquid', label: 'سائل', icon: 'fa-tint', color: '#03A9F4' }
            ],
            questions: [
                { name: 'الحجر', ans: 'hard', icon: '🪨' },
                { name: 'الحليب', ans: 'liquid', icon: '🥛' },
                { name: 'الحديد', ans: 'hard', icon: '⛓️' },
                { name: 'العصير', ans: 'liquid', icon: '🧃' }
            ]
        }
    ];

    // Procedurally generate safe levels 8-37
    // Remixing existing categories for endless fun
    const mixCategories = [
        ['land', 'sea', 'carn', 'herb'],
        ['sky', 'root', 'leaf', 'flower'],
        ['sunny', 'rainy', 'snowy', 'hard', 'liquid'],
        ['planet', 'star', 'sense', 'organ']
    ];

    for (let i = 8; i <= 45; i++) {
        // Create mixed challenges
        const mix = mixCategories[(i) % mixCategories.length];
        const newLevel = {
            id: i,
            title: `تحدي العلوم ${window.progressSystem.numberToArabic(i)}`,
            type: 'mixed',
            categories: [],
            questions: []
        };

        // Flatten all categories and questions from base levels to pick from
        let allCats = [];
        let allQs = [];
        levels.slice(0, 7).forEach(l => {
            allCats.push(...l.categories);
            allQs.push(...l.questions);
        });

        // Filter unique categories relevant to this mix
        const relevantCats = allCats.filter(c => mix.includes(c.id));
        // Remove duplicates by ID
        const uniqueCats = [];
        const map = new Map();
        for (const item of relevantCats) {
            if (!map.has(item.id)) {
                map.set(item.id, true);
                uniqueCats.push(item);
            }
        }

        newLevel.categories = uniqueCats;
        newLevel.questions = allQs.filter(q => mix.includes(q.ans));

        // Shuffle questions
        newLevel.questions.sort(() => Math.random() - 0.5);

        // Add to levels
        levels.push(newLevel);
    }

    let currentLevelIdx = 0;
    let currentQuestionIdx = 0;
    let score = 0;

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3 id="game-title">منتزه الحيوانات</h3>
            <div class="game-stats">
                <span>المستوى <span id="lvl-num">١</span></span>
                <span>النقاط: <span id="game-score">٠</span></span>
            </div>
        </div>
        
        <div class="game-area" style="text-align: center;">
            <div id="animal-display" class="star-reward" style="font-size: 6rem; margin: 1rem 0;">🦁</div>
            <h2 id="animal-name" style="margin-bottom: 2rem;">أسد</h2>
            
            <div class="habitats" id="category-btns" style="display: flex; gap: 1.5rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
                <!-- Buttons loaded via JS -->
            </div>
        </div>
    </div>
    `;

    loadLevel(0);

    function loadLevel(idx) {
        if (idx >= levels.length) {
            triggerConfetti();
            if (window.audioManager) window.audioManager.playSound('win');
            window.gameManager.setGameTimeout(() => {
                alert("عبقري العلوم! لقد أنهيت جميع الاختبارات بنجاح 🏆");
                if (window.gameManager) window.gameManager.exitGame();
            }, 1000);
            return;
        }

        currentLevelIdx = idx;
        currentQuestionIdx = 0;
        const level = levels[idx];

        document.getElementById('game-title').textContent = level.title;
        document.getElementById('lvl-num').textContent = window.progressSystem.numberToArabic(idx + 1);

        const btnContainer = document.getElementById('category-btns');
        btnContainer.innerHTML = '';

        level.categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = 'habitat-btn box-lift';
            btn.innerHTML = `<i class="fas ${cat.icon}"></i> ${cat.label}`;
            btn.style.cssText = `
                padding: 1.2rem 2.5rem; 
                border: none; 
                border-radius: 50px; 
                font-family: 'Cairo'; 
                font-size: 1.3rem; 
                font-weight: 700;
                cursor: pointer;
                background: ${cat.color}; 
                color: white;
                box-shadow: 0 8px 0 rgba(0,0,0,0.1);
                transition: transform 0.1s;
            `;
            btn.onclick = () => checkAnswer(cat.id);
            btnContainer.appendChild(btn);
        });

        loadQuestion();
    }

    function loadQuestion() {
        const level = levels[currentLevelIdx];
        if (currentQuestionIdx >= level.questions.length) {
            if (window.audioManager) window.audioManager.playSound('levelUp');
            showNotification('رائع! اكتمل المستوى', 'success');
            window.gameManager.setGameTimeout(() => loadLevel(currentLevelIdx + 1), 1000);
            return;
        }

        const q = level.questions[currentQuestionIdx];
        const display = document.getElementById('animal-display');
        display.textContent = q.icon;
        document.getElementById('animal-name').textContent = q.name;
        display.classList.remove('star-reward');
        void display.offsetWidth; // Trigger reflow
        display.classList.add('star-reward');
    }

    function checkAnswer(selectedAns) {
        const level = levels[currentLevelIdx];
        const q = level.questions[currentQuestionIdx];

        if (selectedAns === q.ans) {
            if (window.audioManager) window.audioManager.playSound('correct');
            score += 10;
            document.getElementById('game-score').textContent = window.progressSystem.numberToArabic(score);
            if (window.progressSystem) {
                window.progressSystem.addPoints(5, 'science');
                if (score >= 100) window.progressSystem.unlockBadge('science-1');
                if (score >= 250) window.progressSystem.unlockBadge('science-expert');
                if (currentLevelIdx === levels.length - 1 && currentQuestionIdx === level.questions.length - 1) {
                    window.progressSystem.unlockBadge('science-master');
                }
            }

            currentQuestionIdx++;
            loadQuestion();
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            document.querySelector('.game-area').classList.add('error-shake');
            window.gameManager.setGameTimeout(() => document.querySelector('.game-area').classList.remove('error-shake'), 300);
        }
    }

    function triggerConfetti() {
        for (let i = 0; i < 30; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = Math.random() * 100 + 'vw';
            c.style.background = ['gold', 'white', '#42A5F5', '#FF7043'][Math.floor(Math.random() * 4)];
            c.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(c);
            window.gameManager.setGameTimeout(() => c.remove(), 5000);
        }
    }
}

// ---------------- NEW GAME: WEATHER WATCHER ----------------
window.startWeatherWatcher = function (container) {
    let currentLevel = 1;
    let score = 0;

    const clothes = [
        { id: 'coat', name: 'معطف', type: 'winter', icon: '🧥' },
        { id: 'shorts', name: 'شورت', type: 'summer', icon: '🩳' },
        { id: 'umbrella', name: 'مظلة', type: 'rain', icon: '☂️' },
        { id: 'scarf', name: 'وشاح', type: 'winter', icon: '🧣' },
        { id: 'sunglasses', name: 'نظارة', type: 'summer', icon: '🕶️' },
        { id: 'hat', name: 'قبعة', type: 'summer', icon: '👒' },
        { id: 'boots', name: 'حذاء مطر', type: 'rain', icon: '👢' },
        { id: 'gloves', name: 'قفازات', type: 'winter', icon: '🧤' }
    ];

    const weathers = [
        { type: 'summer', name: 'مشمس وحار', bg: '#FFEB3B', icon: '☀️' },
        { type: 'winter', name: 'بارد ومثلج', bg: '#B3E5FC', icon: '❄️' },
        { type: 'rain', name: 'ممطر', bg: '#90CAF9', icon: '🌧️' }
    ];

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>راصد الجو <span id="weather-lvl">١</span></h3>
            <div class="game-stats">النقاط: <span id="weather-score">٠</span></div>
        </div>
        <div class="game-area" id="weather-scene" style="text-align: center; border-radius: 20px; padding: 2rem; transition: background 1s;">
            <div id="weather-icon" style="font-size: 5rem; margin-bottom: 1rem;">☀️</div>
            <h2 id="weather-desc" style="margin-bottom: 2rem;">الجو حار!</h2>
            
            <div id="wardrobe" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; background: rgba(255,255,255,0.8); padding: 1.5rem; border-radius: 15px;">
                <!-- Clothes -->
            </div>
            
            <div id="character" style="margin-top: 2rem; font-size: 8rem;">🧍</div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('weather-lvl').textContent = window.progressSystem.numberToArabic(level);

        const weather = weathers[Math.floor(Math.random() * weathers.length)];
        const scene = document.getElementById('weather-scene');
        scene.style.background = weather.bg;
        document.getElementById('weather-icon').textContent = weather.icon;
        document.getElementById('weather-desc').textContent = weather.name;

        const wardrobe = document.getElementById('wardrobe');
        wardrobe.innerHTML = '';

        // Pick 3 correct items and 3 wrong items
        const correct = clothes.filter(c => c.type === weather.type);
        const wrong = clothes.filter(c => c.type !== weather.type);

        const options = [...correct.slice(0, 2), ...wrong.slice(0, 2)];
        // Note: sliced to ensure always some options. Random for better variety.

        window.shuffleArray(options).forEach(item => {
            const btn = document.createElement('div');
            btn.className = 'box-lift';
            btn.textContent = item.icon;
            btn.style.cssText = 'font-size: 3rem; cursor: pointer; padding: 10px; background: white; border-radius: 50%; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center;';

            btn.onclick = () => {
                if (item.type === weather.type) {
                    if (window.audioManager) window.audioManager.playSound('correct');
                    document.getElementById('character').textContent = '😄'; // Happy
                    score += 10;
                    document.getElementById('weather-score').textContent = window.progressSystem.numberToArabic(score);
                    if (window.progressSystem) window.progressSystem.addPoints(10, 'science');

                    showNotification('ملابس مناسبة! 👔', 'success');
                    window.gameManager.setGameTimeout(() => {
                        document.getElementById('character').textContent = '🧍';
                        if (level < 45) loadLevel(level + 1);
                        else {
                            alert('خبير الأرصاد الجوية! 🌥️');
                            if (window.gameManager) window.gameManager.exitGame();
                        }
                    }, 1000);
                } else {
                    if (window.audioManager) window.audioManager.playSound('wrong');
                    document.getElementById('character').textContent = '🥶'; // Cold/Wrong
                    showNotification('غير مناسب لهذا الجو!', 'error');
                    window.gameManager.setGameTimeout(() => document.getElementById('character').textContent = '🧍', 1000);
                }
            };
            wardrobe.appendChild(btn);
        });
    }
}

// ---------------- NEW GAME: FOOD CHAIN ----------------
window.startFoodChain = function (container) {
    let currentLevel = 1;

    const chains = [
        ['☀️', '🌱', '🐇', '🦊'],
        ['☀️', '🥕', '🐇', '🦅'],
        ['☀️', '🦗', '🐸', '🐍'],
        ['☀️', '🌽', '🐔', '👨‍🌾'],
        ['☀️', '🌿', '🦓', '🦁'],
        ['☀️', '🐟', '🐧', '🐋'],
        // Expanded Chains
        ['☀️', '🌱', '🦗', '🕷️', '🐦'],
        ['☀️', '🌸', '🐝', '🐻'],
        ['☀️', '🌾', '🐁', '🦉'],
        ['☀️', '🍃', '🐛', '🐦', '🦅'],
        ['☀️', '🌱', '🐄', '👨‍👩‍👧‍👦'],
        ['☀️', '🍎', '🐛', '🐦'],
        ['☀️', '🍌', '🐒', '🐆'],
        ['☀️', '🎋', '🐼']
    ];

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>سلسلة الغذاء <span id="chain-lvl">١</span></h3>
        </div>
        <div class="game-area" style="padding: 2rem;">
            <p style="text-align: center; font-size: 1.2rem; margin-bottom: 2rem;">رتب الكائنات من البداية (الشمس) إلى النهاية! 🔗</p>
            
            <div id="chain-slots" style="display: flex; gap: 10px; justify-content: center; margin-bottom: 2rem;">
                <!-- Slots -->
            </div>
            
            <div id="organism-bank" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <!-- Cards -->
            </div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('chain-lvl').textContent = window.progressSystem.numberToArabic(level);

        let chainData = chains[(level - 1) % chains.length];
        // For higher levels, maybe reverse logic or longer chains? 
        // Keeping it simple for standard input.

        const slotsDiv = document.getElementById('chain-slots');
        const bankDiv = document.getElementById('organism-bank');
        slotsDiv.innerHTML = '';
        bankDiv.innerHTML = '';

        // Create Slots
        chainData.forEach((_, idx) => {
            const slot = document.createElement('div');
            slot.className = 'chain-slot';
            slot.style.cssText = 'border: 2px dashed #999; width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #e0e0e0; position: relative;';

            // Add arrow if not last
            if (idx < chainData.length - 1) {
                const arrow = document.createElement('span');
                arrow.textContent = '➡';
                arrow.style.cssText = 'position: absolute; right: -15px; color: #555; z-index: 1;';
                slot.appendChild(arrow);
            }

            slotsDiv.appendChild(slot);
        });

        // Create Cards
        const shuffled = window.shuffleArray([...chainData]);
        shuffled.forEach(item => {
            const card = document.createElement('div');
            card.className = 'box-lift';
            card.textContent = item;
            card.style.cssText = 'font-size: 3rem; cursor: pointer; background: white; width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 5px rgba(0,0,0,0.1);';

            card.onclick = () => {
                if (window.audioManager) window.audioManager.playSound('click');
                const slots = document.querySelectorAll('.chain-slot');
                for (let s of slots) {
                    // Check if empty (ignoring arrow span)
                    const hasCard = Array.from(s.children).some(c => c.tagName === 'DIV');
                    if (!hasCard) {
                        s.appendChild(card);
                        checkChain(chainData);
                        break;
                    }
                }
            };
            bankDiv.appendChild(card);
        });
    }

    function checkChain(correctChain) {
        const slots = document.querySelectorAll('.chain-slot');
        let currentChain = [];
        slots.forEach(s => {
            const card = Array.from(s.children).find(c => c.tagName === 'DIV');
            if (card) currentChain.push(card.textContent);
        });

        if (currentChain.length === correctChain.length) {
            const isCorrect = currentChain.every((val, index) => val === correctChain[index]);
            if (isCorrect) {
                if (window.audioManager) window.audioManager.playSound('correct');
                showNotification('سلسلة صحيحة! حياة متوازنة ♻️', 'success');
                if (window.progressSystem) window.progressSystem.addPoints(20, 'science');

                window.gameManager.setGameTimeout(() => {
                    if (currentLevel < 45) loadLevel(currentLevel + 1);
                    else {
                        alert('عالم بيئة! 🌍');
                        if (window.gameManager) window.gameManager.exitGame();
                    }
                }, 1000);
            } else {
                if (window.audioManager) window.audioManager.playSound('wrong');
                showNotification('ترتيب خاطئ، حاول مرة أخرى', 'error');
                window.gameManager.setGameTimeout(() => {
                    const bank = document.getElementById('organism-bank');
                    slots.forEach(s => {
                        const card = Array.from(s.children).find(c => c.tagName === 'DIV');
                        if (card) bank.appendChild(card);
                    });
                }, 1000);
            }
        }
    }
}

// ---------------- NEW GAME: MAGNET MANIA ----------------
window.startMagnetMania = function (container) {
    let score = 0;
    let level = 1;
    const items = [
        { name: 'مسمار', iron: true, icon: '📍' },
        { name: 'مفتاح', iron: true, icon: '🔑' },
        { name: 'عملة', iron: true, icon: '🪙' },
        { name: 'دبوس', iron: true, icon: '🧷' },
        { name: 'خشب', iron: false, icon: '🪵' },
        { name: 'بلاستيك', iron: false, icon: '🥤' },
        { name: 'ورق', iron: false, icon: '📄' },
        { name: 'تفاحة', iron: false, icon: '🍎' }
    ];

    container.innerHTML = `
    <div class="game-ui" style="background: #eceff1; border-radius: 20px; overflow: hidden;">
        <div class="game-header">
            <h3>قوة المغناطيس - Magnet Mania <span id="mag-lvl">١</span></h3>
            <div class="game-stats">Score: <span id="mag-score">0</span></div>
        </div>
        <div class="game-area" id="magnet-area" style="height: 400px; position: relative; background: #fff; cursor: crosshair;">
            <div id="magnet" style="position: absolute; font-size: 4rem; pointer-events: none; transition: all 0.1s; transform: translate(-50%, -50%); z-index: 100;">🧲</div>
            <!-- Interactive Items -->
        </div>
        <p style="text-align: center; padding: 1rem; font-weight: bold; color: #37474f;">حرك المغناطيس لجذب الأشياء المعدنية! ⚙️</p>
    </div>
    `;

    const area = document.getElementById('magnet-area');
    const magnet = document.getElementById('magnet');

    area.onmousemove = (e) => {
        const rect = area.getBoundingClientRect();
        magnet.style.left = (e.clientX - rect.left) + 'px';
        magnet.style.top = (e.clientY - rect.top) + 'px';
        checkAttraction(e.clientX - rect.left, e.clientY - rect.top);
    };

    spawnItems();

    function spawnItems() {
        const count = 5 + level;
        const activeItems = [];
        for (let i = 0; i < count; i++) {
            const data = items[Math.floor(Math.random() * items.length)];
            const el = document.createElement('div');
            el.className = 'mag-item';
            el.textContent = data.icon;
            el.style.cssText = `position: absolute; font-size: 2.5rem; left: ${Math.random() * 90}%; top: ${Math.random() * 80}%; transition: all 0.5s; cursor: default;`;
            el.dataset.iron = data.iron;
            area.appendChild(el);
        }
    }

    function checkAttraction(mx, my) {
        const magItems = area.querySelectorAll('.mag-item');
        magItems.forEach(item => {
            const x = parseFloat(item.style.left) / 100 * area.offsetWidth;
            const y = parseFloat(item.style.top) / 100 * area.offsetHeight;
            const dist = Math.hypot(mx - x, my - y);

            if (dist < 60) {
                if (item.dataset.iron === 'true') {
                    item.style.left = pxToPct(mx, area.offsetWidth) + '%';
                    item.style.top = pxToPct(my, area.offsetHeight) + '%';

                    if (dist < 20 && !item.classList.contains('collected')) {
                        item.classList.add('collected');
                        item.remove();
                        score += 10;
                        document.getElementById('mag-score').textContent = score;
                        if (window.audioManager) window.audioManager.playSound('correct');

                        if (area.querySelectorAll('[data-iron="true"]').length === 0) {
                            levelUp();
                        }
                    }
                } else {
                    // Repel or do nothing
                }
            }
        });
    }

    function pxToPct(px, max) { return (px / max) * 100; }

    function levelUp() {
        showNotification('مستوى جديد! القوة تزداد ⚡', 'success');
        if (window.progressSystem) window.progressSystem.addPoints(20, 'science');
        level++;
        document.getElementById('mag-lvl').textContent = window.progressSystem.numberToArabic(level);
        area.querySelectorAll('.mag-item').forEach(i => i.remove());

        if (level > 45) {
            alert('أستاذ الفيزياء المغناطيسية! 🏆🧲');
            window.gameManager.exitGame();
        } else {
            spawnItems();
        }
    }
}

// ---------------- NEW GAME: PLANET EXPLORER ----------------
// ---------------- NEW GAME: PLANET EXPLORER ----------------
window.startPlanetExplorer = function (container) {
    const bodies = [
        { id: 'mercury', name: 'عطارد', color: '#B0BEC5', size: 30, info: 'أقرب كوكب للشمس، حار جداً!' },
        { id: 'venus', name: 'الزهرة', color: '#FFCC80', size: 45, info: 'ألمع كوكب في السماء، وساخن جداً.' },
        { id: 'earth', name: 'الأرض', color: '#4FC3F7', size: 50, info: 'كوكبنا الجميل، فيه حياة وماء.' },
        { id: 'mars', name: 'المريخ', color: '#EF5350', size: 40, info: 'الكوكب الأحمر، عليه جبال بركانية.' },
        { id: 'jupiter', name: 'المشتري', color: '#DCE775', size: 80, info: 'أكبر كوكب، وله بقعة حمراء عظيمة.' },
        { id: 'saturn', name: 'زحل', color: '#FFF59D', size: 70, info: 'الكوكب ذو الحلقات الجميلة.' },
        { id: 'uranus', name: 'أورانوس', color: '#B2EBF2', size: 60, info: 'كوكب بارد جداً ولونه أزرق فاتح.' },
        { id: 'neptune', name: 'نبتون', color: '#3F51B5', size: 58, info: 'الكوكب الأزرق البعيد والبارد.' },
        { id: 'moon', name: 'القمر', color: '#EEEEEE', size: 25, info: 'يدور حول الأرض وينير ليلنا.' },
        { id: 'sun', name: 'الشمس', color: '#FFD600', size: 100, info: 'نجمنا المتوهج الذي يعطينا الضوء.' }
    ];

    let currentLevel = 1;

    function initLevel(lvl) {
        currentLevel = lvl;
        const target = bodies[(lvl - 1) % bodies.length];

        container.innerHTML = `
        <div class="game-ui" style="background: radial-gradient(circle at center, #1a237e, #000); color: white;">
            <div class="game-header">
                <h3>مستكشف الفضاء 🚀 مستوى ${window.progressSystem.numberToArabic(lvl)}</h3>
                <div class="game-stats">اكتشف الأجرام السماوية</div>
            </div>
            <div class="game-area" style="position: relative; height: 400px; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                <div id="space-body" class="box-lift" style="width: ${target.size * 2}px; height: ${target.size * 2}px; background: ${target.color}; border-radius: 50%; box-shadow: 0 0 50px ${target.color}; cursor: pointer;"></div>
                <div id="planet-info" style="position: absolute; bottom: 20px; background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 20px; backdrop-filter: blur(10px); text-align: center; border: 1px solid rgba(255,255,255,0.2); max-width: 80%;">
                    <h2 id="info-title" style="color: #4fc3f7; margin-bottom: 0.5rem;">؟ ؟ ؟</h2>
                    <p id="info-desc">انقر على الجرم السماوي لاكتشافه!</p>
                </div>
            </div>
        </div>
        `;

        document.getElementById('space-body').onclick = () => {
            if (window.audioManager) window.audioManager.playSound('click');
            document.getElementById('info-title').textContent = target.name;
            document.getElementById('info-desc').textContent = target.info;
            document.getElementById('space-body').style.border = '5px solid white';

            if (window.progressSystem) window.progressSystem.addPoints(20, 'science');

            showNotification('اكتشاف جديد! 🌌', 'success');

            setTimeout(() => {
                if (currentLevel < 45) initLevel(currentLevel + 1);
                else finish();
            }, 2500);
        };
    }

    function finish() {
        triggerConfetti();
        if (window.audioManager) window.audioManager.playSound('win');
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: white; background: #000;">
                <h1>رائد فضاء أسطوري! 👨‍🚀🏆</h1>
                <p>لقد سافرت عبر ٤٥ محطة في الفضاء</p>
                <div style="font-size: 8rem; margin: 2rem;">🌌🌠</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">العودة للمركبة</button>
            </div>
        `;
    }

    initLevel(1);
}

// ---------------- NEW GAME: DAY AND NIGHT ----------------
window.startDayNight = function (container) {
    let currentLevel = 1;
    let score = 0;
    const items = [
        { name: 'نوم', type: 'moon', icon: '😴' },
        { name: 'مدرسة', type: 'sun', icon: '🏫' },
        { name: 'لعب', type: 'sun', icon: '⚽' },
        { name: 'نجوم', type: 'moon', icon: '⭐' },
        { name: 'غداء', type: 'sun', icon: '🍲' },
        { name: 'حلم', type: 'moon', icon: '💭' },
        { name: 'فطور', type: 'sun', icon: '🍳' },
        { name: 'بومة', type: 'moon', icon: '🦉' },
        { name: 'استيقاظ', type: 'sun', icon: '🌅' },
        { name: 'قراءة قصة', type: 'moon', icon: '📖' },
        { name: 'شمس', type: 'sun', icon: '☀️' },
        { name: 'ظلام', type: 'moon', icon: '🌚' }
    ];

    function initLevel(lvl) {
        currentLevel = lvl;
        const item = items[(lvl - 1) % items.length];

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>ليل ونهار ☀️🌙 مستوى ${window.progressSystem.numberToArabic(lvl)}</h3>
                <div class="game-stats">النقاط: <span id="dn-score">${window.progressSystem.numberToArabic(score)}</span></div>
            </div>
            <div class="game-area" style="display: flex; height: 350px; border-radius: 20px; overflow: hidden; position: relative;">
                <div id="sun-zone" class="box-lift" style="flex: 1; background: #81d4fa; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer;">
                    <div style="font-size: 5rem;">☀️</div>
                    <h3 style="color: #01579b;">نهار</h3>
                </div>
                <div id="moon-zone" class="box-lift" style="flex: 1; background: #1a237e; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; cursor: pointer;">
                    <div style="font-size: 5rem;">🌙</div>
                    <h3 style="color: #c5cae9;">ليل</h3>
                </div>
                
                <div id="active-item" class="box-lift" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 1.5rem; border-radius: 20px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.2); width: 150px; pointer-events: none;">
                    <div style="font-size: 4rem; margin-bottom: 5px;">${item.icon}</div>
                    <div style="font-weight: bold; color: #333;">${item.name}</div>
                </div>
            </div>
            <p style="text-align: center; margin-top: 1rem; color: #555;">انقر على الجهة الصحيحة للنشاط!</p>
        </div>
        `;

        document.getElementById('sun-zone').onclick = () => checkChoice(item, 'sun');
        document.getElementById('moon-zone').onclick = () => checkChoice(item, 'moon');
    }

    function checkChoice(item, choice) {
        if (item.type === choice) {
            if (window.audioManager) window.audioManager.playSound('correct');
            score += 10;
            showNotification('صحيح! عمل رائع 🌟', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(10, 'science');

            if (currentLevel < 45) {
                setTimeout(() => initLevel(currentLevel + 1), 1000);
            } else {
                finish();
            }
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('فكر مجدداً.. هل هذا في الليل أم النهار؟', 'error');
        }
    }

    function finish() {
        triggerConfetti();
        if (window.audioManager) window.audioManager.playSound('win');
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1 style="color: #ff9800;">خبير الوقت! ☀️🌙🏆</h1>
                <p>لقد عرفت جميع الأنشطة في ٤٥ مستوى</p>
                <div style="font-size: 7rem; margin: 2rem;">🗓️✨</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">إغلاق اللعبة</button>
            </div>
        `;
    }

    initLevel(1);
}

// ---------------- NEW GAME: SCIENCE LAB (COLOR MIXING) ----------------
window.startScienceLab = function (container) {
    let currentLevel = 1;
    let beakerColors = [];

    // Primary colors
    const primary = [
        { id: 'red', name: 'أحمر', color: '#ff0000', icon: '🧪' },
        { id: 'yellow', name: 'أصفر', color: '#ffff00', icon: '🧪' },
        { id: 'blue', name: 'أزرق', color: '#0000ff', icon: '🧪' }
    ];

    // Mix map
    const mixMap = {
        'red+yellow': { name: 'برتقالي', color: '#ffa500' },
        'yellow+red': { name: 'برتقالي', color: '#ffa500' },
        'blue+yellow': { name: 'أخضر', color: '#008000' },
        'yellow+blue': { name: 'أخضر', color: '#008000' },
        'red+blue': { name: 'بنفسجي', color: '#800080' },
        'blue+red': { name: 'بنفسجي', color: '#800080' }
    };

    function loadLevel(level) {
        currentLevel = level;
        beakerColors = [];

        // Pick a target color
        const targetKeys = Object.keys(mixMap);
        const targetKey = targetKeys[Math.floor(Math.random() * targetKeys.length)];
        const target = mixMap[targetKey];

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>مختبر الألوان 🧪 مستوى ${window.progressSystem.numberToArabic(level)}</h3>
            </div>
            <div class="game-area" style="text-align: center; padding: 2rem;">
                <div style="margin-bottom: 2rem;">
                    <p style="font-size: 1.2rem;">اخلط الألوان للحصول على:</p>
                    <div style="display: flex; align-items: center; justify-content: center; gap: 1rem;">
                        <div style="width: 50px; height: 50px; background: ${target.color}; border-radius: 10px; border: 3px solid #333;"></div>
                        <h2 id="target-color-name" style="color: ${target.color};">${target.name}</h2>
                    </div>
                </div>

                <div id="beaker-container" style="position: relative; width: 150px; height: 200px; margin: 0 auto 2rem; border: 5px solid #eee; border-top: none; border-radius: 0 0 20px 20px; background: rgba(255,255,255,0.5); overflow: hidden;">
                    <div id="liquid" style="position: absolute; bottom: 0; width: 100%; height: 0%; background: transparent; transition: height 0.5s, background 0.5s;"></div>
                </div>

                <div style="display: flex; gap: 1rem; justify-content: center;">
                    ${primary.map(p => `
                        <div class="box-lift" onclick="addColorToMix('${p.id}')" style="cursor:pointer; text-align: center;">
                            <div style="font-size: 3rem;">${p.icon}</div>
                            <div style="color: ${p.color}; font-weight: bold;">${p.name}</div>
                        </div>
                    `).join('')}
                </div>
                
                <button class="btn btn-sm" onclick="clearBeakerMix()" style="margin-top: 2rem;">إفراغ الوعاء 🗑️</button>
            </div>
        </div>
        `;
    }

    window.addColorToMix = (id) => {
        if (beakerColors.length >= 2) return;

        const colorData = primary.find(p => p.id === id);
        beakerColors.push(id);

        const liquid = document.getElementById('liquid');
        if (!liquid) return;
        liquid.style.height = (beakerColors.length * 50) + '%';

        if (beakerColors.length === 1) {
            liquid.style.backgroundColor = colorData.color;
        } else if (beakerColors.length === 2) {
            const key = beakerColors.join('+');
            const mix = mixMap[key];
            if (mix) {
                liquid.style.backgroundColor = mix.color;
                checkMixResult(mix.name);
            } else {
                checkMixResult('wrong');
            }
        }

        if (window.audioManager) window.audioManager.playSound('click');
    };

    window.clearBeakerMix = () => {
        beakerColors = [];
        const liquid = document.getElementById('liquid');
        if (liquid) {
            liquid.style.height = '0%';
            liquid.style.backgroundColor = 'transparent';
        }
    };

    function checkMixResult(resultName) {
        const targetColorName = document.getElementById('target-color-name').textContent;
        if (resultName === targetColorName) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('خلطة عبقرية! 🧪✨', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(20, 'science');

            setTimeout(() => {
                if (currentLevel < 45) loadLevel(currentLevel + 1);
                else {
                    alert('عالم ألوان كبير! 🌈🏆');
                    window.gameManager.exitGame();
                }
            }, 1500);
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('هذه الخلطة ليست صحيحة، حاول مرة أخرى!', 'error');
            setTimeout(window.clearBeakerMix, 1000);
        }
    }

    loadLevel(1);
};
