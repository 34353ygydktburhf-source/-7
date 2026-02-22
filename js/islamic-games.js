/**
 * Islamic Studies Games
 * Contains: Islamic Pillars, Wudu Steps, Manners, Islamic History
 */

// Islamic Pillars Game (Ordering + Quiz)
window.startIslamicPillarsGame = function (container) {
    let currentLevel = 1;
    let score = 0;

    const pillarInfo = [
        { id: 'shahada', name: 'الشهادتان', icon: '☝️', color: '#8E44AD', fact: 'لا إله إلا الله محمد رسول الله' },
        { id: 'salah', name: 'الصلاة', icon: '🕌', color: '#9B59B6', fact: 'نصلي ٥ صلوات في اليوم' },
        { id: 'zakat', name: 'الزكاة', icon: '💰', color: '#AF7AC5', fact: 'نعطي الفقراء من مالنا' },
        { id: 'sawm', name: 'الصوم', icon: '🌙', color: '#BB8FCE', fact: 'نصوم في شهر رمضان' },
        { id: 'hajj', name: 'الحج', icon: '🕋', color: '#D2B4DE', fact: 'نحج لبيت الله الحرام بمكة' }
    ];

    const quizData = [
        { q: 'ما هو الركن الأول من أركان الإسلام؟', a: 'الشهادتان', opts: ['الصلاة', 'الزكاة', 'الشهادتان'] },
        { q: 'كم عدد أركان الإسلام؟', a: '٥ أركان', opts: ['٣ أركان', '٥ أركان', '٧ أركان'] },
        { q: 'ماذا نقول في الشهادتين؟', a: 'أشهد أن لا إله إلا الله', opts: ['سبحان الله', 'أشهد أن لا إله إلا الله', 'الحمد لله'] },
        { q: 'متى نؤدي صلاة الفجر؟', a: 'قبل طلوع الشمس', opts: ['في الظهر', 'قبل طلوع الشمس', 'في الليل'] },
        { q: 'كم عدد ركعات صلاة المغرب؟', a: '٣ ركعات', opts: ['٢ ركعة', '٣ ركعات', '٤ ركعات'] },
        { q: 'ما هو الركن الذي نعطي فيه الفقراء؟', a: 'الزكاة', opts: ['الصوم', 'الزكاة', 'الحج'] },
        { q: 'في أي شهر يصوم المسلمون؟', a: 'رمضان', opts: ['شوال', 'رمضان', 'رجب'] },
        { q: 'ما هي الكعبة؟', a: 'قبلة المسلمين', opts: ['مسجد عادي', 'قبلة المسلمين', 'مدرسة'] },
        { q: 'من هو أول من أذن في الإسلام؟', a: 'بلال بن رباح', opts: ['أبو بكر', 'عمر', 'بلال بن رباح'] },
        { q: 'ماذا نفعل قبل الصلاة؟', a: 'نتوضأ', opts: ['نأكل', 'نتوضأ', 'ننام'] }
    ];

    // Procedurally generate more levels up to 45
    const levels = {};
    for (let i = 1; i <= 45; i++) {
        if (i <= 5) {
            levels[i] = { type: 'intro', pillar: pillarInfo[i - 1], title: `تعرف على ${pillarInfo[i - 1].name}` };
        } else if (i === 6) {
            levels[i] = { type: 'order', title: 'ترتيب الأركان الخمسة' };
        } else {
            const qIdx = (i - 7) % quizData.length;
            levels[i] = { type: 'quiz', quiz: quizData[qIdx], title: `تحدي المعرفة - مستوى ${window.progressSystem.numberToArabic(i)}` };
        }
    }

    function initLevel(lvl) {
        currentLevel = lvl;
        const config = levels[lvl];
        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3 id="islamic-title">${config.title}</h3>
                <div class="game-stats">المستوى <span id="islamic-lvl">${window.progressSystem.numberToArabic(lvl)}</span></div>
            </div>
            <div id="islamic-area" class="game-area"></div>
        </div>
        `;
        renderContent(config);
    }

    function renderContent(config) {
        const area = document.getElementById('islamic-area');
        if (config.type === 'intro') {
            area.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <div class="box-lift" style="font-size: 8rem; margin-bottom: 2rem; display: inline-block;">${config.pillar.icon}</div>
                    <h2 style="color: ${config.pillar.color}; margin-bottom: 1rem;">${config.pillar.name}</h2>
                    <p style="font-size: 1.5rem; margin-bottom: 2rem;">${config.pillar.fact}</p>
                    <button class="btn btn-primary" onclick="nextLevel()" style="padding: 1rem 3rem;">فهمت، التالي! 👍</button>
                </div>
            `;
        } else if (config.type === 'order') {
            area.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; gap: 2rem;">
                    <p>رتب الأركان بالترتيب الصحيح:</p>
                    <div id="pillar-target" style="display: flex; gap: 10px; justify-content: center; min-height: 100px; border-bottom: 5px solid #8E44AD; width: 100%;"></div>
                    <div id="pillar-choices" style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;"></div>
                </div>
            `;
            setupOrdering();
        } else if (config.type === 'quiz') {
            const q = config.quiz;
            const opts = window.shuffleArray([...q.opts]);
            area.innerHTML = `
                <div style="text-align: center; padding: 1rem;">
                    <h2 style="margin-bottom: 2rem;">${q.q}</h2>
                    <div style="display: grid; grid-template-columns: 1fr; gap: 1rem; max-width: 500px; margin: 0 auto;">
                        ${opts.map(o => `<button class="btn box-lift" onclick="checkAnswer('${o}', '${q.a}')" style="font-size: 1.3rem; padding: 1.2rem; background: white;">${o}</button>`).join('')}
                    </div>
                </div>
            `;
        }
    }

    function setupOrdering() {
        const target = document.getElementById('pillar-target');
        const choices = document.getElementById('pillar-choices');
        let currentPillarIdx = 0;

        pillarInfo.forEach((_, i) => {
            const slot = document.createElement('div');
            slot.style.cssText = `width: 80px; height: 80px; border: 2px dashed #ddd; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; background: #fafafa;`;
            slot.textContent = window.progressSystem.numberToArabic(i + 1);
            target.appendChild(slot);
        });

        window.shuffleArray([...pillarInfo]).forEach(p => {
            const btn = document.createElement('div');
            btn.className = 'box-lift';
            btn.style.cssText = `background: ${p.color}; color: white; padding: 10px; border-radius: 10px; cursor: pointer; text-align: center; width: 90px;`;
            btn.innerHTML = `<div style="font-size: 2rem;">${p.icon}</div><div style="font-size: 0.8rem;">${p.name}</div>`;
            btn.onclick = () => {
                if (p.id === pillarInfo[currentPillarIdx].id) {
                    target.children[currentPillarIdx].innerHTML = btn.innerHTML;
                    target.children[currentPillarIdx].style.background = p.color;
                    target.children[currentPillarIdx].style.border = 'none';
                    btn.style.visibility = 'hidden';
                    if (window.audioManager) window.audioManager.playSound('correct');
                    currentPillarIdx++;
                    if (currentPillarIdx === 5) {
                        showNotification('أحسنت الترتيب! 🌟', 'success');
                        setTimeout(nextLevel, 1500);
                    }
                } else {
                    if (window.audioManager) window.audioManager.playSound('wrong');
                    btn.classList.add('error-shake');
                    setTimeout(() => btn.classList.remove('error-shake'), 400);
                }
            };
            choices.appendChild(btn);
        });
    }

    window.checkAnswer = (sel, cor) => {
        if (sel === cor) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('إجابة صحيحة! بطل 💎', 'success');
            setTimeout(nextLevel, 1000);
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('حاول مرة أخرى! 🤔', 'error');
        }
    };

    window.nextLevel = () => {
        if (currentLevel < 45) {
            if (window.progressSystem) window.progressSystem.addPoints(20, 'islamic');
            initLevel(currentLevel + 1);
        } else {
            finish();
        }
    };

    function finish() {
        triggerConfetti();
        if (window.audioManager) window.audioManager.playSound('win');
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1>ختمت تحدي الأركان! 🕌🏆</h1>
                <p>لقد أكملت ٤٥ مستوى من المعرفة الإسلامية</p>
                <div style="font-size: 6rem; margin: 2rem;">💎</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">استلام الجوائز</button>
            </div>
        `;
    }

    initLevel(1);
};


// Wudu Steps Game (Ordering + Invalidators)
window.startWuduGame = function (container) {
    let currentLevel = 1;

    const steps = [
        { id: 1, name: 'النية والبسملة', icon: '🤲' },
        { id: 2, name: 'غسل الكفين', icon: '🧼' },
        { id: 3, name: 'المضمضة', icon: '👄' },
        { id: 4, name: 'الاستنشاق', icon: '👃' },
        { id: 5, name: 'غسل الوجه', icon: '👤' },
        { id: 6, name: 'غسل اليدين للمرفقين', icon: '💪' },
        { id: 7, name: 'مسح الرأس والأذنين', icon: '👂' },
        { id: 8, name: 'غسل الرجلين للكعبين', icon: '🦶' }
    ];

    const extraKnowledge = [
        { q: 'ماذا نقول عند البدء بالوضوء؟', a: 'بسم الله', opts: ['الحمد لله', 'بسم الله', 'الله أكبر'] },
        { q: 'هل النوم العميق يبطل الوضوء؟', a: 'نعم', opts: ['نعم', 'لا'] },
        { q: 'كم مرة نغسل الوجه في الوضوء؟', a: '٣ مرات', opts: ['مره واحدة', '٣ مرات', '٥ مرات'] },
        { q: 'هل شرب الماء يبطل الوضوء؟', a: 'لا', opts: ['نعم', 'لا'] },
        { q: 'ماذا نقول بعد الانتهاء من الوضوء؟', a: 'أشهد أن لا إله إلا الله', opts: ['أستغفر الله', 'أشهد أن لا إله إلا الله', 'سبحان الله'] },
        { q: 'هل الضحك يبطل الوضوء؟', a: 'لا يبطل', opts: ['يبطل', 'لا يبطل'] },
        { q: 'غسل الكفين إلى الرسغين هو من...؟', a: 'سنن الوضوء', opts: ['فرائض الوضوء', 'سنن الوضوء'] },
        { q: 'المضمضة تعني غسل...؟', a: 'الفم', opts: ['الأنف', 'الفم', 'الوجه'] }
    ];

    function initLevel(lvl) {
        currentLevel = lvl;
        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>رحلة الطهارة 💧 المستوى ${window.progressSystem.numberToArabic(lvl)}</h3>
            </div>
            <div id="wudu-area" class="game-area"></div>
        </div>
        `;

        if (lvl <= 8) {
            renderStepIntro(steps[lvl - 1]);
        } else if (lvl === 9) {
            renderFullOrdering();
        } else {
            const q = extraKnowledge[(lvl - 10) % extraKnowledge.length];
            renderQuiz(q);
        }
    }

    function renderStepIntro(step) {
        const area = document.getElementById('wudu-area');
        area.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div class="box-lift" style="font-size: 8rem; margin-bottom: 2rem; display: inline-block;">${step.icon}</div>
                <h2 style="color: #2196F3; margin-bottom: 1rem;">الخطوة ${window.progressSystem.numberToArabic(currentLevel)}: ${step.name}</h2>
                <button class="btn btn-primary" onclick="nextLevel()" style="padding: 1rem 3rem;">تعلمتها! التالي 💧</button>
            </div>
        `;
    }

    function renderFullOrdering() {
        const area = document.getElementById('wudu-area');
        area.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; gap: 1.5rem;">
                <p>رتب جميع خطوات الوضوء بالترتيب الصحيح:</p>
                <div id="wudu-target" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; width: 100%;"></div>
                <div id="wudu-choices" style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; background: #e3f2fd; padding:1rem; border-radius:15px;"></div>
            </div>
        `;
        setupOrdering();
    }

    function setupOrdering() {
        const target = document.getElementById('wudu-target');
        const choices = document.getElementById('wudu-choices');
        let currentIdx = 0;

        steps.forEach((_, i) => {
            const slot = document.createElement('div');
            slot.style.cssText = `height: 70px; border: 2px dashed #90caf9; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; background: white;`;
            slot.textContent = window.progressSystem.numberToArabic(i + 1);
            target.appendChild(slot);
        });

        window.shuffleArray([...steps]).forEach(s => {
            const btn = document.createElement('div');
            btn.className = 'box-lift';
            btn.style.cssText = `background: white; padding: 5px; border-radius: 10px; border: 2px solid #2196f3; cursor: pointer; text-align: center; width: 100px; font-size: 0.8rem;`;
            btn.innerHTML = `<div style="font-size: 1.5rem;">${s.icon}</div>${s.name}`;
            btn.onclick = () => {
                if (s.id === steps[currentIdx].id) {
                    target.children[currentIdx].innerHTML = btn.innerHTML;
                    target.children[currentIdx].style.background = '#e3f2fd';
                    btn.style.visibility = 'hidden';
                    if (window.audioManager) window.audioManager.playSound('correct');
                    currentIdx++;
                    if (currentIdx === steps.length) {
                        showNotification('وضوء كامل وصحيح! 🌟', 'success');
                        setTimeout(nextLevel, 1500);
                    }
                } else {
                    if (window.audioManager) window.audioManager.playSound('wrong');
                    btn.classList.add('error-shake');
                    setTimeout(() => btn.classList.remove('error-shake'), 400);
                }
            };
            choices.appendChild(btn);
        });
    }

    function renderQuiz(q) {
        const area = document.getElementById('wudu-area');
        const opts = window.shuffleArray([...q.opts]);
        area.innerHTML = `
            <div style="text-align: center; padding: 1rem;">
                <h2 style="margin-bottom: 2rem;">${q.q}</h2>
                <div style="display: grid; gap: 1rem; max-width: 400px; margin: 0 auto;">
                    ${opts.map(o => `<button class="btn box-lift" onclick="checkWuduQuiz('${o}', '${q.a}')" style="font-size: 1.2rem; padding: 1.2rem; background: white;">${o}</button>`).join('')}
                </div>
            </div>
        `;
    }

    window.checkWuduQuiz = (sel, cor) => {
        if (sel === cor) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('أحسنت! معلومة مفيدة 💧', 'success');
            setTimeout(nextLevel, 1000);
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('فكر ثانية.. 🧐', 'error');
        }
    };

    window.nextLevel = () => {
        if (currentLevel < 45) {
            if (window.progressSystem) window.progressSystem.addPoints(20, 'islamic');
            initLevel(currentLevel + 1);
        } else {
            finish();
        }
    };

    function finish() {
        triggerConfetti();
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h2>بطل الطهارة والنظافة! 🚿🏆</h2>
                <p>أنهيت ٤٥ مستوى في علوم الوضوء</p>
                <div style="font-size: 6rem; margin: 2rem;">✨</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">استلام الجوائز</button>
            </div>
        `;
    }

    initLevel(1);
};


// Good Manners Sorting Game (Expanded)
window.startMannersGame = function (container) {
    let currentLevel = 1;
    let score = 0;

    const allActions = [
        { name: 'الصدق', good: true, emoji: '🗣️' },
        { name: 'الكذب', good: false, emoji: '🤥' },
        { name: 'مساعدة الفقير', good: true, emoji: '🤝' },
        { name: 'إيذاء الحيوان', good: false, emoji: '😿' },
        { name: 'بر الوالدين', good: true, emoji: '❤️' },
        { name: 'السرقة', good: false, emoji: '🕵️' },
        { name: 'إماطة الأذى', good: true, emoji: '🧹' },
        { name: 'التنمر', good: false, emoji: '😠' },
        { name: 'الابتسامة', good: true, emoji: '😊' },
        { name: 'الصراخ', good: false, emoji: '🗣️' },
        { name: 'شكر الناس', good: true, emoji: '🙏' },
        { name: 'الغش', good: false, emoji: '👀' },
        { name: 'زيارة المريض', good: true, emoji: '🤒' },
        { name: 'إفشاء السر', good: false, emoji: '🤫' },
        { name: 'العفو', good: true, emoji: '🤝' },
        { name: 'السخرية', good: false, emoji: '🤪' },
        { name: 'إكرام الضيف', good: true, emoji: '☕' },
        { name: 'الأنانية', good: false, emoji: '✋' },
        { name: 'التواضع', good: true, emoji: '🙇' },
        { name: 'التكبر', good: false, emoji: '🦚' },
        { name: 'الوفاء بالوعد', good: true, emoji: '⌚' },
        { name: 'الخيانة', good: false, emoji: '💔' },
        { name: 'النظافة', good: true, emoji: '✨' },
        { name: 'رمي القمامة', good: false, emoji: '🗑️' },
        { name: 'حب الوطن', good: true, emoji: '🇸🇦' },
        { name: 'الكسل', good: false, emoji: '😴' },
        { name: 'الاجتهاد', good: true, emoji: '📚' },
        { name: 'إطعام الطعام', good: true, emoji: '🍲' },
        { name: 'الإسراف', good: false, emoji: '💧' },
        { name: 'صلة الرحم', good: true, emoji: '👨‍👩‍👧‍👦' },
        { name: 'قطيعة الرحم', good: false, emoji: '🚫' },
        { name: 'الرفق بالحيوان', good: true, emoji: '🐈' },
        { name: 'النميمة', good: false, emoji: '🐍' },
        { name: 'تلاوة القرآن', good: true, emoji: '📖' },
        { name: 'هجر القرآن', good: false, emoji: '📕' },
        { name: 'الدعاء', good: true, emoji: '🤲' },
        { name: 'اليأس', good: false, emoji: '😞' },
        { name: 'الاستغفار', good: true, emoji: '📿' },
        { name: 'الغيبة', good: false, emoji: '🗣️' },
        { name: 'الهدية', good: true, emoji: '🎁' },
        { name: 'البخل', good: false, emoji: '💰' },
        { name: 'الشجاعة', good: true, emoji: '🦁' },
        { name: 'الجبن', good: false, emoji: '😨' },
        { name: 'الصبر', good: true, emoji: '⏳' },
        { name: 'الجزع', good: false, emoji: '😫' },
        { name: 'الحياء', good: true, emoji: '😳' },
        { name: 'الوقاحة', good: false, emoji: '🤬' },
        { name: 'الحلم', good: true, emoji: '😌' },
        { name: 'الغضب', good: false, emoji: '😡' }
    ];

    function initLevel(lvl) {
        currentLevel = lvl;
        const itemsPerLevel = 1;
        const item = allActions[(lvl - 1) % allActions.length];

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>خلق المسلم الصغير ✨ المستوى ${window.progressSystem.numberToArabic(lvl)}</h3>
            </div>
            <div class="game-area" style="text-align: center; padding: 2rem;">
                <div class="box-lift" style="font-size: 6rem; margin-bottom: 2rem; display: inline-block; padding: 2rem; background: white; border-radius: 30px;">
                    ${item.emoji}
                </div>
                <h2 style="font-size: 2.5rem; margin-bottom: 3rem;">"${item.name}"</h2>
                <div style="display: flex; gap: 2rem; justify-content: center;">
                    <button class="btn box-lift" onclick="checkManner(true, ${item.good})" style="background: #4caf50; color: white; padding: 1.5rem 3rem; font-size: 1.5rem; border-radius: 20px;">خلق حسن ✅</button>
                    <button class="btn box-lift" onclick="checkManner(false, ${item.good})" style="background: #f44336; color: white; padding: 1.5rem 3rem; font-size: 1.5rem; border-radius: 20px;">خلق سيء ❌</button>
                </div>
            </div>
        </div>
        `;
    }

    window.checkManner = (userChoice, isGood) => {
        if (userChoice === isGood) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('أحسنت يا مهذب! ✨', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(10, 'islamic');

            if (currentLevel < 45) {
                setTimeout(() => initLevel(currentLevel + 1), 1000);
            } else {
                finish();
            }
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('فكر جيداً في هذا الخلق..', 'error');
        }
    };

    function finish() {
        triggerConfetti();
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h2>أنت طفل قدوة! 🌟🏆</h2>
                <p>أنهيت ٤٥ مستوى في تعلم الأخلاق الحسنة</p>
                <div style="font-size: 6rem; margin: 2rem;">😇</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">العودة للمنارة</button>
            </div>
        `;
    }

    initLevel(1);
};


// Islamic History Adventure (Expanded)
window.startIslamicHistory = function (container) {
    let currentLevel = 1;
    let score = 0;

    const facts = [
        { q: "أين نزل الوحي على النبي محمد ﷺ؟", a: "غار حراء", options: ["غار ثور", "غار حراء", "جبل أحد"] },
        { q: "ما هي أول عاصمة في الإسلام؟", a: "المدينة المنورة", options: ["مكة المكرمة", "المدينة المنورة", "القدس"] },
        { q: "من هو أول الخلفاء الراشدين؟", a: "أبو بكر الصديق", options: ["عمر بن الخطاب", "علي بن أبي طالب", "أبو بكر الصديق"] },
        { q: "كم عدد أركان الإسلام؟", a: "خمسة", options: ["ثلاثة", "خمسة", "سبعة"] },
        { q: "ما هو الكتاب المنزل على سيدنا محمد ﷺ؟", a: "القرآن الكريم", options: ["التوراة", "الإنجيل", "القرآن الكريم"] },
        { q: "من هو خاتم الأنبياء والمرسلين؟", a: "محمد ﷺ", options: ["عيسى عليه السلام", "موسى عليه السلام", "محمد ﷺ"] },
        { q: "في أي شهر يصوم المسلمون؟", a: "رمضان", options: ["شوال", "شعبان", "رمضان"] },
        { q: "ما هي القبلة الأولى للمسلمين؟", a: "المسجد الأقصى", options: ["الكعبة", "المسجد الأقصى", "المسجد النبوي"] },
        { q: "من هو الملك الذي ينزل بالوحي؟", a: "جبريل عليه السلام", options: ["ميكائيل", "إسرافيل", "جبريل عليه السلام"] },
        { q: "ما اسم والد النبي محمد ﷺ؟", a: "عبد الله", options: ["عبد المطلب", "أبو طالب", "عبد الله"] },
        { q: "ما اسم والدة النبي محمد ﷺ؟", a: "آمنة بنت وهب", options: ["خديجة بنت خويلد", "فاطمة الزهراء", "آمنة بنت وهب"] },
        { q: "كم عدد الصلوات المفروضة في اليوم؟", a: "خمس صلوات", options: ["ثلاث صلوات", "خمس صلوات", "سبع صلوات"] },
        { q: "ما هو الركن الخامس من أركان الإسلام؟", a: "حج البيت", options: ["الصلاة", "الزكاة", "حج البيت"] },
        { q: "أين ولد النبي محمد ﷺ؟", a: "مكة المكرمة", options: ["المدينة المنورة", "مكة المكرمة", "الطائف"] },
        { q: "ما هو لقب حمزة بن عبد المطلب؟", a: "أسد الله", options: ["سيف الله", "أسد الله", "الفاروق"] },
        { q: "من هو النبي الذي ابتلعه الحوت؟", a: "يونس عليه السلام", options: ["يوسف عليه السلام", "يونس عليه السلام", "إسماعيل عليه السلام"] },
        { q: "أطول سورة في القرآن الكريم؟", a: "البقرة", options: ["البقرة", "آل عمران", "النساء"] },
        { q: "كم عدد أبواب الجنة؟", a: "ثمانية", options: ["سبعة", "ثمانية", "تسعة"] },
        { q: "من هو الغلام الذي اهتز لموته عرش الرحمن؟", a: "سعد بن معاذ", options: ["سعد بن معاذ", "معاذ بن جبل", "زيد بن ثابت"] },
        { q: "ما اسم ناقة النبي محمد ﷺ؟", a: "القصواء", options: ["القصواء", "الشهباء", "العضباء"] },
        { q: "غزوة وقعت في السنة الثانية للهجرة؟", a: "غزوة بدر", options: ["أحد", "بدر", "الخندق"] },
        { q: "من هو ذو النورين؟", a: "عثمان بن عفان", options: ["أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان"] },
        { q: "صلاة ليس فيها ركوع ولا سجود؟", a: "صلاة الجنازة", options: ["صلاة العيد", "صلاة الجنازة", "صلاة الاستسقاء"] },
        { q: "كم عدد أركان الإيمان؟", a: "ستة", options: ["خمسة", "ستة", "سبعة"] },
        { q: "أين يقع المسجد النبوي؟", a: "المدينة المنورة", options: ["مكة", "المدينة المنورة", "جدة"] },
        { q: "أول زوجات النبي ﷺ؟", a: "خديجة بنت خويلد", options: ["عائشة", "خديجة بنت خويلد", "حفصة"] },
        { q: "شهر فيه ليلة القدر؟", a: "رمضان", options: ["رجب", "شعبان", "رمضان"] },
        { q: "من هو كليم الله؟", a: "موسى عليه السلام", options: ["عيسى عليه السلام", "موسى عليه السلام", "إبراهيم عليه السلام"] },
        { q: "سورة تعدل ثلث القرآن؟", a: "الإخلاص", options: ["الناس", "الفلق", "الإخلاص"] },
        { q: "كم سنة استمرت خلافة أبي بكر؟", a: "سنتان", options: ["سنتان", "أربع سنوات", "عشر سنوات"] },
        { q: "مؤذن الرسول ﷺ؟", a: "بلال بن رباح", options: ["زيد بن ثابت", "أنس بن مالك", "بلال بن رباح"] },
        { q: "غزوة جرح فيها النبي ﷺ؟", a: "غزوة أحد", options: ["بدر", "أحد", "الخندق"] },
        { q: "أمين هذه الأمة؟", a: "أبو عبيدة بن الجراح", options: ["خالد بن الوليد", "أبو عبيدة بن الجراح", "عمر بن الخطاب"] },
        { q: "الطائر الذي تكلم مع سليمان؟", a: "الهدهد", options: ["الغراب", "الهدهد", "النسر"] },
        { q: "الجبل الذي رست عليه سفينة نوح؟", a: "الجودي", options: ["الطور", "الجودي", "أحد"] },
        { q: "عدد سور القرآن الكريم؟", a: "114", options: ["110", "114", "120"] },
        { q: "أول من آمن من الرجال؟", a: "أبو بكر الصديق", options: ["علي بن أبي طالب", "أبو بكر الصديق", "زيد بن حارثة"] },
        { q: "سورة تسمى قلب القرآن؟", a: "يس", options: ["الرحمن", "الملك", "يس"] },
        { q: "نبي ألقي في النار ولم تحرقه؟", a: "إبراهيم عليه السلام", options: ["إبراهيم عليه السلام", "موسى عليه السلام", "نوح عليه السلام"] },
        { q: "الركن الثاني من أركان الإسلام؟", a: "الصلاة", options: ["الصلاة", "الصوم", "الزكاة"] },
        { q: "الصحابي الذي جمع القرآن؟", a: "عثمان بن عفان", options: ["أبو بكر الصديق", "عثمان بن عفان", "علي بن أبي طالب"] },
        { q: "ليلة خير من ألف شهر؟", a: "ليلة القدر", options: ["ليلة النصف من شعبان", "ليلة القدر", "ليلة الإسراء"] },
        { q: "أين يوجد المسجد الأقصى؟", a: "فلسطين", options: ["الأردن", "فلسطين", "سوريا"] },
        { q: "نبي سخر الله له الجن؟", a: "سليمان عليه السلام", options: ["داوود عليه السلام", "سليمان عليه السلام", "يوسف عليه السلام"] },
        { q: "ما هي الصلاة الوسطى؟", a: "صلاة العصر", options: ["صلاة الفجر", "صلاة العصر", "صلاة الظهر"] }
    ];

    function initLevel(lvl) {
        currentLevel = lvl;
        const item = facts[(lvl - 1) % facts.length];
        const opts = window.shuffleArray([...item.options]);

        container.innerHTML = `
            <div class="game-ui">
                <div class="game-header">
                    <h3>رحلة عبر التاريخ 🕌 المستوى ${window.progressSystem.numberToArabic(lvl)}</h3>
                </div>
                <div class="game-area" style="text-align: center; padding: 2rem;">
                    <p style="font-size: 1.8rem; margin-bottom: 2.5rem; color: #4e342e; font-weight: 700;">${item.q}</p>
                    <div style="display: grid; gap: 1.5rem; max-width: 500px; margin: 0 auto;">
                        ${opts.map(opt => `
                            <button class="btn box-lift" onclick="checkHistory('${opt}', '${item.a}')" style="font-size: 1.3rem; padding: 1.2rem; background: white; border: 2px solid rgba(0,0,0,0.05); color: #4e342e;">${opt}</button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    window.checkHistory = (sel, cor) => {
        if (sel === cor) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('إجابة صحيحة! يا بطل التاريخ 🕌', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(20, 'islamic');

            if (currentLevel < 45) {
                setTimeout(() => initLevel(currentLevel + 1), 1000);
            } else {
                finish();
            }
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('حاول مرة أخرى! 🤔', 'error');
        }
    };

    function finish() {
        triggerConfetti();
        if (window.audioManager) window.audioManager.playSound('win');
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1>مؤرخ المستقبل! 🕌🏆</h1>
                <p>أنهيت ٤٥ مستوى من المعلومات التاريخية القيمة</p>
                <div style="font-size: 6rem; margin: 2rem;">🌟</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">استلام الجوائز</button>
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
        c.style.background = ['gold', '#8E44AD', 'white'][Math.floor(Math.random() * 3)];
        c.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 4000);
    }
}
