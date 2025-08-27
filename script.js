// Dapatkan elemen dari HTML
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('startButton');
const gameOverMessage = document.getElementById('gameOverMessage');

let score = 0;
let balloons = [];
let gameInterval;
let isGameOver = false;

// Fungsi untuk membuat balon baru
function createBalloon() {
    const radius = 20;
    const x = Math.random() * (canvas.width - radius * 2) + radius;
    const y = canvas.height + radius;
    const speed = Math.random() * 1.5 + 1;
    const color = `hsl(${Math.random() * 360}, 70%, 50%)`;
    balloons.push({ x, y, radius, speed, color });
}

// Fungsi untuk menggambar semua balon
function drawBalloons() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    balloons.forEach(balloon => {
        ctx.beginPath();
        ctx.arc(balloon.x, balloon.y, balloon.radius, 0, Math.PI * 2);
        ctx.fillStyle = balloon.color;
        ctx.fill();
        ctx.closePath();
    });
}

// Fungsi untuk menggerakkan balon
function moveBalloons() {
    balloons.forEach(balloon => {
        balloon.y -= balloon.speed;
    });
    // Hapus balon yang keluar dari layar
    balloons = balloons.filter(balloon => balloon.y + balloon.radius > 0);
}

// Fungsi utama game loop
function gameLoop() {
    if (isGameOver) return;
    moveBalloons();
    drawBalloons();
    requestAnimationFrame(gameLoop);
}

// Fungsi untuk menangani klik mouse
function handleClick(event) {
    if (isGameOver) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    balloons = balloons.filter(balloon => {
        const distance = Math.sqrt(Math.pow(clickX - balloon.x, 2) + Math.pow(clickY - balloon.y, 2));
        if (distance <= balloon.radius) {
            score++;
            scoreDisplay.textContent = score;
            return false; // Hapus balon yang ditembak
        }
        return true;
    });
}

// Memulai permainan
function startGame() {
    score = 0;
    balloons = [];
    isGameOver = false;
    scoreDisplay.textContent = score;
    gameOverMessage.style.display = 'none';

    gameInterval = setInterval(() => {
        createBalloon();
    }, 1000); // Buat balon baru setiap 1 detik
    
    // Atur timer permainan
    setTimeout(() => {
        clearInterval(gameInterval);
        isGameOver = true;
        gameOverMessage.style.display = 'block';
    }, 60000); // Permainan berlangsung 60 detik

    gameLoop();
}

startButton.addEventListener('click', startGame);
canvas.addEventListener('click', handleClick);