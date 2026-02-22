window.startMathMarketGame = function (container) {
  let cartTotal = 0;
  let targetTotal = 0;
  let products = [];
  let currentLevel = 1;

  container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>سوق الأرقام - المستوى <span id="math-lvl">١</span></h3>
            <div class="game-stats">
                <span class="target">المطلوب: <span id="target-price" style="color: var(--math-color); font-weight: 800;">٠</span> ريال</span>
                <span class="score">في سلتك: <span id="cart-total">٠</span> ريال</span>
            </div>
        </div>
        
        <div class="game-area" style="background: #FFF3E0; border-radius: 20px; padding: 2rem;">
            <div class="shelves" id="shelves" style="display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; margin-bottom: 2rem;">
                <!-- Products -->
            </div>
            
            <div class="cart-area" style="border-top: 3px dashed #FF9800; padding-top: 2rem; text-align: center;">
                <p id="math-hint" style="margin-bottom: 1.5rem; font-weight: 600;">اجمع الأشياء لتصل للمبلغ المطلوب!</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button id="pay-btn" class="btn btn-primary box-lift" style="background: #27ae60; padding: 1rem 3rem;">دفع الحساب 💰</button>
                    <button id="empty-cart" class="btn btn-secondary box-lift" style="background: #e74c3c;">إفراغ السلة 🗑️</button>
                </div>
            </div>
        </div>
    </div>
    `;

  initLevel(1);

  document.getElementById('pay-btn').onclick = checkResult;
  document.getElementById('empty-cart').onclick = () => {
    cartTotal = 0;
    updateDisplay();
    if (window.audioManager) window.audioManager.playSound('click');
  };

  function initLevel(level) {
    currentLevel = level;
    document.getElementById('math-lvl').textContent = window.progressSystem.numberToArabic(level);
    cartTotal = 0;
    updateDisplay();

    // Level Config
    const config = {
      1: { min: 5, max: 15, items: [{ name: 'تفاحة', price: 2, icon: '🍎' }, { name: 'ماء', price: 1, icon: '💧' }, { name: 'خبز', price: 3, icon: '🥖' }, { name: 'حليب', price: 5, icon: '🥛' }] },
      2: { min: 15, max: 30, items: [{ name: 'جبن', price: 7, icon: '🧀' }, { name: 'بيض', price: 6, icon: '🥚' }, { name: 'عسل', price: 10, icon: '🍯' }, { name: 'عصير', price: 4, icon: '🧃' }] },
      3: { min: 30, max: 60, items: [{ name: 'لحم', price: 20, icon: '🥩' }, { name: 'أرز', price: 15, icon: '🍚' }, { name: 'زيت', price: 12, icon: '🍾' }, { name: 'ديك رومي', price: 25, icon: '🦃' }] },
      4: { min: 50, max: 80, items: [{ name: 'كعكة', price: 35, icon: '🍰' }, { name: 'ايسكريم', price: 15, icon: '🍦' }, { name: 'شوكولاتة', price: 10, icon: '🍫' }, { name: 'بسكويت', price: 8, icon: '🍪' }] },
      5: { min: 80, max: 120, items: [{ name: 'لعبة دب', price: 45, icon: '🧸' }, { name: 'كرة', price: 30, icon: '⚽' }, { name: 'سيارة', price: 55, icon: '🚗' }, { name: 'قطار', price: 60, icon: '🚂' }] },
      6: { min: 120, max: 180, items: [{ name: 'حقيبة', price: 75, icon: '🎒' }, { name: 'كتاب', price: 40, icon: '📚' }, { name: 'ألوان', price: 25, icon: '🎨' }, { name: 'مقلمة', price: 35, icon: '✏️' }] },
      7: { min: 180, max: 250, items: [{ name: 'دراجة', price: 150, icon: '🚲' }, { name: 'خوذة', price: 65, icon: '🪖' }, { name: 'حذاء', price: 85, icon: '👟' }, { name: 'ساعة', price: 95, icon: '⌚' }] },
      8: { min: 250, max: 400, items: [{ name: 'شاشة', price: 200, icon: '🖥️' }, { name: 'لوحة مفاتيح', price: 80, icon: '⌨️' }, { name: 'فأرة', price: 45, icon: '🖱️' }, { name: 'سماعات', price: 120, icon: '🎧' }] },
      9: { min: 400, max: 600, items: [{ name: 'آلة تصوير', price: 350, icon: '📷' }, { name: 'هاتف', price: 450, icon: '📱' }, { name: 'طابعة', price: 250, icon: '🖨️' }, { name: 'لوحي', price: 400, icon: '📟' }] },
      10: { min: 600, max: 900, items: [{ name: 'نظارة', price: 180, icon: '👓' }, { name: 'قبعة', price: 90, icon: '🧢' }, { name: 'قميص', price: 120, icon: '👕' }, { name: 'سترة', price: 350, icon: '🧥' }] },
      11: { min: 900, max: 1200, items: [{ name: 'سرير', price: 750, icon: '🛏️' }, { name: 'خزانة', price: 850, icon: '🚪' }, { name: 'مكتب', price: 600, icon: '🪑' }, { name: 'مصباح', price: 150, icon: '💡' }] },
      12: { min: 1200, max: 1500, items: [{ name: 'أريكة', price: 950, icon: '🛋️' }, { name: 'طاولة', price: 500, icon: '🖼️' }, { name: 'سجادة', price: 450, icon: '🧹' }, { name: 'تلفاز', price: 1100, icon: '📺' }] },
      13: { min: 1500, max: 2000, items: [{ name: 'ثلاجة', price: 1300, icon: '🧊' }, { name: 'غسالة', price: 1200, icon: '🧺' }, { name: 'فرن', price: 900, icon: '🍳' }, { name: 'مكيف', price: 1400, icon: '❄️' }] }
    };

    // Procedurally generate levels 14 to 45
    const baseItems = [
      { name: 'جهاز ألعاب', price: 1600, icon: '🎮' }, { name: 'تلسكوب', price: 2200, icon: '🔭' },
      { name: 'روبوت', price: 3000, icon: '🤖' }, { name: 'حاسوب', price: 4500, icon: '💻' },
      { name: 'طائرة درون', price: 1200, icon: '🚁' }, { name: 'بيانو', price: 5000, icon: '🎹' },
      { name: 'جيتار', price: 800, icon: '🎸' }, { name: 'سكوتر', price: 950, icon: '🛴' },
      { name: 'مركب', price: 15000, icon: '⛵' }, { name: 'سيارة كهربائية', price: 25000, icon: '🚙' }
    ];

    for (let i = 14; i <= 45; i++) {
      const multiplier = i * 150;
      config[i] = {
        min: multiplier,
        max: multiplier + 1000,
        items: []
      };
      // Pick 4 random expensive items
      for (let j = 0; j < 4; j++) {
        const item = baseItems[Math.floor(Math.random() * baseItems.length)];
        const price = item.price + Math.floor(Math.random() * 500);
        config[i].items.push({ ...item, price });
      }
    }

    const lvlData = config[level] || config[13];
    products = lvlData.items;
    targetTotal = Math.floor(Math.random() * (lvlData.max - lvlData.min + 1)) + lvlData.min;
    document.getElementById('target-price').textContent = window.progressSystem.numberToArabic(targetTotal);

    renderShelves();
  }

  function renderShelves() {
    const shelves = document.getElementById('shelves');
    if (!shelves) return;
    shelves.innerHTML = '';
    products.forEach(prod => {
      const item = document.createElement('div');
      item.className = 'product-card box-lift';
      item.style.cssText = `
                  background: white; padding: 1.5rem; border-radius: 15px; cursor: pointer;
                  box-shadow: 0 4px 10px rgba(0,0,0,0.05); text-align: center; width: 120px;
              `;
      item.innerHTML = `
                  <div style="font-size: 3rem; margin-bottom: 0.5rem;">${prod.icon}</div>
                  <div style="font-weight: 700;">${prod.name}</div>
                  <div style="color: #e67e22; font-weight: 800;">${window.progressSystem.numberToArabic(prod.price)} ريال</div>
              `;
      item.onclick = () => {
        cartTotal += prod.price;
        updateDisplay();
        if (window.audioManager) window.audioManager.playSound('click');
      };
      shelves.appendChild(item);
    });
  }

  function updateDisplay() {
    const el = document.getElementById('cart-total');
    if (!el) return;
    el.textContent = window.progressSystem.numberToArabic(cartTotal);
    el.style.color = cartTotal > targetTotal ? '#e74c3c' : (cartTotal === targetTotal ? '#27ae60' : 'inherit');
  }

  function checkResult() {
    if (cartTotal === targetTotal) {
      if (window.audioManager) window.audioManager.playSound('win');
      if (window.progressSystem) {
        window.progressSystem.addPoints(25 * currentLevel, 'math');
        if (currentLevel === 1) window.progressSystem.unlockBadge('math-1');
        if (currentLevel === 5) window.progressSystem.unlockBadge('math-5');
        if (currentLevel === 13) window.progressSystem.unlockBadge('math-master');
      }

      if (currentLevel < 45) {
        showNotification('أحسنت! إلى المستوى التالي', 'success');
        window.gameManager.setGameTimeout(() => initLevel(currentLevel + 1), 1000);
      } else {
        triggerConfetti();
        alert('بطل الحساب! لقد أكملت جميع مستويات السوق 🛒✨');
        if (window.gameManager) window.gameManager.exitGame();
      }
    } else {
      if (window.audioManager) window.audioManager.playSound('wrong');
      const msg = cartTotal > targetTotal ? 'المبلغ أكبر من المطلوب! حاول مرة أخرى.' : 'المبلغ ناقص! أضف المزيد.';
      showNotification(msg, 'error');
    }
  }

  function triggerConfetti() {
    for (let i = 0; i < 30; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = ['#FFD700', '#FF7043', '#4CAF50'][Math.floor(Math.random() * 3)];
      document.body.appendChild(c);
      window.gameManager.setGameTimeout(() => c.remove(), 4000);
    }
  }
}

// ---------------- NEW GAME: MATH MAZE ----------------
window.startMathMaze = function (container) {
  let currentLevel = 1;
  let score = 0;

  container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>متاهة الأرقام - المستوى <span id="maze-lvl">١</span></h3>
            <div class="game-stats">
                <span>النقاط: <span id="maze-score">٠</span></span>
            </div>
        </div>
        <div class="game-area" id="maze-area" style="position: relative; height: 400px; background: #2c3e50; border-radius: 20px; color: white;">
            <!-- Generated Grid -->
        </div>
        <div style="text-align: center; margin-top: 1rem;">
            <p>حل المسألة لتفتح الباب وتصل للنهاية! 🚪</p>
        </div>
    </div>
    `;

  loadLevel(1);

  function loadLevel(level) {
    currentLevel = level;
    document.getElementById('maze-lvl').textContent = window.progressSystem.numberToArabic(level);
    const area = document.getElementById('maze-area');
    area.innerHTML = '';

    const problem = generateProblem(level);

    area.style.display = 'flex';
    area.style.alignItems = 'center';
    area.style.justifyContent = 'center';

    area.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
                <div style="font-size: 3rem; font-weight: 800; margin-bottom: 2rem; background: rgba(0,0,0,0.3); padding: 1rem 3rem; border-radius: 20px;">
                    ${problem.q} = ?
                </div>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;">
                    ${problem.options.map(opt => `
                        <button class="btn btn-primary maze-opt" style="font-size: 1.5rem; width: 100px;" data-val="${opt}">${window.progressSystem.numberToArabic(opt)}</button>
                    `).join('')}
                </div>
            </div>
        `;

    area.querySelectorAll('.maze-opt').forEach(btn => {
      btn.onclick = () => {
        const val = parseInt(btn.dataset.val);
        if (val === problem.a) {
          if (window.audioManager) window.audioManager.playSound('correct');
          score += 10;
          document.getElementById('maze-score').textContent = window.progressSystem.numberToArabic(score);
          if (window.progressSystem) window.progressSystem.addPoints(10, 'math');

          if (level < 45) {
            showNotification('صحيح! الباب انفتح 🔓', 'success');
            window.gameManager.setGameTimeout(() => loadLevel(level + 1), 800);
          } else {
            finishGame();
          }
        } else {
          if (window.audioManager) window.audioManager.playSound('wrong');
          btn.style.background = '#e74c3c';
          btn.disabled = true;
        }
      };
    });
  }

  function generateProblem(level) {
    let a, b, op, res;
    a = Math.floor(Math.random() * (10 + level)) + 1;
    b = Math.floor(Math.random() * (10 + level)) + 1;

    if (level % 2 === 0) { op = '+'; res = a + b; }
    else { if (a < b) [a, b] = [b, a]; op = '-'; res = a - b; }

    let options = [res];
    while (options.length < 3) {
      let fake = res + (Math.floor(Math.random() * 10) - 5);
      if (fake !== res && fake >= 0 && !options.includes(fake)) options.push(fake);
    }
    return { q: `${window.progressSystem.numberToArabic(a)} ${op} ${window.progressSystem.numberToArabic(b)}`, a: res, options: window.shuffleArray(options) };
  }

  function finishGame() {
    alert('أنت عبقري المتاهة! 🌟');
    if (window.gameManager) window.gameManager.exitGame();
  }
}

// ---------------- NEW GAME: SHAPE HUNTER ----------------
window.startShapeHunter = function (container) {
  let level = 1;
  const shapes = ['🔴', '🟦', '🔺', '⭐', '🔷', '🟣', '🟧'];
  const names = ['دائرة حمراء', 'مربع أزرق', 'مثلث أحمر', 'نجمة', 'معين', 'دائرة بنفسجية', 'مربع برتقالي'];

  container.innerHTML = `
         <div class="game-ui">
        <div class="game-header">
            <h3>صائد الأشكال - المستوى <span id="hunt-lvl">١</span></h3>
        </div>
        <div style="text-align: center; margin-bottom: 1rem; font-size: 1.5rem;">
            أبحث عن: <span id="target-shape" style="font-weight: bold; color: var(--accent);">...</span> (<span id="hunt-count">0</span>)
        </div>
        <div class="game-area" id="hunt-area" style="position: relative; height: 500px; background: #fff; border-radius: 20px; overflow: hidden; border: 4px dashed #ccc;">
            <!-- Shapes -->
        </div>
    </div>
    `;

  loadLevel(1);

  function loadLevel(l) {
    level = l;
    document.getElementById('hunt-lvl').textContent = window.progressSystem.numberToArabic(level);
    const area = document.getElementById('hunt-area');
    area.innerHTML = '';

    const targetIdx = Math.floor(Math.random() * 3);
    const targetChar = shapes[targetIdx];
    const targetName = names[targetIdx];
    const required = 3 + Math.floor(level / 3);
    let found = 0;

    document.getElementById('target-shape').textContent = `${targetName} ${targetChar}`;
    document.getElementById('hunt-count').textContent = window.progressSystem.numberToArabic(required);

    for (let i = 0; i < required; i++) createShape(targetChar, true);
    for (let i = 0; i < (5 + level * 2); i++) {
      let char = shapes[Math.floor(Math.random() * shapes.length)];
      if (char === targetChar) char = shapes[(targetIdx + 1) % shapes.length];
      createShape(char, false);
    }

    function createShape(char, isTarget) {
      const el = document.createElement('div');
      el.textContent = char;
      el.style.fontSize = (30 + Math.random() * 30) + 'px';
      el.style.position = 'absolute';
      el.style.left = Math.random() * 90 + '%';
      el.style.top = Math.random() * 90 + '%';
      el.style.cursor = 'pointer';
      el.className = 'box-lift';
      el.onclick = () => {
        if (isTarget) {
          found++;
          el.style.opacity = '0';
          window.gameManager.setGameTimeout(() => el.remove(), 300);
          document.getElementById('hunt-count').textContent = window.progressSystem.numberToArabic(required - found);
          if (found >= required) {
            window.progressSystem.addPoints(15, 'math');
            if (level < 45) { showNotification('أحسنت!', 'success'); loadLevel(level + 1); }
            else { alert('بطل!'); window.gameManager.exitGame(); }
          }
        } else {
          showNotification('ليس هذا الشكل!', 'error');
        }
      };
      area.appendChild(el);
    }
  }
}


// ---------------- NEW GAME: NUMBER SORT ----------------
window.startNumberSort = function (container) {
  let level = 1;
  let score = 0;

  container.innerHTML = `
    <div class="game-ui" style="background: #f0f4f8; border-radius: 20px;">
        <div class="game-header">
            <h3>تنسيق الأرقام - Number Sort <span id="sort-lvl">١</span></h3>
            <div class="game-stats">Score: <span id="sort-score">0</span></div>
        </div>
        <div class="game-area" style="padding: 2rem;">
            <div style="display: flex; justify-content: space-around; margin-bottom: 3rem;">
                <div id="bucket-even" class="box-lift" style="width: 150px; height: 180px; background: #4CAF50; border-radius: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white;">
                    <span style="font-size: 3rem;">📦</span>
                    <span style="font-weight: 800; font-size: 1.5rem;">زوجي</span>
                </div>
                <div id="bucket-odd" class="box-lift" style="width: 150px; height: 180px; background: #FF9800; border-radius: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white;">
                    <span style="font-size: 3rem;">📦</span>
                    <span style="font-weight: 800; font-size: 1.5rem;">فردي</span>
                </div>
            </div>
            
            <div id="number-spawn" style="text-align: center; min-height: 100px;">
                <!-- Current Number -->
            </div>
            
            <p style="text-align: center; margin-top: 2rem; font-weight: 600;">صنف الرقم في الصندوق الصحيح! 🔢</p>
        </div>
    </div>
    `;

  loadLevel(1);

  function loadLevel(l) {
    level = l;
    document.getElementById('sort-lvl').textContent = window.progressSystem.numberToArabic(level);
    const spawn = document.getElementById('number-spawn');
    spawn.innerHTML = '';

    const num = Math.floor(Math.random() * (10 + level * 2)) + 1;
    const card = document.createElement('div');
    card.className = 'academy-card box-lift star-reward';
    card.style.cssText = 'font-size: 4rem; width: 120px; height: 120px; display: flex; align-items: center; justify-content: center; margin: 0 auto; background: white; border: 3px solid #3498db; cursor: pointer;';
    card.textContent = window.progressSystem.numberToArabic(num);
    spawn.appendChild(card);

    // Buttons for sorting instead of complex drag for now
    const evenBtn = document.getElementById('bucket-even');
    const oddBtn = document.getElementById('bucket-odd');

    evenBtn.onclick = () => check(num, 'even');
    oddBtn.onclick = () => check(num, 'odd');

    function check(n, type) {
      const isEven = n % 2 === 0;
      const correct = (type === 'even' && isEven) || (type === 'odd' && !isEven);

      if (correct) {
        if (window.audioManager) window.audioManager.playSound('correct');
        score += 10;
        document.getElementById('sort-score').textContent = score;
        showNotification('صحيح! 🌟', 'success');
        if (window.progressSystem) window.progressSystem.addPoints(10, 'math');

        card.style.transform = `translate(${type === 'even' ? '-200px' : '200px'}, -300px) scale(0)`;
        window.gameManager.setGameTimeout(() => {
          if (level < 45) loadLevel(level + 1);
          else {
            alert('بطل التصنيف الذكي! 🏆');
            window.gameManager.exitGame();
          }
        }, 800);
      } else {
        if (window.audioManager) window.audioManager.playSound('wrong');
        showNotification('حاول مرة أخرى!', 'error');
        card.classList.add('error-shake');
        window.gameManager.setGameTimeout(() => card.classList.remove('error-shake'), 400);
      }
    }
  }
}

// ---------------- NEW GAME: MATH ROCKET ----------------
window.startMathRocket = function (container) {
  let score = 0;
  let level = 1;
  let rocketSpeed = 2; // seconds

  container.innerHTML = `
    <div class="game-ui" style="background: linear-gradient(#000046, #1CB5E0); overflow: hidden; position: relative;">
        <div class="game-header" style="z-index: 10; position: relative;">
            <h3>صاروخ الحساب 🚀 <span id="rock-lvl">١</span></h3>
            <div class="game-stats" style="color: white;">النقاط: <span id="rock-score">٠</span></div>
        </div>
        
        <div class="game-area" style="height: 500px; position: relative; overflow: hidden;">
            <div id="rocket" style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); font-size: 4rem; transition: left 0.3s; z-index: 5;">🚀</div>
            <div id="asteroid-container"></div>
            
            <div id="controls" style="position: absolute; bottom: 20px; width: 100%; text-align: center; z-index: 10;">
                <button id="left-btn" class="btn box-lift" style="font-size: 2rem; margin: 0 20px;">⬅️</button>
                <div id="problem-display" style="display: inline-block; background: white; padding: 10px 20px; border-radius: 10px; font-weight: bold; font-size: 1.5rem; min-width: 100px;">
                    ? + ?
                </div>
                <button id="right-btn" class="btn box-lift" style="font-size: 2rem; margin: 0 20px;">➡️</button>
            </div>
        </div>
    </div>
  `;

  const rocket = document.getElementById('rocket');
  const problemDisplay = document.getElementById('problem-display');
  let currentProblem = {};
  let asteroidInterval;

  // Key controls
  window.onkeydown = (e) => {
    if (e.key === 'ArrowLeft') moveRocket('left');
    if (e.key === 'ArrowRight') moveRocket('right');
  };

  document.getElementById('left-btn').onclick = () => moveRocket('left');
  document.getElementById('right-btn').onclick = () => moveRocket('right');

  let lane = 1; // 0, 1, 2
  updateRocketPos();

  startGameLoop();

  function moveRocket(dir) {
    if (dir === 'left' && lane > 0) lane--;
    if (dir === 'right' && lane < 2) lane++;
    updateRocketPos();
  }

  function updateRocketPos() {
    const positions = ['20%', '50%', '80%'];
    rocket.style.left = positions[lane]; // Use specific percentages for alignment
  }

  function startGameLoop() {
    spawnWave();
  }

  function spawnWave() {
    // Create a problem
    const a = Math.floor(Math.random() * (5 + level)) + 1;
    const b = Math.floor(Math.random() * (5 + level)) + 1;
    const res = a + b;
    currentProblem = { a, b, res };
    problemDisplay.textContent = `${window.progressSystem.numberToArabic(a)} + ${window.progressSystem.numberToArabic(b)}`;

    // Spawn 3 asteroids, one with correct answer
    const answers = [res];
    while (answers.length < 3) {
      let fake = res + (Math.floor(Math.random() * 6) - 3);
      if (fake !== res && fake >= 0 && !answers.includes(fake)) answers.push(fake);
    }
    window.shuffleArray(answers);

    const container = document.getElementById('asteroid-container');
    container.innerHTML = '';

    answers.forEach((ans, idx) => {
      const ast = document.createElement('div');
      ast.textContent = window.progressSystem.numberToArabic(ans);
      ast.style.cssText = `
            position: absolute; top: -50px; left: ${[20, 50, 80][idx]}%; transform: translateX(-50%);
            width: 80px; height: 80px; background: #7f8c8d; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            font-size: 2rem; font-weight: bold; color: white;
            box-shadow: inset -10px -10px 20px rgba(0,0,0,0.5);
            transition: top ${rocketSpeed}s linear;
          `;
      container.appendChild(ast);

      // Animate down
      window.gameManager.setGameTimeout(() => {
        ast.style.top = '100%';
      }, 100);

      // Hit detection logic (simplified for this turn-based feel)
      window.gameManager.setGameTimeout(() => {
        if (idx === lane) {
          // Collision or Pass?
          // We check at the end of animation if player is in this lane
          if (ans === res) {
            if (window.audioManager) window.audioManager.playSound('correct');
            score += 10;
            document.getElementById('rock-score').textContent = window.progressSystem.numberToArabic(score);
            if (window.progressSystem) window.progressSystem.addPoints(10, 'math');

            ast.style.background = '#2ecc71';
            ast.style.transform += ' scale(1.5)';
            ast.style.opacity = '0';

            if (score % 50 === 0) {
              level++;
              rocketSpeed = Math.max(1, rocketSpeed - 0.2);
              document.getElementById('rock-lvl').textContent = window.progressSystem.numberToArabic(level);
              showNotification('زيادة السرعة! 🚀🔥', 'warning');
            }
          } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            ast.style.background = '#e74c3c';
            showNotification('إجابة خاطئة! 💥', 'error');
          }
        }
      }, rocketSpeed * 1000 - 200);
    });

    // Next wave
    window.gameManager.setGameTimeout(() => {
      if (level < 45) spawnWave();
      else {
        alert('وصلت للقمر! 🌕');
        window.gameManager.exitGame();
      }
    }, rocketSpeed * 1000);
  }
}

// ---------------- NEW GAME: BOT CODER ----------------
window.startBotCoder = function (container) {
  let level = 1;
  let grid = [];
  let robotPos = { x: 0, y: 0 };
  let targetPos = { x: 0, y: 0 };
  let commands = [];
  const gridSize = 5;

  container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>المبرمج الصغير 🤖 <span id="code-lvl">١</span></h3>
        </div>
        <div class="game-area" style="display: flex; gap: 2rem; justify-content: center; align-items: flex-start;">
            <div id="grid-area" style="display: grid; grid-template-columns: repeat(${gridSize}, 60px); grid-template-rows: repeat(${gridSize}, 60px); gap: 5px; background: #34495e; padding: 10px; border-radius: 10px;">
                <!-- Grid Cells -->
            </div>
            <div id="control-panel" style="background: #ecf0f1; padding: 1rem; border-radius: 15px; min-width: 200px;">
                <div id="command-list" style="min-height: 200px; background: white; margin-bottom: 1rem; border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 5px;">
                    <!-- Commands -->
                </div>
                <div class="controls" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px;">
                    <button class="btn box-lift" onclick="addCmd('up')">⬆️ فوق</button>
                    <button class="btn box-lift" onclick="addCmd('down')">⬇️ تحت</button>
                    <button class="btn box-lift" onclick="addCmd('right')">➡️ يمين</button>
                    <button class="btn box-lift" onclick="addCmd('left')">⬅️ يسار</button>
                </div>
                <div style="margin-top: 1rem; display: flex; gap: 5px;">
                     <button class="btn btn-primary box-lift" onclick="runCode()" style="flex: 1; background: #2ecc71;">تشغيل ▶️</button>
                     <button class="btn btn-secondary box-lift" onclick="clearCode()" style="background: #e74c3c;">مسح 🗑️</button>
                </div>
            </div>
        </div>
    </div>
    `;

  loadLevel(1);

  window.addCmd = (dir) => {
    if (commands.length >= 10) {
      showNotification('لا يمكن إضافة المزيد من الأوامر', 'warning');
      return;
    }
    commands.push(dir);
    renderCommands();
  };

  window.clearCode = () => {
    commands = [];
    renderCommands();
    // Reset robot visual only (logic reset happens on run)
    renderGrid();
  };

  window.runCode = async () => {
    if (commands.length === 0) return;

    // Execute commands visually one by one
    let currentX = robotPos.x;
    let currentY = robotPos.y;

    for (let cmd of commands) {
      await new Promise(r => setTimeout(r, 500));

      if (cmd === 'up' && currentY > 0) currentY--;
      else if (cmd === 'down' && currentY < gridSize - 1) currentY++;
      else if (cmd === 'right' && currentX < gridSize - 1) currentX++;
      else if (cmd === 'left' && currentX > 0) currentX--;

      // Update visual
      updateRobotVisual(currentX, currentY);

      // Check Obstacles (if any in future levels)
      // For now just walls handled by bounds check
    }

    // Check Win
    if (currentX === targetPos.x && currentY === targetPos.y) {
      setTimeout(() => {
        if (window.audioManager) window.audioManager.playSound('win');
        showNotification('تحقق الهدف! ⚡', 'success');
        if (window.progressSystem) window.progressSystem.addPoints(20, 'math');
        if (level < 45) loadLevel(level + 1);
        else {
          alert('أنت مبرمج محترف! 💻');
          window.gameManager.exitGame();
        }
      }, 500);
    } else {
      setTimeout(() => {
        if (window.audioManager) window.audioManager.playSound('wrong');
        showNotification('لم تصل للهدف.. حاول مجدداً', 'error');
        renderGrid(); // Reset
      }, 500);
    }
  };

  function renderCommands() {
    const list = document.getElementById('command-list');
    list.innerHTML = commands.map((c, i) => `
            <div style="background: #bdc3c7; padding: 5px; border-radius: 5px; font-size: 0.9rem;">
                ${i + 1}. ${c === 'up' ? '⬆️ فوق' : c === 'down' ? '⬇️ تحت' : c === 'right' ? '➡️ يمين' : '⬅️ يسار'}
            </div>
        `).join('');
  }

  function renderGrid() {
    const el = document.getElementById('grid-area');
    el.innerHTML = '';
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        const cell = document.createElement('div');
        cell.style.cssText = `background: #2c3e50; border: 1px solid #7f8c8d; border-radius: 5px; display: flex; align-items: center; justify-content: center; font-size: 2rem;`;

        if (x === robotPos.x && y === robotPos.y) cell.textContent = '🤖';
        else if (x === targetPos.x && y === targetPos.y) cell.textContent = '🔋';

        cell.id = `cell-${x}-${y}`;
        el.appendChild(cell);
      }
    }
  }

  function updateRobotVisual(x, y) {
    // Clear old robot
    document.querySelectorAll('#grid-area div').forEach(d => {
      if (d.textContent === '🤖') d.textContent = '';
      // keep target
      const [cx, cy] = d.id.replace('cell-', '').split('-').map(Number);
      if (cx === targetPos.x && cy === targetPos.y) d.textContent = '🔋';
    });

    const cell = document.getElementById(`cell-${x}-${y}`);
    if (cell) {
      if (x === targetPos.x && y === targetPos.y) cell.textContent = '🤖⚡'; // Arrived
      else cell.textContent = '🤖';
    }
  }

  function loadLevel(l) {
    level = l;
    document.getElementById('code-lvl').textContent = window.progressSystem.numberToArabic(level);
    commands = [];
    renderCommands();

    // Simple Random Level Gen
    robotPos = { x: 0, y: 0 };
    // Ensure target is reachable and not on robot
    do {
      targetPos = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
      };
    } while (targetPos.x === 0 && targetPos.y === 0);

    renderGrid();
  }
}

