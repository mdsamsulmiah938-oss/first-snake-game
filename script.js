const gameBoard = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let direction = 'right';
let score = 0;
let gameLoopInterval;
let isGameOver = false;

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

function moveSnake() {
    const head = { ...snake[0] };
    switch (direction) {
        case 'up': head.y--; break;
        case 'down': head.y++; break;
        case 'left': head.x--; break;
        case 'right': head.x++; break;
    }
    snake.unshift(head);
}

function checkCollision() {
    const head = snake[0];

    // Wall collision
    if (head.x < 1 || head.x > gridSize || head.y < 1 || head.y > gridSize) {
        endGame();
        return;
    }

    // Self collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return;
        }
    }

    // Food collision
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }
}

function generateFood() {
    food.x = Math.floor(Math.random() * gridSize) + 1;
    food.y = Math.floor(Math.random() * gridSize) + 1;

    // Ensure food doesn't spawn on the snake
    while (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
        food.x = Math.floor(Math.random() * gridSize) + 1;
        food.y = Math.floor(Math.random() * gridSize) + 1;
    }
}

function handleKeyPress(event) {
    const key = event.key;
    if (key.startsWith('Arrow')) {
        event.preventDefault();
        const newDirection = key.substring(5).toLowerCase();
        
        const oppositeDirections = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };

        if (direction !== oppositeDirections[newDirection]) {
            direction = newDirection;
        }
    }
}


function gameLoop() {
    if (isGameOver) return;

    moveSnake();
    checkCollision();
    draw();
}

function startGame() {
    isGameOver = false;
    snake = [{ x: 10, y: 10 }];
    direction = 'right';
    score = 0;
    scoreDisplay.textContent = score;
    
    const gameOverDisplay = document.getElementById('game-over');
    if (gameOverDisplay) {
        gameOverDisplay.style.display = 'none';
    }

    generateFood();
    gameLoopInterval = setInterval(gameLoop, 200); 
}

function endGame() {
    isGameOver = true;
    clearInterval(gameLoopInterval);
    const gameOverEl = document.createElement('div');
    gameOverEl.id = 'game-over';
    gameOverEl.innerHTML = `GAME OVER<br>Score: ${score}<br><br><small>Press any key to restart</small>`;
    gameOverEl.style.display = 'block';
    document.body.appendChild(gameOverEl);
}


document.addEventListener('keydown', (e) => {
    if (isGameOver) {
        const gameOverDisplay = document.getElementById('game-over');
        if (gameOverDisplay) {
            gameOverDisplay.remove();
        }
        startGame();
    } else {
        handleKeyPress(e);
    }
});

startGame();
