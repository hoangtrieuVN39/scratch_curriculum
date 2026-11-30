/* LAB SĂN LỖI TRÊN GAME MẪU */
const HUNT_BUGS = {
  play:  { crit: 0, critName: 'Khởi động', title: 'Nút Bắt đầu vẫn hiện khi game đang chạy', fix: 'Thêm khối "ẩn" ngay sau "phát tin [BatDau]" ở NutBatDau.' },
  score: { crit: 1, critName: 'Gameplay', title: 'Điểm 12 / 10 mà vẫn chưa thắng', fix: 'Điểm nhảy cách 2 nên bỏ qua đúng 10 — dùng <Điểm > 9> thay vì <Điểm = 10>.' },
  rock:  { crit: 1, critName: 'Gameplay', title: 'Thiên thạch chạm đáy không biến mất, chất đống', fix: 'Thêm "xóa bản sao này" ở cuối hành trình rơi.' },
  stuck: { crit: 1, critName: 'Gameplay', title: 'Phi thuyền kẹt, nhấn ← không đi sang trái', fix: 'Kiểm tra "khi bấm phím [mũi tên trái]" có "thay đổi x một lượng -10" (nhớ dấu trừ).' },
  over:  { crit: 2, critName: 'Kết thúc', title: 'Chữ Game Over hiện khi game còn đang chạy', fix: 'GameOver "ẩn" ở cờ xanh, chỉ "hiện" khi nhận tin [Thua], rồi "dừng lại [tất cả]".' }
};
const HUNT_TOTAL = Object.keys(HUNT_BUGS).length;
const huntSpots = document.querySelectorAll('#huntStage .hotspot');
const bugList = document.getElementById('bugList');
const bugEmpty = document.getElementById('bugEmpty');
const huntCount = document.getElementById('huntCount');
const huntFeedback = document.getElementById('huntFeedback');
let huntFound = 0;
function handleHotspot(spot) {
  const key = spot.dataset.bug;
  if (spot.classList.contains('found') || spot.classList.contains('decoy')) return;
  const bug = HUNT_BUGS[key];
  if (!bug) {
    spot.classList.add('decoy');
    huntFeedback.innerHTML = '<span style="color:#15803d;">🌟 Không phải lỗi! Sao rơi đúng chiều đấy. Tester giỏi biết phân biệt lỗi thật với chuyện bình thường.</span>';
    return;
  }
  spot.classList.add('found');
  huntFound++;
  if (bugEmpty) bugEmpty.style.display = 'none';
  const row = document.createElement('div');
  row.className = 'bug-row';
  row.innerHTML = `<span class="crit-chip crit-${bug.crit}">${bug.critName}</span><div><div class="bug-title">${bug.title}</div><div class="bug-fix">💊 ${bug.fix.replace(/</g, '&lt;')}</div></div>`;
  bugList.appendChild(row);
  huntCount.textContent = `${huntFound} / ${HUNT_TOTAL} lỗi`;
  huntFeedback.innerHTML = huntFound === HUNT_TOTAL
    ? '<span style="color:#15803d;">🎉 Bắt đủ 5 lỗi! Em là Game Tester xuất sắc!</span>'
    : '<span style="color:#dc2626;">🐞 Bắt được 1 lỗi! Ghi vào phiếu rồi tìm tiếp nhé.</span>';
}
function resetHunt() {
  huntFound = 0;
  huntSpots.forEach(s => s.classList.remove('found', 'decoy'));
  bugList.querySelectorAll('.bug-row').forEach(r => r.remove());
  if (bugEmpty) bugEmpty.style.display = '';
  huntCount.textContent = `0 / ${HUNT_TOTAL} lỗi`;
  huntFeedback.textContent = '';
}
huntSpots.forEach(spot => spot.addEventListener('click', e => { e.stopPropagation(); handleHotspot(spot); }));
document.getElementById('btnHuntReset').addEventListener('click', e => { e.stopPropagation(); resetHunt(); });
/* LAB CÂN BẰNG GAME */
const BAL_FPS = 30, BAL_STAGE_H = 360, BAL_STAGE_W = 480;
const FALL_OK_MIN = 1.2, FALL_OK_MAX = 3;
const STEP_OK_MIN = 0.8, STEP_OK_MAX = 2.5;
const fallSlider = document.getElementById('fallSlider');
const stepSlider = document.getElementById('stepSlider');
const balApple = document.getElementById('balApple');
const balPlayer = document.getElementById('balPlayer');
function verdictFor(sec, min, max, fastText, slowText, okText, el) {
  if (sec < min) { el.className = 'bal-verdict bad'; el.textContent = fastText; return 0; }
  if (sec > max) { el.className = 'bal-verdict warn'; el.textContent = slowText; return 0; }
  el.className = 'bal-verdict ok'; el.textContent = okText; return 1;
}
function renderBalance() {
  const fall = Number(fallSlider.value), step = Number(stepSlider.value);
  const fallSec = BAL_STAGE_H / (fall * BAL_FPS);
  const stepSec = BAL_STAGE_W / (step * BAL_FPS);
  document.getElementById('fallNum').textContent = '-' + fall;
  document.getElementById('stepNum').textContent = step;
  document.getElementById('fallSecText').textContent = `rơi hết màn ≈ ${fallSec.toFixed(1)}s`;
  document.getElementById('stepSecText').textContent = `giữ phím qua màn ≈ ${stepSec.toFixed(1)}s`;
  balApple.style.animationDuration = fallSec + 's';
  balPlayer.style.animationDuration = stepSec + 's';
  const okFall = verdictFor(fallSec, FALL_OK_MIN, FALL_OK_MAX, '⚡ Quá nhanh — khó bắt lắm!', '🐢 Hơi chậm — dễ chán', '✅ Vừa tay!', document.getElementById('fallVerdict'));
  const okStep = verdictFor(stepSec, STEP_OK_MIN, STEP_OK_MAX, '⚡ Quá nhạy — khó điều khiển', '🐢 Hơi trễ — nhân vật ì ạch', '✅ Điều khiển dễ chịu!', document.getElementById('stepVerdict'));
  const fun = okFall && okStep ? 100 : (okFall || okStep ? 55 : 20);
  document.getElementById('funFill').style.width = fun + '%';
  document.getElementById('funValue').textContent = fun === 100 ? '100% 🎉' : fun + '%';
}
fallSlider.addEventListener('input', e => { e.stopPropagation(); renderBalance(); });
stepSlider.addEventListener('input', e => { e.stopPropagation(); renderBalance(); });
renderBalance();
/* BẢNG THEO DÕI SỬA LỖI */
const FIX_STATES = [
  { cls: '', text: '📌 Cần sửa' },
  { cls: 'doing', text: '🔧 Đang sửa' },
  { cls: 'done', text: '✅ Đã sửa' }
];
const fixCards = document.querySelectorAll('#fixBoard .fix-card');
const fixCount = document.getElementById('fixCount');
const fixFeedback = document.getElementById('fixFeedback');
const fixStateOf = new Map();
fixCards.forEach(card => fixStateOf.set(card, 0));
function renderFix() {
  let done = 0;
  fixCards.forEach(card => {
    const idx = fixStateOf.get(card);
    const st = FIX_STATES[idx];
    card.classList.remove('doing', 'done');
    if (st.cls) card.classList.add(st.cls);
    card.querySelector('.fix-state').textContent = st.text;
    if (idx === 2) done++;
  });
  fixCount.textContent = `${done} / ${fixCards.length} đã sửa`;
  fixFeedback.innerHTML = done === fixCards.length ? '<span style="color:#15803d;">🎉 Sửa xong hết! Chơi lại một ván để kiểm tra nhé.</span>' : '';
}
fixCards.forEach(card => card.addEventListener('click', e => {
  e.stopPropagation();
  fixStateOf.set(card, (fixStateOf.get(card) + 1) % FIX_STATES.length);
  renderFix();
}));
renderFix();
/* CHECKLIST RÀ SOÁT */
const finalItems = document.querySelectorAll('#finalChecklist li');
const checkFill = document.getElementById('checkFill');
const checkStatus = document.getElementById('checkStatus');
function renderChecklist() {
  const done = document.querySelectorAll('#finalChecklist li.checked').length;
  checkFill.style.width = (done / finalItems.length) * 100 + '%';
  checkStatus.textContent = done === finalItems.length ? '🎉 Tuyệt vời! Game của em đã sẵn sàng!' : `${done} / ${finalItems.length} mục hoàn thành`;
}
finalItems.forEach(li => {
  li.addEventListener('click', e => { e.stopPropagation(); li.classList.toggle('checked'); renderChecklist(); });
});
renderChecklist();
