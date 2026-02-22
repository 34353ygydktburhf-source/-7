class ProgressSystem {
    constructor() {
        this.storage = new LocalStorageManager();
        this.points = parseInt(this.storage.getItem('userPoints', 0)); // Spendable Currency
        this.lifetimePoints = parseInt(this.storage.getItem('lifetimePoints', this.points)); // Growth Metric

        // Subject Points (New Economy)
        this.subjectPoints = this.storage.getItem('subjectPoints', {
            math: 0,
            science: 0,
            arabic: 0,
            english: 0,
            islamic: 0,
            social: 0,
            art: 0,
            other: 0
        });

        this.level = parseInt(this.storage.getItem('userLevel', 1));
        this.badges = this.storage.getItem('userBadges', []);
        this.inventory = this.storage.getItem('userInventory', []); // Owned items
        this.activeAvatar = this.storage.getItem('activeAvatar', 'default');
        this.activeJob = this.storage.getItem('activeJob', null);

        // Fix: Ensure these are loaded carefully
        const savedTasks = this.storage.getItem('activeTasks', null);
        this.activeTasks = savedTasks || this.getDailyTasks();

        const savedReset = this.storage.getItem('lastTaskReset', null);
        this.lastTaskReset = savedReset ? parseInt(savedReset) : Date.now();

        this.completedLessons = this.storage.getItem('completedLessons', []);

        // Daily Progress
        this.dailyPoints = parseInt(this.storage.getItem('dailyPoints', 0));
        this.lastActiveDate = this.storage.getItem('lastActiveDate', '');
        this.streak = parseInt(this.storage.getItem('streak', 0));
        this.dailyGoal = 500;

        this.checkDailyRefresh();
    }

    checkDailyRefresh() {
        const today = new Date().toDateString();
        if (this.lastActiveDate !== today) {
            // Check for streak
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            // If logged in yesterday
            if (this.lastActiveDate === yesterday.toDateString()) {
                this.streak++;
                showNotification(`🔥 يوم ${this.numberToArabic(this.streak)} على التوالي! حافظ على حماسك!`, 'success');
                if (this.streak === 3) this.unlockBadge('streak-3');
                if (this.streak === 7) this.unlockBadge('streak-7');
            } else if (this.lastActiveDate === '') {
                // First time ever
                this.streak = 1;
            } else {
                // Missed a day
                if (this.streak > 1) showNotification('انقطع الحماس... ابدأ من جديد! 💪', 'warning');
                this.streak = 1;
            }

            this.dailyPoints = 0;
            this.lastActiveDate = today;

            // Set claimable flag
            this.canClaimDailyReward = true;
            this.storage.setItem('canClaimDailyReward', 'true');

            this.saveProgress();

            // Trigger UI check immediately
            setTimeout(() => this.checkAndShowDailyReward(), 1000);
        }
    }

    checkAndShowDailyReward() {
        if (this.canClaimDailyReward && !document.getElementById('daily-reward-modal')) {
            this.createDailyRewardModal();
        }
    }

    createDailyRewardModal() {
        // Safe check for existing modal
        if (document.getElementById('daily-reward-modal')) return;

        const modal = document.createElement('div');
        modal.id = 'daily-reward-modal';
        modal.style.cssText = `
            position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 10000;
            display: flex; align-items: center; justify-content: center; backdrop-filter: blur(5px);
            animation: fadeIn 0.5s;
        `;

        modal.innerHTML = `
            <div class="reward-content" style="background: white; padding: 3rem; border-radius: 30px; text-align: center; max-width: 500px; width: 90%; position: relative; animation: slideUp 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                <div style="font-size: 5rem; margin-bottom: 1.5rem; animation: bounce 2s infinite;">🎁</div>
                <p style="font-size: 1.3rem; margin-bottom: 2rem; color: #555;">لقد عدت إلينا! اضغط للحصول على كنوزك.</p>
                <button id="claim-btn" class="btn btn-primary box-lift" style="font-size: 1.5rem; padding: 1rem 3rem; border-radius: 50px;">
                    جمع المكافأة <i class="fas fa-hand-holding-usd"></i>
                </button>
            </div>
        `;

        document.body.appendChild(modal);

        // Add Sound
        if (window.audioManager) window.audioManager.playSound('modalOpen');

        const btn = document.getElementById('claim-btn');
        btn.onclick = () => {
            if (window.audioManager) window.audioManager.playSound('win');
            this.claimDailyReward();
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 500);
        };
    }

    claimDailyReward() {
        if (!this.canClaimDailyReward) return;

        let reward = 100; // Base reward
        // Streak bonus logic moved here
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        // We already updated 'lastActiveDate' in checkDailyRefresh, so we need to rely on 'streak' which is preserved
        // Actually, checkDailyRefresh logic was: if yesterday, streak++.
        // But we moved the Logic? No, I kept the Logic in checkDailyRefresh but REMOVED it from the snippet I saw?
        // Wait, the snippet I replaced was just the END of the function.
        // Let's re-verify logic. The previous checkDailyRefresh ALREADY updated streak.
        // So here we assume streak is current.

        if (this.streak > 1) {
            reward += (this.streak * 10);
            showNotification(`مكافأة الحماس: +${this.numberToArabic(this.streak * 10)} بسبب تتابع الأيام! 🔥`, 'success');
        }

        this.addPoints(reward);

        // Show Big Visual
        this.showCoinAnimation(reward);

        this.canClaimDailyReward = false;
        this.storage.setItem('canClaimDailyReward', 'false');
        this.saveProgress();
        this.updateUI(); // Ensure counter updates after daily reward
    }

    addPoints(points, subject = 'other') {
        // Apply Job Bonuses
        let bonus = 0;
        if (this.activeJob) {
            const jobMap = {
                'job_math': 'math',
                'job_science': 'science',
                'job_arabic': 'arabic',
                'job_english': 'english',
                'job_islamic': 'islamic'
            };
            if (jobMap[this.activeJob] === subject) {
                bonus = 5;
            }
        }

        const totalPoints = points + bonus;
        this.points += totalPoints;
        this.lifetimePoints += totalPoints;
        this.dailyPoints += totalPoints;

        // Visual Feedback
        this.showCoinAnimation(totalPoints);

        // Update subject points
        if (this.subjectPoints[subject] !== undefined) {
            this.subjectPoints[subject] += totalPoints;
        } else {
            this.subjectPoints.other += totalPoints;
        }

        if (bonus > 0 && typeof showNotification === 'function') {
            showNotification(`مكافأة الوظيفة: +${this.numberToArabic(bonus)} عملة ذهبية! 💼✨`, 'success');
        }

        if (this.dailyPoints >= this.dailyGoal && (this.dailyPoints - points) < this.dailyGoal) {
            showNotification(`مذهل! لقد حققت هدفك اليومي (${this.numberToArabic(this.dailyGoal)} عملة)! 🌟`, 'success');
            if (window.audioManager) window.audioManager.playSound('win');
        }

        // QUEST HOOKS
        this.updateTaskProgress('points', totalPoints);
        if (subject !== 'other') {
            this.updateTaskProgress(subject + '_points', totalPoints);
        }

        this.checkLevelUp();
        this.saveProgress();
        this.updateUI();
        this.checkAchievements();
    }



    saveProgress() {
        this.storage.setItem('userPoints', this.points);
        this.storage.setItem('lifetimePoints', this.lifetimePoints);
        this.storage.setItem('subjectPoints', this.subjectPoints);
        this.storage.setItem('userLevel', this.level);
        this.storage.setItem('userBadges', this.badges);
        this.storage.setItem('userInventory', this.inventory);
        this.storage.setItem('activeAvatar', this.activeAvatar);
        this.storage.setItem('activeJob', this.activeJob);
        this.storage.setItem('activeTasks', this.activeTasks);
        this.storage.setItem('lastTaskReset', this.lastTaskReset);
        this.storage.setItem('completedLessons', this.completedLessons);
        this.storage.setItem('dailyPoints', this.dailyPoints);
        this.storage.setItem('lastActiveDate', this.lastActiveDate);
        this.storage.setItem('streak', this.streak);
    }

    addPoints(amount, subject = 'other') {
        const bonus = this.activeJob ? (this.activeJob.includes(subject) ? 5 : 0) : 0;
        const total = amount + bonus;

        this.points += total;
        this.lifetimePoints += total;
        this.dailyPoints += total;

        if (this.subjectPoints[subject] !== undefined) {
            this.subjectPoints[subject] += total;
        }

        this.updateTaskProgress('points', total || 0);
        if (subject !== 'other') {
            this.updateTaskProgress(`${subject}_points`, total || 0);
        }

        this.checkLevelUp();
        this.saveProgress();
        this.updateUI();
        return total;
    }

    checkLevelUp() {
        const nextLevelPoints = this.level * 1000;
        if (this.lifetimePoints >= nextLevelPoints) {
            this.level++;
            if (typeof celebrateMilestone === 'function') {
                celebrateMilestone(this.level);
            }
        }
    }

    // ---------------- QUEST SYSTEM ----------------

    getDailyTasks() {
        return [
            { id: 'daily_math_points', type: 'daily', title: 'خبير الحساب: اجمع 100 نقطة (رياضيات)', progress: 0, goal: 100, reward: 50, claimed: false, icon: 'fa-calculator' },
            { id: 'daily_points_total', type: 'daily', title: 'جامع الكنوز: اجمع 500 نقطة اليوم', progress: 0, goal: 500, reward: 100, claimed: false, icon: 'fa-coins' },
            { id: 'weekly_science_points', type: 'weekly', title: 'عالم المستقبل: اجمع 300 نقطة (علوم)', progress: 0, goal: 300, reward: 300, claimed: false, icon: 'fa-flask' }
        ];
    }

    checkQuestReset() {
        const now = Date.now();
        const lastDate = new Date(this.lastTaskReset).toDateString();
        const todayDate = new Date().toDateString();

        console.log(`Quest Check: Last ${lastDate}, Today ${todayDate}`);

        if (lastDate !== todayDate || !this.activeTasks || this.activeTasks.length === 0) {
            console.log('🔄 Day changed! Refreshing Tasks...');
            this.activeTasks = this.getDailyTasks();
            this.lastTaskReset = now;
            this.dailyPoints = 0; // Also reset daily points limit for tasks
            this.saveProgress();

            if (typeof showNotification === 'function') {
                showNotification('📅 يوم جديد! مهام جديدة بانتظارك يا بطل', 'success');
            }
        }
    }

    updateTaskProgress(type, amount = 1) {
        let changed = false;
        this.activeTasks.forEach(task => {
            if (task.claimed) return;

            // Logic matching (Simplified parsing of ID/Title or custom tags)
            let match = false;

            if (task.id === 'daily_points_total' && type === 'points') {
                task.progress = Math.min(task.goal, this.dailyPoints);
                match = true;
            }
            if (task.id === 'daily_math_points' && type === 'math_points') {
                task.progress = Math.min(task.goal, task.progress + amount);
                match = true;
            }
            if (task.id === 'weekly_science_points' && type === 'science_points') {
                task.progress = Math.min(task.goal, task.progress + amount);
                match = true;
            }

            if (match) changed = true;
        });

        if (changed) {
            this.saveProgress();
            // If on achievements page, re-render
            if (typeof renderQuests === 'function') renderQuests();
        }
    }

    claimTask(taskId) {
        const task = this.activeTasks.find(t => t.id === taskId);
        if (task && !task.claimed && task.progress >= task.goal) {
            task.claimed = true;
            this.addPoints(task.reward);
            this.saveProgress();

            // Custom Reward Visual (Coin vs Bag)
            const isBig = task.reward >= 300;
            this.showCoinAnimation(task.reward, isBig);

            showNotification(`أحسنت! أتممت المهمة: ${task.title}`, 'success');
            if (typeof renderQuests === 'function') renderQuests();
        }
    }

    // Enhanced reward animation with "Burst" effect
    showCoinAnimation(amount, isBig = false) {
        const createCoin = (delay = 0, scatter = false) => {
            const coin = document.createElement('div');
            coin.className = 'floating-coin';
            const img = isBig ? 'assets/img/money-bag.png' : 'assets/img/gold-coin.png';
            const size = isBig ? (scatter ? 50 : 100) : (scatter ? 40 : 80);

            coin.innerHTML = scatter ? `<img src="${img}" style="width: ${size}px; height: ${size}px;">` : `+${this.numberToArabic(amount)} <img src="${img}" style="width: ${size}px; height: ${size}px; vertical-align: middle; margin-right: 10px;">`;

            const startX = 50 + (scatter ? (Math.random() - 0.5) * 20 : 0);
            const startY = 50 + (scatter ? (Math.random() - 0.5) * 20 : 0);

            coin.style.cssText = `
                position: fixed;
                top: ${startY}%;
                left: ${startX}%;
                transform: translate(-50%, -50%);
                font-size: ${isBig ? '4rem' : '3rem'};
                font-weight: 900;
                color: #FFD700;
                text-shadow: 0 5px 15px rgba(0,0,0,0.4);
                pointer-events: none;
                z-index: 10000;
                animation: floatUpReward 1.5s ease-out ${delay}s forwards;
            `;
            document.body.appendChild(coin);
            setTimeout(() => coin.remove(), (1.5 + delay) * 1000);
        };

        // Main Reward
        createCoin(0, false);

        // Scatter Bursts
        const count = isBig ? 8 : 4;
        for (let i = 0; i < count; i++) {
            createCoin(Math.random() * 0.3, true);
        }
    }

    getRequiredPoints(level) {
        // Geometric curve: Levels get progressively harder
        // Level 2: 150, Level 5: 670, Level 10: 1900, Level 20: 5300
        return Math.floor(Math.pow(level, 1.5) * 100);
    }


    checkLevelUp() {
        let leveledUp = false;
        // Use lifetimePoints for leveling logic so spending doesn't de-level user
        while (this.lifetimePoints >= this.getRequiredPoints(this.level)) {
            this.level++;
            leveledUp = true;
        }

        if (leveledUp) {
            if (window.audioManager) window.audioManager.playSound('levelUp');
            showNotification(`مبروك يا بطل! تطورت ووصلت للمستوى الـ ${this.numberToArabic(this.level)} 🎉`, 'success');

            // Check for Milestone (Every 5 levels)
            if (this.level % 5 === 0) {
                if (typeof window.celebrateMilestone === 'function') {
                    window.celebrateMilestone(this.level);
                }
            }

            this.checkAchievements();
            this.saveProgress();
        }
    }

    checkAchievements() {
        if (!this.badges) this.badges = [];

        const checks = [
            // General
            { id: 'starter', condition: () => true },
            { id: 'scholar', condition: () => this.completedLessons.length >= 5 },
            { id: 'champion', condition: () => this.level >= 5 },
            { id: 'expert', condition: () => this.points >= 500 },

            // Math
            { id: 'math-1', condition: () => this.subjectPoints.math >= 100 },
            { id: 'math-5', condition: () => this.subjectPoints.math >= 500 },
            { id: 'math-master', condition: () => this.subjectPoints.math >= 1500 },

            // Arabic
            { id: 'ar-5', condition: () => this.subjectPoints.arabic >= 200 },
            { id: 'ar-master', condition: () => this.subjectPoints.arabic >= 1000 },

            // Science
            { id: 'science-1', condition: () => this.subjectPoints.science >= 100 },
            { id: 'science-expert', condition: () => this.subjectPoints.science >= 500 },
            { id: 'science-master', condition: () => this.subjectPoints.science >= 1500 },

            // English
            { id: 'en-5', condition: () => this.subjectPoints.english >= 200 },
            { id: 'en-master', condition: () => this.subjectPoints.english >= 1000 },

            // Islamic
            { id: 'islamic-1', condition: () => this.subjectPoints.islamic >= 100 },

            // Art & Creativity
            { id: 'artist', condition: () => this.subjectPoints.art >= 100 },

            // Social Studies (New)
            { id: 'social-1', condition: () => this.subjectPoints.social >= 100 },
            { id: 'social-expert', condition: () => this.subjectPoints.social >= 500 },

            // Streaks
            { id: 'streak-3', condition: () => this.streak >= 3 },
            { id: 'streak-7', condition: () => this.streak >= 7 }
        ];

        let earnedNew = false;

        // 1. Check auto conditions defined here
        checks.forEach(check => {
            if (!this.badges.includes(check.id) && check.condition()) {
                this.badges.push(check.id);
                earnedNew = true;
                this.notifyBadge(check.id);
            }
        });

        // 2. Check Game Specific Flags (Games should store these in localStorage if separate from general progress)
        // For this fix, we will assume games call unlockBadge directly, OR we check related stats if available.
        // We will just save if we modified anything.

        if (earnedNew) {
            this.saveProgress();
            if (window.refreshAchievementsUI) window.refreshAchievementsUI();
        }
    }

    notifyBadge(id) {
        showNotification(`إنجاز مذهل! حصلت على وسام جديد! 🏆`, 'success');
        if (window.audioManager) window.audioManager.playSound('win');
    }

    unlockBadge(badgeId) {
        if (!this.badges.includes(badgeId)) {
            this.badges.push(badgeId);
            this.saveProgress();
            showNotification(`أحسنت! فتحت وساماً خاصاً! 🌟`, 'success');
            if (window.audioManager) window.audioManager.playSound('win');
            if (window.refreshAchievementsUI) window.refreshAchievementsUI();
            return true;
        }
        return false;
    }

    saveProgress() {
        this.storage.setItem('userPoints', this.points);
        this.storage.setItem('lifetimePoints', this.lifetimePoints);
        this.storage.setItem('subjectPoints', this.subjectPoints);
        this.storage.setItem('userLevel', this.level);
        this.storage.setItem('userBadges', this.badges);
        this.storage.setItem('userInventory', this.inventory);
        this.storage.setItem('activeAvatar', this.activeAvatar);
        this.storage.setItem('activeJob', this.activeJob);
        this.storage.setItem('activeTheme', this.activeTheme);
        this.storage.setItem('canClaimDailyReward', this.canClaimDailyReward);
        this.storage.setItem('activeTasks', this.activeTasks);
        this.storage.setItem('lastTaskReset', this.lastTaskReset);
        this.storage.setItem('completedLessons', this.completedLessons);
        this.storage.setItem('dailyPoints', this.dailyPoints);
        this.storage.setItem('lastActiveDate', this.lastActiveDate);
        this.storage.setItem('streak', this.streak);
    }

    restoreTheme() {
        if (!this.activeTheme || this.activeTheme === 'default') return;

        let backColor = '#fff';
        let bgImage = 'none';
        let color = '#333';

        // Match Shop Logic (Simplified duplication for reliability)
        if (this.activeTheme === 'theme_space') {
            bgImage = 'radial-gradient(circle at center, #1A237E, #000051)';
            color = '#fff';
        } else if (this.activeTheme === 'theme_candy') {
            bgImage = 'linear-gradient(135deg, #FCE4EC, #F8BBD0)';
            color = '#333';
        } else if (this.activeTheme === 'theme_nature') {
            backColor = '#E8F5E9';
            color = '#333';
        }

        document.documentElement.style.setProperty('--bg-color', backColor);
        document.body.style.backgroundImage = bgImage;
        document.body.style.color = color;
    }

    spendPoints(amount) {
        if (this.points >= amount) {
            this.points -= amount;
            this.saveProgress();
            this.updateUI();
            return true;
        }
        return false;
    }

    addItemToInventory(itemId) {
        if (!this.inventory.includes(itemId)) {
            this.inventory.push(itemId);
            this.saveProgress();
            return true;
        }
        return false;
    }

    equipAvatar(avatarId) {
        if (this.inventory.includes(avatarId) || avatarId === 'default') {
            this.activeAvatar = avatarId;
            this.saveProgress();
            // Trigger visual update if needed
            return true;
        }
        return false;
    }

    completeLesson(lessonId) {
        if (!this.completedLessons.includes(lessonId)) {
            this.completedLessons.push(lessonId);
            this.addPoints(50); // Reward for finishing a lesson
            this.saveProgress();
            this.updateUI();
            return true;
        }
        return false;
    }

    isLessonCompleted(lessonId) {
        return this.completedLessons.includes(lessonId);
    }

    updateUI() {
        const animateCounter = (id, target) => {
            const el = document.getElementById(id);
            if (!el) return;

            // Prevent overlapping animations
            if (el.dataset.animating === 'true' && parseInt(el.dataset.target) === target) return;

            const start = parseInt(el.dataset.value) || 0;
            if (start === target) {
                // Ensure even if start matches target, the text is correct (handles first load)
                if (el.querySelector('.counter-value')) {
                    el.querySelector('.counter-value').textContent = this.numberToArabic(target);
                } else if (el.tagName === 'SPAN' || el.tagName === 'DIV') {
                    // Fallback if no inner span but has icon img
                    const img = el.querySelector('img');
                    el.innerHTML = '';
                    if (img) el.appendChild(img);
                    const valSpan = document.createElement('span');
                    valSpan.className = 'counter-value';
                    valSpan.textContent = this.numberToArabic(target);
                    el.appendChild(valSpan);
                } else {
                    el.textContent = this.numberToArabic(target);
                }
                el.dataset.value = target;
                return;
            }

            const duration = 1500; // Slightly longer for premium feel
            const startTime = performance.now();

            // Log for debugging
            console.log(`Animating Counter: ${id} from ${start} to ${target}`);

            const step = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 4);

                const current = Math.floor(start + (target - start) * ease);

                // Update specifically the value part
                let valBox = el.querySelector('.counter-value');
                if (!valBox) {
                    // Initialize if missing (e.g. first load)
                    const img = el.querySelector('img');
                    el.innerHTML = '';
                    if (img) el.appendChild(img);
                    valBox = document.createElement('span');
                    valBox.className = 'counter-value';
                    el.appendChild(valBox);
                }

                valBox.textContent = this.numberToArabic(current);
                el.dataset.value = current;

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    valBox.textContent = this.numberToArabic(target);
                    el.dataset.value = target;
                    el.dataset.animating = 'false';
                }
            };
            requestAnimationFrame(step);
        };

        // Header Coins (Standardize all common IDs)
        animateCounter('user-points', this.points);
        animateCounter('points-display', this.points);
        animateCounter('stat-points', this.points);
        animateCounter('shop-points-val', this.points);

        const levelEl = document.getElementById('user-level');
        const levelDisplay = document.getElementById('level-display');
        if (levelEl) levelEl.textContent = this.numberToArabic(this.level);
        if (levelDisplay) levelDisplay.textContent = 'المستوى ' + this.numberToArabic(this.level);

        // Daily Progress
        const progressPercent = Math.min(100, (this.dailyPoints / this.dailyGoal) * 100);
        const fill = document.getElementById('daily-progress-fill');
        if (fill) fill.style.width = `${progressPercent}%`;

        const text = document.getElementById('daily-goal-text');
        if (text) text.textContent = `${this.numberToArabic(this.dailyPoints)} / ${this.numberToArabic(this.dailyGoal)}`;

        // Streak
        const streakEl = document.getElementById('streak-count');
        if (streakEl) streakEl.textContent = this.numberToArabic(this.streak);

        // Subject Mastery Bars (index.html)
        const subjects = ['math', 'science', 'arabic', 'english', 'islamic', 'social', 'art'];
        const masteryGoal = 1500; // Points needed for full mastery in a bar

        subjects.forEach(sub => {
            const bar = document.getElementById(`${sub}-bar-fill`);
            const val = document.getElementById(`${sub}-mastery-val`);
            if (bar && val) {
                const points = this.subjectPoints[sub] || 0;
                const percent = Math.min(100, Math.floor((points / masteryGoal) * 100));
                bar.style.width = `${percent}%`;
                val.textContent = this.numberToArabic(percent) + '٪';
            }
        });

        // Checklist Logic (Dynamic from activeTasks)
        const checklistContainer = document.querySelector('.daily-checklist');
        if (checklistContainer && this.activeTasks) {
            checklistContainer.innerHTML = '';
            this.activeTasks.forEach(task => {
                const card = document.createElement('div');
                card.className = 'check-item-card';
                card.style.cssText = `
                    background: ${task.claimed ? '#e8f5e9' : '#fff8f5'};
                    border: 1px solid ${task.claimed ? '#c8e6c9' : '#ffebe0'};
                    padding: 12px;
                    border-radius: 15px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    transition: 0.3s;
                    opacity: ${task.claimed ? '0.8' : '1'};
                `;

                const percent = Math.floor((task.progress / task.goal) * 100);

                const canSmallClaim = !task.claimed && task.progress >= task.goal;

                card.onclick = () => {
                    if (canSmallClaim) this.claimTask(task.id);
                };
                if (canSmallClaim) card.style.cursor = 'pointer';

                card.innerHTML = `
                    <i class="fas ${task.claimed ? 'fa-check-circle' : (task.icon || 'fa-tasks')}" 
                       style="color: ${task.claimed ? '#2e7d32' : (canSmallClaim ? '#4caf50' : '#ff7043')}; font-size: 1.2rem;"></i>
                    <div style="flex: 1;">
                        <span style="font-size: 0.85rem; font-weight: 700; display: block; line-height: 1.2;">${task.title}</span>
                        ${canSmallClaim
                        ? `<span style="color: #2e7d32; font-size: 0.75rem; font-weight: 900;">اضغط هنا للاستلام! ✨</span>`
                        : `<div style="height: 4px; background: #eee; border-radius: 2px; margin-top: 5px; overflow: hidden;">
                                <div style="width: ${percent}%; height: 100%; background: var(--primary);"></div>
                               </div>`
                    }
                    </div>
                `;
                checklistContainer.appendChild(card);
            });
        }

        // Recent Activity (Dashboard)
        this.updateRecentActivityUI();
    }

    updateRecentActivityUI() {
        const lessonsList = document.getElementById('recent-lessons-list');
        const badgesList = document.getElementById('recent-badges-list');

        if (lessonsList) {
            if (this.completedLessons.length > 0) {
                lessonsList.innerHTML = '';
                // Get last 3 lessons
                this.completedLessons.slice(-3).reverse().forEach(lessonId => {
                    const div = document.createElement('div');
                    div.style.cssText = 'background: white; padding: 12px; border-radius: 12px; display: flex; align-items: center; gap: 10px; border: 1px solid #eee; box-shadow: 0 4px 10px rgba(0,0,0,0.02);';
                    div.innerHTML = `
                        <div style="width: 35px; height: 35px; background: #e3f2fd; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #1976d2;">
                            <i class="fas fa-check"></i>
                        </div>
                        <div>
                            <div style="font-weight: 700; font-size: 0.9rem;">${lessonId.includes('_') ? lessonId.split('_').slice(1).join(' ') : lessonId}</div>
                            <div style="font-size: 0.75rem; color: #888;">مكتمل بنجاح ✨</div>
                        </div>
                    `;
                    lessonsList.appendChild(div);
                });
            }
        }

        if (badgesList) {
            if (this.badges && this.badges.length > 0) {
                badgesList.innerHTML = '';
                // Get last 4 badges
                this.badges.slice(-4).reverse().forEach(badge => {
                    const img = document.createElement('img');
                    img.src = 'assets/img/seal_badge.png'; // Fallback if no specific img
                    img.title = badge;
                    img.style.cssText = 'width: 50px; height: 50px; border-radius: 50%; border: 2px solid var(--accent); background: white; padding: 5px;';
                    badgesList.appendChild(img);
                });
            }
        }
    }

    numberToArabic(number) {
        return number.toLocaleString('ar-EG');
    }

    init() {
        this.restoreTheme();
        this.checkQuestReset(); // Initialize Quests
        this.updateUI();
        this.checkAchievements();
        // Check for daily reward on init
        setTimeout(() => this.checkAndShowDailyReward(), 1000);
    }
}
