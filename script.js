const WORK_TIME = 25 ;
const SHORT_BREAK = 5;
const LONG_BREAK = 15 ;

let timeLeft = WORK_TIME;
let timerId = null; // Đổi thống nhất thành timerId
let sessions = 0;
let currentMode = 'WORK';

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const statusBadge = document.getElementById('status');
const sessionCount = document.getElementById('session-count');
const alarm = document.getElementById('alarm-sound');

function updateUI() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const display = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    timerDisplay.innerText = display;
    document.title = `${display} - ${statusBadge.innerText}`;
}

function switchMode() {
    if (alarm) alarm.play();
    
    if (currentMode === 'WORK') {
        sessions++;
        sessionCount.innerText = sessions;
        if (sessions % 4 === 0) {
            currentMode = 'LONG';
            timeLeft = LONG_BREAK;
            statusBadge.innerText = 'Long Break'; // Sửa innerTEXT -> innerText
            document.body.className = 'long-break';
        } else {
            currentMode = 'SHORT';
            timeLeft = SHORT_BREAK;
            statusBadge.innerText = 'Short Break';
            document.body.className = 'short-break';
        }
    } else {
        currentMode = 'WORK';
        timeLeft = WORK_TIME;
        statusBadge.innerText = 'Focus Time';
        document.body.className = '';
    }
    updateUI();
    stopTimer();
}

function startTimer() {
    if (timerId) return;

    startBtn.innerText = 'Pause';
    timerId = setInterval(() => {
        timeLeft--;
        updateUI();
        if (timeLeft <= 0) {
            switchMode();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
    timerId = null;
    startBtn.innerText = 'Start';
}

startBtn.addEventListener('click', () => {
    if (timerId) {
        stopTimer();
    } else {
        startTimer();
    }
});

document.getElementById('reset-btn').addEventListener('click', () => {
    stopTimer();
    timeLeft = WORK_TIME;
    currentMode = 'WORK';
    statusBadge.innerText = 'Focus Time';
    document.body.className = '';
    updateUI();
});

// Chạy lần đầu
updateUI();