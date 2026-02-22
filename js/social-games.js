/**
 * Social Studies Games
 * Contains: Community Helpers, Flag Match, Social Map
 */

// Community Helpers Game (Leveled)
window.startCommunityHelpers = function (container) {
    const allJobs = [
        // Level 1: Basics
        { role: 'طبيب', tool: 'سماعة', icon: '👨‍⚕️', toolIcon: '🩺', level: 1 },
        { role: 'رجل إطفاء', tool: 'خرطوم المياه', icon: '👨‍🚒', toolIcon: '🚒', level: 1 },
        { role: 'معلم', tool: 'قلم وكتاب', icon: '👩‍🏫', toolIcon: '📚', level: 1 },
        { role: 'شرطي', tool: 'سيارة شرطة', icon: '👮', toolIcon: '🚓', level: 1 },
        // Level 2: Trades
        { role: 'خباز', tool: 'فرن وخبز', icon: '👨‍🍳', toolIcon: '🥖', level: 2 },
        { role: 'بناء', tool: 'خوذة وأدوات', icon: '👷', toolIcon: '🏗️', level: 2 },
        { role: 'فلاح', tool: 'محراث', icon: '👨‍🌾', toolIcon: '🚜', level: 2 },
        { role: 'نجار', tool: 'منشار', icon: '🪚', toolIcon: '🪵', level: 2 },
        // Level 3: Advanced
        { role: 'طيار', tool: 'طائرة', icon: '👨‍✈️', toolIcon: '✈️', level: 3 },
        { role: 'رسام', tool: 'فرشاة', icon: '🎨', toolIcon: '🖌️', level: 3 },
        { role: 'ميكانيكي', tool: 'مفك براغي', icon: '🔧', toolIcon: '🔩', level: 3 },
        { role: 'عالم', tool: 'مجهر', icon: '👨‍🔬', toolIcon: '🔬', level: 3 },
        { role: 'طباخ', tool: 'قدر', icon: '🍲', toolIcon: '🥄', level: 3 },
        { role: 'رائد فضاء', tool: 'صاروخ', icon: '👨‍🚀', toolIcon: '🚀', level: 3 }
    ];

    let currentLevel = 1;
    let maxLevels = 45;

    function loadLevel(level) {
        currentLevel = level;
        // Logic: Levels 1-3 fixed, 4+ random mix
        let jobsToPlay = [];
        if (level <= 3) {
            jobsToPlay = allJobs.filter(j => j.level === level);
        } else {
            // Random mix of 4 items for speed, or 6 for difficulty? Let's do 4 for younger kids
            jobsToPlay = window.shuffleArray([...allJobs]).slice(0, 4);
        }

        let matches = 0;
        let selectedJob = null;

        container.innerHTML = `
            <div class="game-ui">
                <div class="game-header">
                    <h3>أبطال المجتمع - المستوى <span id="social-lvl">${window.progressSystem.numberToArabic(level)}</span> 👷‍♂️</h3>
                    <div class="game-stats">صل المهنة بالأداة</div>
                </div>
                <div class="game-area" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; padding: 1rem;">
                    <div id="job-column" style="display: flex; flex-direction: column; gap: 10px;"></div>
                    <div id="tool-column" style="display: flex; flex-direction: column; gap: 10px;"></div>
                </div>
            </div>
        `;

        const jobCol = document.getElementById('job-column');
        const toolCol = document.getElementById('tool-column');

        // Shuffle jobs and tools independently
        const jobsShuffled = window.shuffleArray([...jobsToPlay]);
        const toolsShuffled = window.shuffleArray([...jobsToPlay]);

        jobsShuffled.forEach(job => {
            const div = document.createElement('div');
            div.className = 'box-lift';
            div.style.cssText = `background: white; padding: 15px; border-radius: 15px; border: 2px solid #34495e; cursor: pointer; display: flex; align-items: center; gap: 10px; font-weight: 700; transition: all 0.3s;`;
            div.innerHTML = `<span style="font-size: 2rem;">${job.icon}</span> ${job.role}`;
            div.dataset.role = job.role;
            div.onclick = () => {
                if (div.classList.contains('matched')) return;
                document.querySelectorAll('#job-column div').forEach(d => {
                    if (!d.classList.contains('matched')) d.style.background = 'white';
                });
                div.style.background = '#d1d8e0';
                selectedJob = job;
            };
            jobCol.appendChild(div);
        });

        toolsShuffled.forEach(job => {
            const div = document.createElement('div');
            div.className = 'box-lift';
            div.style.cssText = `background: white; padding: 15px; border-radius: 15px; border: 2px solid #34495e; cursor: pointer; display: flex; align-items: center; gap: 10px; font-weight: 700; transition: all 0.3s;`;
            div.innerHTML = `<span style="font-size: 2rem;">${job.toolIcon}</span> ${job.tool}`;
            div.onclick = () => {
                if (div.classList.contains('matched')) return;

                if (selectedJob && selectedJob.role === job.role) {
                    // Match found
                    div.style.background = '#27ae60';
                    div.style.color = 'white';
                    div.classList.add('matched');
                    div.style.pointerEvents = 'none';

                    // Find corresponding job card
                    const jobCard = Array.from(jobCol.children).find(c => c.dataset.role === job.role);
                    if (jobCard) {
                        jobCard.style.background = '#27ae60';
                        jobCard.style.color = 'white';
                        jobCard.classList.add('matched');
                        jobCard.style.pointerEvents = 'none';
                    }

                    if (window.audioManager) window.audioManager.playSound('correct');
                    matches++;
                    selectedJob = null;

                    if (matches === jobsToPlay.length) {
                        if (window.audioManager) window.audioManager.playSound('levelUp');
                        window.progressSystem.addPoints(50, 'social');
                        showNotification('ممتاز! عمل رائع 🤝', 'success');

                        setTimeout(() => {
                            if (level < maxLevels) loadLevel(level + 1);
                            else finishGame();
                        }, 1500);
                    }
                } else {
                    if (window.audioManager) window.audioManager.playSound('wrong');
                    div.classList.add('error-shake');
                    setTimeout(() => div.classList.remove('error-shake'), 400);
                    showNotification('حاول مرة أخرى', 'error');
                }
            };
            toolCol.appendChild(div);
        });
    }

    function finishGame() {
        triggerConfetti();
        if (window.audioManager) window.audioManager.playSound('win');
        alert('أنت بطل اجتماعي حقيقي! ٤٥ مستوى! 🌍✨');
        if (window.gameManager) window.gameManager.exitGame();
    }

    loadLevel(1);
};

