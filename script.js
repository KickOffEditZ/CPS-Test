let clicks = 0;
let bestCPS = 0;
let timer = 5;
let interval;
let timerStarted = false;

const clickBtn = document.getElementById("clickBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");
const cpsDisplay = document.getElementById("cps");
const best = document.getElementById("bestCPS");
const timeDisplay = document.getElementById("timeDisplay");
const timerBar = document.getElementById("timerBar");

const mainMenu = document.getElementById("mainMenu");
const gameScreen = document.getElementById("gameScreen");
const playBtn = document.getElementById("playBtn");

// ---------- MAIN MENU ----------
playBtn.addEventListener("click", () => {
    mainMenu.style.display = "none";
    gameScreen.style.display = "block";
});

// ---------- CPS GAME ----------
clickBtn.addEventListener("click", () => {
    if (!timerStarted) {
        timerStarted = true;
        interval = setInterval(() => {
            timer -= 0.1;
            timer = Math.max(timer, 0);
            timeDisplay.textContent = timer.toFixed(1);
            timerBar.style.width = (timer/5*100) + "%";

            if (timer <= 0) {
                clearInterval(interval);
                clickBtn.disabled = true;
                let cps = (clicks / 5).toFixed(2);
                result.textContent = `Time's up! CPS: ${cps}`;
                cpsDisplay.textContent = `Average CPS: ${cps}`;
                if (cps > bestCPS) bestCPS = cps;
                best.textContent = `Best CPS: ${bestCPS}`;
            }
        }, 100);
    }

    if(timerStarted && timer > 0){
        clicks++;
        result.textContent = `Clicks: ${clicks}`;
        cpsDisplay.textContent = `CPS: ${(clicks/(5-timer)).toFixed(2)}`;
    }
});

// ---------- RESET ----------
resetBtn.addEventListener("click", () => {
    clearInterval(interval);
    clicks = 0;
    timer = 5;
    timerStarted = false;
    clickBtn.disabled = false;
    result.textContent = `Clicks: 0`;
    cpsDisplay.textContent = `CPS: 0`;
    timeDisplay.textContent = timer;
    timerBar.style.width = "100%";
});



