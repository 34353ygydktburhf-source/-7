class ShopSystem {
    constructor(progressSystem) {
        this.progress = progressSystem;
        this.items = [];
        this.loadItems();
    }

    async loadItems() {
        try {
            const response = await fetch('data/shop.json');
            const data = await response.json();
            this.items = Object.values(data);

            // Check if we are on the standalone shop page
            if (window.location.pathname.includes('shop.html')) {
                this.initShopPage();
            }
        } catch (e) {
            console.error('Failed to load shop items:', e);
        }
    }

    initShopPage() {
        console.log('Shop Page Initializing...');
        this.renderItems('avatar');
        this.updateMainAvatar();
        if (this.progress) this.progress.updateUI();
    }

    openShop() {
        // Now redirects to the dedicated page
        window.location.href = 'shop.html';
    }

    switchTab(category, btnCtx) {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        if (btnCtx) btnCtx.classList.add('active');
        this.renderItems(category);
    }

    renderItems(type) {
        const grid = document.querySelector('#shop-grid');
        if (!grid) return;
        grid.innerHTML = '';

        const filtered = this.items.filter(i => i.type === type);

        filtered.forEach((item, index) => {
            const owned = this.progress.inventory.includes(item.id);
            const card = document.createElement('div');

            // Check requirement
            let locked = false;
            let lockMsg = '';
            if (item.req) {
                const current = this.progress.subjectPoints[item.req.subject] || 0;
                if (current < item.req.value) {
                    locked = true;
                    const subName = { math: 'حساب', science: 'علوم', arabic: 'عربي', english: 'انجليزي', islamic: 'إسلامي' }[item.req.subject];
                    lockMsg = `تحتاج لـ ${this.progress.numberToArabic(item.req.value)} نقطة ${subName}`;
                }
            }

            // Rarity
            let rarityClass = 'rarity-bronze';
            if (item.price >= 600 && item.price < 1200) rarityClass = 'rarity-silver';
            else if (item.price >= 1200) rarityClass = 'rarity-gold';

            card.className = `shop-item-card ${rarityClass} ${owned ? 'owned' : ''} ${locked ? 'locked' : ''}`;
            card.style.animationDelay = `${index * 0.05}s`;

            if (locked) {
                card.innerHTML = `
                    <div class="item-lock-overlay" style="position: absolute; top:0; left:0; right:0; bottom:0; background: rgba(0,0,0,0.6); border-radius: 20px; z-index: 5; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; padding: 1.5rem; text-align: center;">
                        <i class="fas fa-lock" style="font-size: 2.5rem; margin-bottom: 1rem;"></i>
                        <span style="font-size: 1rem; font-weight: 900;">${lockMsg}</span>
                    </div>
                `;
            }

            if (item.type === 'job') {
                card.innerHTML += `
                    <div class="job-icon" style="font-size: 5rem; margin: 1rem 0;">${item.icon}</div>
                    <h3 style="margin: 0.5rem 0; color: var(--primary);">${item.name}</h3>
                    <p style="font-size: 0.95rem; color: #555; font-weight: 800; padding: 0 1rem;">${item.bonus}</p>
                `;
            } else if (item.type === 'quote') {
                card.innerHTML += `
                    <div class="quote-scene scene--card" style="height: 160px; margin-bottom: 1rem;">
                        <div class="card-obj">
                            <div class="card__face card__face--front">
                                <div style="font-size: 3.5rem;">${item.icon}</div>
                                <h4 style="font-size: 1.3rem;">${item.name}</h4>
                            </div>
                            <div class="card__face card__face--back" style="background: ${item.backColor};">
                                <p style="padding: 12px; font-size: 1.1rem; color: white; line-height: 1.5;">${item.content}</p>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                card.innerHTML += `
                    <div class="item-icon" style="font-size: 5rem; margin: 1rem 0;">${item.icon}</div>
                    <h3 style="margin: 0.5rem 0;">${item.name}</h3>
                `;
            }

            const actionBtn = document.createElement('button');
            actionBtn.className = 'btn shop-action-btn';

            if (owned) {
                if (item.type === 'avatar') {
                    const isEquipped = this.progress.activeAvatar === item.id;
                    actionBtn.textContent = isEquipped ? '✓ القدوة الحالية' : 'اختيار';
                    actionBtn.className += isEquipped ? ' btn-success' : ' btn-primary';
                    actionBtn.disabled = isEquipped;
                    actionBtn.onclick = () => this.equipItem(item.id);
                } else if (item.type === 'job') {
                    const isActive = this.progress.activeJob === item.id;
                    actionBtn.textContent = isActive ? '💼 وظيفتك الحالية' : 'بدء العمل';
                    actionBtn.className += isActive ? ' btn-success' : ' btn-primary';
                    actionBtn.disabled = isActive;
                    actionBtn.onclick = () => {
                        this.progress.activeJob = item.id;
                        this.progress.saveProgress();
                        this.renderItems('job');
                        showNotification(`تم تعيينك كـ ${item.name}! 🚀`, 'success');
                    };
                } else if (item.type === 'theme') {
                    actionBtn.textContent = 'تفعيل السمة';
                    actionBtn.className += ' btn-primary';
                    actionBtn.onclick = () => this.applyTheme(item);
                } else {
                    actionBtn.textContent = 'تم الامتلاك';
                    actionBtn.disabled = true;
                }
            } else {
                actionBtn.className += ' start-btn glint-effect';
                actionBtn.innerHTML = `${this.progress.numberToArabic(item.price)} <i class="fas fa-coins" style="color: gold;"></i> شراء`;
                actionBtn.onclick = (e) => {
                    if (this.buyItem(item)) {
                        this.createMagicParticles(e.clientX, e.clientY);
                        grid.classList.add('modal-shake');
                        setTimeout(() => grid.classList.remove('modal-shake'), 400);
                    }
                };
                if (this.progress.points < item.price || locked) {
                    actionBtn.disabled = true;
                    actionBtn.style.opacity = '0.5';
                    actionBtn.style.filter = 'grayscale(1)';
                }
            }

            card.appendChild(actionBtn);
            grid.appendChild(card);
        });
    }

    createMagicParticles(x, y) {
        for (let i = 0; i < 25; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
            p.style.left = `${x}px`;
            p.style.top = `${y}px`;
            const tx = (Math.random() - 0.5) * 250;
            const ty = (Math.random() - 0.5) * 250;
            p.style.setProperty('--tx', `${tx}px`);
            p.style.setProperty('--ty', `${ty}px`);
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 1000);
        }
    }

    applyTheme(item) {
        document.documentElement.style.setProperty('--bg-color', item.backColor || '#fff');
        // Theme logic
        if (item.id === 'theme_space') {
            document.body.style.backgroundImage = 'radial-gradient(circle at center, #1A237E, #000051)';
            document.body.style.color = '#fff';
        } else if (item.id === 'theme_candy') {
            document.body.style.backgroundImage = 'linear-gradient(135deg, #FCE4EC, #F8BBD0)';
            document.body.style.color = '#333';
        } else {
            document.body.style.backgroundImage = 'none';
            document.body.style.color = '#333';
        }

        // Persist theme
        if (this.progress) {
            this.progress.activeTheme = item.id;
            this.progress.saveProgress();
        }

        showNotification(`تم تفعيل سمة ${item.name}! ✨`, 'success');
    }

    buyItem(item) {
        if (this.progress.points >= item.price) {
            this.progress.points -= item.price;
            this.progress.inventory.push(item.id);
            this.progress.saveProgress();
            this.renderItems(item.type);
            this.progress.updateUI(); // Fix: Update all meters after purchase
            showNotification(`تم شراء ${item.name} بنجاح! 🎉`, 'success');
            return true;
        } else {
            showNotification('رصيدك غير كافٍ! 🪙', 'error');
            return false;
        }
    }

    equipItem(itemId) {
        this.progress.activeAvatar = itemId;
        this.progress.saveProgress();
        this.renderItems('avatar');
        this.updateMainAvatar();
        this.progress.updateUI(); // Fix: Force update UI after equipping
        showNotification('تم اختيار الشخصية بنجاح! 👦✨', 'success');
    }

    updateMainAvatar() {
        const item = this.items.find(i => i.id === this.progress.activeAvatar);
        const displays = document.querySelectorAll('.user-avatar-display');
        displays.forEach(d => {
            d.textContent = item ? item.icon : '👤';
        });
    }
}

// Global exposure
if (typeof window !== 'undefined') {
    // Progress system should already be initialized in index.html or subjects.html
    window.addEventListener('load', () => {
        if (!window.shopSystem && window.progressSystem) {
            window.shopSystem = new ShopSystem(window.progressSystem);
        }
    });
}
