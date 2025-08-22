console.log("from script file");const gameBoard = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('start-button');
const messageDisplay = document.getElementById('message');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let direction = 'right';
let score = 0;
let isGameOver = false;
let gameInterval;

function draw() {
    gameBoard.innerHTML = '';
    drawSnake();
    drawFood();
}

function drawSnake() {
    snake.forEach(segment => {
        const snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = segment.y;
        snakeElement.style.gridColumnStart = segment.x;
        snakeElement.classList.add('snake');
        gameBoard.appendChild(snakeElement);
    });
}

function drawFood() {
    const foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    gameBoard.appendChild(foodElement);
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * gridSize) + 1,
        y: Math.floor(Math.random() * gridSize) + 1
    };
}

function move() {
    if (isGameOver) return;

    const head = { ...snake[0] };

    switch (direction) {
        case 'up':
            head.y--;
            break;
        case 'down':
            head.y++;
            break;
        case 'left':
            head.x--;
            break;
        case 'right':
            head.x++;
            break;
    }

    // Periksa tabrakan dengan batas
    if (head.x < 1 || head.x > gridSize || head.y < 1 || head.y > gridSize) {
        endGame();
        return;
    }

    // Periksa tabrakan dengan diri sendiri
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        endGame();
        return;
    }

    snake.unshift(head);

    // Periksa tabrakan dengan makanan
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreDisplay.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }

    draw();
}

function endGame() {
    isGameOver = true;
    clearInterval(gameInterval);
    messageDisplay.textContent = `Game Selesai! Skor Anda: ${score}`;
    messageDisplay.classList.remove('hidden');
    startButton.textContent = 'Mulai Ulang';
}

function resetGame() {
    snake = [{ x: 10, y: 10 }];
    direction = 'right';
    score = 0;
    scoreDisplay.textContent = score;
    isGameOver = false;
    messageDisplay.classList.add('hidden');
    startButton.textContent = 'Mulai Game';
    generateFood();
    draw();
}

function startGame() {
    resetGame();
    gameInterval = setInterval(move, 100);
}

document.addEventListener('keydown', e => {
    if (isGameOver) return;

    switch (e.key) {
        case 'ArrowUp':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') direction = 'right';
            break;
    }
});

startButton.addEventListener('click', startGame);

// Inisialisasi awal
generateFood();
draw();