// Arabic Flag Match Game (Full 22 Countries)
window.startFlagMatch = function (container) {
    const gulf = [
        { name: 'السعودية', icon: '🇸🇦' }, { name: 'الإمارات', icon: '🇦🇪' },
        { name: 'قطر', icon: '🇶🇦' }, { name: 'البحرين', icon: '🇧🇭' },
        { name: 'الكويت', icon: '🇰🇼' }, { name: 'عُمان', icon: '🇴🇲' }
    ];
    const northAfrica = [
        { name: 'مصر', icon: '🇪🇬' }, { name: 'المغرب', icon: '🇲🇦' },
        { name: 'الجزائر', icon: '🇩🇿' }, { name: 'تونس', icon: '🇹🇳' },
        { name: 'ليبيا', icon: '🇱🇾' }, { name: 'السودان', icon: '🇸🇩' },
        { name: 'موريتانيا', icon: '🇲🇷' }
    ];
    const levant = [
        { name: 'فلسطين', icon: '🇵🇸' }, { name: 'الأردن', icon: '🇯🇴' },
        { name: 'لبنان', icon: '🇱🇧' }, { name: 'سوريا', icon: '🇸🇾' },
        { name: 'العراق', icon: '🇮🇶' }
    ];
    const others = [
        { name: 'اليمن', icon: '🇾🇪' }, { name: 'الصومال', icon: '🇸🇴' },
        { name: 'جيبوتي', icon: '🇩🇯' }, { name: 'جزر القمر', icon: '🇰🇲' }
    ];

    const allFlags = [...gulf, ...northAfrica, ...levant, ...others];
    let score = 0;
    const maxQuestions = 45;

    function loadQuestion(idx) {
        if (idx >= maxQuestions) return finishGame();

        // Progressive logic:
        // 1-10: Gulf
        // 11-20: North Africa
        // 21-30: Levant
        // 31+: Mixed
        let currentPool = [];
        if (idx < 10) currentPool = gulf;
        else if (idx < 20) currentPool = northAfrica;
        else if (idx < 30) currentPool = levant;
        else currentPool = allFlags;

        const item = currentPool[Math.floor(Math.random() * currentPool.length)];

        // Options: item + 3 random others from allFlags
        let incorrect = allFlags.filter(f => f.name !== item.name);
        incorrect = window.shuffleArray(incorrect).slice(0, 3);

        const options = window.shuffleArray([item, ...incorrect]);

        container.innerHTML = `
            <div class="game-ui" style="text-align: center;">
                <div class="game-header">
                    <h3>أعلام الدول العربية <span id="flag-lvl">${window.progressSystem.numberToArabic(idx + 1)}</span> 🏳️</h3>
                    <div class="game-stats">النقاط: ${window.progressSystem.numberToArabic(score)}</div>
                </div>
                <div class="game-area" style="padding: 2.5rem; background: #ffffff; border-radius: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 4px solid #e3f2fd; animation: fadeIn 0.5s;">
                    <div style="font-size: 10rem; margin-bottom: 2rem; filter: drop-shadow(0 10px 10px rgba(0,0,0,0.1));">${item.icon}</div>
                    <p style="font-size: 1.8rem; margin-bottom: 2.5rem; color: #1a237e; font-weight: bold;">لأي دولة ينتمي هذا العلم؟</p>
                    <div style="display: grid; gap: 1.5rem; grid-template-columns: 1fr 1fr;">
                        ${options.map(opt => `<button class="btn box-lift" style="font-size: 1.4rem; background: white; padding: 1.5rem; border: 2px solid #eee; border-radius: 20px;" onclick="checkFlag('${opt.name}', '${item.name}', ${idx})">${opt.name}</button>`).join('')}
                    </div>
                </div>
                <p style="margin-top: 1.5rem; color: #78909c; font-weight: bold;">السؤال ${window.progressSystem.numberToArabic(idx + 1)} من ${window.progressSystem.numberToArabic(maxQuestions)}</p>
            </div>
        `;

        window.checkFlag = (sel, cor, currentIdx) => {
            if (sel === cor) {
                score += 10;
                window.progressSystem.addPoints(10, 'social');
                if (window.audioManager) window.audioManager.playSound('correct');

                const btns = document.querySelectorAll('.game-area button');
                btns.forEach(b => {
                    if (b.textContent === cor) {
                        b.style.background = '#4caf50';
                        b.style.color = 'white';
                        b.style.borderColor = '#4caf50';
                    }
                });

                showNotification('إجابة رائعة! 🦁✨', 'success');
                setTimeout(() => loadQuestion(currentIdx + 1), 1200);
            } else {
                if (window.audioManager) window.audioManager.playSound('wrong');
                showNotification('حاول مرة أخرى! انظر للون العلم', 'error');
                const btns = document.querySelectorAll('.game-area button');
                btns.forEach(b => {
                    if (b.textContent === sel) {
                        b.style.background = '#ef5350';
                        b.style.color = 'white';
                        b.style.borderColor = '#ef5350';
                    }
                });
            }
        };
    }

    function finishGame() {
        if (window.audioManager) window.audioManager.playSound('win');
        container.innerHTML = `
            <div style="text-align: center; padding: 4rem;">
                <h1 style="color: #1a237e;">بطل الأعلام العربية! 🌍🏆</h1> 
                <div style="font-size: 8rem; margin: 2rem;">🏅🏳️</div>
                <p style="font-size: 1.5rem; color: #546e7a;">لقد عرفت جميع الدول في ٤٥ محطة!</p>
                <button class="btn btn-primary" style="padding: 1rem 3rem; font-size: 1.5rem; margin-top: 2rem;" onclick="window.gameManager.exitGame()">العودة للرئيسية</button>
            </div>`;
        triggerConfetti();
    }

    loadQuestion(0);
};


