const SCORE_WIN_TARGET = 3;
const SCORE_START_LIVES = 2;
const SCORE_STEP_MS = 180;
const scoreRun = createRunGuard();
let scoreValue = 0;
let scoreLives = SCORE_START_LIVES;
const scoreValueEl = document.getElementById('scoreValue');
const scoreStatus = document.getElementById('scoreStatus');
const scoreFeedback = document.getElementById('scoreFeedback');
function renderScore() {
  scoreValueEl.textContent = `Điểm: ${scoreValue} / ${SCORE_WIN_TARGET} · Mạng: ${scoreLives}`;
}
async function changeScore(delta) {
  const id = scoreRun.next();
  await sleep(SCORE_STEP_MS);
  if (!scoreRun.alive(id)) return;
  if (delta > 0) scoreValue = Math.min(SCORE_WIN_TARGET, scoreValue + delta);
  else scoreLives = Math.max(0, scoreLives - 1);
  renderScore();
  if (scoreValue >= SCORE_WIN_TARGET) {
    scoreStatus.textContent = '🏆 Bạn thắng!';
    scoreFeedback.textContent = 'Đúng: đạt đủ Điểm thì dừng game bằng dừng lại [tất cả].';
    bumpEl(scoreFeedback, 'bounce');
  } else if (scoreLives === 0) {
    scoreStatus.textContent = '💥 Game Over';
    scoreFeedback.textContent = 'Đúng: Mạng = 0 là luật thua, cần hiện màn hình kết thúc.';
    bumpEl(scoreFeedback, 'shake');
  } else {
    scoreStatus.textContent = 'Đang chơi…';
    scoreFeedback.textContent = delta > 0 ? 'Điểm tăng đúng một lần.' : 'Mất một mạng, game vẫn còn tiếp tục.';
  }
}
onClick('btnScoreCollect', () => changeScore(1));
onClick('btnScoreMiss', () => changeScore(-1));
onClick('btnScoreReset', () => { scoreRun.cancel(); scoreValue = 0; scoreLives = SCORE_START_LIVES; scoreStatus.textContent = 'Đã làm lại'; scoreFeedback.textContent = 'Điểm đạt 3 thì thắng; Mạng về 0 thì thua.'; renderScore(); });
renderScore();
