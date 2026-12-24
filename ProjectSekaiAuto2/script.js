
const status = document.getElementById("status");
const countDisplay = document.getElementById("count");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

const speedSelect = document.getElementById("speed");
const targetInput = document.getElementById("target");

let count = 0;
let timer = null;
let running = false;

function getTarget() {
  const value = Number(targetInput.value);
  return Math.max(1, Math.min(9999, value || 100));
}

function updateDisplay() {
  const target = getTarget();
  const percentage = Math.min(100, (count / target) * 100);

  countDisplay.textContent = count;
  progressText.textContent = `${count} / ${target}`;
  progressBar.style.width = percentage + "%";
}

function stop() {
  running = false;

  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }

  status.textContent = "STOPPED";
  status.style.color = "#ed6379";

  startButton.disabled = false;
  stopButton.disabled = true;
}

function tick() {
  count++;
  updateDisplay();

  if (count >= getTarget()) {
    stop();
    status.textContent = "COMPLETED";
    status.style.color = "#62c9ff";
  }
}

function restartTimer() {
  if (timer !== null) {
    clearInterval(timer);
  }

  timer = setInterval(tick, Number(speedSelect.value));
}

function start() {
  if (running) return;

  if (count >= getTarget()) {
    count = 0;
    updateDisplay();
  }

  running = true;

  status.textContent = "RUNNING";
  status.style.color = "#55dca8";

  startButton.disabled = true;
  stopButton.disabled = false;

  restartTimer();
}

function reset() {
  stop();

  count = 0;
  updateDisplay();

  status.textContent = "READY";
  status.style.color = "#55dca8";
}

startButton.addEventListener("click", start);
stopButton.addEventListener("click", stop);
resetButton.addEventListener("click", reset);

speedSelect.addEventListener("change", () => {
  if (running) {
    restartTimer();
  }
});

targetInput.addEventListener("change", () => {
  updateDisplay();

  if (running && count >= getTarget()) {
    stop();
    status.textContent = "COMPLETED";
    status.style.color = "#62c9ff";
  }
});

updateDisplay();
