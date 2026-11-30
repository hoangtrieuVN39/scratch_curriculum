/* ===== Hằng số & tiện ích dùng chung ===== */
const LAB_FRAME_MS = 33;          // 1 "khung hình" mô phỏng (Scratch thật ~33ms)
const isActive = id => document.getElementById(id).classList.contains('active');
const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ok = t => `<span style="color:#15803d;">${t}</span>`;
const bad = t => `<span style="color:#dc2626;">${t}</span>`;
function markActive(buttons, activeBtn) { buttons.forEach(b => b.classList.toggle('active', b === activeBtn)); }
function shakeStage(stage) { stage.classList.remove('shake-it'); void stage.offsetWidth; stage.classList.add('shake-it'); }
/* ===== LAB A (Slide 3): BIẾN MẤT & HỒI SINH ===== */
const FADE_STEPS = 20;
const FADE_STEP_GHOST = 5;
const FADE_WAIT_MS = 45;
const fadeSprite = document.getElementById('fadeSprite');
const fadeOutline = document.getElementById('fadeOutline');
const fadeGhostEl = document.getElementById('fadeGhost');
const fadeShownEl = document.getElementById('fadeShown');
const fadeBar = document.getElementById('fadeBar');
const fadeFeedback = document.getElementById('fadeFeedback');
let fadeGhost = 0, fadeShown = true, fadeRunId = 0;
function renderFadeState() {
  fadeGhostEl.textContent = String(fadeGhost);
  fadeBar.style.width = fadeGhost + '%';
  fadeShownEl.textContent = fadeShown ? 'hiện' : 'ẩn';
  fadeShownEl.className = fadeShown && fadeGhost < 100 ? 'ok' : 'no';
  fadeSprite.classList.toggle('hidden-sprite', !fadeShown);
  fadeSprite.style.opacity = String(1 - fadeGhost / 100);
}
function resetFade() {
  fadeRunId++;
  fadeGhost = 0; fadeShown = true;
  fadeOutline.classList.remove('show');
  renderFadeState();
}
async function runFadeSmooth() {
  resetFade();
  const runId = fadeRunId;
  fadeFeedback.textContent = 'Đang chạy: lặp lại 20 → thay đổi bóng ma một lượng 5 + đợi 0.05 giây...';
  for (let i = 1; i <= FADE_STEPS; i++) {
    await sleep(FADE_WAIT_MS);
    if (runId !== fadeRunId) return;
    fadeGhost = i * FADE_STEP_GHOST;
    renderFadeState();
  }
  fadeShown = false;
  renderFadeState();
  fadeFeedback.innerHTML = ok('✅ Bóng ma tăng 0 → 100 qua 20 bước rồi mới <b>ẩn</b>. Giờ thử bấm <b>"🔁 Hồi sinh: chỉ có hiện"</b> xem chuyện gì xảy ra!');
}
function runFadeInstant() {
  resetFade();
  fadeGhost = 100; fadeShown = false;
  renderFadeState();
  fadeFeedback.innerHTML = bad('❌ Không có vòng lặp nên bóng ma nhảy thẳng lên 100 trong 1 khung hình: nhân vật biến mất "phụt" một cái!');
}
function runReviveBad() {
  fadeRunId++;
  if (fadeGhost < 100) fadeGhost = 100;
  fadeShown = true;
  fadeOutline.classList.add('show');
  renderFadeState();
  fadeFeedback.innerHTML = bad('👻 Bẫy! Đã gọi <code>hiện</code> nhưng <b>bóng ma vẫn bằng 100</b> nên mèo hoàn toàn trong suốt. Hồi sinh bằng phím không tự xóa hiệu ứng như cờ xanh!');
}
function runReviveOk() {
  fadeRunId++;
  fadeGhost = 0; fadeShown = true;
  fadeOutline.classList.remove('show');
  renderFadeState();
  fadeFeedback.innerHTML = ok('🎉 Đã <code>bỏ các hiệu ứng đồ họa</code> (bóng ma về 0) rồi <code>hiện</code> — mèo hiện rõ trở lại!');
}
document.getElementById('btnFadeOk').addEventListener('click', e => { e.stopPropagation(); runFadeSmooth(); });
document.getElementById('btnFadeBad').addEventListener('click', e => { e.stopPropagation(); runFadeInstant(); });
document.getElementById('btnReviveBad').addEventListener('click', e => { e.stopPropagation(); runReviveBad(); });
document.getElementById('btnReviveOk').addEventListener('click', e => { e.stopPropagation(); runReviveOk(); });
resetFade();
fadeFeedback.textContent = 'Bấm "✅ Mờ dần" hoặc "❌ Quên lặp lại", rồi thử hồi sinh bằng 2 cách!';
/* ===== LAB B (Slide 4): NHẤP NHÁY CẢNH BÁO ===== */
const BLINK_TIMES = 6;
const BLINK_GHOST = 70;
const BLINK_WAIT_MS = 150;          // đợi 0.15 giây như trong kịch bản
const blinkSprite = document.getElementById('blinkSprite');
const blinkCountEl = document.getElementById('blinkCount');
const blinkGhostEl = document.getElementById('blinkGhost');
const blinkBar = document.getElementById('blinkBar');
const blinkFeedback = document.getElementById('blinkFeedback');
const blinkRunBtns = ['btnBlinkOk', 'btnBlinkNoWait', 'btnBlinkSwap', 'btnBlinkClear'].map(id => document.getElementById(id));
let blinkGhost = 0, blinkCount = 0, blinkRunId = 0;
function renderBlink() {
  blinkGhostEl.textContent = String(blinkGhost);
  blinkCountEl.textContent = `${blinkCount} / ${BLINK_TIMES}`;
  blinkBar.style.width = blinkGhost + '%';
  blinkSprite.style.opacity = String(1 - blinkGhost / 100);
}
function setBlinkBusy(busy) { blinkRunBtns.forEach(b => { b.disabled = busy; }); }
function resetBlink() {
  blinkRunId++;
  blinkGhost = 0; blinkCount = 0;
  setBlinkBusy(false);
  markActive(blinkRunBtns, null);
  renderBlink();
}
// order: 'clearFirst' = mờ rồi rõ (đúng) · 'dimLast' = rõ rồi mới mờ (đảo thứ tự)
async function runBlink(btn, { order, withWait, endClear }) {
  resetBlink();
  const runId = blinkRunId;
  markActive(blinkRunBtns, btn);
  setBlinkBusy(true);
  const first = order === 'dimFirst' ? BLINK_GHOST : 0;
  const second = order === 'dimFirst' ? 0 : BLINK_GHOST;
  for (let i = 1; i <= BLINK_TIMES; i++) {
    blinkGhost = first;
    if (withWait) {
      renderBlink(); await sleep(BLINK_WAIT_MS);
      if (runId !== blinkRunId) return;
      blinkGhost = second; renderBlink(); await sleep(BLINK_WAIT_MS);
    } else {
      blinkGhost = second;                 // không đợi: cả 2 đặt nằm trong cùng 1 khung hình, giá trị đầu không bao giờ được vẽ
      await sleep(LAB_FRAME_MS);
    }
    if (runId !== blinkRunId) return;
    blinkCount = i; renderBlink();
  }
  if (endClear) blinkGhost = 0;
  renderBlink();
  setBlinkBusy(false);
  markActive(blinkRunBtns, null);
  return true;
}
async function blinkOk() {
  const done = await runBlink(document.getElementById('btnBlinkOk'), { order: 'dimFirst', withWait: true, endClear: true });
  if (done) blinkFeedback.innerHTML = ok('🎉 Nháy đúng 6, đều nhịp, rồi trở lại hoàn toàn rõ nhờ <code>bỏ các hiệu ứng đồ họa</code>.');
}
async function blinkNoWait() {
  blinkFeedback.textContent = 'Đang chạy: mờ rồi rõ liền nhau, không đợi...';
  const done = await runBlink(document.getElementById('btnBlinkNoWait'), { order: 'dimFirst', withWait: false, endClear: false });
  if (done) blinkFeedback.innerHTML = bad('⚠️ Thiếu <code>đợi</code>: mờ rồi rõ ngay trong cùng một khung hình, màn hình chưa kịp vẽ lúc mờ nên <b>không thấy nháy</b>! Bộ đếm vẫn chạy đủ 6.');
}
async function blinkSwap() {
  blinkFeedback.textContent = 'Đang chạy: rõ rồi mới mờ...';
  const done = await runBlink(document.getElementById('btnBlinkSwap'), { order: 'clearFirst', withWait: true, endClear: false });
  if (done) blinkFeedback.innerHTML = bad('🌫️ Đảo thứ tự: vòng lặp kết thúc ở bước <b>mờ</b> nên nháy xong nhân vật đứng mờ mãi (bóng ma = 70). Bấm <b>"🧹 Thêm bỏ các hiệu ứng đồ họa"</b> để chữa!');
}
function blinkClear() {
  if (blinkGhost === 0) { blinkFeedback.innerHTML = ok('Nhân vật đang rõ hoàn toàn rồi. Hãy bấm "🔀 Đảo thứ tự" trước để thấy lỗi mờ hẳn.'); return; }
  blinkGhost = 0; renderBlink();
  blinkFeedback.innerHTML = ok('🎉 <code>bỏ các hiệu ứng đồ họa</code> ở cuối kịch bản đưa bóng ma về 0: nhân vật hiện rõ trở lại!');
}
document.getElementById('btnBlinkOk').addEventListener('click', e => { e.stopPropagation(); blinkOk(); });
document.getElementById('btnBlinkNoWait').addEventListener('click', e => { e.stopPropagation(); blinkNoWait(); });
document.getElementById('btnBlinkSwap').addEventListener('click', e => { e.stopPropagation(); blinkSwap(); });
document.getElementById('btnBlinkClear').addEventListener('click', e => { e.stopPropagation(); blinkClear(); });
document.getElementById('btnBlinkReset').addEventListener('click', e => {
  e.stopPropagation(); resetBlink();
  blinkFeedback.textContent = 'Bấm 3 nút đầu để so sánh cách nhấp nháy!';
});
renderBlink();
/* ===== Tiện ích "rùa vẽ" cho các lab bút vẽ ===== */
const PEN_CANVAS_W = 320, PEN_CANVAS_H = 240;
function createPenCanvas(box) {
  const canvas = document.createElement('canvas');
  canvas.width = PEN_CANVAS_W; canvas.height = PEN_CANVAS_H;
  box.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const penColorToCss = c => `hsl(${(((c % 100) + 100) % 100) * 3.6}, 90%, 48%)`;
  return {
    ctx, penColorToCss,
    clear: () => ctx.clearRect(0, 0, PEN_CANVAS_W, PEN_CANVAS_H),
    toCanvas: (x, y) => [PEN_CANVAS_W / 2 + x, PEN_CANVAS_H / 2 - y]
  };
}
// Hướng Scratch: 0 = lên, 90 = phải, xoay phải cộng thêm độ
function turtleStep(t, steps) {
  const rad = t.dir * Math.PI / 180;
  return { ...t, x: t.x + steps * Math.sin(rad), y: t.y + steps * Math.cos(rad) };
}
/* ===== LAB C (Slide 5): VẼ HOA NHIỀU CÁNH ===== */
const PETAL_COUNT = 6, PETAL_SIDES = 4, PETAL_SIDE_LEN = 60, PETAL_STEP_MS = 160;
const PETAL_COLOR_STEP = 30, PETAL_TURN_OUT = 60, PETAL_PEN_SIZE = 3;
const petalPen = createPenCanvas(document.getElementById('petalBox'));
const petalFeedback = document.getElementById('petalFeedback');
const petalBtns = ['btnPetalOk', 'btnPetalIn', 'btnPetalSame'].map(id => document.getElementById(id));
const btnPetalNoErase = document.getElementById('btnPetalNoErase');
let petalRunId = 0, petalColor = 0, petalDir = 90, petalNoErase = false;
function drawSegment(pen, from, to, color) {
  const [x1, y1] = pen.toCanvas(from.x, from.y);
  const [x2, y2] = pen.toCanvas(to.x, to.y);
  pen.ctx.strokeStyle = pen.penColorToCss(color);
  pen.ctx.lineWidth = PETAL_PEN_SIZE;
  pen.ctx.lineCap = 'round';
  pen.ctx.beginPath(); pen.ctx.moveTo(x1, y1); pen.ctx.lineTo(x2, y2); pen.ctx.stroke();
}
async function runPetals(btn, { turnInside, changeColor }) {
  const runId = ++petalRunId;
  markActive(petalBtns, btn);
  if (!petalNoErase) petalPen.clear();
  let t = { x: 0, y: 0, dir: petalDir };
  for (let petal = 0; petal < PETAL_COUNT; petal++) {
    if (changeColor) petalColor += PETAL_COLOR_STEP;
    for (let side = 0; side < PETAL_SIDES; side++) {
      const nextT = turtleStep(t, PETAL_SIDE_LEN);
      drawSegment(petalPen, t, nextT, petalColor);
      t = { ...nextT, dir: t.dir + 90 + (turnInside ? PETAL_TURN_OUT : 0) };
      await sleep(PETAL_STEP_MS / 2);
      if (runId !== petalRunId) return false;
    }
    t = { ...t, dir: t.dir + (turnInside ? 0 : PETAL_TURN_OUT) };
    await sleep(PETAL_STEP_MS / 2);
    if (runId !== petalRunId) return false;
  }
  petalDir = t.dir;
  return true;
}
async function petalOk() {
  petalFeedback.textContent = 'Đang vẽ: lặp lại 6 cánh, mỗi cánh một hình vuông...';
  const done = await runPetals(document.getElementById('btnPetalOk'), { turnInside: false, changeColor: true });
  if (done) petalFeedback.innerHTML = petalNoErase
    ? bad('🧩 Đã tắt <code>xóa tất cả</code> nên bông hoa mới vẽ <b>chồng lên</b> bông hoa cũ (màu bút nối tiếp từ trước). Bấm "Làm lại" để dọn!')
    : ok('🌸 6 cánh vuông, mỗi cánh xoay thêm 60° (360 ÷ 6) và có màu khác nhau. Bấm nữa vẫn sạch vì có <code>xóa tất cả</code>.');
}
async function petalIn() {
  petalFeedback.textContent = 'Đang vẽ: xoay 60 đặt trong vòng lặp 4...';
  const done = await runPetals(document.getElementById('btnPetalIn'), { turnInside: true, changeColor: true });
  if (done) petalFeedback.innerHTML = bad('🥀 Khối <code>xoay 60</code> nằm trong vòng lặp 4 nên mỗi cạnh xoay <b>150°</b> thay vì 90°: hình không khép kín, hoa nhàu nát!');
}
async function petalSame() {
  petalFeedback.textContent = 'Đang vẽ: không đổi màu bút...';
  const done = await runPetals(document.getElementById('btnPetalSame'), { turnInside: false, changeColor: false });
  if (done) petalFeedback.innerHTML = bad('🎨 Thiếu <code>thay đổi màu của bút</code> nên cả 6 cánh cùng một màu. Hoa vẫn đúng hình nhưng chưa rực rỡ.');
}
function resetPetals() {
  petalRunId++;
  petalPen.clear();
  petalColor = 0; petalDir = 90; petalNoErase = false;
  btnPetalNoErase.textContent = '🐞 Quên xóa tất cả: TẮT';
  btnPetalNoErase.classList.remove('bug-on');
  markActive(petalBtns, null);
  petalFeedback.textContent = 'Bấm "Bấm cờ xanh" để xem 6 cánh hoa hiện ra!';
}
document.getElementById('btnPetalOk').addEventListener('click', e => { e.stopPropagation(); petalOk(); });
document.getElementById('btnPetalIn').addEventListener('click', e => { e.stopPropagation(); petalIn(); });
document.getElementById('btnPetalSame').addEventListener('click', e => { e.stopPropagation(); petalSame(); });
btnPetalNoErase.addEventListener('click', e => {
  e.stopPropagation();
  petalNoErase = !petalNoErase;
  btnPetalNoErase.textContent = `🐞 Quên xóa tất cả: ${petalNoErase ? 'BẬT' : 'TẮT'}`;
  btnPetalNoErase.classList.toggle('bug-on', petalNoErase);
  petalFeedback.textContent = petalNoErase ? 'Lỗi đang BẬT: giờ bấm "Bấm cờ xanh" 2 để xem hình chồng nhau!' : 'Đã tắt lỗi: cờ xanh sẽ xóa sạch trước khi vẽ.';
});
document.getElementById('btnPetalReset').addEventListener('click', e => { e.stopPropagation(); resetPetals(); });
/* ===== LAB D (Slide 7): PHÁO HOA ĐÓNG DẤU ===== */
const FIRE_RAYS = 36, FIRE_STEP_MS = 45, FIRE_TURN = 10;
const FIRE_MIN_LEN = 20, FIRE_MAX_LEN = 100, FIRE_COLOR_MAX = 200, FIRE_DOT_R = 4;
const firePen = createPenCanvas(document.getElementById('fireBox'));
const fireFeedback = document.getElementById('fireFeedback');
const fireBtns = ['btnFireOk', 'btnFireNoHome', 'btnFireNoTurn'].map(id => document.getElementById(id));
let fireRunId = 0, fireDir = 0;
const randBetween = (lo, hi) => lo + Math.random() * (hi - lo);
function stampDot(pen, pos, color) {
  const [cx, cy] = pen.toCanvas(pos.x, pos.y);
  pen.ctx.fillStyle = pen.penColorToCss(color);
  pen.ctx.beginPath(); pen.ctx.arc(cx, cy, FIRE_DOT_R, 0, Math.PI * 2); pen.ctx.fill();
}
async function runFire(btn, { goHome, turn }) {
  const runId = ++fireRunId;
  markActive(fireBtns, btn);
  let t = { x: 0, y: 0, dir: fireDir };
  for (let i = 0; i < FIRE_RAYS; i++) {
    const color = randBetween(0, FIRE_COLOR_MAX);
    t = turtleStep(t, randBetween(FIRE_MIN_LEN, FIRE_MAX_LEN));
    stampDot(firePen, t, color);
    if (goHome) t = { ...t, x: 0, y: 0 };
    if (turn) t = { ...t, dir: t.dir + FIRE_TURN };
    await sleep(FIRE_STEP_MS);
    if (runId !== fireRunId) return false;
  }
  fireDir = t.dir;
  markActive(fireBtns, null);
  return true;
}
async function fireOk() {
  fireFeedback.textContent = 'Đang bắn: 36 { màu ngẫu nhiên, đi ngẫu nhiên, in hình, về tâm, xoay 10° }...';
  const done = await runFire(document.getElementById('btnFireOk'), { goHome: true, turn: true });
  if (done) fireFeedback.innerHTML = ok('🎆 36 tia × xoay 10° = 360°: pháo hoa tỏa đều mọi hướng, mỗi tia một màu và một độ dài. Bấm nữa để thêm chùm mới, hoặc phím c để xóa.');
}
async function fireNoHome() {
  fireFeedback.textContent = 'Đang bắn: không có đi tới tâm...';
  const done = await runFire(document.getElementById('btnFireNoHome'), { goHome: false, turn: true });
  if (done) fireFeedback.innerHTML = bad('🧭 Quên <code>đi tới điểm x: 0 y: 0</code>: tia sau đi tiếp từ chỗ tia trước vừa dừng nên các chấm xoắn ra ngoài và lệch khỏi tâm, không còn tỏa đều!');
}
async function fireNoTurn() {
  fireFeedback.textContent = 'Đang bắn: không có xoay...';
  const done = await runFire(document.getElementById('btnFireNoTurn'), { goHome: true, turn: false });
  if (done) fireFeedback.innerHTML = bad('➡️ Quên <code>xoay 10 độ</code>: nhân vật luôn quay một hướng nên 36 chấm dồn thành một hàng, không tỏa ra!');
}
document.getElementById('btnFireOk').addEventListener('click', e => { e.stopPropagation(); fireOk(); });
document.getElementById('btnFireNoHome').addEventListener('click', e => { e.stopPropagation(); fireNoHome(); });
document.getElementById('btnFireNoTurn').addEventListener('click', e => { e.stopPropagation(); fireNoTurn(); });
document.getElementById('btnFireClear').addEventListener('click', e => {
  e.stopPropagation();
  firePen.clear();
  fireFeedback.innerHTML = ok('🧹 <code>xóa tất cả</code> chỉ dọn các chấm đã in hình, nhân vật vẫn còn trên Sân khấu.');
});
document.getElementById('btnFireStop').addEventListener('click', e => {
  e.stopPropagation();
  fireRunId++; markActive(fireBtns, null);
  fireFeedback.textContent = 'Đã dừng. Bấm một nút để bắn lại!';
});
