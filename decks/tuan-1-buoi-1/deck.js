/* PHÒNG THÍ NGHIỆM — Chuỗi lệnh rô-bốt */
const ROBOT_STEP_MS = 420;
const ROBOT_STEPS = 3;
/* PHÒNG THÍ NGHIỆM — Khi bấm vào 🏳️ */
const FLAG_STEP_MS = 360;
const FLAG_STEPS = 3;
/* PHÒNG THÍ NGHIỆM — dừng lại */
const STOP_STEP_MS = 300;
const STOP_STEPS = 6;
const LAB_STEP_PX = 40;
const STOP_STEP_PX = 30;

function setLabSprite(el, px) {
  el.style.transform = `translateX(${px}px)`;
}

const robotSprite = document.getElementById('robotSprite');
const robotTag = document.getElementById('robotTag');
const robotFeedback = document.getElementById('robotFeedback');
let robotRunId = 0;

async function runRobot() {
  const runId = ++robotRunId;
  setLabSprite(robotSprite, 0);
  robotFeedback.textContent = 'Rô-bốt nhận lệnh…';
  for (let step = 1; step <= ROBOT_STEPS; step++) {
    robotTag.textContent = `Lệnh ${step}/${ROBOT_STEPS}`;
    await sleep(ROBOT_STEP_MS);
    if (runId !== robotRunId) return;
    setLabSprite(robotSprite, step * LAB_STEP_PX);
  }
  robotTag.textContent = 'Xong!';
  robotFeedback.textContent = '✅ Rô-bốt làm đúng thứ tự: lệnh 1 → 2 → 3.';
}

function resetRobot() {
  robotRunId++;
  setLabSprite(robotSprite, 0);
  robotTag.textContent = 'Sẵn sàng nhận lệnh';
  robotFeedback.textContent = 'Hãy bấm chạy thử.';
}

onClick('robotRun', runRobot);
onClick('robotReset', resetRobot);

const flagSprite = document.getElementById('flagSprite');
const flagTag = document.getElementById('flagTag');
const flagFeedback = document.getElementById('flagFeedback');
let flagRunId = 0;

async function runFlag() {
  const runId = ++flagRunId;
  setLabSprite(flagSprite, 0);
  flagTag.textContent = 'Cờ xanh đã được bấm';
  for (let step = 1; step <= FLAG_STEPS; step++) {
    await sleep(FLAG_STEP_MS);
    if (runId !== flagRunId) return;
    setLabSprite(flagSprite, step * LAB_STEP_PX);
    flagTag.textContent = `Đã đi ${step * 10} bước`;
  }
  flagFeedback.textContent = '✅ Kịch bản bắt đầu từ Khi bấm vào 🏳️ và đi tổng 30 bước.';
}

function resetFlag() {
  flagRunId++;
  setLabSprite(flagSprite, 0);
  flagTag.textContent = 'Đang đứng yên';
  flagFeedback.textContent = 'Bấm cờ để chạy kịch bản.';
}

onClick('flagRun', runFlag);
onClick('flagReset', resetFlag);

const stopCat = { sprite: document.getElementById('stopCat'), id: 0, running: false };
const stopDog = { sprite: document.getElementById('stopDog'), id: 0, running: false };
const stopStatus = document.getElementById('stopStatus');
const stopFeedback = document.getElementById('stopFeedback');

function refreshStopStatus() {
  const cat = stopCat.running ? 'Mèo đang chạy' : 'Mèo đã đứng';
  const dog = stopDog.running ? 'chó đang chạy' : 'chó đã đứng';
  stopStatus.textContent = `${cat} · ${dog}`;
}

async function runStopTrack(track) {
  const runId = ++track.id;
  track.running = true;
  setLabSprite(track.sprite, 0);
  refreshStopStatus();
  for (let step = 1; step <= STOP_STEPS; step++) {
    await sleep(STOP_STEP_MS);
    if (runId !== track.id) return;
    setLabSprite(track.sprite, step * STOP_STEP_PX);
  }
  track.running = false;
  refreshStopStatus();
}

/* Dừng = tăng id để vòng lặp bất đồng bộ tự thoát. */
function stopTrack(track) {
  track.id++;
  track.running = false;
}

function startStopLab() {
  stopFeedback.textContent = 'Cả hai kịch bản đang chạy cùng lúc.';
  runStopTrack(stopCat);
  runStopTrack(stopDog);
}

function stopCatOnly() {
  stopTrack(stopCat);
  refreshStopStatus();
  stopFeedback.textContent = '⏸️ dừng lại kịch bản này chỉ dừng mèo; chó vẫn đi tiếp.';
}

function stopEverything() {
  stopTrack(stopCat);
  stopTrack(stopDog);
  refreshStopStatus();
  stopFeedback.textContent = '⛔ dừng lại tất cả dừng mọi kịch bản — cả mèo và chó đều đứng lại.';
}

function resetStopLab() {
  stopTrack(stopCat);
  stopTrack(stopDog);
  setLabSprite(stopCat.sprite, 0);
  setLabSprite(stopDog.sprite, 0);
  stopStatus.textContent = 'Chưa chạy';
  stopFeedback.textContent = 'Bấm cờ, rồi thử từng nút dừng để so sánh.';
}

onClick('stopStart', startStopLab);
onClick('stopCatOnly', stopCatOnly);
onClick('stopAll', stopEverything);
onClick('stopReset', resetStopLab);
