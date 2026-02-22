// Global Utilities (Defined first to be available during system init)
window.showNotification = function (message, type = 'success') {
    const container = document.getElementById('notification-container');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div style="display:flex; align-items:center; gap: 10px;">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="close-notification" onclick="this.parentElement.remove()">×</button>
    `;

    container.appendChild(notification);

    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideUp 0.3s reverse forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
};

window.celebrateMilestone = function (level) {
    const overlay = document.createElement('div');
    overlay.className = 'milestone-overlay';
    overlay.innerHTML = `
        <div class="milestone-content">
            <div class="confetti-container"></div>
            <div class="milestone-badge-glow"></div>
            <div class="milestone-icon">🏆</div>
            <h1 class="milestone-title">إنجاز تاريخي!</h1>
            <p class="milestone-subtitle">البطل إياد وصل للمستوى ${window.progressSystem.numberToArabic(level)}</p>
            <div class="milestone-stars">⭐⭐⭐⭐⭐</div>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()" style="margin-top: 2rem; padding: 1rem 3rem; font-size: 1.5rem;">مواصلة المجد 🚀</button>
        </div>
    `;
    document.body.appendChild(overlay);

    if (window.audioManager) window.audioManager.playSound('win');

    // Simple confetti effect
    const container = overlay.querySelector('.confetti-container');
    for (let i = 0; i < 50; i++) {
        const c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        c.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(c);
    }
};

window.shuffleArray = function (array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

function triggerConfettiManual() {
    for (let i = 0; i < 30; i++) {
        const c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.background = ['#FFD700', '#FF7043', '#4CAF50', '#2196F3', '#E91E63'][Math.floor(Math.random() * 5)];
        c.style.animationDuration = (2 + Math.random() * 2) + 's';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 4000);
    }
}

// Initialize core systems immediately
window.progressSystem = new ProgressSystem();
window.audioManager = new AudioManager();
window.gameManager = new GameManager();
window.shopSystem = new ShopSystem(window.progressSystem);

document.addEventListener('DOMContentLoaded', function () {
    window.progressSystem.init();

    // Dynamic Subject Page Loading
    const subjectPage = document.querySelector('.subject-page');
    if (subjectPage && subjectPage.dataset.subject) {
        loadSubjectDetails(subjectPage.dataset.subject);
    }

    // Global interaction for audio resume and hover sounds
    document.addEventListener('click', () => {
        if (window.audioManager && window.audioManager.audioCtx) {
            if (window.audioManager.audioCtx.state === 'suspended') {
                window.audioManager.audioCtx.resume();
            }
        }
    }, { once: false });

    applyInteractions();
    setupEventListeners();
});

function setupEventListeners() {
    // Add Shop Button if not exists
    const nav = document.querySelector('.main-nav');
    if (nav && !document.getElementById('shop-btn')) {
        const btn = document.createElement('button');
        btn.id = 'shop-btn';
        btn.className = 'nav-item box-lift';
        btn.innerHTML = '<i class="fas fa-store"></i> المتجر';
        btn.onclick = () => window.shopSystem.openShop();
        nav.insertBefore(btn, nav.lastElementChild);
    }
}

function applyInteractions() {
    document.querySelectorAll('.nav-links a, .subject-card, .game-card, .btn, .lesson-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (window.audioManager) window.audioManager.playSound('parkBubble');
        });
    });
}

async function loadSubjectDetails(subjectId) {
    const container = document.querySelector('.lessons-container');
    if (!container) return;

    container.innerHTML = `
        <div style="text-align:center; padding: 3rem;">
            <div class="spinner"></div>
            <p style="margin-top: 1rem; color: #666;">جاري تحضير الدروس الممتعة...</p>
        </div>
    `;

    try {
        if (window.audioManager) window.audioManager.playSound('ambientFlow');
        const response = await fetch('data/lessons.json');
        const data = await response.json();
        const subjectData = data[subjectId];

        if (!subjectData) {
            container.innerHTML = '<p style="text-align:center; padding: 2rem;">عذراً، المحتوى غير متوفر حالياً.</p>';
            return;
        }

        container.innerHTML = '';
        let completedCount = 0;

        subjectData.lessons.forEach((lesson, index) => {
            const compositeId = lesson.id;
            const isDone = window.progressSystem.isLessonCompleted(compositeId);
            if (isDone) completedCount++;

            const card = document.createElement('div');
            card.className = `academy-card lesson-card box-lift ${isDone ? 'completed' : ''}`;
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `
                <div class="academy-thumb" style="background: var(--${subjectId}-color);">
                    <i class="${lesson.icon || 'fas fa-star'}"></i>
                </div>
                <div class="academy-content">
                    <span style="font-size: 0.8rem; font-weight: 800; color: var(--${subjectId}-color); background: rgba(0,0,0,0.05); padding: 2px 10px; border-radius: 10px; display: inline-block; margin-bottom: 0.5rem;">المرحلة ${window.progressSystem.numberToArabic(index + 1)}</span>
                    <h3>${lesson.title}</h3>
                    <p>${lesson.description}</p>
                    <div class="lesson-actions" style="margin-top: 1rem;">
                        ${isDone
                    ? `<span class="status-badge" style="color: #27ae60; font-weight: 800;"><i class="fas fa-check-circle"></i> تم الإنجاز</span>`
                    : `<button class="btn btn-sm start-btn" onclick="openLesson('${compositeId}')">ابدأ الدرس</button>`
                }
                    </div>
                </div>
            `;
            container.appendChild(card);
        });

        updateSubjectProgress(completedCount, subjectData.lessons.length);

    } catch (e) {
        console.error('Lesson Load Error:', e);
        container.innerHTML = '<p style="text-align:center; color: #e74c3c;">خطأ في تحميل البيانات. يرجى المحاولة لاحقاً.</p>';
    }
}

window.openLesson = async function (id) {
    const modal = document.getElementById('game-modal');
    const container = document.getElementById('game-container');
    if (!modal || !container) return;

    modal.style.display = 'flex';
    if (window.audioManager) window.audioManager.playSound('modalOpen');
    container.innerHTML = `
        <div style="text-align:center; padding: 2rem;">
            <div class="spinner"></div>
            <p>مجرة المعرفة تتحرك... جاري التحميل</p>
        </div>
    `;

    try {
        const response = await fetch('data/lessons.json');
        const data = await response.json();

        let foundLesson = null;
        let subjectKey = '';

        for (const key in data) {
            const lesson = data[key].lessons.find(l => l.id === id);
            if (lesson) {
                foundLesson = lesson;
                subjectKey = key;
                break;
            }
        }

        if (!foundLesson) {
            container.innerHTML = '<p>عفوًا، تعذر العثور على محتوى الدرس.</p>';
            return;
        }

        container.innerHTML = `
            <div class="lesson-viewer" style="direction: rtl; text-align: right; padding: 1.5rem;">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; border-bottom: 3px solid var(--${subjectKey}-color); padding-bottom: 1rem;">
                    <div style="background: var(--${subjectKey}-color); color: white; width: 70px; height: 70px; border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 2rem; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
                        <i class="${foundLesson.icon}"></i>
                    </div>
                    <div>
                        <h2 style="margin: 0; color: var(--text-primary); font-size: 1.8rem;">${foundLesson.title}</h2>
                        <span style="background: #eee; padding: 2px 10px; border-radius: 10px; font-size: 0.8rem; font-weight: 700;">${data[subjectKey].subject}</span>
                    </div>
                </div>
                
                <div class="lesson-body" style="background: #fff; padding: 2rem; border-radius: 20px; box-shadow: inset 0 0 10px rgba(0,0,0,0.02); margin-bottom: 2rem;">
                    <div class="lesson-text" style="font-size: 1.3rem; line-height: 1.8; margin-bottom: 2.5rem; color: #333;">
                        ${foundLesson.content}
                    </div>
                    
                    <h4 style="margin-bottom: 1rem; color: var(--${subjectKey}-color);"><i class="fas fa-magic"></i> أمثلة توضيحية:</h4>
                    <div class="lesson-examples" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem;">
                        ${(foundLesson.examples || []).map(ex => `
                            <div class="box-lift" style="background: #fff; padding: 1.5rem; border-radius: 15px; text-align: center; border: 2px dashed #f0e6d2; font-size: 1.1rem; font-weight: 700;">
                                ${ex}
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div style="text-align: center;">
                    <button class="btn btn-primary box-lift" style="padding: 1rem 3rem; font-size: 1.2rem;" onclick="completeAndCloseLesson('${foundLesson.id}')">فهمت الدرس! أضف نقاطي 🌟</button>
                </div>
            </div>
        `;

        if (window.audioManager) window.audioManager.playSound('click');

    } catch (e) {
        console.error('Lesson Viewer Error:', e);
        container.innerHTML = '<p>خطأ في تحميل محتوى الدرس.</p>';
    }
};

window.completeAndCloseLesson = function (id) {
    if (window.progressSystem.completeLesson(id)) {
        if (window.audioManager) window.audioManager.playSound('correct');
        showNotification('أحسنت! إياد فخور بك! حصلت على ٥٠ عملة ذهبية جديدة! 👑🏆', 'success');

        const btn = document.querySelector(`button[onclick*="${id}"]`);
        if (btn) {
            const card = btn.closest('.lesson-card');
            card.classList.add('completed');
            btn.parentElement.innerHTML = `<span class="status-badge" style="color: #27ae60;"><i class="fas fa-check-circle"></i> تم الإنجاز</span>`;
        }

        const total = document.querySelectorAll('.lesson-card').length;
        const done = document.querySelectorAll('.lesson-card.completed').length;
        updateSubjectProgress(done, total);

        if (typeof triggerConfettiManual === 'function') triggerConfettiManual();
    }

    if (window.gameManager) window.gameManager.exitGame();
};

function updateSubjectProgress(done, total) {
    const fill = document.querySelector('.progress-fill');
    const text = document.querySelector('.progress-text');
    if (!fill || !text) return;

    const percent = Math.round((done / total) * 100) || 0;
    fill.style.width = `${percent}%`;
    text.textContent = `${window.progressSystem.numberToArabic(percent)}٪ مكتمل`;
}