// Social Map Game (Expanded & Progressive)
window.startSocialMapGame = function (container) {
    const rawLandmarks = [
        { name: 'الكعبة المشرفة', location: 'saudi', icon: '🕋', country: 'المملكة العربية السعودية', region: 'gulf' },
        { name: 'المسجد النبوي', location: 'saudi', icon: '🕌', country: 'المملكة العربية السعودية', region: 'gulf' },
        { name: 'أبراج الكويت', location: 'kuwait', icon: '🗼', country: 'الكويت', region: 'gulf' },
        { name: 'برج خليفة', location: 'uae', icon: '🏙️', country: 'الإمارات العربية المتحدة', region: 'gulf' },
        { name: 'الأهرامات', location: 'egypt', icon: '📐', country: 'جمهورية مصر العربية', region: 'north_africa' },
        { name: 'المسجد الأقصى', location: 'palestine', icon: '🕌', country: 'فلسطين', region: 'levant' },
        { name: 'البتراء', location: 'jordan', icon: '🏛️', country: 'الأردن', region: 'levant' },
        { name: 'قلعة بعلبك', location: 'lebanon', icon: '🏰', country: 'لبنان', region: 'levant' },
        { name: 'بوابة عشتار', location: 'iraq', icon: '🦁', country: 'العراق', region: 'gulf' },
        { name: 'مسجد الحسن الثاني', location: 'morocco', icon: '🕌', country: 'المغرب', region: 'north_africa' },
        { name: 'مقام الشهيد', location: 'algeria', icon: '🗽', country: 'الجزائر', region: 'north_africa' },
        { name: 'جامع الزيتونة', location: 'tunisia', icon: '🕌', country: 'تونس', region: 'north_africa' },
        { name: 'أهرامات مروي', location: 'sudan', icon: '📐', country: 'السودان', region: 'north_africa' },
        { name: 'سد مأرب', location: 'yemen', icon: '🧱', country: 'اليمن', region: 'gulf' },
        { name: 'قلعة حلب', location: 'syria', icon: '🏰', country: 'سوريا', region: 'levant' },
        { name: 'آثار لبدة', location: 'libya', icon: '🏛️', country: 'ليبيا', region: 'north_africa' },
        { name: 'برج العرب', location: 'uae', icon: '⛵', country: 'الإمارات العربية المتحدة', region: 'gulf' },
        { name: 'مدائن صالح', location: 'saudi', icon: '🏜️', country: 'المملكة العربية السعودية', region: 'gulf' },
        { name: 'قلعة قايتباي', location: 'egypt', icon: '🏰', country: 'جمهورية مصر العربية', region: 'north_africa' },
        { name: 'الجامع الأموي', location: 'syria', icon: '🕌', country: 'سوريا', region: 'levant' }
        // ... (We could add more, but we will loop/randomize to reach 45)
    ];

    const countries = [
        { id: 'saudi', name: 'مجلس التعاون (السعودية)' },
        { id: 'egypt', name: 'مصر' },
        { id: 'uae', name: 'الإمارات' },
        { id: 'palestine', name: 'فلسطين' },
        { id: 'jordan', name: 'الأردن' },
        { id: 'lebanon', name: 'لبنان' },
        { id: 'kuwait', name: 'الكويت' },
        { id: 'iraq', name: 'العراق' },
        { id: 'morocco', name: 'المغرب' },
        { id: 'algeria', name: 'الجزائر' },
        { id: 'tunisia', name: 'تونس' },
        { id: 'sudan', name: 'السودان' },
        { id: 'yemen', name: 'اليمن' },
        { id: 'syria', name: 'سوريا' },
        { id: 'libya', name: 'ليبيا' }
    ];

    let currentLevel = 1;
    const maxLevels = 45;
    let score = 0;

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>رحلة المستكشف العربي <span id="map-lvl">١</span> 🌍</h3>
            <div class="game-stats">النقاط: <span id="map-score">٠</span></div>
        </div>
        <div class="game-area" style="text-align: center;">
            <div id="landmark-icon" style="font-size: 8rem; margin-bottom: 2rem; animation: float 3s infinite ease-in-out;"></div>
            <h2 id="landmark-name" style="margin-bottom: 1rem; color: #2c3e50;"></h2>
            <p style="margin-bottom: 2rem; color: #7f8c8d;">أين يقع هذا المعلم؟</p>
            <div id="country-choices" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; max-width: 600px; margin: 0 auto;">
                <!-- Buttons -->
            </div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('map-lvl').textContent = window.progressSystem.numberToArabic(level);

        // Progression Logic:
        // 1-10: Easy Gulf/Egypt landmarks
        // 11-20: Levant/North Africa
        // 21+: Random hard mix

        let pool = [];
        if (level <= 10) pool = rawLandmarks.filter(l => l.region === 'gulf' || l.location === 'egypt');
        else if (level <= 20) pool = rawLandmarks.filter(l => l.region === 'levant' || l.region === 'north_africa');
        else pool = rawLandmarks;

        const target = pool[Math.floor(Math.random() * pool.length)];

        document.getElementById('landmark-icon').textContent = target.icon;
        document.getElementById('landmark-name').textContent = target.name;

        const choiceContainer = document.getElementById('country-choices');
        choiceContainer.innerHTML = '';

        // Generate Options
        let opts = countries.filter(c => c.id !== target.location);
        opts = window.shuffleArray(opts).slice(0, 3);

        // Find correct country object properly
        const correctCountryObj = countries.find(c => c.id === target.location) || { id: target.location, name: target.country };
        opts.push(correctCountryObj);
        opts = window.shuffleArray(opts);

        opts.forEach(c => {
            const btn = document.createElement('button');
            btn.className = 'btn box-lift';
            btn.textContent = c.name;
            btn.style.cssText = "padding: 1.5rem; font-size: 1.2rem; background: white; color: #333; border-radius: 15px; border: 2px solid #ecf0f1;";
            btn.onclick = () => checkAnswer(c.id, btn);
            choiceContainer.appendChild(btn);
        });

        function checkAnswer(selectedId, btnElement) {
            if (selectedId === target.location) {
                if (window.audioManager) window.audioManager.playSound('correct');
                score += 10;
                document.getElementById('map-score').textContent = window.progressSystem.numberToArabic(score);
                btnElement.style.background = '#2ecc71';
                btnElement.style.color = 'white';

                showNotification('إجابة صحيحة! ✈️', 'success');
                window.progressSystem.addPoints(10, 'social');

                window.gameManager.setGameTimeout(() => {
                    if (currentLevel < maxLevels) loadLevel(currentLevel + 1);
                    else finishGame();
                }, 1000);
            } else {
                if (window.audioManager) window.audioManager.playSound('wrong');
                btnElement.style.background = '#e74c3c';
                btnElement.style.color = 'white';
                showNotification('خطأ.. حاول مرة أخرى', 'error');
            }
        }
    }

    function finishGame() {
        if (window.audioManager) window.audioManager.playSound('win');
        triggerConfetti();
        alert('أنت رحالة عالمي! زرت كل العالم العربي! 🌍🏆');
        if (window.gameManager) window.gameManager.exitGame();
    }
};

