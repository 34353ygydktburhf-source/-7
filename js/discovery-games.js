/**
 * Discovery Games
 * Contains: Animal Discovery, etc.
 */

// Animal Discovery Game (Sound & Shadow)
window.startAnimalDiscovery = function (container) {
    let currentLevel = 1;
    let score = 0;

    const habitats = {
        farm: {
            name: 'المزرعة', icon: '🚜', animals: [
                { id: 'cow', name: 'بقرة', icon: '🐮' }, { id: 'sheep', name: 'خروف', icon: '🐑' },
                { id: 'duck', name: 'بطة', icon: '🦆' }, { id: 'rooster', name: 'ديك', icon: '🐓' },
                { id: 'horse', name: 'حصان', icon: '🐴' }, { id: 'chicken', name: 'دجاجة', icon: '🐔' }
            ]
        },
        jungle: {
            name: 'الغابة', icon: '🌴', animals: [
                { id: 'lion', name: 'أسد', icon: '🦁' }, { id: 'tiger', name: 'نمر', icon: '🐯' },
                { id: 'elephant', name: 'فيل', icon: '🐘' }, { id: 'monkey', name: 'قرد', icon: '🐵' },
                { id: 'giraffe', name: 'زرافة', icon: '🦒' }, { id: 'zebra', name: 'حمار وحشي', icon: '🦓' }
            ]
        },
        ocean: {
            name: 'البحر', icon: '🌊', animals: [
                { id: 'whale', name: 'حوت', icon: '🐋' }, { id: 'shark', name: 'قرش', icon: '🦈' },
                { id: 'dolphin', name: 'دولفين', icon: '🐬' }, { id: 'octopus', name: 'أخطبوط', icon: '🐙' },
                { id: 'fish', name: 'سمكة', icon: '🐟' }, { id: 'crab', name: 'سلطعون', icon: '🦀' }
            ]
        },
        desert: {
            name: 'الصحراء', icon: '🌵', animals: [
                { id: 'camel', name: 'جمل', icon: '🐪' }, { id: 'snake', name: 'ثعبان', icon: '🐍' },
                { id: 'lizard', name: 'سحلية', icon: '🦎' }, { id: 'scorpion', name: 'عقرب', icon: '🦂' }
            ]
        },
        arctic: {
            name: 'القطب المتجمد', icon: '❄️', animals: [
                { id: 'penguin', name: 'بطريق', icon: '🐧' }, { id: 'polar_bear', name: 'دب قطبي', icon: '🐻‍❄️' },
                { id: 'seal', name: 'فقمة', icon: '🦭' }, { id: 'walrus', name: 'فيل البحر', icon: '🦣' }
            ]
        }
    };

    function initLevel(lvl) {
        currentLevel = lvl;
        let habitat;
        if (lvl <= 10) habitat = habitats.farm;
        else if (lvl <= 20) habitat = habitats.jungle;
        else if (lvl <= 30) habitat = habitats.ocean;
        else if (lvl <= 40) habitat = habitats.desert;
        else habitat = habitats[Object.keys(habitats)[Math.floor(Math.random() * 4)]];

        const target = habitat.animals[Math.floor(Math.random() * habitat.animals.length)];
        let options = [target];
        const allPool = Object.values(habitats).flatMap(h => h.animals);

        while (options.length < 3) {
            let r = allPool[Math.floor(Math.random() * allPool.length)];
            if (r.id !== target.id && !options.includes(r)) options.push(r);
        }

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>مستكشف الحيوانات: ${habitat.name} ${habitat.icon}</h3>
                <div class="game-stats">المستوى ${window.progressSystem.numberToArabic(lvl)}</div>
            </div>
            <div class="game-area" style="text-align: center; padding: 2rem;">
                <div id="mystery-animal" style="
                    font-size: 8rem; margin-bottom: 2rem; filter: brightness(0); background: #eee;
                    width: 200px; height: 200px; border-radius: 50%; display: inline-flex;
                    align-items: center; justify-content: center; transition: 0.5s;
                ">${target.icon}</div>
                <p style="font-size: 1.5rem; margin-bottom: 2rem;">من صاحب هذا الظل؟</p>
                <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                    ${window.shuffleArray(options).map(opt => `
                        <button class="btn box-lift" onclick="checkAnimal('${opt.id}', '${target.id}', '${target.name}')" 
                                style="font-size: 1.3rem; padding: 1rem 2rem; background: white; min-width: 150px;">
                            ${opt.name}
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
        `;
    }

    window.checkAnimal = (sel, cor, name) => {
        const mystery = document.getElementById('mystery-animal');
        if (sel === cor) {
            mystery.style.filter = 'brightness(1)';
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification(`أحسنت! هذا هو ${name} ✨`, 'success');
            if (window.progressSystem) window.progressSystem.addPoints(15, 'science');

            if (currentLevel < 45) {
                setTimeout(() => initLevel(currentLevel + 1), 1500);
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
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1>خبير حيوات العالم! 🦁🌊🏆</h1>
                <p>أتممت ٤٥ مستوى في استكشاف الحيوانات</p>
                <div style="font-size: 6rem; margin: 2rem;">🐾</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">خروج</button>
            </div>
        `;
    }

    initLevel(1);
};

