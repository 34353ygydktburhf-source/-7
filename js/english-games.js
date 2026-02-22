window.startEnglishMemoryGame = function (container) {
    const levels = [
        {
            grid: [2, 2],
            pairs: 2,
            data: [
                { word: 'Apple', icon: '🍎' },
                { word: 'Banana', icon: '🍌' }
            ]
        },
        {
            grid: [4, 2],
            pairs: 4,
            data: [
                { word: 'Cat', icon: '🐱' },
                { word: 'Dog', icon: '🐶' },
                { word: 'Bird', icon: '🐦' },
                { word: 'Fish', icon: '🐟' }
            ]
        },
        {
            grid: [4, 3],
            pairs: 6,
            data: [
                { word: 'Car', icon: '🚗' },
                { word: 'Plane', icon: '✈️' },
                { word: 'Ship', icon: '🚢' },
                { word: 'Train', icon: '🚂' },
                { word: 'Bike', icon: '🚲' },
                { word: 'Bus', icon: '🚌' }
            ]
        },
        {
            grid: [4, 4],
            pairs: 8,
            data: [
                { word: 'Red', icon: '🟥' },
                { word: 'Blue', icon: '🟦' },
                { word: 'Green', icon: '🟩' },
                { word: 'Yellow', icon: '🟨' },
                { word: 'Orange', icon: '🟧' },
                { word: 'Purple', icon: '🟪' },
                { word: 'Black', icon: '⬛' },
                { word: 'White', icon: '⬜' }
            ]
        },
        {
            grid: [5, 4],
            pairs: 10,
            data: [
                { word: 'Sun', icon: '☀️' },
                { word: 'Moon', icon: '🌙' },
                { word: 'Star', icon: '⭐' },
                { word: 'Cloud', icon: '☁️' },
                { word: 'Rain', icon: '🌧️' },
                { word: 'Snow', icon: '❄️' },
                { word: 'Tree', icon: '🌳' },
                { word: 'Flower', icon: '🌸' },
                { word: 'Leaf', icon: '🍃' },
                { word: 'Fire', icon: '🔥' }
            ]
        },
        {
            grid: [4, 3],
            pairs: 6,
            data: [
                { word: 'Lion', icon: '🦁' },
                { word: 'Tiger', icon: '🐯' },
                { word: 'Bear', icon: '🐻' },
                { word: 'Wolf', icon: '🐺' },
                { word: 'Fox', icon: '🦊' },
                { word: 'Deer', icon: '🦌' }
            ]
        },
        {
            grid: [4, 4],
            pairs: 8,
            data: [
                { word: 'Pizza', icon: '🍕' },
                { word: 'Burger', icon: '🍔' },
                { word: 'Fries', icon: '🍟' },
                { word: 'Taco', icon: '🌮' },
                { word: 'Suishi', icon: '🍣' },
                { word: 'Cookie', icon: '🍪' },
                { word: 'Cake', icon: '🍰' },
                { word: 'Juice', icon: '🧃' }
            ]
        },
        {
            grid: [6, 3],
            pairs: 9,
            data: [
                { word: 'Doctor', icon: '🩺' },
                { word: 'Chef', icon: '👨‍🍳' },
                { word: 'Pilot', icon: '👨‍✈️' },
                { word: 'Police', icon: '👮' },
                { word: 'Fireman', icon: '👨‍🚒' },
                { word: 'Teacher', icon: '👩‍🏫' },
                { word: 'Artist', icon: '🎨' },
                { word: 'Singer', icon: '🎤' },
                { word: 'Farmer', icon: '👨‍🌾' }
            ]
        },
        {
            grid: [5, 4],
            pairs: 10,
            data: [
                { word: 'One', icon: '1️⃣' },
                { word: 'Two', icon: '2️⃣' },
                { word: 'Three', icon: '3️⃣' },
                { word: 'Four', icon: '4️⃣' },
                { word: 'Five', icon: '5️⃣' },
                { word: 'Six', icon: '6️⃣' },
                { word: 'Seven', icon: '7️⃣' },
                { word: 'Eight', icon: '8️⃣' },
                { word: 'Nine', icon: '9️⃣' },
                { word: 'Ten', icon: '🔟' }
            ]
        },
        {
            grid: [4, 3],
            pairs: 6,
            data: [
                { word: 'Happy', icon: '😊' },
                { word: 'Sad', icon: '😢' },
                { word: 'Angry', icon: '😠' },
                { word: 'Sleepy', icon: '😴' },
                { word: 'Scared', icon: '😨' },
                { word: 'Cool', icon: '😎' }
            ]
        },
        {
            grid: [4, 4],
            pairs: 8,
            data: [
                { word: 'Guitar', icon: '🎸' },
                { word: 'Piano', icon: '🎹' },
                { word: 'Drums', icon: '🥁' },
                { word: 'Violin', icon: '🎻' },
                { word: 'Trumpet', icon: '🎺' },
                { word: 'Harp', icon: '🪕' },
                { word: 'Banjo', icon: '🪕' },
                { word: 'Flute', icon: '🪈' }
            ]
        },
        {
            grid: [6, 4],
            pairs: 12,
            data: [
                { word: 'Apple', icon: '🍎' },
                { word: 'Banana', icon: '🍌' },
                { word: 'Cherry', icon: '🍒' },
                { word: 'Grape', icon: '🍇' },
                { word: 'Kiwi', icon: '🥝' },
                { word: 'Lemon', icon: '🍋' },
                { word: 'Mango', icon: '🥭' },
                { word: 'Orange', icon: '🍊' },
                { word: 'Pear', icon: '🍐' },
                { word: 'Peach', icon: '🍑' },
                { word: 'Plum', icon: '🍑' },
                { word: 'Strawberry', icon: '🍓' }
            ]
        },
        {
            grid: [4, 4],
            pairs: 8,
            data: [
                { word: 'Earth', icon: '🌍' },
                { word: 'Mars', icon: '🔴' },
                { word: 'Jupiter', icon: '🪐' },
                { word: 'Saturn', icon: '🪐' },
                { word: 'Rocket', icon: '🚀' },
                { word: 'Astro', icon: '👨‍🚀' },
                { word: 'UFO', icon: '🛸' },
                { word: 'Telescope', icon: '🔭' }
            ]
        },
        {
            grid: [6, 4],
            pairs: 12,
            data: [
                { word: 'Football', icon: '⚽' },
                { word: 'Tennis', icon: '🎾' },
                { word: 'Basket', icon: '🏀' },
                { word: 'Golf', icon: '⛳' },
                { word: 'Swim', icon: '🏊' },
                { word: 'Run', icon: '🏃' },
                { word: 'Bike', icon: '🚲' },
                { word: 'Ski', icon: '🎿' },
                { word: 'Boxing', icon: '🥊' },
                { word: 'Chess', icon: '♟️' },
                { word: 'Ping-pong', icon: '🏓' },
                { word: 'Skate', icon: '🛹' }
            ]
        },
        {
            grid: [6, 5],
            pairs: 15,
            data: [
                { word: 'Robot', icon: '🤖' },
                { word: 'Alien', icon: '👽' },
                { word: 'Ghost', icon: '👻' },
                { word: 'Dragon', icon: '🐉' },
                { word: 'Unicorn', icon: '🦄' },
                { word: 'Mermaid', icon: '🧜‍♀️' },
                { word: 'Castle', icon: '🏰' },
                { word: 'Crown', icon: '👑' },
                { word: 'Magic', icon: '🪄' },
                { word: 'Sword', icon: '⚔️' },
                { word: 'Shield', icon: '🛡️' },
                { word: 'Diamond', icon: '💎' },
                { word: 'Gold', icon: '💰' },
                { word: 'Map', icon: '🗺️' },
                { word: 'Chest', icon: '📦' }
            ]
        }
    ];

    // Procedurally generate LEVELS 17-46 (Total 46 levels, adding 30 new ones)
    const extraWords = [
        { word: 'Table', icon: '🪑' }, { word: 'Chair', icon: '🪑' }, { word: 'Fork', icon: '🍴' }, { word: 'Spoon', icon: '🥄' },
        { word: 'Bed', icon: '🛏️' }, { word: 'Lamp', icon: '💡' }, { word: 'Door', icon: '🚪' }, { word: 'Window', icon: '🪟' },
        { word: 'Pen', icon: '🖊️' }, { word: 'Pencil', icon: '✏️' }, { word: 'Book', icon: '📖' }, { word: 'Bag', icon: '🎒' },
        { word: 'Hat', icon: '👒' }, { word: 'Cap', icon: '🧢' }, { word: 'Sock', icon: '🧦' }, { word: 'Shoe', icon: '👞' },
        { word: 'Ball', icon: '⚽' }, { word: 'Bat', icon: '🏏' }, { word: 'Net', icon: '🥅' }, { word: 'Goal', icon: '🥅' }
    ];

    for (let i = 16; i < 46; i++) {
        const size = Math.min(i % 5 + 4, 6); // Grid size increases
        const pairsCount = Math.floor((size * 4) / 2);

        let levelData = [];
        for (let k = 0; k < pairsCount; k++) {
            levelData.push(extraWords[k % extraWords.length]);
        }

        levels.push({
            grid: [size, 4],
            pairs: pairsCount,
            data: levelData
        });
    }

    let currentLevel = 0;
    let flippedCards = [];
    let matchedPairs = 0;
    let canFlip = true;

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>English Adventure</h3>
            <div class="game-stats">
                <span>Level <span id="en-lvl">1</span></span>
                <span>Matches: <span id="en-matches">0</span> / <span id="en-total">2</span></span>
            </div>
        </div>
        <div class="game-area">
            <div id="memory-grid" style="display: grid; gap: 1rem; perspective: 1000px; max-width: 500px; margin: 0 auto;"></div>
        </div>
    </div>
    `;

    loadLevel(0);

    function loadLevel(idx) {
        currentLevel = idx;
        const level = levels[idx];
        matchedPairs = 0;
        flippedCards = [];
        canFlip = true;

        document.getElementById('en-lvl').textContent = idx + 1;
        document.getElementById('en-matches').textContent = '0';
        document.getElementById('en-total').textContent = level.pairs;

        const grid = document.getElementById('memory-grid');
        grid.style.gridTemplateColumns = `repeat(${level.grid[0]}, 1fr)`;
        grid.innerHTML = '';

        // Prepare Cards
        let cardsData = [];
        level.data.forEach(item => {
            cardsData.push({ ...item, type: 'word' });
            cardsData.push({ ...item, type: 'icon' });
        });

        cardsData.sort(() => Math.random() - 0.5);

        cardsData.forEach((data, i) => {
            const card = document.createElement('div');
            card.className = 'memory-card box-lift';
            card.style.cssText = `
                height: 100px; background: white; border-radius: 12px; cursor: pointer;
                display: flex; align-items: center; justify-content: center;
                font-size: 1.5rem; font-weight: bold; position: relative;
                transform-style: preserve-3d; transition: transform 0.6s;
                box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            `;

            card.innerHTML = `
                <div class="card-front" style="position: absolute; width: 100%; height: 100%; backface-visibility: hidden; display: flex; align-items: center; justify-content: center; background: var(--english-color); color: white; border-radius: 12px; font-size: 2rem;">?</div>
                <div class="card-back" style="position: absolute; width: 100%; height: 100%; backface-visibility: hidden; transform: rotateY(180deg); display: flex; align-items: center; justify-content: center; background: white; color: var(--english-color); border-radius: 12px; border: 2px solid var(--english-color);">
                    ${data.type === 'word' ? `<span style="font-size: 1.2rem;">${data.word}</span>` : data.icon}
                </div>
            `;

            card.onclick = () => flipCard(card, data);
            grid.appendChild(card);
        });
    }

    function flipCard(card, data) {
        if (!canFlip || flippedCards.includes(card) || card.classList.contains('matched')) return;

        card.style.transform = 'rotateY(180deg)';
        flippedCards.push({ card, data });
        if (window.audioManager) window.audioManager.playSound('click');

        if (flippedCards.length === 2) {
            canFlip = false;
            checkMatch();
        }
    }

    function checkMatch() {
        const [c1, c2] = flippedCards;
        if (c1.data.word === c2.data.word) {
            // Match
            window.gameManager.setGameTimeout(() => {
                c1.card.classList.add('matched', 'star-reward');
                c2.card.classList.add('matched', 'star-reward');
                matchedPairs++;
                document.getElementById('en-matches').textContent = matchedPairs;
                if (window.audioManager) window.audioManager.playSound('correct');

                flippedCards = [];
                canFlip = true;

                if (matchedPairs === levels[currentLevel].pairs) {
                    if (currentLevel === 4) window.progressSystem.unlockBadge('en-5');
                    if (currentLevel === 14) window.progressSystem.unlockBadge('en-master');
                    // Subject Point Reward
                    window.progressSystem.addPoints(50, 'english');

                    window.gameManager.setGameTimeout(() => {
                        if (currentLevel < levels.length - 1) {
                            showNotification('Well done! Next level!', 'success');
                            window.gameManager.setGameTimeout(() => loadLevel(currentLevel + 1), 1200);
                        } else {
                            triggerConfetti();
                            alert('Master of English! You finished all levels! 🌟');
                            if (window.gameManager) window.gameManager.exitGame();
                        }
                    }, 1000);
                }
            }, 600);
        } else {
            // No Match
            window.gameManager.setGameTimeout(() => {
                c1.card.style.transform = 'rotateY(0deg)';
                c2.card.style.transform = 'rotateY(0deg)';
                if (window.audioManager) window.audioManager.playSound('wrong');
                flippedCards = [];
                canFlip = true;
            }, 1000);
        }
    }

    function triggerConfetti() {
        for (let i = 0; i < 30; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = Math.random() * 100 + 'vw';
            c.style.background = ['#E91E63', '#2196F3', '#FFEB3B'][Math.floor(Math.random() * 3)];
            document.body.appendChild(c);
            window.gameManager.setGameTimeout(() => c.remove(), 4000);
        }
    }
}

// ---------------- NEW GAME: RHYME TIME ----------------
window.startRhymeTime = function (container) {
    let currentLevel = 1;
    let score = 0;

    // Data
    const rhymes = [
        { target: 'Cat', options: ['Hat', 'Dog', 'Car'], correct: 'Hat', icon: '🐱' },
        { target: 'Sun', options: ['Run', 'Moon', 'Sky'], correct: 'Run', icon: '☀️' },
        { target: 'Pen', options: ['Hen', 'Pig', 'Box'], correct: 'Hen', icon: '🖊️' },
        { target: 'Box', options: ['Fox', 'Bag', 'Six'], correct: 'Fox', icon: '📦' },
        { target: 'Bed', options: ['Red', 'Bad', 'Dad'], correct: 'Red', icon: '🛏️' },
        { target: 'Star', options: ['Car', 'Far', 'Rat'], correct: 'Car', icon: '⭐' },
        { target: 'Fish', options: ['Dish', 'Fan', 'Frog'], correct: 'Dish', icon: '🐟' },
        { target: 'Tree', options: ['Bee', 'Tea', 'Top'], correct: 'Bee', icon: '🌳' },
        { target: 'Moon', options: ['Spoon', 'Soon', 'Man'], correct: 'Spoon', icon: '🌙' },
        { target: 'House', options: ['Mouse', 'Horse', 'Hot'], correct: 'Mouse', icon: '🏠' },
        { target: 'King', options: ['Ring', 'Queen', 'Sing'], correct: 'Ring', icon: '👑' },
        { target: 'Car', options: ['Jar', 'Bus', 'Star'], correct: 'Jar', icon: '🚗' },
        { target: 'Wall', options: ['Ball', 'Door', 'Tall'], correct: 'Ball', icon: '🧱' },
        { target: 'Dog', options: ['Log', 'Cat', 'Frog'], correct: 'Log', icon: '🐶' },
        { target: 'Book', options: ['Cook', 'Look', 'Pen'], correct: 'Cook', icon: '📖' },
        { target: 'Cake', options: ['Lake', 'Bake', 'Food'], correct: 'Lake', icon: '🍰' },
        { target: 'Sheep', options: ['Sleep', 'Cow', 'Deep'], correct: 'Sleep', icon: '🐑' },
        { target: 'Goat', options: ['Boat', 'Coat', 'Pig'], correct: 'Boat', icon: '🐐' },
        { target: 'Light', options: ['Night', 'Bright', 'Day'], correct: 'Night', icon: '💡' },
        { target: 'Rose', options: ['Nose', 'Pose', 'Red'], correct: 'Nose', icon: '🌹' },
        // Expanded
        { target: 'Duck', options: ['Truck', 'Cow', 'Luck'], correct: 'Truck', icon: '🦆' },
        { target: 'Bear', options: ['Pear', 'Lion', 'Beer'], correct: 'Pear', icon: '🐻' },
        { target: 'Frog', options: ['Dog', 'Fog', 'Log'], correct: 'Dog', icon: '🐸' },
        { target: 'Plane', options: ['Rain', 'Train', 'Car'], correct: 'Rain', icon: '✈️' },
        { target: 'Snake', options: ['Cake', 'Lake', 'Rake'], correct: 'Cake', icon: '🐍' }
    ];

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>Rhyme Time <span id="rhyme-lvl">1</span></h3>
            <div class="game-stats">Score: <span id="rhyme-score">0</span></div>
        </div>
        <div class="game-area" style="text-align: center; padding: 2rem;">
            <div id="target-word" class="box-lift" style="font-size: 3rem; margin-bottom: 2rem; display: inline-block; padding: 1rem 3rem; background: #FFD700; border-radius: 20px; font-weight: 800;">
                ...
            </div>
            <p style="font-size: 1.5rem; margin-bottom: 2rem;">Find the word that rhymes! 🎵</p>
            <div id="rhyme-options" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <!-- Options -->
            </div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('rhyme-lvl').textContent = level;

        // Loop through rhymes if we exceed count
        const idx = (level - 1) % rhymes.length;
        const data = rhymes[idx];

        document.getElementById('target-word').innerHTML = `${data.icon} ${data.target}`;

        const optsDiv = document.getElementById('rhyme-options');
        optsDiv.innerHTML = '';

        const shuffled = window.shuffleArray([...data.options]);

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-primary box-lift';
            btn.style.fontSize = '1.8rem';
            btn.style.minWidth = '150px';
            btn.textContent = opt;

            btn.onclick = () => {
                if (opt === data.correct) {
                    if (window.audioManager) window.audioManager.playSound('correct');
                    score += 10;
                    document.getElementById('rhyme-score').textContent = score;
                    if (window.progressSystem) window.progressSystem.addPoints(10, 'english');
                    showNotification('Great Rhyme! 🎵', 'success');

                    if (level < 45) {
                        window.gameManager.setGameTimeout(() => loadLevel(level + 1), 1000);
                    } else {
                        finishGame();
                    }
                } else {
                    if (window.audioManager) window.audioManager.playSound('wrong');
                    btn.style.background = '#e74c3c';
                    btn.disabled = true;
                }
            };
            optsDiv.appendChild(btn);
        });
    }

    function finishGame() {
        alert('You are a Rhyme Master! 🎤');
        if (window.gameManager) window.gameManager.exitGame();
    }
}

// ---------------- NEW GAME: SENTENCE TRAIN ----------------
window.startSentenceTrain = function (container) {
    let currentLevel = 1;

    // Base Data
    const baseSentences = [
        { words: ['I', 'love', 'cats'], icon: '🐱' },
        { words: ['The', 'sun', 'is', 'hot'], icon: '☀️' },
        { words: ['She', 'has', 'a', 'pen'], icon: '🖊️' },
        { words: ['He', 'plays', 'football'], icon: '⚽' },
        { words: ['This', 'apple', 'is', 'red'], icon: '🍎' },
        { words: ['Birds', 'fly', 'high'], icon: '🐦' },
        { words: ['I', 'like', 'pizza'], icon: '🍕' },
        { words: ['The', 'sky', 'is', 'blue'], icon: '☁️' },
        { words: ['I', 'read', 'books'], icon: '📖' },
        { words: ['The', 'cat', 'sleeps'], icon: '🐱' },
        { words: ['We', 'go', 'to', 'school'], icon: '🏫' },
        { words: ['Dad', 'drives', 'a', 'car'], icon: '🚗' },
        { words: ['Mom', 'cooks', 'food'], icon: '🍳' },
        { words: ['The', 'dog', 'is', 'happy'], icon: '🐶' },
        { words: ['I', 'brush', 'my', 'teeth'], icon: '🦷' }
    ];

    // Generators
    const subjects = ['The cat', 'The dog', 'The boy', 'The girl', 'My dad', 'My mom', 'The bird', 'The fish'];
    const verbs = ['eats', 'sees', 'likes', 'hates', 'wants', 'found', 'caught', 'kicked'];
    const objects = ['the ball', 'a big apple', 'the pink car', 'blue shoes', 'a hat', 'the moon', 'some pizza', 'the toy'];

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>Sentence Train <span id="train-lvl">1</span></h3>
        </div>
        <div class="game-area" style="padding: 2rem;">
            <div style="font-size: 3rem; text-align: center; margin-bottom: 2rem;" id="train-icon">🚂</div>
            
            <div id="train-slots" style="display: flex; gap: 10px; justify-content: center; min-height: 80px; margin-bottom: 2rem; background: #eee; padding: 1rem; border-radius: 15px; flex-wrap: wrap;">
                <!-- Drop Zones -->
            </div>
            
            <div id="word-bank" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <!-- Draggable Words -->
            </div>
        </div>
    </div>
    `;

    loadLevel(1);

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('train-lvl').textContent = level;

        let words = [];
        let icon = '🚂';

        if (level <= baseSentences.length) {
            const data = baseSentences[level - 1];
            words = data.words;
            icon = data.icon;
        } else {
            // Procedural Generation
            const s = subjects[Math.floor(Math.random() * subjects.length)];
            const v = verbs[Math.floor(Math.random() * verbs.length)];
            const o = objects[Math.floor(Math.random() * objects.length)];
            const sentence = `${s} ${v} ${o}`;
            words = sentence.split(' ');
            icon = '📝';
        }

        document.getElementById('train-icon').textContent = icon;

        const slotsDiv = document.getElementById('train-slots');
        const bankDiv = document.getElementById('word-bank');
        slotsDiv.innerHTML = '';
        bankDiv.innerHTML = '';

        // Create Slots
        words.forEach(w => {
            const slot = document.createElement('div');
            slot.className = 'train-slot';
            slot.style.cssText = 'border: 2px dashed #999; min-width: 80px; padding: 0 10px; height: 60px; border-radius: 10px; display: flex; align-items: center; justify-content: center; background: #e0e0e0; margin: 5px;';
            slotsDiv.appendChild(slot);
        });

        // Create Words
        const shuffled = window.shuffleArray([...words]);
        shuffled.forEach(word => {
            const wDiv = document.createElement('div');
            wDiv.className = 'word-piece box-lift';
            wDiv.textContent = word;
            wDiv.style.cssText = 'background: white; padding: 0.5rem 1.5rem; border-radius: 20px; cursor: pointer; font-weight: bold; border: 2px solid var(--english-color); height: 50px; display: flex; align-items: center; white-space: nowrap;';

            wDiv.onclick = () => {
                if (window.audioManager) window.audioManager.playSound('click');
                const slots = document.querySelectorAll('.train-slot');
                for (let s of slots) {
                    if (!s.hasChildNodes()) {
                        s.appendChild(wDiv);
                        checkCompletion(words);
                        break;
                    }
                }
            };
            bankDiv.appendChild(wDiv);
        });

        // Allow return to bank
        bankDiv.onclick = (e) => {
            if (e.target === bankDiv && slotsDiv.children.length > 0) {
                // Keep simple drag/click logic
            }
        };
    }

    function checkCompletion(correctOrder) {
        const slots = document.querySelectorAll('.train-slot');
        let currentWords = [];
        slots.forEach(s => {
            if (s.children.length > 0) currentWords.push(s.children[0].textContent);
        });

        if (currentWords.length === correctOrder.length) {
            // Check correctness
            const isCorrect = currentWords.every((val, index) => val === correctOrder[index]);

            if (isCorrect) {
                if (window.audioManager) window.audioManager.playSound('correct');
                showNotification('Correct! Choo Choo! 🚂', 'success');
                if (window.progressSystem) window.progressSystem.addPoints(20, 'english');

                window.gameManager.setGameTimeout(() => {
                    if (currentLevel < 45) loadLevel(currentLevel + 1);
                    else {
                        alert('Sentence Master! 45 Levels Complete! 🚄');
                        if (window.gameManager) window.gameManager.exitGame();
                    }
                }, 1000);
            } else {
                if (window.audioManager) window.audioManager.playSound('wrong');
                showNotification('Try again!', 'error');
                window.gameManager.setGameTimeout(() => {
                    const bank = document.getElementById('word-bank');
                    slots.forEach(s => {
                        if (s.firstChild) bank.appendChild(s.firstChild);
                    });
                }, 1000);
            }
        }
    }
}

