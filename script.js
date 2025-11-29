// === 1. Setup Awal & Seleksi DOM ===
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// UI Skor
const currentScoreEl = document.getElementById('currentScore');
const topScoreEl = document.getElementById('topScore');

// UI Leaderboard
const leaderboardListEl = document.getElementById('leaderboardList');

// UI Layar Mulai
const startScreen = document.getElementById('startScreen');
const usernameInput = document.getElementById('usernameInput');
const startButton = document.getElementById('startButton');

// UI Layar Game Over
const gameOverScreen = document.getElementById('gameOverScreen');
const finalPlayerEl = document.getElementById('finalPlayer');
const finalScoreEl = document.getElementById('finalScore');
const playAgainButton = document.getElementById('playAgainButton');

// === 2. Variabel Status Game ===
const tileSize = 20;
let snake;
let food;
let direction;
let score;
let topScore = 0;
let leaderboard = [];
let username = '';
let gameLoopInterval;
let isGameOver;

// === 3. Fungsi Utama Game ===
function initGame() {
    isGameOver = false;

    // sembunyikan layar game over & tampilkan canvas
    gameOverScreen.classList.add('hidden');
    canvas.style.display = 'block';

    snake = [
        { x: 10, y: 10 },
        { x: 9,  y: 10 },
        { x: 8,  y: 10 }
    ];

    direction = 'right';
    score = 0;
    updateScoreDisplay();
    placeFood();

    if (gameLoopInterval) clearInterval(gameLoopInterval);
    gameLoopInterval = setInterval(gameLoop, 100);
}

function gameLoop() {
    if (isGameOver) return;

    updateSnakePosition();
    if (isGameOver) return;

    draw();
}

function updateSnakePosition() {
    const head = { ...snake[0] };

    switch (direction) {
        case 'up': head.y--; break;
        case 'down': head.y++; break;
        case 'left': head.x--; break;
        case 'right': head.x++; break;
    }

    const gridSize = canvas.width / tileSize;

    // tabrakan tembok
    if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
        endGame();
        return;
    }

    // tabrakan tubuh sendiri
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return;
        }
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        updateScoreDisplay();
        placeFood();
    } else {
        snake.pop();
    }
}

function placeFood() {
    food = {
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
    };
}

function endGame() {
    isGameOver = true;
    clearInterval(gameLoopInterval);

    if (score > topScore) {
        topScore = score;
    }

    updateLeaderboard();

    finalPlayerEl.textContent = username;
    finalScoreEl.textContent = score;

    gameOverScreen.classList.remove('hidden');
}

function draw() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * tileSize, food.y * tileSize, tileSize, tileSize);

    snake.forEach((part, index) => {
        if (index === 0) {
            drawSnakeHead(part);
        } else {
            drawSnakeBody(part);
        }
    });
}

function drawSnakeHead(head) {
    ctx.fillStyle = 'lime';
    ctx.fillRect(head.x * tileSize, head.y * tileSize, tileSize, tileSize);
}

function drawSnakeBody(part) {
    ctx.fillStyle = 'green';
    ctx.fillRect(part.x * tileSize, part.y * tileSize, tileSize, tileSize);
}

function updateScoreDisplay() {
    currentScoreEl.textContent = score;
    topScoreEl.textContent = topScore;
}

function updateLeaderboard() {
    leaderboard.push({ name: username, score: score });
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 5);

    leaderboardListEl.innerHTML = '';

    leaderboard.forEach(entry => {
        const li = document.createElement('li');

        // === PERBAIKAN DI SINI: pakai BACKTICK! ===
        li.innerHTML = `<span class="leaderboard-name">${entry.name}</span>: <span class="leaderboard-score">${entry.score}</span>`;

        leaderboardListEl.appendChild(li);
    });
}

// === Kontrol Gerakan ===
document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
        case 'w':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
        case 's':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
        case 'a':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
        case 'd':
            if (direction !== 'left') direction = 'right';
            break;
    }
});

// === Tombol Start ===
startButton.addEventListener('click', () => {
    username = usernameInput.value || 'Player';
    startScreen.classList.add('hidden');
    initGame();
});

// === Tombol Main Lagi ===
playAgainButton.addEventListener('click', () => {
    startScreen.classList.remove('hidden');
    gameOverScreen.classList.add('hidden');
});
