// 🐍 贪食蛇游戏 - 完整版
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
const startBtn = document.getElementById('startBtn');

// 游戏配置
const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;
const GAME_SPEED = 100; // 毫秒

// 游戏状态
let snake = [];
let food = {};
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameLoop = null;
let isRunning = false;

// 初始化
highScoreEl.textContent = highScore;

// 初始化蛇
function initSnake() {
    snake = [
        { x: 5, y: 10 },
        { x: 4, y: 10 },
        { x: 3, y: 10 }
    ];
}

// 生成食物
function spawnFood() {
    do {
        food = {
            x: Math.floor(Math.random() * TILE_COUNT),
            y: Math.floor(Math.random() * TILE_COUNT)
        };
    } while (snake.some(seg => seg.x === food.x && seg.y === food.y));
}

// 绘制游戏
function draw() {
    // 清空画布
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制网格（可选，增加视觉效果）
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.1)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= TILE_COUNT; i++) {
        ctx.beginPath();
        ctx.moveTo(i * GRID_SIZE, 0);
        ctx.lineTo(i * GRID_SIZE, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * GRID_SIZE);
        ctx.lineTo(canvas.width, i * GRID_SIZE);
        ctx.stroke();
    }
    
    // 绘制蛇
    snake.forEach((segment, index) => {
        const isHead = index === 0;
        const gradient = ctx.createRadialGradient(
            segment.x * GRID_SIZE + GRID_SIZE / 2,
            segment.y * GRID_SIZE + GRID_SIZE / 2,
            0,
            segment.x * GRID_SIZE + GRID_SIZE / 2,
            segment.y * GRID_SIZE + GRID_SIZE / 2,
            GRID_SIZE / 2
        );
        
        if (isHead) {
            gradient.addColorStop(0, '#00ff88');
            gradient.addColorStop(1, '#00cc6a');
        } else {
            const alpha = 1 - (index / snake.length) * 0.5;
            gradient.addColorStop(0, `rgba(0, 255, 136, ${alpha})`);
            gradient.addColorStop(1, `rgba(0, 200, 100, ${alpha})`);
        }
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(
            segment.x * GRID_SIZE + 1,
            segment.y * GRID_SIZE + 1,
            GRID_SIZE - 2,
            GRID_SIZE - 2,
            isHead ? 6 : 4
        );
        ctx.fill();
        
        // 蛇头眼睛
        if (isHead) {
            ctx.fillStyle = '#1a1a2e';
            const eyeSize = 3;
            const eyeOffset = 5;
            
            if (direction.x === 1) { // 向右
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 14, segment.y * GRID_SIZE + 7, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 14, segment.y * GRID_SIZE + 13, eyeSize, 0, Math.PI * 2);
                ctx.fill();
            } else if (direction.x === -1) { // 向左
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 6, segment.y * GRID_SIZE + 7, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 6, segment.y * GRID_SIZE + 13, eyeSize, 0, Math.PI * 2);
                ctx.fill();
            } else if (direction.y === -1) { // 向上
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 7, segment.y * GRID_SIZE + 6, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 13, segment.y * GRID_SIZE + 6, eyeSize, 0, Math.PI * 2);
                ctx.fill();
            } else { // 向下
                ctx.beginPath();
                ctx.arc(segment.x * GRID_SIZE + 7, segment.y * GRID_SIZE + 14, eyeSize, 0, Math.PI * 2);
                ctx.arc(segment.x * GRID_SIZE + 13, segment.y * GRID_SIZE + 14, eyeSize, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    });
    
    // 绘制食物（苹果样式）
    ctx.fillStyle = '#ff4757';
    ctx.beginPath();
    ctx.arc(
        food.x * GRID_SIZE + GRID_SIZE / 2,
        food.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // 食物高光
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.beginPath();
    ctx.arc(
        food.x * GRID_SIZE + GRID_SIZE / 2 - 3,
        food.y * GRID_SIZE + GRID_SIZE / 2 - 3,
        3,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // 食物叶子
    ctx.fillStyle = '#2ed573';
    ctx.beginPath();
    ctx.ellipse(
        food.x * GRID_SIZE + GRID_SIZE / 2 + 3,
        food.y * GRID_SIZE + 3,
        4,
        2,
        Math.PI / 4,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// 更新游戏状态
function update() {
    direction = { ...nextDirection };
    
    // 计算新头部位置
    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };
    
    // 检测碰撞 - 墙壁
    if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
        gameOver();
        return;
    }
    
    // 检测碰撞 - 自身
    if (snake.some(seg => seg.x === head.x && seg.y === head.y)) {
        gameOver();
        return;
    }
    
    // 移动蛇
    snake.unshift(head);
    
    // 检测食物碰撞
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreEl.textContent = score;
        spawnFood();
        
        // 加速效果
        if (score % 50 === 0 && GAME_SPEED > 50) {
            clearInterval(gameLoop);
            gameLoop = setInterval(gameStep, Math.max(50, GAME_SPEED - score / 10));
        }
    } else {
        snake.pop();
    }
}