// ---------------- NEW GAME: EMOTION MIRROR ----------------
window.startEmotionMirror = function (container) {
    const emotions = [
        { id: 'happy', name: 'سعيد', icon: '😄', desc: 'عندما نحصل على هدية جديدة 🎁' },
        { id: 'sad', name: 'حزين', icon: '😢', desc: 'عندما نفقد عصفورنا الصغير 🐦' },
        { id: 'angry', name: 'غاضب', icon: '😡', desc: 'عندما يأخذ أحد دورنا في اللعب 🎢' },
        { id: 'surprised', name: 'متفاجئ', icon: '😲', desc: 'عندما نرى خدعة سحرية مذهلة ✨' },
        { id: 'scared', name: 'خائف', icon: '😨', desc: 'عندما ينطفئ النور فجأة 💡' },
        { id: 'excited', name: 'متحمس', icon: '🤩', desc: 'عندما نقترب من الذهاب في رحلة ✈️' },
        { id: 'tired', name: 'متعب', icon: '😴', desc: 'بعد يوم طويل من الركض واللعب 🏃' },
        { id: 'proud', name: 'فخور', icon: '😎', desc: 'عندما نرسم لوحة جميلة جداً 🎨' },
        { id: 'hungry', name: 'جائع', icon: '😋', desc: 'عندما نشم رائحة الطعام اللذيذ 🥘' },
        { id: 'calm', name: 'هادئ', icon: '😌', desc: 'عندما نجلس في مكان مريح وساكن 🌳' },
        { id: 'funny', name: 'مرح', icon: '🤪', desc: 'عندما نسمع نكتة مضحكة جداً 😂' },
        { id: 'shy', name: 'خجول', icon: '😊', desc: 'عندما يمدحنا المعلم أمام الفصل 🏫' }
    ];

    let currentLevel = 1;

    function initLevel(lvl) {
        currentLevel = lvl;
        const target = emotions[(lvl - 1) % emotions.length];

        container.innerHTML = `
        <div class="game-ui mirror-theme">
            <div class="game-header">
                <h3>مرآة المشاعر السحرية 🎭 المستوى ${window.progressSystem.numberToArabic(lvl)}</h3>
                <div class="game-stats">انظر للمرآة.. كيف تشعر؟</div>
            </div>
            <div class="game-area" style="text-align: center; padding: 2rem; position: relative;">
                <div class="mirror-frame" style="width: 250px; height: 350px; background: linear-gradient(135deg, #e0f7fa, #81d4fa); border: 15px solid #8e44ad; border-radius: 125px; margin: 0 auto 2rem; position: relative; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center;">
                    <div class="mirror-shimmer" style="position: absolute; top: 0; left: -100%; width: 50%; height: 100%; background: rgba(255,255,255,0.3); transform: skewX(-25deg); animation: shimmer 3s infinite;"></div>
                    <div class="webcam-scan" style="position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: rgba(255, 255, 255, 0.8); box-shadow: 0 0 10px white; animation: scan 4s infinite linear;"></div>
                    <div style="font-size: 8rem; z-index: 2;">${target.icon}</div>
                </div>

                <div class="box-lift" style="font-size: 1.3rem; margin-bottom: 2rem; background: #fffcf0; padding: 1.5rem; border-radius: 20px; border: 2px dashed #f1c40f; color: #7f8c8d;">
                    <strong>"${target.desc}"</strong>
                </div>
                
                <p style="margin-bottom: 2rem; color: #546e7a; font-weight: bold; font-size: 1.2rem;">اختر الشعور الصحيح الذي تعكسه المرآة:</p>
                
                <div id="emo-options" style="display: flex; gap: 1.5rem; justify-content: center; flex-wrap: wrap;"></div>
            </div>
            <style>
                @keyframes shimmer { 0% { left: -100%; } 100% { left: 200%; } }
                @keyframes scan { 0% { top: 0; } 50% { top: 100%; } 100% { top: 0; } }
                .mirror-theme { animation: fadeIn 0.5s; }
            </style>
        </div>
        `;

        // Generate options (1 correct + 3 random wrong for higher difficulty)
        let opts = [target];
        while (opts.length < 4) {
            let r = emotions[Math.floor(Math.random() * emotions.length)];
            if (!opts.find(o => o.id === r.id)) opts.push(r);
        }
        opts = window.shuffleArray(opts);

        const grid = document.getElementById('emo-options');
        opts.forEach(emo => {
            const btn = document.createElement('div');
            btn.className = 'box-lift';
            btn.style.cssText = `
                width: 120px; padding: 15px; background: white; border-radius: 20px; 
                display: flex; flex-direction: column; align-items: center; justify-content: center;
                cursor: pointer; border: 3px solid #eee; transition: all 0.3s;
            `;
            btn.innerHTML = `
                <div style="font-size: 4rem; margin-bottom: 10px;">${emo.icon}</div>
                <div style="font-size: 1.2rem; font-weight: bold; color: #333;">${emo.name}</div>
            `;
            btn.onclick = () => checkEmotion(emo, target);
            grid.appendChild(btn);
        });
    }

    function checkEmotion(selected, target) {
        if (selected.id === target.id) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('رائع! أنت ذكي عاطفياً 💖', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(20, 'social');

            if (currentLevel < 45) {
                setTimeout(() => initLevel(currentLevel + 1), 1500);
            } else {
                finish();
            }
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('فكر مرة أخرى.. كيف ستشعر؟', 'error');
        }
    }

    function finish() {
        triggerConfetti();
        if (window.audioManager) window.audioManager.playSound('win');
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1 style="color: #e91e63;">خبير المشاعر! 🎭🏆</h1>
                <p style="font-size: 1.3rem;">لقد تعلمت فهم المشاعر في ٤٥ موقفاً مختلفاً</p>
                <div style="font-size: 7rem; margin: 2rem;">🌟🥇</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">استلم الوسام</button>
            </div>
        `;
    }

    initLevel(1);
};


function triggerConfetti() {
    for (let i = 0; i < 30; i++) {
        const c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.background = ['gold', 'silver', 'white', '#2ecc71', '#e74c3c', 'black'][Math.floor(Math.random() * 6)];
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 3000);
    }
}
