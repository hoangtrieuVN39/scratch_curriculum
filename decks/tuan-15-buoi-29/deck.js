onClick('btnWarmupLab', () => {
  const feedback = document.getElementById('warmupLabFeedback');
  feedback.textContent = 'Đúng: bản sao phải có xóa bản sao này để game không đầy bộ nhớ.';
  bumpEl(feedback, 'bounce');
});
const CLONE_DROP_MS = 400;
const CLONE_STEP_MS = 90;
const cloneRun = createRunGuard();
const cloneItem = document.getElementById('cloneItem');
const cloneStatus = document.getElementById('cloneStatus');
const cloneFeedback = document.getElementById('cloneFeedback');
async function runClone(withWait) {
  const id = cloneRun.next();
  cloneItem.classList.remove('gone');
  cloneStatus.textContent = withWait ? 'Bản sao xuất hiện cách đều…' : 'Bản sao dồn quá nhanh…';
  for (let step = 0; step < 5; step++) {
    await sleep(withWait ? CLONE_DROP_MS : CLONE_STEP_MS);
    if (!cloneRun.alive(id)) return;
  }
  cloneItem.classList.add('gone');
  cloneFeedback.textContent = withWait ? 'Đúng: có khoảng đợi nên các bản sao tách nhau rõ.' : 'Chưa đúng: thiếu đợi làm bản sao dồn dập, game nặng hơn.';
  bumpEl(cloneFeedback, withWait ? 'bounce' : 'shake');
}
onClick('btnCloneGood', () => runClone(true));
onClick('btnCloneBad', () => runClone(false));
onClick('btnCloneReset', () => { cloneRun.cancel(); cloneItem.classList.remove('gone'); cloneStatus.textContent = 'Đã làm lại'; cloneFeedback.textContent = 'Bấm một nút để chạy lại mô phỏng.'; });
const COLLISION_MOVE_MS = 380;
const collisionRun = createRunGuard();
const collisionStar = document.getElementById('collisionStar');
const collisionFeedback = document.getElementById('collisionFeedback');
async function runCollision(hit) {
  const id = collisionRun.next();
  collisionStar.classList.remove('hit', 'miss');
  await sleep(COLLISION_MOVE_MS);
  if (!collisionRun.alive(id)) return;
  collisionStar.classList.add(hit ? 'hit' : 'miss');
  collisionFeedback.textContent = hit ? 'Đúng: chạm nhân vật → xóa bản sao ngay.' : 'Chưa đúng: trượt qua thì bản sao vẫn tiếp tục rơi.';
  bumpEl(collisionFeedback, hit ? 'bounce' : 'shake');
}
onClick('btnCollisionHit', () => runCollision(true));
onClick('btnCollisionMiss', () => runCollision(false));
onClick('btnCollisionReset', () => { collisionRun.cancel(); collisionStar.classList.remove('hit', 'miss'); collisionFeedback.textContent = 'Bấm thử để xem xóa bản sao sau va chạm.'; });
