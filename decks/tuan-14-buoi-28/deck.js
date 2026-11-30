const MOVE_STEP_PX = 24;
const MOVE_MIN_X = -120;
const MOVE_MAX_X = 120;
let moveX = 0;
const moveStage = document.getElementById('moveStage');
const moveFeedback = document.getElementById('moveFeedback');
function renderMove() { moveStage.textContent = `🧑 Sprite ở x = ${moveX}`; }
function shiftMove(delta) {
  moveX = Math.max(MOVE_MIN_X, Math.min(MOVE_MAX_X, moveX + delta));
  renderMove();
  moveFeedback.textContent = moveX === MOVE_MIN_X || moveX === MOVE_MAX_X ? '🧱 Chạm biên: cần bật lại nếu chạm cạnh.' : '✅ thay đổi x một lượng đang điều khiển sprite.';
}
onClick('moveLeft', () => shiftMove(-MOVE_STEP_PX));
onClick('moveRight', () => shiftMove(MOVE_STEP_PX));
onClick('moveReset', () => { moveX = 0; renderMove(); moveFeedback.textContent = 'Bấm phím ảo để thử thay đổi x.'; });
renderMove();