// ---------------- NEW GAME: CAPITAL CATCH (Leveled to 45) ----------------
window.startCapitalCatch = function (container) {
    let score = 0;
    let level = 1;
    let caught = 0;
    const goal = 5; // Easier to progress

    container.innerHTML = `
    <div class="game-ui" style="background: #E3F2FD; border-radius: 20px; overflow: hidden; height: 500px; position: relative;">
        <div class="game-header">
            <h3>Capital Catch <span id="cap-lvl">1</span></h3>
            <div class="game-stats">Score: <span id="cap-score">0</span></div>
        </div>
        <div id="catch-area" style="height: 100%; position: relative; overflow: hidden;">
            <div id="basket" style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); font-size: 5rem; cursor: pointer; transition: left 0.1s ease-out; z-index: 50;">🧺</div>
        </div>
        <p style="position: absolute; top: 60px; width: 100%; text-align: center; color: #1976D2; font-weight: bold;">Catch the UPPERCASE letters! 🔠</p>
    </div>
    `;

    const area = document.getElementById('catch-area');
    const basket = document.getElementById('basket');

    area.onmousemove = (e) => {
        const rect = area.getBoundingClientRect();
        let x = e.clientX - rect.left;
        x = Math.max(50, Math.min(rect.width - 50, x));
        basket.style.left = x + 'px';
    };

    const spawner = window.gameManager.setGameInterval(() => {
        spawnLetter();
    }, 1200 - (level * 15)); // Get faster but cap speed

    function spawnLetter() {
        const isCapital = Math.random() > 0.4;
        const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        const char = isCapital ? letter.toUpperCase() : letter.toLowerCase();

        const el = document.createElement('div');
        el.className = 'falling-letter';
        el.textContent = char;
        el.style.cssText = `position: absolute; top: -50px; left: ${10 + Math.random() * 80}%; font-size: 3rem; font-weight: 800; color: ${isCapital ? '#1976D2' : '#757575'}; transition: top 3s linear;`;
        area.appendChild(el);

        // Fall animation
        window.gameManager.setGameTimeout(() => { el.style.top = '520px'; }, 50);

        const checkInt = window.gameManager.setGameInterval(() => {
            if (!document.body.contains(el)) { clearInterval(checkInt); return; }
            if (!document.body.contains(basket)) { clearInterval(checkInt); return; }

            const bRect = basket.getBoundingClientRect();
            const lRect = el.getBoundingClientRect();

            if (lRect.top + lRect.height > bRect.top &&
                lRect.left < bRect.left + bRect.width &&
                lRect.left + lRect.width > bRect.left) {

                // Collision
                if (isCapital) {
                    if (window.audioManager) window.audioManager.playSound('correct');
                    score++;
                    caught++;
                    document.getElementById('cap-score').textContent = score;
                    if (window.progressSystem) window.progressSystem.addPoints(5, 'english');

                    if (caught >= goal) levelUp();
                } else {
                    if (window.audioManager) window.audioManager.playSound('wrong');
                    score = Math.max(0, score - 2);
                    document.getElementById('cap-score').textContent = score;
                    showNotification('Ooops! Small letter!', 'error');
                }
                el.remove();
                clearInterval(checkInt);
            }

            if (lRect.top > 500) {
                el.remove();
                clearInterval(checkInt);
            }
        }, 50);
    }

    function levelUp() {
        level++;
        caught = 0;
        document.getElementById('cap-lvl').textContent = level;

        if (level > 45) {
            alert('Case Master! You reached level 45! 🏆🔠');
            window.gameManager.exitGame();
        } else {
            showNotification('Level Up! 🚀', 'success');
        }
    }
}