// 游戏步进
function gameStep() {
    update();
    draw();
}

// 游戏结束
function gameOver() {
    isRunning = false;
    clearInterval(gameLoop);
    gameLoop = null;
    
    // 更新最高分
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore);
        highScoreEl.textContent = highScore;
    }
    
    // 绘制结束画面
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#ff4757';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('游戏结束!', canvas.width / 2, canvas.height / 2 - 40);
    
    ctx.fillStyle = '#00ff88';
    ctx.font = '24px Arial';
    ctx.fillText(`得分: ${score}`, canvas.width / 2, canvas.height / 2 + 10);
    
    if (score >= highScore && score > 0) {
        ctx.fillStyle = '#ffd700';
        ctx.font = '20px Arial';
        ctx.fillText('🏆 新纪录!', canvas.width / 2, canvas.height / 2 + 45);
    }
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '16px Arial';
    ctx.fillText('点击按钮重新开始', canvas.width / 2, canvas.height / 2 + 80);
    
    startBtn.textContent = '🔄 重新开始';
}

// 开始游戏
function startGame() {
    if (isRunning) return;
    
    isRunning = true;
    score = 0;
    scoreEl.textContent = score;
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    
    initSnake();
    spawnFood();
    draw();
    
    startBtn.textContent = '🎮 游戏中...';
    startBtn.disabled = true;
    
    gameLoop = setInterval(gameStep, GAME_SPEED);
    
    setTimeout(() => {
        startBtn.disabled = false;
    }, 500);
}

// 键盘控制
function handleKeydown(e) {
    if (!isRunning) return;
    
    const key = e.key.toLowerCase();
    
    switch (key) {
        case 'arrowup':
        case 'w':
            if (direction.y !== 1) nextDirection = { x: 0, y: -1 };
            e.preventDefault();
            break;
        case 'arrowdown':
        case 's':
            if (direction.y !== -1) nextDirection = { x: 0, y: 1 };
            e.preventDefault();
            break;
        case 'arrowleft':
        case 'a':
            if (direction.x !== 1) nextDirection = { x: -1, y: 0 };
            e.preventDefault();
            break;
        case 'arrowright':
        case 'd':
            if (direction.x !== -1) nextDirection = { x: 1, y: 0 };
            e.preventDefault();
            break;
    }
}

// 移动端控制
document.getElementById('upBtn')?.addEventListener('click', () => {
    if (isRunning && direction.y !== 1) nextDirection = { x: 0, y: -1 };
});
document.getElementById('downBtn')?.addEventListener('click', () => {
    if (isRunning && direction.y !== -1) nextDirection = { x: 0, y: 1 };
});
document.getElementById('leftBtn')?.addEventListener('click', () => {
    if (isRunning && direction.x !== 1) nextDirection = { x: -1, y: 0 };
});
document.getElementById('rightBtn')?.addEventListener('click', () => {
    if (isRunning && direction.x !== -1) nextDirection = { x: 1, y: 0 };
});

// 触摸滑动控制
let touchStartX = 0;
let touchStartY = 0;

canvas.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

canvas.addEventListener('touchend', (e) => {
    if (!isRunning) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    
    if (Math.abs(diffX) > Math.abs(diffY)) {
        // 水平滑动
        if (diffX > 30 && direction.x !== -1) {
            nextDirection = { x: 1, y: 0 };
        } else if (diffX < -30 && direction.x !== 1) {
            nextDirection = { x: -1, y: 0 };
        }
    } else {
        // 垂直滑动
        if (diffY > 30 && direction.y !== -1) {
            nextDirection = { x: 0, y: 1 };
        } else if (diffY < -30 && direction.y !== 1) {
            nextDirection = { x: 0, y: -1 };
        }
    }
});

// 事件绑定
document.addEventListener('keydown', handleKeydown);
startBtn.addEventListener('click', startGame);

// 初始绘制
initSnake();
spawnFood();
draw();

// 绘制开始提示
ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = '#00ff88';
ctx.font = 'bold 28px Arial';
ctx.textAlign = 'center';
ctx.fillText('点击按钮开始游戏', canvas.width / 2, canvas.height / 2);
