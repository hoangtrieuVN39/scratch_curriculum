const STORY_STEP_MS = 420;
const STORY_FRAME_TEXT = ['🎮 Khung 1: Bắt đầu', '🏃 Khung 2: Vào trận', '⭐ Khung 3: Cao trào', '🏆 Khung 4: Kết thúc'];
const storyStage = document.getElementById('storyStage');
const storyFeedback = document.getElementById('storyFeedback');
const storyButtons = ['storyRun', 'storySkip', 'storyReset'].map(id => document.getElementById(id));
const storyGuard = createRunGuard();
function resetStory() {
  storyGuard.next();
  storyStage.textContent = STORY_FRAME_TEXT[0];
  storyFeedback.textContent = 'Bấm một nút để xem câu chuyện chạy như thế nào.';
  storyButtons.slice(0, 2).forEach(btn => { btn.disabled = false; });
}
async function runStory(skipPeak) {
  const runId = storyGuard.next();
  storyButtons.slice(0, 2).forEach(btn => { btn.disabled = true; });
  const frames = skipPeak ? [0, 1, 3] : [0, 1, 2, 3];
  for (const frame of frames) {
    if (!storyGuard.alive(runId)) return;
    storyStage.textContent = STORY_FRAME_TEXT[frame];
    await sleep(STORY_STEP_MS);
  }
  if (!storyGuard.alive(runId)) return;
  storyFeedback.textContent = skipPeak ? '⚠️ Thiếu cao trào: người chơi chưa thấy hành động chính.' : '✅ Đủ 4 khung: bắt đầu → chơi → cao trào → kết quả.';
  storyButtons.slice(0, 2).forEach(btn => { btn.disabled = false; });
}
onClick('storyRun', () => runStory(false));
onClick('storySkip', () => runStory(true));
onClick('storyReset', resetStory);
resetStory();