// ---------------- NEW GAME: SPELLING BEE (Expanded) ----------------
window.startSpellingBee = function (container) {
    let currentLevel = 1;
    let score = 0;
    const words = [
        { word: 'CAT', hint: '🐱 Meow!' },
        { word: 'DOG', hint: '🐶 Woof!' },
        { word: 'SUN', hint: '☀️ Hot and bright' },
        { word: 'CAR', hint: '🚗 Vroom vroom' },
        { word: 'FISH', hint: '🐟 Swims in water' },
        { word: 'BOOK', hint: '📖 You read it' },
        { word: 'TREE', hint: '🌳 Has leaves' },
        { word: 'BALL', hint: '⚽ You kick it' },
        { word: 'MOON', hint: '🌙 Shines at night' },
        { word: 'CAKE', hint: '🍰 Yummy dessert' },
        { word: 'SMILE', hint: '😊 Be happy' },
        { word: 'TIGER', hint: '🐯 Big cat' },
        { word: 'WATER', hint: '💧 You drink it' },
        { word: 'HAPPY', hint: '😁 Not sad' },
        { word: 'SCHOOL', hint: '🏫 Where you learn' },
        { word: 'FRIEND', hint: '🤝 Buddy' },
        { word: 'FAMILY', hint: '👨‍👩‍👧‍👦 Love them' },
        { word: 'SUMMER', hint: '🏖️ Hot season' },
        { word: 'WINTER', hint: '❄️ Cold season' },
        { word: 'GARDEN', hint: '🌻 Flowers grow here' },
        // Expanded to 45
        { word: 'APPLE', hint: '🍎 Red fruit' },
        { word: 'BANANA', hint: '🍌 Yellow fruit' },
        { word: 'HOUSE', hint: '🏠 Where you live' },
        { word: 'PLANE', hint: '✈️ Flies in sky' },
        { word: 'TRAIN', hint: '🚂 Choo choo' },
        { word: 'ROBOT', hint: '🤖 Beep boop' },
        { word: 'MUSIC', hint: '🎵 La la la' },
        { word: 'PIZZA', hint: '🍕 Yummy Italian food' },
        { word: 'ZEBRA', hint: '🦓 Black and white' },
        { word: 'MONKEY', hint: '🐒 Likes bananas' },
        { word: 'ORANGE', hint: '🍊 A color and a fruit' },
        { word: 'PENCIL', hint: '✏️ Used to write' },
        { word: 'CHAIR', hint: '🪑 You sit on it' },
        { word: 'TABLE', hint: '🍽️ You eat on it' },
        { word: 'RABBIT', hint: '🐇 Hops fast' },
        { word: 'MOUSE', hint: '🐁 Squeak squeak' },
        { word: 'SNAKE', hint: '🐍 Hiss...' },
        { word: 'HORSE', hint: '🐎 Gallop' },
        { word: 'QUEEN', hint: '👑 Wears a crown' },
        { word: 'GHOST', hint: '👻 Boo!' },
        { word: 'CLOUD', hint: '☁️ White and fluffy' },
        { word: 'STARS', hint: '⭐ Twinkle twinkle' },
        { word: 'NIGHT', hint: '🌃 When you sleep' },
        { word: 'LIGHT', hint: '💡 Helps you see' },
        { word: 'HEART', hint: '❤️ Beats in chest' },
        { word: 'GIRL', hint: '👧 young lady' },
        { word: 'BOY', hint: '👦 young man' },
        { word: 'FRUIT', hint: '🍓 healthy snack' },
        { word: 'CHAIR', hint: '🪑 sit on it' }
    ];

    container.innerHTML = `
    <div class="game-ui">
        <div class="game-header">
            <h3>Spelling Bee 🐝 <span id="spell-lvl">1</span></h3>
            <div class="game-stats">Score: <span id="spell-score">0</span></div>
        </div>
        <div class="game-area" style="text-align: center; padding: 2rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem; cursor: pointer;" onclick="speakWord()">🔊</div>
            <p style="color: #666; margin-bottom: 2rem;">Click speaker to hear the word!</p>
            <div id="hint-display" style="font-size: 1.5rem; color: #555; margin-bottom: 1rem;"></div>
            
            <div id="word-display" style="font-size: 2.5rem; letter-spacing: 5px; font-weight: bold; margin-bottom: 2rem; min-height: 60px; color: var(--english-color);">
                _ _ _
            </div>
            
            <div id="keyboard" style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; max-width: 600px; margin: 0 auto;">
                <!-- Keys -->
            </div>
            
             <button class="btn btn-primary" onclick="checkSpelling()" style="margin-top: 2rem;">Check Answer ✅</button>
        </div>
    </div>
    `;

    loadLevel(1);

    let currentWordObj = null;
    let inputChars = [];

    function loadLevel(level) {
        currentLevel = level;
        document.getElementById('spell-lvl').textContent = level;

        const idx = (level - 1) % words.length;
        currentWordObj = words[idx];
        inputChars = [];

        document.getElementById('hint-display').textContent = currentWordObj.hint;

        updateDisplay();
        renderKeyboard();

        // Auto speak hint
        window.gameManager.setGameTimeout(() => speakWord(), 500);
    }

    window.speakWord = () => {
        if ('speechSynthesis' in window) {
            const utter = new SpeechSynthesisUtterance(currentWordObj.word);
            utter.lang = 'en-US';
            utter.rate = 0.8;
            window.speechSynthesis.speak(utter);
        } else {
            showNotification(currentWordObj.hint, 'info');
        }
    };

    function updateDisplay() {
        const display = document.getElementById('word-display');
        let html = '';
        for (let i = 0; i < currentWordObj.word.length; i++) {
            if (i < inputChars.length) {
                html += inputChars[i] + ' ';
            } else {
                html += '_ ';
            }
        }
        display.textContent = html;
    }

    function renderKeyboard() {
        const kb = document.getElementById('keyboard');
        kb.innerHTML = '';

        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        alphabet.split('').forEach(char => {
            const btn = document.createElement('button');
            btn.className = 'btn box-lift';
            btn.style.cssText = 'width: 45px; height: 45px; padding: 0; font-weight: bold; font-size: 1.2rem; background: white;';
            btn.textContent = char;
            btn.onclick = () => {
                if (inputChars.length < currentWordObj.word.length) {
                    inputChars.push(char);
                    updateDisplay();
                    if (window.audioManager) window.audioManager.playSound('click');
                }
            };
            kb.appendChild(btn);
        });

        // Del Button
        const del = document.createElement('button');
        del.className = 'btn btn-danger box-lift';
        del.textContent = '⌫';
        del.onclick = () => {
            inputChars.pop();
            updateDisplay();
        };
        kb.appendChild(del);
    }

    window.checkSpelling = () => {
        const userInput = inputChars.join('');
        if (userInput === currentWordObj.word) {
            if (window.audioManager) window.audioManager.playSound('correct');
            score += 20;
            document.getElementById('spell-score').textContent = score;
            if (window.progressSystem) window.progressSystem.addPoints(20, 'english');
            showNotification('Correct! You are a Speller! 🐝', 'success');

            window.gameManager.setGameTimeout(() => {
                if (currentLevel < 45) loadLevel(currentLevel + 1);
                else {
                    alert('Spelling Bee Champion! 🏆');
                    window.gameManager.exitGame();
                }
            }, 1500);
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('Try again! Listen closely 👂', 'warning');
            inputChars = [];
            updateDisplay();
            speakWord();
        }
    };
}


