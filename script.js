const container = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');

let score = 0;
let timeLeft = 30;
let gameActive = false;
let gameInterval;
let spawnInterval;

// 빵 종류 및 점수 설정
const breadTypes = [
    { icon: '🍪', bonus: 10 }, // 쿠키는 보너스 10점
    { icon: '🥐', bonus: 1 },
    { icon: '🥯', bonus: 1 },
    { icon: '🥖', bonus: 1 },
    { icon: '🍞', bonus: 1 }
];

function spawnBread() {
    if (!gameActive) return;

    const bread = document.createElement('div');
    const type = breadTypes[Math.floor(Math.random() * breadTypes.length)];
    
    bread.className = 'bread';
    bread.innerText = type.icon;
    
    // 컨테이너 범위 안에서 랜덤 위치 계산
    const maxX = container.clientWidth - 60;
    const maxY = container.clientHeight - 60;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    
    bread.style.left = `${x}px`;
    bread.style.top = `${y}px`;

    // 클릭 이벤트 (빵을 클릭했을 때)
    bread.onmousedown = (e) => {
        e.stopPropagation();
        score += type.bonus;
        scoreDisplay.innerText = score;
        
        // 클릭 피드백 (사라지는 효과)
        bread.style.transform = 'scale(0)';
        setTimeout(() => bread.remove(), 100);
    };

    container.appendChild(bread);

    // 0.9초 뒤 자동 삭제 (클릭 못했을 경우)
    setTimeout(() => {
        if (bread.parentNode) {
            bread.remove();
        }
    }, 900);
}

function startGame() {
    // 초기화
    score = 0;
    timeLeft = 30;
    gameActive = true;
    scoreDisplay.innerText = score;
    timerDisplay.innerText = timeLeft;
    startBtn.style.visibility = 'hidden'; // 게임 중엔 시작 버튼 숨김
    container.innerHTML = '';

    // 0.7초마다 빵 생성 (1초 이내 등장 조건)
    spawnInterval = setInterval(spawnBread, 700);

    // 1초마다 타이머 감소
    gameInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    gameActive = false;
    clearInterval(gameInterval);
    clearInterval(spawnInterval);
    
    alert(`시간 종료! 🍞\n최종 점수: ${score}점`);
    
    startBtn.style.visibility = 'visible';
    startBtn.innerText = '다시 도전하기';
}

startBtn.addEventListener('click', startGame);