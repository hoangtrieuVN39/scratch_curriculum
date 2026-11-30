/* PHÒNG THÍ NGHIỆM HOẠT HÌNH */
const ANIM_COSTUMES = ['🧍', '🙆', '🤸'];
const ANIM_REPEATS = 5;
const ANIM_HOP_MS = 120;
const ANIM_SMOOTH_MAX_SEC = 0.5;
const animSprite = document.getElementById('animSprite');
const animTag = document.getElementById('animTag');
const animCount = document.getElementById('animCount');
const animBubble = document.getElementById('animBubble');
const animFeedback = document.getElementById('animFeedback');
let animRunId = 0;
function showCostume(idx) {
  animSprite.textContent = ANIM_COSTUMES[idx];
  animTag.textContent = `trang phục ${idx + 1}`;
}
async function runAnimation(waitSec) {
  const runId = ++animRunId;
  let costume = 0;
  showCostume(costume);
  animBubble.classList.remove('show');
  animCount.textContent = `Lần 0 / ${ANIM_REPEATS}`;
  if (waitSec === 0) {
    costume = ANIM_REPEATS % ANIM_COSTUMES.length;
    showCostume(costume);
    animCount.textContent = `Lần ${ANIM_REPEATS} / ${ANIM_REPEATS}`;
    animBubble.classList.add('show');
    animFeedback.innerHTML = '<span style="color:#dc2626;">⚡ Chớp mắt đã xong! Máy chạy quá nhanh nên em chỉ thấy <strong>trang phục cuối</strong> — đây là bệnh "nhảy cóc"!</span>';
    return;
  }
  animFeedback.textContent = `Đang chạy: trang phục kế tiếp → đợi ${waitSec} giây…`;
  for (let i = 1; i <= ANIM_REPEATS; i++) {
    await sleep(waitSec * 1000);
    if (runId !== animRunId) return;
    costume = (costume + 1) % ANIM_COSTUMES.length;
    showCostume(costume);
    animCount.textContent = `Lần ${i} / ${ANIM_REPEATS}`;
    animSprite.classList.add('hop'); setTimeout(() => animSprite.classList.remove('hop'), ANIM_HOP_MS);
  }
  animBubble.classList.add('show');
  animFeedback.innerHTML = waitSec < ANIM_SMOOTH_MAX_SEC
    ? '<span style="color:#15803d;">🎉 Mượt quá! Đợi 0.3 giây là nhịp nhảy vừa đẹp.</span>'
    : '<span style="color:#b45309;">🐢 Chậm như rùa! Đợi 1 giây thì nhảy hơi chậm — thử số nhỏ hơn nhé.</span>';
}
document.querySelectorAll('.btn-anim').forEach(btn => {
  btn.addEventListener('click', e => { e.stopPropagation(); runAnimation(Number(btn.dataset.wait)); });
});
