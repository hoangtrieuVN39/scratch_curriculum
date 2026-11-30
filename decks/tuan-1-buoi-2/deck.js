/* PHÒNG THÍ NGHIỆM — Dừng kịch bản */
const PRACTICE_STEP_MS = 360;
const PRACTICE_STEPS = 6;
const PRACTICE_STEP_PX = 32;

const practiceSprite = document.getElementById('practiceSprite');
const practiceTag = document.getElementById('practiceTag');
const practiceFeedback = document.getElementById('practiceFeedback');
const practiceTrack = { id: 0, running: false };

function setPracticePos(px) {
  practiceSprite.style.transform = `translateX(${px}px)`;
}

async function runPractice() {
  const runId = ++practiceTrack.id;
  practiceTrack.running = true;
  setPracticePos(0);
  practiceTag.textContent = 'Đang chạy';
  practiceFeedback.textContent = 'Kịch bản đang chạy — bấm dừng giữa chừng để thử.';
  for (let step = 1; step <= PRACTICE_STEPS; step++) {
    await sleep(PRACTICE_STEP_MS);
    if (runId !== practiceTrack.id) return;
    setPracticePos(step * PRACTICE_STEP_PX);
    practiceTag.textContent = `Đã đi ${step * 10} bước`;
  }
  practiceTrack.running = false;
  practiceTag.textContent = 'Chạy xong';
  practiceFeedback.textContent = '✅ Kịch bản đã chạy hết 6 khối di chuyển.';
}

function stopPractice() {
  practiceTrack.id++;
  practiceTrack.running = false;
  practiceTag.textContent = 'Đã dừng';
  practiceFeedback.textContent = '⛔ dừng lại kịch bản này: mèo đứng lại ngay tại chỗ.';
}

function resetPractice() {
  practiceTrack.id++;
  practiceTrack.running = false;
  setPracticePos(0);
  practiceTag.textContent = 'Sẵn sàng';
  practiceFeedback.textContent = 'Quan sát mèo đi từng bước, rồi thử dừng giữa chừng.';
}

onClick('practiceRun', runPractice);
onClick('practiceStop', stopPractice);
onClick('practiceReset', resetPractice);