// ---------------- NEW GAME: WORD SEARCH ----------------
window.startWordSearch = function (container) {
    let currentLevel = 1;
    const wordPool = [
        ['CAT', 'DOG', 'SUN'], ['FISH', 'BIRD', 'BUG'], ['RED', 'BLUE', 'RUN'],
        ['MOM', 'DAD', 'LOVE'], ['BALL', 'BAT', 'NET'], ['PEN', 'CUP', 'BAG'],
        ['TREE', 'LEAF', 'SKY'], ['STAR', 'MOON', 'COIN'], ['CAKE', 'PIE', 'ICED'],
        ['FROG', 'DUCK', 'FISH'], ['LION', 'BEAR', 'WOLF'], ['CAR', 'BUS', 'SHIP'],
        ['RAIN', 'SNOW', 'WIND'], ['HAND', 'FOOT', 'HEAD'], ['MILK', 'EGG', 'SAND']
    ];

    function initLevel(lvl) {
        currentLevel = lvl;
        const words = wordPool[(lvl - 1) % wordPool.length];
        const size = lvl <= 15 ? 8 : (lvl <= 30 ? 10 : 12);

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>Word Search 🔍 Level ${lvl}</h3>
                <div id="ws-list" style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 10px;"></div>
            </div>
            <div class="game-area" style="display:flex; justify-content:center; padding: 1rem;">
                <div id="ws-grid" style="display: grid; grid-template-columns: repeat(${size}, minmax(30px, 45px)); gap: 5px; background: white; padding: 10px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);"></div>
            </div>
        </div>
        `;

        const listDiv = document.getElementById('ws-list');
        words.forEach(w => {
            const b = document.createElement('span');
            b.className = 'status-badge';
            b.id = 'ws-word-' + w;
            b.textContent = w;
            listDiv.appendChild(b);
        });

        const gridDiv = document.getElementById('ws-grid');
        let grid = new Array(size * size).fill('');
        let usedRows = [];

        words.forEach(word => {
            let row;
            do { row = Math.floor(Math.random() * size); } while (usedRows.includes(row));
            usedRows.push(row);
            const col = Math.floor(Math.random() * (size - word.length + 1));
            for (let i = 0; i < word.length; i++) grid[row * size + col + i] = word[i];
        });

        const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        for (let i = 0; i < grid.length; i++) {
            if (grid[i] === '') grid[i] = alphabet[Math.floor(Math.random() * alphabet.length)];

            const cell = document.createElement('div');
            cell.className = 'box-lift';
            cell.style.cssText = `height: 40px; background: #fff; display: flex; align-items:center; justify-content:center; font-weight:bold; cursor:pointer; border-radius:8px; border:1px solid #eee;`;
            cell.textContent = grid[i];

            let selectedCells = [];
            cell.onclick = () => {
                if (cell.classList.contains('found')) return;
                cell.style.background = '#FFEB3B';
                cell.classList.add('selected');
                checkSelected();
            };
            gridDiv.appendChild(cell);
        }

        function checkSelected() {
            const selected = document.querySelectorAll('.selected');
            const str = Array.from(selected).map(c => c.textContent).join('');

            words.forEach(w => {
                if (str.includes(w)) {
                    const wordCells = Array.from(selected).filter(c => w.includes(c.textContent));
                    wordCells.forEach(c => {
                        c.classList.remove('selected');
                        c.classList.add('found');
                        c.style.background = '#C8E6C9';
                    });
                    const badge = document.getElementById('ws-word-' + w);
                    if (badge && !badge.textContent.includes('✓')) {
                        badge.textContent += ' ✓';
                        badge.style.background = '#4CAF50';
                        if (window.audioManager) window.audioManager.playSound('correct');
                    }
                }
            });

            if (words.every(w => document.getElementById('ws-word-' + w).textContent.includes('✓'))) {
                if (window.progressSystem) window.progressSystem.addPoints(30, 'english');
                showNotification('Puzzle Solved! 🔍✨', 'success');
                if (currentLevel < 45) setTimeout(() => initLevel(currentLevel + 1), 1500);
                else finish();
            }
        }
    }

    function finish() {
        triggerConfetti();
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1>Eagle Eye! 🔍🏆</h1>
                <p>You found all words in 45 levels</p>
                <div style="font-size: 6rem; margin: 2rem;">🕶️</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">Claim Badge</button>
            </div>
        `;
    }

    initLevel(1);
}


// ---------------- NEW GAME: STORY PUZZLE ----------------
window.startStoryPuzzle = function (container) {
    const stories = [
        { title: 'Morning Routine', parts: ['I wake up.', 'I brush teeth.', 'I eat breakfast.', 'I go to school.'] },
        { title: 'Plant a Flower', parts: ['Dig a hole.', 'Put seeds in.', 'Water the seeds.', 'Flower grows.'] },
        { title: 'Sandwich Time', parts: ['Get bread.', 'Put cheese.', 'Add tomato.', 'Eat it!'] },
        { title: 'Library Visit', parts: ['Go to library.', 'Pick a book.', 'Read carefully.', 'Return book.'] },
        { title: 'Cooking Egg', parts: ['Break egg.', 'Hot pan.', 'Fry it.', 'On plate.'] },
        { title: 'Playing Soccer', parts: ['Get ball.', 'Run fast.', 'Kick high.', 'Goal!'] },
        { title: 'Sleeping Time', parts: ['Wear PJs.', 'Brush teeth.', 'Lights off.', 'Sweet dreams.'] },
        { title: 'Tea Party', parts: ['Boil water.', 'Put tea bag.', 'Add sugar.', 'Drink tea.'] },
        { title: 'Writing Letter', parts: ['Take paper.', 'Write words.', 'Put stamp.', 'Mail box.'] },
        { title: 'Drawing Art', parts: ['Get paper.', 'Draw lines.', 'Color it.', 'Beautiful!'] },
        { title: 'Rainy Day', parts: ['Cloudy sky.', 'Rain falls.', 'Take umbrella.', 'Stay dry.'] },
        { title: 'Bakery Visit', parts: ['Enter shop.', 'Smell bread.', 'Buy cake.', 'Happy home.'] },
        { title: 'Cat Life', parts: ['Cat wakes.', 'Drink milk.', 'Catch mouse.', 'Sleep again.'] },
        { title: 'Toy Shop', parts: ['See toys.', 'Pick robot.', 'Pay money.', 'Play home.'] },
        { title: 'Beach Day', parts: ['Sunny day.', 'Go to beach.', 'Swim in sea.', 'Sand castle.'] }
    ];

    let currentLevel = 1;

    function initLevel(lvl) {
        currentLevel = lvl;
        const story = stories[(lvl - 1) % stories.length];

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>Story Puzzle 🧩 Level ${lvl}</h3>
                <p>Order the story correctly!</p>
            </div>
            <div class="game-area" style="padding: 2rem; max-width: 500px; margin: 0 auto;">
                <h4 style="text-align:center; margin-bottom: 2rem; color: var(--english-color); font-size: 1.5rem;">"${story.title}"</h4>
                <div id="story-slots" style="display: flex; flex-direction: column; gap: 1rem;"></div>
                <button class="btn btn-primary" onclick="checkStoryResult()" style="width: 100%; margin-top: 2rem; padding: 1rem;">Done ✅</button>
            </div>
        </div>
        `;

        const slots = document.getElementById('story-slots');
        const shuffled = window.shuffleArray([...story.parts]);

        shuffled.forEach(part => {
            const div = document.createElement('div');
            div.className = 'box-lift';
            div.textContent = part;
            div.style.cssText = 'padding: 1rem; background: white; border: 2px solid #eee; border-radius: 12px; cursor: pointer; text-align: center; font-size: 1.2rem;';
            div.onclick = () => selectPart(div);
            slots.appendChild(div);
        });
    }

    let selected = null;
    function selectPart(el) {
        if (!selected) {
            selected = el;
            el.style.borderColor = 'var(--english-color)';
            el.style.background = '#f1f8ff';
        } else {
            const tmp = el.textContent;
            el.textContent = selected.textContent;
            selected.textContent = tmp;
            selected.style.borderColor = '#eee';
            selected.style.background = 'white';
            selected = null;
            if (window.audioManager) window.audioManager.playSound('click');
        }
    }

    window.checkStoryResult = () => {
        const currentOrder = Array.from(document.querySelectorAll('#story-slots div')).map(d => d.textContent);
        const story = stories[(currentLevel - 1) % stories.length];
        const isCorrect = currentOrder.every((v, i) => v === story.parts[i]);

        if (isCorrect) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('Perfect Logic! 🧩✨', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(40, 'english');

            if (currentLevel < 45) setTimeout(() => initLevel(currentLevel + 1), 1500);
            else finish();
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('Try a different order!', 'error');
        }
    };

    function finish() {
        triggerConfetti();
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1>Great Storyteller! 📖🏆</h1>
                <p>You solved 45 logic puzzles</p>
                <div style="font-size: 6rem; margin: 2rem;">🧩</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">Badge Unlocked</button>
            </div>
        `;
    }

    initLevel(1);
}


// ---------------- NEW GAME: WORD BUILDER ----------------
window.startEnglishWordBuilder = function (container) {
    const wordList = [
        { word: 'SUN', img: '☀️' }, { word: 'HAT', img: '👒' }, { word: 'BUG', img: '🐞' },
        { word: 'FOX', img: '🦊' }, { word: 'MAP', img: '🗺️' }, { word: 'CAT', img: '🐱' },
        { word: 'DOG', img: '🐶' }, { word: 'BED', img: '🛏️' }, { word: 'CAR', img: '🚗' },
        { word: 'FLY', img: '🪰' }, { word: 'CUP', img: '🥤' }, { word: 'PEN', img: '🖊️' },
        { word: 'BAG', img: '🎒' }, { word: 'BOX', img: '📦' }, { word: 'FISH', img: '🐟' },
        { word: 'BIRD', img: '🐦' }, { word: 'FROG', img: '🐸' }, { word: 'TREE', img: '🌳' },
        { word: 'MOON', img: '🌙' }, { word: 'STAR', img: '⭐' }, { word: 'BLUE', img: '🟦' },
        { word: 'RED', img: '🟥' }, { word: 'CAKE', img: '🍰' }, { word: 'BALL', img: '⚽' },
        { word: 'BOOK', img: '📖' }, { word: 'BOAT', img: '⛵' }, { word: 'SHOE', img: '👞' },
        { word: 'APPLE', img: '🍎' }, { word: 'HAPPY', img: '😊' }, { word: 'LEMON', img: '🍋' },
        { word: 'CANDY', img: '🍬' }, { word: 'CLOCK', img: '⏰' }, { word: 'PLANE', img: '✈️' },
        { word: 'TRAIN', img: '🚂' }, { word: 'ROBOT', img: '🤖' }, { word: 'MUSIC', img: '🎵' },
        { word: 'HOUSE', img: '🏠' }, { word: 'PIZZA', img: '🍕' }, { word: 'BRAIN', img: '🧠' },
        { word: 'CLOUD', img: '☁️' }, { word: 'TRUCK', img: '🚚' }, { word: 'SNAKE', img: '🐍' },
        { word: 'CHAIR', img: '🪑' }, { word: 'DRESS', img: '👗' }, { word: 'GLOVE', img: '🧤' }
    ];

    let currentLevel = 1;

    function initLevel(lvl) {
        currentLevel = lvl;
        const data = wordList[(lvl - 1) % wordList.length];

        container.innerHTML = `
        <div class="game-ui">
            <div class="game-header">
                <h3>Word Builder 🏗️ Level ${lvl}</h3>
            </div>
            <div class="game-area" style="text-align:center; padding:2rem;">
                <div id="build-img" style="font-size:8rem; margin-bottom:2rem; animation: bounce 2s infinite;">${data.img}</div>
                <div id="build-slots" style="display:flex; gap:10px; justify-content:center; margin-bottom:2rem;"></div>
                <div id="build-letters" style="display:flex; gap:10px; justify-content:center; flex-wrap: wrap;"></div>
                <button class="btn btn-sm" onclick="resetBuild()" style="margin-top: 2rem; background: #eee;">Reset 🔄</button>
            </div>
        </div>
        `;

        // Create Slots
        const slotsDiv = document.getElementById('build-slots');
        for (let i = 0; i < data.word.length; i++) {
            const slot = document.createElement('div');
            slot.className = 'build-slot box-lift';
            slot.style.cssText = 'width:60px; height:80px; background:white; border-radius:12px; border:2px dashed #ccc; display:flex; align-items:center; justify-content:center; font-size:2.5rem; font-weight:900; color:var(--english-color);';
            slotsDiv.appendChild(slot);
        }

        // Letters
        const lettersDiv = document.getElementById('build-letters');
        const chars = window.shuffleArray(data.word.split(''));
        chars.forEach((char, idx) => {
            const btn = document.createElement('div');
            btn.className = 'letter-btn box-lift';
            btn.textContent = char;
            btn.style.cssText = 'width:60px; height:60px; background:var(--english-color); color:white; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:1.8rem; font-weight:bold; cursor:pointer;';
            btn.onclick = () => {
                const slots = document.querySelectorAll('.build-slot');
                const empty = Array.from(slots).find(s => !s.textContent);
                if (empty) {
                    empty.textContent = char;
                    empty.style.borderStyle = 'solid';
                    empty.style.borderColor = 'var(--english-color)';
                    btn.style.visibility = 'hidden';
                    if (window.audioManager) window.audioManager.playSound('click');

                    if (Array.from(slots).every(s => s.textContent)) {
                        checkResult(data.word);
                    }
                }
            };
            lettersDiv.appendChild(btn);
        });
    }

    window.resetBuild = () => {
        initLevel(currentLevel);
    };

    function checkResult(target) {
        const formed = Array.from(document.querySelectorAll('.build-slot')).map(s => s.textContent).join('');
        if (formed === target) {
            if (window.audioManager) window.audioManager.playSound('correct');
            showNotification('Perfect! 🏗️✨', 'success');
            if (window.progressSystem) window.progressSystem.addPoints(20, 'english');

            if (currentLevel < 45) {
                setTimeout(() => initLevel(currentLevel + 1), 1000);
            } else {
                finish();
            }
        } else {
            if (window.audioManager) window.audioManager.playSound('wrong');
            showNotification('Try again!', 'error');
            setTimeout(() => initLevel(currentLevel), 1000);
        }
    }

    function finish() {
        triggerConfetti();
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1>Master Word Builder! 🏗️🏆</h1>
                <p>Completed 45 levels of word construction</p>
                <div style="font-size: 6rem; margin: 2rem;">🌟</div>
                <button class="btn btn-primary" onclick="window.gameManager.exitGame()">Collect Rewards</button>
            </div>
        `;
    }

    initLevel(1);
}

