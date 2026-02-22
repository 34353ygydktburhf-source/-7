window.startDrawingGame = function (container) {
    let currentLevel = 1;
    const prompts = [
        'دائرة صغيرة ⭕', 'مربع كبير 🟦', 'مثلث أحمر 🔺', 'شمس مشرقة ☀️', 'بيت صغير 🏠',
        'شجرة خضراء 🌳', 'وردة جميلة 🌹', 'جبل عالٍ 🏔️', 'بحر أزق 🌊', 'سمكة صغيرة 🐟',
        'عصفور يطير 🐦', 'قلب كبير ❤️', 'نجمة في السماء ⭐', 'قمر منير 🌙', 'سيارة سريعة 🚗',
        'صاروخ للفضاء 🚀', 'رجل آلي 🤖', 'قطة لطيفة 🐱', 'كلب وفي 🐶', 'أرنب يقفز 🐰',
        'مظلة للمطر ☂️', 'ساعة حائط ⏰', 'كتاب مفتوح 📖', 'قلم رصاص ✏️', 'نظارة طبية 👓',
        'فراشة ملونة 🦋', 'كعكة عيد ميلاد 🎂', 'مثلجات لذيذة 🍦', 'تفاحة حمراء 🍎', 'موزة صفراء 🍌',
        'طائرة في الجو ✈️', 'قارب في البحر ⛵', 'حافلة المدرسة 🚌', 'دراجة هوائية 🚲', 'قطار طويل 🚂',
        'سحابة ممطرة ☁️', 'قوس قزح 🌈', 'ثلج يتساقط ❄️', 'رجل الثلج ☃️', 'بالون طائر 🎈',
        'مفتاح الباب 🔑', 'هاتف محمول 📱', 'حاسوب محمول 💻', 'حقيبة مدرسية 🎒', 'لوحة فنية 🎨'
    ];

    function initLevel(lvl) {
        currentLevel = lvl;
        const prompt = prompts[lvl - 1] || 'لوحة من خيالك ✨';

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>المرسم الصغير 🎨 المستوى ${window.progressSystem.numberToArabic(lvl)}</h3>
                <div class="game-controls-top">
                    <button id="clear-btn" class="btn btn-sm">مسح السبورة</button>
                    <button id="done-lvl" class="btn btn-sm btn-primary">أنهيت الرسمة ✨</button>
                </div>
            </div>
            
            <div style="text-align: center; margin-bottom: 1rem;">
                <h2 id="prompt-text" style="color: var(--accent);">المطلوب: ${prompt}</h2>
            </div>

            <div class="game-area" style="display: flex; gap: 1rem; align-items: start; justify-content: center;">
                <div class="toolbox" style="background: white; padding: 1rem; border-radius: 8px; display: flex; flex-direction: column; gap: 1rem; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                    <div class="colors" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px;">
                        <button class="color-btn active" data-color="#000000" style="background: #000; width: 30px; height: 30px; border-radius: 50%; border: 2px solid #ddd;"></button>
                        <button class="color-btn" data-color="#FF0000" style="background: #f00; width: 30px; height: 30px; border-radius: 50%;"></button>
                        <button class="color-btn" data-color="#00FF00" style="background: #0f0; width: 30px; height: 30px; border-radius: 50%;"></button>
                        <button class="color-btn" data-color="#0000FF" style="background: #00f; width: 30px; height: 30px; border-radius: 50%;"></button>
                        <button class="color-btn" data-color="#FFFF00" style="background: #ff0; width: 30px; height: 30px; border-radius: 50%;"></button>
                        <button class="color-btn" data-color="#FF00FF" style="background: #f0f; width: 30px; height: 30px; border-radius: 50%;"></button>
                    </div>
                    <input type="range" id="brush-size" min="2" max="20" value="5" style="width: 100%;">
                    <button id="eraser-btn" class="btn btn-sm" style="background: #eee;">ممحاة 🧽</button>
                </div>
                
                <canvas id="drawing-canvas" width="600" height="400" style="background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); cursor: crosshair; touch-action: none;"></canvas>
            </div>
        </div>
        `;

        setupCanvas();
    }

    function setupCanvas() {
        const canvas = document.getElementById('drawing-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        let isDrawing = false;
        let currentColor = '#000000';
        let currentSize = 5;
        let [lx, ly] = [0, 0];

        canvas.onmousedown = (e) => { isDrawing = true;[lx, ly] = [e.offsetX, e.offsetY]; };
        canvas.onmousemove = (e) => {
            if (!isDrawing) return;
            ctx.beginPath();
            ctx.moveTo(lx, ly);
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.strokeStyle = currentColor;
            ctx.lineWidth = currentSize;
            ctx.lineCap = 'round';
            ctx.stroke();
            [lx, ly] = [e.offsetX, e.offsetY];
        };
        canvas.onmouseup = () => isDrawing = false;
        canvas.onmouseleave = () => isDrawing = false;

        // Touch support
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const t = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            isDrawing = true;
            [lx, ly] = [t.clientX - rect.left, t.clientY - rect.top];
        });
        canvas.addEventListener('touchmove', (e) => {
            if (!isDrawing) return;
            e.preventDefault();
            const t = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            const cx = t.clientX - rect.left;
            const cy = t.clientY - rect.top;
            ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(cx, cy);
            ctx.strokeStyle = currentColor; ctx.lineWidth = currentSize; ctx.lineCap = 'round'; ctx.stroke();
            [lx, ly] = [cx, cy];
        });
        canvas.ontouchend = () => isDrawing = false;

        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.color-btn').forEach(b => b.style.border = 'none');
                btn.style.border = '2px solid #333';
                currentColor = btn.dataset.color;
            };
        });

        document.getElementById('brush-size').onchange = (e) => currentSize = e.target.value;
        document.getElementById('eraser-btn').onclick = () => currentColor = '#ffffff';
        document.getElementById('clear-btn').onclick = () => {
            if (confirm('هل تود مسح اللوحة؟')) ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        document.getElementById('done-lvl').onclick = () => {
            if (window.audioManager) window.audioManager.playSound('win');
            if (window.progressSystem) window.progressSystem.addPoints(20, 'creative');

            if (currentLevel < 45) {
                showNotification('رسمة رائعة! 🎨', 'success');
                setTimeout(() => initLevel(currentLevel + 1), 1000);
            } else {
                finish();
            }
        };
    }

    function finish() {
        triggerConfetti();
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1>فنان المستقبل المبدع! 🎨🏆</h1>
                <p>لقد رسمت ٤٥ لوحة فنية مميزة</p>
                <div style="font-size: 6rem; margin: 2rem;">🖼️</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">حفظ أعمالي والخروج</button>
            </div>
        `;
    }

    initLevel(1);
}

