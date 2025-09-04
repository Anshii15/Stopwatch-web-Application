document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const minutesElem = document.getElementById('minutes');
    const secondsElem = document.getElementById('seconds');
    const centisecondsElem = document.getElementById('centiseconds');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const resetBtn = document.getElementById('resetBtn');
    const lapBtn = document.getElementById('lapBtn');
    const lapsList = document.getElementById('laps-list');

    // Stopwatch state
    let minutes = 0;
    let seconds = 0;
    let centiseconds = 0;
    let interval = null;
    let lapCounter = 1;

    // --- Event Listeners ---
    startBtn.addEventListener('click', startTimer);
    stopBtn.addEventListener('click', stopTimer);
    resetBtn.addEventListener('click', resetTimer);
    lapBtn.addEventListener('click', recordLap);

    // --- Core Functions ---
    function startTimer() {
        if (interval) return; // Prevent multiple intervals
        
        interval = setInterval(updateTimer, 10);
    }

    function stopTimer() {
        clearInterval(interval);
        interval = null;
    }

    function resetTimer() {
        stopTimer();
        minutes = 0;
        seconds = 0;
        centiseconds = 0;
        lapCounter = 1;
        updateDisplay();
        lapsList.innerHTML = ''; // Clear the laps list
    }

    function recordLap() {
        if (!interval) return; // Can't record a lap if the timer isn't running
        
        const lapTime = `${pad(minutes)}:${pad(seconds)}:${pad(centiseconds)}`;
        
        const li = document.createElement('li');
        
        const lapLabelSpan = document.createElement('span');
        lapLabelSpan.className = 'lap-label';
        lapLabelSpan.textContent = `Lap ${lapCounter++}`;

        const lapTimeSpan = document.createElement('span');
        lapTimeSpan.textContent = lapTime;
        
        li.appendChild(lapLabelSpan);
        li.appendChild(lapTimeSpan);
        
        lapsList.prepend(li); // Add the newest lap to the top
    }

    // --- Helper Functions ---
    function updateTimer() {
        centiseconds++;
        if (centiseconds >= 100) {
            centiseconds = 0;
            seconds++;
            if (seconds >= 60) {
                seconds = 0;
                minutes++;
            }
        }
        updateDisplay();
    }

    function updateDisplay() {
        minutesElem.textContent = pad(minutes);
        secondsElem.textContent = pad(seconds);
        centisecondsElem.textContent = pad(centiseconds);
    }

    // Adds a leading zero to numbers less than 10
    function pad(number) {
        return number < 10 ? '0' + number : number;
    }
});