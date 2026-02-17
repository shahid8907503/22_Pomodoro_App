const timerEl = document.getElementById('timer');
const statusText = document.getElementById('status-text');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const modeBtns = document.querySelectorAll('.mode-btn');
const progressRing = document.getElementById('progress-ring');
const alarm = document.getElementById('alarm-sound');

// Circle Config
const radius = progressRing.r.baseVal.value;
const circumference = 2 * Math.PI * radius;

progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
progressRing.style.strokeDashoffset = 0;

let interval;
let totalTime = 1500; // 25 mins in seconds
let timeLeft = totalTime;
let isRunning = false;

// 1. Update the Ring Animation
function setProgress(percent) {
    const offset = circumference - (percent / 100) * circumference;
    progressRing.style.strokeDashoffset = offset;
}

// 2. Formatting Time (MM:SS)
function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    // Add leading zero
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    timerEl.innerHTML = `${minutes}:${seconds}`;
    
    // Update Tab Title
    document.title = `${minutes}:${seconds} - FocusFlow`;

    // Calculate Percentage for Ring
    const percentage = (timeLeft / totalTime) * 100;
    setProgress(percentage);

    if (timeLeft === 0) {
        clearInterval(interval);
        alarm.play();
        isRunning = false;
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
        statusText.innerHTML = "Time's up!";
    } else {
        timeLeft--;
    }
}

// 3. Button Events
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        interval = setInterval(updateTimer, 1000);
        isRunning = true;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-block';
        statusText.innerHTML = "Focus on the task...";
    }
});

pauseBtn.addEventListener('click', () => {
    clearInterval(interval);
    isRunning = false;
    startBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    statusText.innerHTML = "Paused";
});

resetBtn.addEventListener('click', () => {
    clearInterval(interval);
    isRunning = false;
    timeLeft = totalTime;
    updateTimer(); // Reset visual
    startBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    statusText.innerHTML = "Ready to start?";
    // Reset ring to full
    setProgress(100);
});

// 4. Mode Switching
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const mode = btn.getAttribute('data-mode');
        
        if (mode === 'focus') {
            totalTime = 1500; // 25 min
            statusText.innerHTML = "Time to focus!";
            progressRing.style.stroke = "#00b894";
        } else if (mode === 'short') {
            totalTime = 300; // 5 min
            statusText.innerHTML = "Take a short break";
            progressRing.style.stroke = "#0984e3";
        } else if (mode === 'long') {
            totalTime = 900; // 15 min
            statusText.innerHTML = "Take a long break";
            progressRing.style.stroke = "#6c5ce7";
        }

        // Reset timer when switching modes
        clearInterval(interval);
        isRunning = false;
        timeLeft = totalTime;
        
        // Manual reset display
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;
        timerEl.innerHTML = `${minutes}:${seconds}`;
        
        setProgress(100);
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
    });
});

// Initialize
setProgress(100);