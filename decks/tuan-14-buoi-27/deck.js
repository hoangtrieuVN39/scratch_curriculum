const PLAN_STEP_MS = 360;
const PLAN_STEPS = ['📋 Storyboard → danh sách sprite', '🎨 Sprite: NhanVatChinh', '⭐ Sprite: NgoiSao', '🧮 Biến: Điểm + Mạng', '🧱 Khối lệnh: di chuyển + chạm'];
const planStage = document.getElementById('planStage');
const planFeedback = document.getElementById('planFeedback');
const planGuard = createRunGuard();
async function runPlan() {
  const runId = planGuard.next();
  document.getElementById('planRun').disabled = true;
  for (const step of PLAN_STEPS) {
    if (!planGuard.alive(runId)) return;
    planStage.textContent = step;
    await sleep(PLAN_STEP_MS);
  }
  if (planGuard.alive(runId)) planFeedback.textContent = '✅ Bản vẽ đã thành danh sách code, không bỏ sót vai trò.';
  document.getElementById('planRun').disabled = false;
}
function resetPlan() { planGuard.next(); planStage.textContent = PLAN_STEPS[0]; planFeedback.textContent = 'Bấm Dịch thử để xem từng bước.'; document.getElementById('planRun').disabled = false; }
onClick('planRun', runPlan); onClick('planReset', resetPlan);
const spriteStage = document.getElementById('spriteStage');
const spriteFeedback = document.getElementById('spriteFeedback');
onClick('spritePlayer', () => { spriteStage.textContent = '🧑 Người chơi → khi bấm phím + di chuyển'; spriteFeedback.textContent = '✅ Vai trò người chơi cần khối điều khiển.'; });
onClick('spriteItem', () => { spriteStage.textContent = '⭐ Vật phẩm → tạo bản sao + chạm'; spriteFeedback.textContent = '✅ Vật phẩm cần khối cảm biến và điểm.'; });
onClick('spriteReset', () => { spriteStage.textContent = '🎨 Chọn vai trò cho sprite'; spriteFeedback.textContent = 'Mỗi vai trò cần một nhóm khối khác nhau.'; });
resetPlan();
